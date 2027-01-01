const STYLE_ID = 'idiomquest-rewards-styles';
const LAYER_ID = 'idiomQuestRewardsLayer';

export const IDIOM_QUEST_ALL_CHALLENGES_REWARD = {
    coins: 50,
    hints: 2,
    reveals: 1
};

const DEFAULT_REWARDS = {
    activeCategoryId: 'animals',
    dailyPlay: {
        id: 'daily-play',
        title: 'Daily Play',
        subtitle: 'Play idiomQuest today',
        rewardCoins: 15,
        current: 1,
        target: 1,
        claimedDateKey: null,
        claimed: false,
        countsTowardAllChallenges: false,
        imageSrc: './assets/calendar.webp'
    },
    freeCoins: {
        id: 'free-coins',
        title: 'Free Coins',
        subtitle: 'Watch a short video',
        rewardCoins: 25,
        isAd: true,
        countsTowardAllChallenges: false,
        imageSrc: './assets/action.webp'
    },
    fiveLevelSprint: {
        id: '5-level-sprint',
        title: '5-Level Sprint',
        subtitle: 'Complete 5 levels',
        rewardCoins: 10,
        current: 0,
        target: 5,
        claimed: false,
        countsTowardAllChallenges: true,
        imageSrc: './assets/flag.webp'
    },
    pureWitStreak: {
        id: 'pure-wit-streak',
        title: 'Pure Wit Streak',
        subtitle: 'Win 5 levels without hints or reveals',
        rewardCoins: 20,
        current: 0,
        target: 5,
        claimed: false,
        countsTowardAllChallenges: true,
        imageSrc: './assets/bulb-brain.webp'
    },
    categoryMaster: {
        id: 'category-master',
        title: 'Category Master',
        subtitle: 'Complete all 25 levels in a category',
        rewardCoins: 50,
        current: 0,
        target: 25,
        claimed: false,
        countsTowardAllChallenges: true,
        imageSrc: './assets/trophy.webp'
    },
    allChallengesClaimed: false
};

let config = {
    getState: null,
    getCategoryMeta: null,
    onCoinsChange: null,
    onSave: null,
    onClose: null
};

let isInitialized = false;
let dailyCountdownIntervalId = null;

/* DATE & TIME HELPERS */
function getLocalCalendarDateKey(dateObj = new Date()) {
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function getTimeUntilLocalMidnightText(now = new Date()) {
    const nextMidnight = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + 1,
        0, 0, 0, 0
    );
    const diffMs = Math.max(0, nextMidnight.getTime() - now.getTime());
    const totalMinutes = Math.ceil(diffMs / 60000);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${hours}h ${String(minutes).padStart(2, '0')}m`;
}

/* STATE FACTORIES & SERIALIZATION */
export function createDefaultRewardsState() {
    return {
        activeCategoryId: DEFAULT_REWARDS.activeCategoryId,
        dailyPlay: { ...DEFAULT_REWARDS.dailyPlay },
        freeCoins: { ...DEFAULT_REWARDS.freeCoins },
        fiveLevelSprint: { ...DEFAULT_REWARDS.fiveLevelSprint },
        pureWitStreak: { ...DEFAULT_REWARDS.pureWitStreak },
        categoryMaster: { ...DEFAULT_REWARDS.categoryMaster },
        allChallengesClaimed: DEFAULT_REWARDS.allChallengesClaimed
    };
}

function mergeRewardChallenge(savedItem, defaultItem) {
    if (!savedItem || typeof savedItem !== 'object') {
        return { ...defaultItem };
    }
    return {
        ...defaultItem,
        current: typeof savedItem.current === 'number' ? savedItem.current : defaultItem.current,
        target: typeof savedItem.target === 'number' ? savedItem.target : defaultItem.target,
        claimed: typeof savedItem.claimed === 'boolean' ? savedItem.claimed : defaultItem.claimed,
        claimedDateKey: typeof savedItem.claimedDateKey === 'string' ? savedItem.claimedDateKey : defaultItem.claimedDateKey
    };
}

export function mergeRewardsState(savedRewards, fallbackCategoryId = 'animals') {
    const safe = savedRewards && typeof savedRewards === 'object' ? savedRewards : {};
    return {
        activeCategoryId: typeof safe.activeCategoryId === 'string' && safe.activeCategoryId
            ? safe.activeCategoryId
            : fallbackCategoryId,
        dailyPlay: mergeRewardChallenge(safe.dailyPlay, DEFAULT_REWARDS.dailyPlay),
        freeCoins: { ...DEFAULT_REWARDS.freeCoins },
        fiveLevelSprint: mergeRewardChallenge(safe.fiveLevelSprint, DEFAULT_REWARDS.fiveLevelSprint),
        pureWitStreak: mergeRewardChallenge(safe.pureWitStreak, DEFAULT_REWARDS.pureWitStreak),
        categoryMaster: mergeRewardChallenge(safe.categoryMaster, DEFAULT_REWARDS.categoryMaster),
        allChallengesClaimed: typeof safe.allChallengesClaimed === 'boolean'
            ? safe.allChallengesClaimed
            : DEFAULT_REWARDS.allChallengesClaimed
    };
}

export function serializeRewardsState(rewards) {
    if (!rewards) return undefined;
    return {
        activeCategoryId: rewards.activeCategoryId,
        dailyPlay: {
            current: rewards.dailyPlay.current,
            target: rewards.dailyPlay.target,
            claimedDateKey: rewards.dailyPlay.claimedDateKey,
            claimed: rewards.dailyPlay.claimed
        },
        fiveLevelSprint: {
            current: rewards.fiveLevelSprint.current,
            target: rewards.fiveLevelSprint.target,
            claimed: rewards.fiveLevelSprint.claimed
        },
        pureWitStreak: {
            current: rewards.pureWitStreak.current,
            target: rewards.pureWitStreak.target,
            claimed: rewards.pureWitStreak.claimed
        },
        categoryMaster: {
            current: rewards.categoryMaster.current,
            target: rewards.categoryMaster.target,
            claimed: rewards.categoryMaster.claimed
        },
        allChallengesClaimed: rewards.allChallengesClaimed
    };
}

/* SYNC & PROGRESSION LOGIC */
function getGameState() {
    return typeof config.getState === 'function' ? config.getState() : null;
}

export function syncDailyPlayState(state = getGameState()) {
    if (!state || !state.rewards) return;
    const daily = state.rewards.dailyPlay;
    const todayKey = getLocalCalendarDateKey();

    daily.current = 1;
    daily.target = 1;

    if (daily.claimedDateKey === todayKey) {
        daily.claimed = true;
    } else {
        daily.claimed = false;
        if (daily.claimedDateKey && daily.claimedDateKey !== todayKey) {
            daily.claimedDateKey = null;
        }
    }
}

export function syncCategoryRewardsForCategory(categoryId, state = getGameState()) {
    if (!state || !state.rewards) return;
    const normalizedId = String(categoryId || 'animals').toLowerCase();
    const r = state.rewards;

    if (r.activeCategoryId !== normalizedId) {
        r.activeCategoryId = normalizedId;

        r.fiveLevelSprint.current = 0;
        r.fiveLevelSprint.claimed = false;

        r.pureWitStreak.current = 0;
        r.pureWitStreak.claimed = false;

        r.categoryMaster.current = 0;
        r.categoryMaster.claimed = false;

        r.allChallengesClaimed = false;
        if (typeof config.onSave === 'function') {
            config.onSave();
        }
    }
}

export function recordLevelCompletionForRewards(
    categoryId,
    isFirstTimeLevelWin,
    wonWithoutAssist,
    state = getGameState()
) {
    if (!state || !state.rewards) return;
    syncCategoryRewardsForCategory(categoryId, state);
    const r = state.rewards;

    if (isFirstTimeLevelWin) {
        r.fiveLevelSprint.current = Math.min(
            r.fiveLevelSprint.target,
            r.fiveLevelSprint.current + 1
        );

        if (wonWithoutAssist) {
            r.pureWitStreak.current = Math.min(
                r.pureWitStreak.target,
                r.pureWitStreak.current + 1
            );
        }

        const catMeta = typeof config.getCategoryMeta === 'function'
            ? config.getCategoryMeta(categoryId)
            : null;
        const startLvl = catMeta ? catMeta.startLevel : 1;
        const endLvl = startLvl + 24;
        const completedInThisCategory = Array.isArray(state.completedLevels)
            ? state.completedLevels.filter((id) => id >= startLvl && id <= endLvl).length
            : 0;

        r.categoryMaster.current = Math.min(
            r.categoryMaster.target,
            Math.max(r.categoryMaster.current + 1, completedInThisCategory)
        );
    }
}

/* INTERNAL HELPERS */
function getTrackedCategoryChallenges(state) {
    const r = state.rewards;
    return [r.fiveLevelSprint, r.pureWitStreak, r.categoryMaster];
}

function getCompletedCategoryChallengesCount(state) {
    return getTrackedCategoryChallenges(state).filter((item) => item.current >= item.target).length;
}

function getRewardCardProgressInfo(item) {
    const clampedCurrent = Math.max(0, Math.min(item.current, item.target));
    const percent = item.target > 0 ? Math.min(100, Math.round((clampedCurrent / item.target) * 100)) : 0;
    const isComplete = clampedCurrent >= item.target;

    let counterText = `${clampedCurrent}/${item.target}`;
    if (item.id === 'daily-play') {
        counterText = item.claimed ? `Next: ${getTimeUntilLocalMidnightText()}` : '100%';
    }

    return {
        clampedCurrent,
        percent,
        isComplete,
        counterText
    };
}

function handleRewardClaim(key) {
    const state = getGameState();
    if (!state || !state.rewards) return;
    const item = state.rewards[key];
    if (!item) return;

    if (item.isAd) {
        state.coins += item.rewardCoins;
        if (typeof config.onCoinsChange === 'function') config.onCoinsChange();
        if (typeof config.onSave === 'function') config.onSave();
        renderRewards();
        console.log('idiomQuest: Free Coins ad reward claimed (+25)');
        return;
    }

    if (key === 'dailyPlay') {
        syncDailyPlayState(state);
        if (item.claimed) return;

        item.claimed = true;
        item.claimedDateKey = getLocalCalendarDateKey();
        state.coins += item.rewardCoins;
        if (typeof config.onCoinsChange === 'function') config.onCoinsChange();
        if (typeof config.onSave === 'function') config.onSave();
        renderRewards();
        console.log('idiomQuest: Daily Play claimed (+15) for', item.claimedDateKey);
        return;
    }

    const { isComplete } = getRewardCardProgressInfo(item);
    if (!isComplete || item.claimed) return;

    item.claimed = true;
    state.coins += item.rewardCoins;
    if (typeof config.onCoinsChange === 'function') config.onCoinsChange();
    if (typeof config.onSave === 'function') config.onSave();
    renderRewards();
    console.log('idiomQuest: Reward claimed:', item.id, `+${item.rewardCoins}`);
}

function handleAllChallengesClaim() {
    const state = getGameState();
    if (!state || !state.rewards) return;

    const completedCount = getCompletedCategoryChallengesCount(state);
    if (completedCount < 3 || state.rewards.allChallengesClaimed) return;

    state.rewards.allChallengesClaimed = true;
    state.coins += IDIOM_QUEST_ALL_CHALLENGES_REWARD.coins;
    state.hints += IDIOM_QUEST_ALL_CHALLENGES_REWARD.hints;
    state.reveals += IDIOM_QUEST_ALL_CHALLENGES_REWARD.reveals;

    if (typeof config.onCoinsChange === 'function') config.onCoinsChange();
    if (typeof config.onSave === 'function') config.onSave();
    renderRewards();
    console.log('idiomQuest: All 3 category challenges claimed (+50 coins, +2 hints, +1 reveal)');
}

/* COUNTDOWN TIMER */
export function stopDailyCountdownTimer() {
    if (dailyCountdownIntervalId) {
        clearInterval(dailyCountdownIntervalId);
        dailyCountdownIntervalId = null;
    }
}

function startDailyCountdownTimer() {
    stopDailyCountdownTimer();
    dailyCountdownIntervalId = setInterval(() => {
        const rewardsLayer = document.getElementById(LAYER_ID);
        if (!rewardsLayer || !rewardsLayer.classList.contains('is-active')) {
            stopDailyCountdownTimer();
            return;
        }
        const state = getGameState();
        if (!state || !state.rewards) return;

        const wasClaimed = state.rewards.dailyPlay.claimed;
        syncDailyPlayState(state);
        if (wasClaimed !== state.rewards.dailyPlay.claimed) {
            if (typeof config.onSave === 'function') config.onSave();
            renderRewards();
            return;
        }

        const dailyLabelEl = document.getElementById('idiomQuestDailyPlayProgressLabel');
        if (dailyLabelEl && state.rewards.dailyPlay.claimed) {
            dailyLabelEl.textContent = `Next: ${getTimeUntilLocalMidnightText()}`;
        }
    }, 15000);
}

/* STYLE INJECTION & DOM CREATION */
function injectRewardsStyles() {
    if (document.getElementById(STYLE_ID)) return;

    const styleEl = document.createElement('style');
    styleEl.id = STYLE_ID;
    styleEl.textContent = `
        /* REWARDS SCREEN */
        .idiomquest-rewards-layer {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: max(18px, calc(env(safe-area-inset-top) + 12px)) 16px max(16px, calc(env(safe-area-inset-bottom) + 10px));
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.45s ease-in-out;
            z-index: 6;
        }

        .idiomquest-rewards-layer.is-active {
            opacity: 1;
            pointer-events: auto;
        }

        .idiomquest-rewards-top-row {
            width: 100%;
            max-width: 460px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-shrink: 0;
            z-index: 2;
        }

        .idiomquest-rewards-heading {
            color: #0751a4;
            font-size: clamp(1.6rem, 4.6vw, 2.2rem);
            font-weight: 900;
            letter-spacing: 0.08em;
            line-height: 1.1;
            margin-top: 22px;
            margin-bottom: 8px;
            flex-shrink: 0;
            text-shadow:
                0 2px 2px rgba(255, 255, 255, 0.78),
                0 4px 8px rgba(32, 91, 154, 0.14);
        }

        .idiomquest-rewards-scroll {
            width: 100%;
            max-width: 440px;
            flex: 1;
            min-height: 0;
            overflow-y: auto;
            overflow-x: hidden;
            touch-action: pan-y;
            -webkit-overflow-scrolling: touch;
            display: flex;
            flex-direction: column;
            gap: 7px;
            padding: 12px 2px 4px;
            scrollbar-width: none;
            -ms-overflow-style: none;
        }

        .idiomquest-rewards-scroll::-webkit-scrollbar {
            display: none;
        }

        .idiomquest-reward-card {
            position: relative;
            width: 100%;
            border-radius: 26px;
            border: 2px solid #78c9f5;
            background: linear-gradient(145deg, rgba(255, 255, 255, 0.93), rgba(225, 242, 255, 0.85));
            box-shadow:
                0 6px 14px rgba(14, 75, 132, 0.17),
                inset 0 2px 5px rgba(255, 255, 255, 0.95),
                inset 0 -2px 4px rgba(100, 174, 224, 0.18);
            padding: 9px 12px;
            display: flex;
            align-items: center;
            gap: 10px;
            flex-shrink: 0;
        }

        .idiomquest-reward-card::after {
            content: "";
            position: absolute;
            inset: 4px;
            border: 1px solid rgba(255, 255, 255, 0.82);
            border-radius: 22px;
            pointer-events: none;
        }

        .idiomquest-reward-icon-wrap {
            position: relative;
            z-index: 1;
            width: 56px;
            height: 56px;
            border-radius: 16px;
            background: radial-gradient(circle at 35% 25%, rgba(255, 255, 255, 0.98), rgba(204, 232, 255, 0.88));
            border: 1.5px solid rgba(120, 201, 245, 0.85);
            box-shadow: inset 0 1px 3px rgba(255, 255, 255, 0.9);
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            overflow: hidden;
        }

        .idiomquest-rewards-layer .idiomquest-reward-icon-wrap img {
            width: 55.2%;
            height: 55.2%;
            object-fit: contain;
            display: block;
            filter: drop-shadow(0 2px 4px rgba(102, 65, 0, 0.22));
        }

        .idiomquest-reward-divider {
            position: relative;
            z-index: 1;
            width: 2px;
            height: 46px;
            background: linear-gradient(180deg, rgba(7, 83, 165, 0.15) 0%, rgba(7, 83, 165, 0.65) 50%, rgba(7, 83, 165, 0.15) 100%);
            border-radius: 999px;
            flex-shrink: 0;
        }

        .idiomquest-reward-meta {
            position: relative;
            z-index: 1;
            flex: 1;
            min-width: 0;
            display: flex;
            flex-direction: column;
            gap: 2px;
        }

        .idiomquest-reward-title {
            color: #0750a0;
            font-size: clamp(0.96rem, 2.6vw, 1.12rem);
            font-weight: 900;
            line-height: 1.15;
            letter-spacing: 0.01em;
        }

        .idiomquest-reward-sub {
            color: #168bea;
            font-size: clamp(0.76rem, 2.05vw, 0.88rem);
            font-weight: 800;
            line-height: 1.22;
        }

        .idiomquest-reward-progress-row {
            display: flex;
            align-items: center;
            gap: 8px;
            margin-top: 4px;
        }

        .idiomquest-reward-mini-track {
            position: relative;
            flex: 1;
            height: 9px;
            border-radius: 999px;
            background: rgba(140, 198, 240, 0.35);
            border: 1px solid rgba(120, 201, 245, 0.75);
            overflow: hidden;
        }

        .idiomquest-reward-mini-fill {
            height: 100%;
            width: 0%;
            border-radius: 999px;
            background: linear-gradient(90deg, #168bea, #58c4ff);
            transition: width 0.25s ease;
        }

        .idiomquest-reward-mini-fill.is-complete {
            background: linear-gradient(90deg, #168bea, #58c4ff 65%, #ffd65a 100%);
        }

        .idiomquest-reward-progress-label {
            color: #0750a0;
            font-size: 0.78rem;
            font-weight: 900;
            line-height: 1;
            flex-shrink: 0;
        }

        .idiomquest-reward-action-btn {
            position: relative;
            z-index: 1;
            min-width: 84px;
            padding: 8px 11px;
            border-radius: 999px;
            display: inline-flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 2px;
            flex-shrink: 0;
            transition: transform 0.12s ease, filter 0.12s ease;
            overflow: hidden;
        }

        .idiomquest-reward-action-btn.is-active {
            border: 2px solid #9ce2ff;
            background: linear-gradient(160deg, #58c4ff 0%, #168bea 22%, #0870d4 55%, #0646a5 100%);
            color: #ffffff;
            box-shadow:
                0 5px 11px rgba(11, 66, 125, 0.25),
                0 0 6px rgba(105, 210, 255, 0.65),
                inset 0 2px 4px rgba(255, 255, 255, 0.72),
                inset 0 -3px 6px rgba(0, 34, 105, 0.30);
            cursor: pointer;
        }

        .idiomquest-reward-action-btn.is-active::before {
            content: "";
            position: absolute;
            inset: 3px;
            border-radius: 999px;
            border: 1px solid rgba(255, 255, 255, 0.42);
            pointer-events: none;
        }

        .idiomquest-reward-action-btn.is-active:active {
            transform: scale(0.93);
            filter: brightness(0.96);
        }

        .idiomquest-reward-action-btn.is-locked,
        .idiomquest-reward-action-btn.is-claimed {
            border: 1.5px solid rgba(154, 198, 232, 0.85);
            background: linear-gradient(160deg, rgba(164, 196, 224, 0.88), rgba(132, 170, 204, 0.88));
            color: #ffffff;
            box-shadow: inset 0 1px 3px rgba(255, 255, 255, 0.65);
            cursor: default;
        }

        .idiomquest-reward-action-top {
            position: relative;
            z-index: 1;
            font-size: 0.66rem;
            font-weight: 900;
            letter-spacing: 0.08em;
            line-height: 1;
            opacity: 0.94;
        }

        .idiomquest-reward-action-bottom {
            position: relative;
            z-index: 1;
            font-size: clamp(0.8rem, 2.15vw, 0.94rem);
            font-weight: 900;
            line-height: 1.15;
            text-shadow: 0 1px 2px rgba(0, 35, 90, 0.22);
        }

        .idiomquest-rewards-summary-wrap {
            width: 100%;
            max-width: 440px;
            flex-shrink: 0;
            margin-top: 2px;
            z-index: 2;
        }

        .idiomquest-all-challenges-card {
            position: relative;
            width: 100%;
            border-radius: 24px;
            border: 2px solid #78c9f5;
            background: linear-gradient(145deg, rgba(255, 255, 255, 0.94), rgba(225, 242, 255, 0.86));
            box-shadow:
                0 6px 14px rgba(14, 75, 132, 0.18),
                inset 0 2px 5px rgba(255, 255, 255, 0.95),
                inset 0 -2px 4px rgba(100, 174, 224, 0.18);
            padding: 9px 12px;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .idiomquest-all-challenges-card::after {
            content: "";
            position: absolute;
            inset: 4px;
            border: 1px solid rgba(255, 255, 255, 0.82);
            border-radius: 20px;
            pointer-events: none;
        }

        .idiomquest-all-challenges-trophy {
            position: relative;
            z-index: 1;
            width: 54px;
            height: 54px;
            border-radius: 15px;
            background: radial-gradient(circle at 35% 25%, rgba(255, 255, 255, 0.98), rgba(204, 232, 255, 0.88));
            border: 1.5px solid rgba(120, 201, 245, 0.85);
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            overflow: hidden;
        }

        .idiomquest-all-challenges-trophy img {
            width: 92%;
            height: 92%;
            object-fit: contain;
            display: block;
        }

        .idiomquest-all-challenges-body {
            position: relative;
            z-index: 1;
            flex: 1;
            min-width: 0;
            display: flex;
            flex-direction: column;
            gap: 5px;
        }

        .idiomquest-all-challenges-top {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
        }

        .idiomquest-all-challenges-title {
            color: #0750a0;
            font-size: clamp(0.92rem, 2.5vw, 1.06rem);
            font-weight: 900;
            line-height: 1.15;
        }

        .idiomquest-all-challenges-count,
        .idiomquest-all-challenges-badge {
            color: #0750a0;
            font-size: 0.85rem;
            font-weight: 900;
            line-height: 1;
            flex-shrink: 0;
        }

        .idiomquest-all-challenges-claim-btn {
            padding: 5px 12px;
            border-radius: 999px;
            border: 1.5px solid #9ce2ff;
            background: linear-gradient(160deg, #58c4ff 0%, #168bea 25%, #0646a5 100%);
            color: #ffffff;
            font-family: inherit;
            font-size: 0.74rem;
            font-weight: 900;
            letter-spacing: 0.06em;
            cursor: pointer;
            flex-shrink: 0;
        }

        .idiomquest-all-challenges-claim-btn:active {
            transform: scale(0.94);
        }

        .idiomquest-all-challenges-segments {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 5px;
        }

        .idiomquest-all-challenges-seg {
            height: 7px;
            border-radius: 999px;
            background: rgba(140, 198, 240, 0.35);
            border: 1px solid rgba(120, 201, 245, 0.7);
        }

        .idiomquest-all-challenges-seg.is-filled {
            background: linear-gradient(90deg, #168bea, #58c4ff);
            border-color: #8ad2fa;
        }

        .idiomquest-all-challenges-rewards {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 6px;
            margin-top: 1px;
        }

        .idiomquest-all-challenges-reward-item {
            display: inline-flex;
            align-items: center;
            gap: 4px;
            color: #0750a0;
            font-size: clamp(0.8rem, 2.15vw, 0.92rem);
            font-weight: 900;
            line-height: 1;
        }

        .idiomquest-all-challenges-reward-item img {
            width: 24px;
            height: 24px;
            object-fit: contain;
            display: block;
        }

        .idiomquest-all-challenges-reward-item img.idiomquest-rewards-tool-icon {
            filter: brightness(0) saturate(100%) invert(21%) sepia(93%) saturate(2697%) hue-rotate(199deg) brightness(96%) contrast(101%) drop-shadow(0 1px 1px rgba(255, 255, 255, 0.75));
        }

        .idiomquest-all-challenges-sep {
            color: rgba(7, 83, 165, 0.35);
            font-size: 0.85rem;
            font-weight: 900;
            line-height: 1;
        }

        @media (max-width: 360px) {
            .idiomquest-rewards-top-row { padding-left: 0; padding-right: 0; }
        }
    `;
    document.head.appendChild(styleEl);
}

function buildRewardsLayer() {
    let layerEl = document.getElementById(LAYER_ID);
    if (layerEl) return layerEl;

    const containerEl = document.getElementById('idiomQuestContainer') || document.body;

    layerEl = document.createElement('div');
    layerEl.id = LAYER_ID;
    layerEl.className = 'idiomquest-rewards-layer';
    layerEl.innerHTML = `
        <div class="idiomquest-rewards-top-row">
            <div class="idiomquest-coin-pill" id="idiomQuestRewardsCoinPill" aria-label="Coins">
                <img src="./assets/coin.webp" alt="" class="idiomquest-coin-img" aria-hidden="true">
                <span class="idiomquest-coin-value" id="idiomQuestRewardsCoinCount">0</span>
            </div>

            <button type="button" class="idiomquest-close-btn" id="idiomQuestCloseRewardsBtn" aria-label="Close Challenges">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <line x1="6" y1="6" x2="18" y2="18"/>
                    <line x1="18" y1="6" x2="6" y2="18"/>
                </svg>
            </button>
        </div>

        <div class="idiomquest-rewards-heading">CHALLENGES</div>

        <div class="idiomquest-rewards-scroll" id="idiomQuestRewardsList"></div>

        <div class="idiomquest-rewards-summary-wrap" id="idiomQuestRewardsSummary"></div>
    `;

    // Insert before the Store layer if present so DOM order remains identical
    const storeLayer = document.getElementById('idiomQuestStoreLayer');
    if (storeLayer && storeLayer.parentNode === containerEl) {
        containerEl.insertBefore(layerEl, storeLayer);
    } else {
        containerEl.appendChild(layerEl);
    }

    const closeBtn = layerEl.querySelector('#idiomQuestCloseRewardsBtn');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            if (typeof config.onClose === 'function') {
                config.onClose();
            } else {
                hideRewards();
            }
        });
    }

    return layerEl;
}

function ensureInitialized() {
    if (isInitialized) return;
    injectRewardsStyles();
    buildRewardsLayer();
    isInitialized = true;
}

/* RENDERING */
export function renderRewards() {
    ensureInitialized();
    const state = getGameState();
    if (!state || !state.rewards) return;

    syncDailyPlayState(state);

    const listEl = document.getElementById('idiomQuestRewardsList');
    const summaryEl = document.getElementById('idiomQuestRewardsSummary');
    if (!listEl || !summaryEl) return;

    listEl.innerHTML = '';

    const r = state.rewards;
    const cards = [
        { key: 'dailyPlay', item: r.dailyPlay },
        { key: 'freeCoins', item: r.freeCoins },
        { key: 'fiveLevelSprint', item: r.fiveLevelSprint },
        { key: 'pureWitStreak', item: r.pureWitStreak },
        { key: 'categoryMaster', item: r.categoryMaster }
    ];

    cards.forEach(({ key, item }) => {
        const card = document.createElement('div');
        card.className = 'idiomquest-reward-card';
        card.dataset.rewardId = item.id;

        const iconWrap = document.createElement('span');
        iconWrap.className = 'idiomquest-reward-icon-wrap';
        iconWrap.innerHTML = `<img src="${item.imageSrc}" alt="${item.title}" loading="lazy">`;
        const imgEl = iconWrap.querySelector('img');
        if (imgEl) {
            imgEl.addEventListener('error', () => {
                imgEl.style.display = 'none';
            }, { once: true });
        }

        const divider = document.createElement('span');
        divider.className = 'idiomquest-reward-divider';
        divider.setAttribute('aria-hidden', 'true');

        const meta = document.createElement('div');
        meta.className = 'idiomquest-reward-meta';

        const titleEl = document.createElement('div');
        titleEl.className = 'idiomquest-reward-title';
        titleEl.textContent = item.title;
        meta.appendChild(titleEl);

        const subEl = document.createElement('div');
        subEl.className = 'idiomquest-reward-sub';
        subEl.textContent = item.id === 'daily-play' && item.claimed
            ? 'Come back tomorrow'
            : item.subtitle;
        meta.appendChild(subEl);

        if (!item.isAd) {
            const { percent, counterText } = getRewardCardProgressInfo(item);
            const progressRow = document.createElement('div');
            progressRow.className = 'idiomquest-reward-progress-row';

            const track = document.createElement('div');
            track.className = 'idiomquest-reward-mini-track';

            const fill = document.createElement('div');
            fill.className = 'idiomquest-reward-mini-fill' + (percent >= 100 ? ' is-complete' : '');
            fill.style.width = `${percent}%`;

            track.appendChild(fill);

            const countSpan = document.createElement('span');
            countSpan.className = 'idiomquest-reward-progress-label';
            if (item.id === 'daily-play') {
                countSpan.id = 'idiomQuestDailyPlayProgressLabel';
            }
            countSpan.textContent = counterText;

            progressRow.appendChild(track);
            progressRow.appendChild(countSpan);
            meta.appendChild(progressRow);
        }

        const actionBtn = document.createElement('button');
        actionBtn.type = 'button';

        if (item.isAd) {
            actionBtn.className = 'idiomquest-reward-action-btn is-active';
            actionBtn.setAttribute('aria-label', `Watch video for +${item.rewardCoins} coins`);
            actionBtn.innerHTML = `
                <span class="idiomquest-reward-action-top">WATCH</span>
                <span class="idiomquest-reward-action-bottom">+${item.rewardCoins} coins</span>
            `;
        } else {
            const { isComplete } = getRewardCardProgressInfo(item);
            if (item.claimed) {
                actionBtn.className = 'idiomquest-reward-action-btn is-claimed';
                actionBtn.disabled = true;
                actionBtn.setAttribute('aria-label', `${item.title} claimed`);
                actionBtn.innerHTML = `
                    <span class="idiomquest-reward-action-bottom">CLAIMED</span>
                `;
            } else if (isComplete) {
                actionBtn.className = 'idiomquest-reward-action-btn is-active';
                actionBtn.setAttribute('aria-label', `Claim ${item.rewardCoins} coins for ${item.title}`);
                actionBtn.innerHTML = `
                    <span class="idiomquest-reward-action-top">CLAIM</span>
                    <span class="idiomquest-reward-action-bottom">${item.rewardCoins} coins</span>
                `;
            } else {
                actionBtn.className = 'idiomquest-reward-action-btn is-locked';
                actionBtn.disabled = true;
                actionBtn.setAttribute('aria-label', `${item.title} reward ${item.rewardCoins} coins`);
                actionBtn.innerHTML = `
                    <span class="idiomquest-reward-action-bottom">${item.rewardCoins} coins</span>
                `;
            }
        }

        actionBtn.addEventListener('click', () => handleRewardClaim(key));

        card.appendChild(iconWrap);
        card.appendChild(divider);
        card.appendChild(meta);
        card.appendChild(actionBtn);
        listEl.appendChild(card);
    });

    const completedCount = getCompletedCategoryChallengesCount(state);
    const canClaimAll = completedCount >= 3 && !r.allChallengesClaimed;

    const segmentsHtml = Array.from({ length: 3 }, (_, index) => {
        const filled = index < completedCount;
        return `<span class="idiomquest-all-challenges-seg${filled ? ' is-filled' : ''}"></span>`;
    }).join('');

    const rightActionHtml = r.allChallengesClaimed
        ? `<span class="idiomquest-all-challenges-badge is-claimed">CLAIMED</span>`
        : canClaimAll
            ? `<button type="button" class="idiomquest-all-challenges-claim-btn" id="idiomQuestClaimAllChallengesBtn">CLAIM</button>`
            : `<span class="idiomquest-all-challenges-count">${completedCount}/3</span>`;

    summaryEl.innerHTML = `
        <div class="idiomquest-all-challenges-card">
            <span class="idiomquest-all-challenges-trophy">
                <img src="./assets/trophy-plant.webp" alt="" aria-hidden="true">
            </span>
            <div class="idiomquest-all-challenges-body">
                <div class="idiomquest-all-challenges-top">
                    <span class="idiomquest-all-challenges-title">Complete all challenges</span>
                    ${rightActionHtml}
                </div>
                <div class="idiomquest-all-challenges-segments" aria-hidden="true">
                    ${segmentsHtml}
                </div>
                <div class="idiomquest-all-challenges-rewards">
                    <span class="idiomquest-all-challenges-reward-item">
                        <img src="./assets/coin.webp" alt="" aria-hidden="true">
                        <span>${IDIOM_QUEST_ALL_CHALLENGES_REWARD.coins}</span>
                    </span>
                    <span class="idiomquest-all-challenges-sep" aria-hidden="true">|</span>
                    <span class="idiomquest-all-challenges-reward-item">
                        <img src="./assets/hint.webp" alt="" class="idiomquest-rewards-tool-icon" aria-hidden="true">
                        <span>${IDIOM_QUEST_ALL_CHALLENGES_REWARD.hints}</span>
                    </span>
                    <span class="idiomquest-all-challenges-sep" aria-hidden="true">|</span>
                    <span class="idiomquest-all-challenges-reward-item">
                        <img src="./assets/reveals.webp" alt="" class="idiomquest-rewards-tool-icon" aria-hidden="true">
                        <span>${IDIOM_QUEST_ALL_CHALLENGES_REWARD.reveals}</span>
                    </span>
                </div>
            </div>
        </div>
    `;

    const claimAllBtn = document.getElementById('idiomQuestClaimAllChallengesBtn');
    if (claimAllBtn) {
        claimAllBtn.addEventListener('click', handleAllChallengesClaim);
    }
}

/* PUBLIC API */
export function initRewards({
    getState,
    getCategoryMeta,
    onCoinsChange,
    onSave,
    onClose
} = {}) {
    ensureInitialized();
    config = {
        getState: getState || null,
        getCategoryMeta: getCategoryMeta || null,
        onCoinsChange: onCoinsChange || null,
        onSave: onSave || null,
        onClose: onClose || null
    };
}

export function showRewards() {
    ensureInitialized();
    const layerEl = document.getElementById(LAYER_ID);
    const listEl = document.getElementById('idiomQuestRewardsList');

    renderRewards();
    if (listEl) listEl.scrollTop = 0;
    if (layerEl) layerEl.classList.add('is-active');
    startDailyCountdownTimer();
}

export function hideRewards() {
    stopDailyCountdownTimer();
    const layerEl = document.getElementById(LAYER_ID);
    if (layerEl) layerEl.classList.remove('is-active');
}
