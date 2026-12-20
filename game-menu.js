const IDIOM_QUEST_STORAGE_KEY = 'idiomquest_save_v1';
const IDIOM_QUEST_LEVELS_URL = './level.json';
const IDIOM_QUEST_HINT_COST = 100;
const IDIOM_QUEST_REVEAL_COST = 200;
const IDIOM_QUEST_WHEEL_SPIN_COST = 50;

/* ============================================================================
   PRIZE WHEEL CONFIGURATION (8 SECTIONS x 45° = 360°, SUM OF WEIGHTS = 100%)
   Section 0 starts centred directly underneath the top red pointer (0°),
   proceeding clockwise every 45° to match the visual design layout.
   ============================================================================ */
const IDIOM_QUEST_WHEEL_SECTIONS = [
    {
        index: 0,
        id: 'coins-50',
        label: '50 Coins',
        displayValue: '50',
        isTextLabel: false,
        type: 'coins',
        amount: 50,
        probability: 20,
        rangeMin: 0,
        rangeMax: 20,
        centerAngleDeg: 0,
        gradient: 'radial-gradient(circle at 50% 28%, #fff44f 0%, #ffd000 68%, #e5a800 100%)',
        iconType: 'coin',
        iconSrc: './assets/coin.webp',
        fallbackIconSrc: 'prj/assets/coin.webp'
    },
    {
        index: 1,
        id: 'hint-1',
        label: '1 Hint',
        displayValue: '1',
        isTextLabel: false,
        type: 'hint',
        amount: 1,
        probability: 15,
        rangeMin: 20,
        rangeMax: 35,
        centerAngleDeg: 45,
        gradient: 'radial-gradient(circle at 50% 28%, #38b6ff 0%, #0b84f3 68%, #065ec4 100%)',
        iconType: 'hint',
        iconSrc: './assets/hint.webp',
        fallbackIconSrc: 'prj/assets/hint.webp'
    },
    {
        index: 2,
        id: 'coins-10',
        label: '10 Coins',
        displayValue: '10',
        isTextLabel: false,
        type: 'coins',
        amount: 10,
        probability: 25,
        rangeMin: 35,
        rangeMax: 60,
        centerAngleDeg: 90,
        gradient: 'radial-gradient(circle at 50% 28%, #8cf227 0%, #4ec900 68%, #339900 100%)',
        iconType: 'coin',
        iconSrc: './assets/coin.webp',
        fallbackIconSrc: 'prj/assets/coin.webp'
    },
    {
        index: 3,
        id: 'free-spin',
        label: 'Free Spin',
        displayValue: 'Free Spin',
        isTextLabel: true,
        type: 'free-spin',
        amount: 1,
        probability: 5,
        rangeMin: 60,
        rangeMax: 65,
        centerAngleDeg: 135,
        gradient: 'radial-gradient(circle at 50% 28%, #c77dff 0%, #9b30ff 68%, #6f14cc 100%)',
        iconType: 'free-spin'
    },
    {
        index: 4,
        id: 'coins-100',
        label: '100 Coins',
        displayValue: '100',
        isTextLabel: false,
        type: 'coins',
        amount: 100,
        probability: 15,
        rangeMin: 65,
        rangeMax: 80,
        centerAngleDeg: 180,
        gradient: 'radial-gradient(circle at 50% 28%, #4df7ff 0%, #00c8e8 68%, #0095b6 100%)',
        iconType: 'coin',
        iconSrc: './assets/coin.webp',
        fallbackIconSrc: 'prj/assets/coin.webp'
    },
    {
        index: 5,
        id: 'no-reward',
        label: 'No Reward',
        displayValue: 'No Reward',
        isTextLabel: true,
        type: 'none',
        amount: 0,
        probability: 10,
        rangeMin: 80,
        rangeMax: 90,
        centerAngleDeg: 225,
        gradient: 'radial-gradient(circle at 50% 28%, #ff5c5c 0%, #e61e1e 68%, #b30c0c 100%)',
        iconType: 'no-reward'
    },
    {
        index: 6,
        id: 'reveal-1',
        label: '1 Reveal',
        displayValue: '1',
        isTextLabel: false,
        type: 'reveal',
        amount: 1,
        probability: 5,
        rangeMin: 90,
        rangeMax: 95,
        centerAngleDeg: 270,
        gradient: 'radial-gradient(circle at 50% 28%, #b983ff 0%, #8a4fff 68%, #6228cc 100%)',
        iconType: 'reveal',
        iconSrc: './assets/reveals.webp',
        fallbackIconSrc: 'prj/assets/reveals.webp'
    },
    {
        index: 7,
        id: 'coins-200',
        label: '200 Coins',
        displayValue: '200',
        isTextLabel: false,
        type: 'coins',
        amount: 200,
        probability: 5,
        rangeMin: 95,
        rangeMax: 100,
        centerAngleDeg: 315,
        gradient: 'radial-gradient(circle at 50% 28%, #2ef2d8 0%, #00bfa5 68%, #00897b 100%)',
        iconType: 'coin',
        iconSrc: './assets/coin.webp',
        fallbackIconSrc: 'prj/assets/coin.webp'
    }
];

const IDIOM_QUEST_DEG_TO_RAD = Math.PI / 180;
const IDIOM_QUEST_RAD_TO_DEG = 180 / Math.PI;

const idiomQuestWheelPhysicsState = {
    isSpinning: false,
    currentAngleDeg: 0,
    rafId: null,
    activeSpinToken: 0,
    rewardCreditedForToken: 0
};

const idiomQuestCategories = [
    {
        id: 'animals',
        title: 'Animals',
        levelsLabel: 'Levels 0 - 25',
        startLevel: 1,
        unlocked: true,
        expanded: true,
        iconType: 'paw',
        imageSrc: './assets/animals.webp'
    },
    {
        id: 'food-and-drink',
        title: 'Food & Drink',
        levelsLabel: 'Levels 26 - 50',
        startLevel: 26,
        unlocked: false,
        expanded: false,
        iconType: 'food',
        imageSrc: './assets/food-drinks.webp'
    },
    {
        id: 'body-and-health',
        title: 'Body & Health',
        levelsLabel: 'Levels 51 - 75',
        startLevel: 51,
        unlocked: false,
        expanded: false,
        iconType: 'heart'
    },
    {
        id: 'weather-and-nature',
        title: 'Weather & Nature',
        levelsLabel: 'Levels 76 - 100',
        startLevel: 76,
        unlocked: false,
        expanded: false,
        iconType: 'tree'
    },
    {
        id: 'money-and-business',
        title: 'Money & Business',
        levelsLabel: 'Levels 101 - 125',
        startLevel: 101,
        unlocked: false,
        expanded: false,
        iconType: 'coins'
    },
    {
        id: 'time-and-speed',
        title: 'Time & Speed',
        levelsLabel: 'Levels 126 - 150',
        startLevel: 126,
        unlocked: false,
        expanded: false,
        iconType: 'clock'
    },
    {
        id: 'sports-and-games',
        title: 'Sports & Games',
        levelsLabel: 'Levels 151 - 175',
        startLevel: 151,
        unlocked: false,
        expanded: false,
        iconType: 'trophy'
    },
    {
        id: 'travel-nautical-and-movement',
        title: 'Travel, Nautical & Movement',
        levelsLabel: 'Levels 176 - 200',
        startLevel: 176,
        unlocked: false,
        expanded: false,
        iconType: 'compass'
    },
    {
        id: 'emotions-mood-and-personality',
        title: 'Emotions, Mood & Personality',
        levelsLabel: 'Levels 201 - 225',
        startLevel: 201,
        unlocked: false,
        expanded: false,
        iconType: 'smile'
    },
    {
        id: 'communication-secrets-and-honesty',
        title: 'Communication, Secrets & Honesty',
        levelsLabel: 'Levels 226 - 250',
        startLevel: 226,
        unlocked: false,
        expanded: false,
        iconType: 'chat'
    },
    {
        id: 'colors',
        title: 'Colors',
        levelsLabel: 'Levels 251 - 275',
        startLevel: 251,
        unlocked: false,
        expanded: false,
        iconType: 'palette'
    },
    {
        id: 'effort-difficulty-and-problem-solving',
        title: 'Effort, Difficulty & Problem-Solving',
        levelsLabel: 'Levels 276 - 300',
        startLevel: 276,
        unlocked: false,
        expanded: false,
        iconType: 'puzzle'
    },
    {
        id: 'knowledge-intelligence-and-sanity',
        title: 'Knowledge, Intelligence & Sanity',
        levelsLabel: 'Levels 301 - 325',
        startLevel: 301,
        unlocked: false,
        expanded: false,
        iconType: 'brain'
    },
    {
        id: 'clothing-and-household-objects',
        title: 'Clothing & Household objects',
        levelsLabel: 'Levels 326 - 350',
        startLevel: 326,
        unlocked: false,
        expanded: false,
        iconType: 'home'
    },
    {
        id: 'luck-risk-and-danger',
        title: 'Luck, Risk & Danger',
        levelsLabel: 'Levels 351 - 375',
        startLevel: 351,
        unlocked: false,
        expanded: false,
        iconType: 'shield'
    }
];

const idiomQuestStoreSections = [
    {
        section: 'Coins',
        items: [
            {
                id: 'small-pack',
                type: 'coin',
                title: 'Small Pack',
                subtitle: '500 coins',
                coins: 500,
                price: 'R19.99',
                iconType: 'coin',
                imageSrc: './assets/small.webp'
            },
            {
                id: 'bronze-pack',
                type: 'coin',
                title: 'Bronze Pack',
                subtitle: '1,500 coins',
                coins: 1500,
                price: 'R49.99',
                iconType: 'coin',
                imageSrc: './assets/bronze.webp'
            },
            {
                id: 'silver-pack',
                type: 'coin',
                title: 'Silver Pack',
                subtitle: '4,000 coins',
                coins: 4000,
                price: 'R99.99',
                iconType: 'coin',
                imageSrc: './assets/silver.webp'
            },
            {
                id: 'gold-pack',
                type: 'coin',
                title: 'Gold Pack',
                subtitle: '9,000 coins',
                coins: 9000,
                price: 'R199.99',
                iconType: 'coin',
                imageSrc: './assets/gold.webp'
            },
            {
                id: 'platinum-pack',
                type: 'coin',
                title: 'Platinum Pack',
                subtitle: '23,000 coins',
                coins: 23000,
                price: 'R499.99',
                iconType: 'coin',
                imageSrc: './assets/platinum.webp'
            },
            {
                id: 'diamond-pack',
                type: 'coin',
                title: 'Diamond Pack',
                subtitle: '45,000 coins',
                coins: 45000,
                price: 'R899.99',
                iconType: 'diamond',
                imageSrc: './assets/diamond.webp'
            }
        ]
    },
    {
        section: 'Passes',
        items: [
            {
                id: 'weekly-pass',
                type: 'pass',
                title: 'Weekly Pass',
                price: 'R49.99',
                iconType: 'pass-week',
                perks: [
                    'No ads',
                    '200 coins daily',
                    '2 hints daily',
                    '1 reveal daily'
                ],
                totals: [
                    '1,400 Coins',
                    '14 Hints',
                    '7 Reveals'
                ]
            },
            {
                id: 'monthly-pass',
                type: 'pass',
                title: 'Monthly Pass',
                price: 'R149.99',
                iconType: 'pass-month',
                perks: [
                    'No ads',
                    '300 coins daily',
                    '2 hints daily',
                    '2 reveals daily'
                ],
                totals: [
                    '9,000 Coins',
                    '60 Hints',
                    '60 Reveals'
                ]
            },
            {
                id: 'yearly-pass',
                type: 'pass',
                title: 'Yearly Pass',
                price: 'R699.99',
                iconType: 'pass-year',
                perks: [
                    'No ads',
                    '500 coins daily',
                    '3 hints daily',
                    '3 reveals daily'
                ],
                totals: [
                    '182,500 Coins',
                    '1,095 Hints',
                    '1,095 Reveals'
                ]
            },
            {
                id: 'forever-pass',
                type: 'pass',
                title: 'Forever Pass',
                price: 'R1,499.99',
                iconType: 'pass-forever',
                perks: [
                    'No ads forever',
                    '500 coins daily forever',
                    '3 hints daily forever',
                    '3 reveals daily forever'
                ],
                totals: [
                    'Unlimited Coins',
                    'Unlimited Hints',
                    'Unlimited Reveals'
                ]
            }
        ]
    },
    {
        section: 'Ads',
        items: [
            {
                id: 'remove-ads-permanently',
                type: 'ads',
                title: 'Remove Ads Permanently',
                subtitle: 'No forced ads forever',
                price: 'R129.99',
                iconType: 'no-ads',
                imageSrc: './assets/no-ads.webp'
            }
        ]
    }
];

const IDIOM_QUEST_ALL_CHALLENGES_REWARD = {
    coins: 50,
    hints: 2,
    reveals: 1
};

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

function getCategoryIdForLevelId(levelId) {
    const numId = Math.max(1, Number(levelId) || 1);
    for (let i = idiomQuestCategories.length - 1; i >= 0; i -= 1) {
        if (numId >= idiomQuestCategories[i].startLevel) {
            return idiomQuestCategories[i].id;
        }
    }
    return idiomQuestCategories[0].id;
}

const idiomQuestDefaultRewards = {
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

const idiomQuestDefaultState = {
    coins: 1200,
    hints: 0,
    reveals: 0,
    freeSpins: 1,
    completedLevels: [],
    currentLevelId: 1,
    musicEnabled: true,
    soundEnabled: true,
    language: 'English',
    rewards: {
        activeCategoryId: idiomQuestDefaultRewards.activeCategoryId,
        dailyPlay: { ...idiomQuestDefaultRewards.dailyPlay },
        freeCoins: { ...idiomQuestDefaultRewards.freeCoins },
        fiveLevelSprint: { ...idiomQuestDefaultRewards.fiveLevelSprint },
        pureWitStreak: { ...idiomQuestDefaultRewards.pureWitStreak },
        categoryMaster: { ...idiomQuestDefaultRewards.categoryMaster },
        allChallengesClaimed: idiomQuestDefaultRewards.allChallengesClaimed
    }
};

function createFreshIdiomQuestState() {
    return {
        coins: idiomQuestDefaultState.coins,
        hints: idiomQuestDefaultState.hints,
        reveals: idiomQuestDefaultState.reveals,
        freeSpins: idiomQuestDefaultState.freeSpins,
        completedLevels: [],
        currentLevelId: 1,
        musicEnabled: idiomQuestDefaultState.musicEnabled,
        soundEnabled: idiomQuestDefaultState.soundEnabled,
        language: idiomQuestDefaultState.language,
        rewards: {
            activeCategoryId: idiomQuestDefaultRewards.activeCategoryId,
            dailyPlay: { ...idiomQuestDefaultRewards.dailyPlay },
            freeCoins: { ...idiomQuestDefaultRewards.freeCoins },
            fiveLevelSprint: { ...idiomQuestDefaultRewards.fiveLevelSprint },
            pureWitStreak: { ...idiomQuestDefaultRewards.pureWitStreak },
            categoryMaster: { ...idiomQuestDefaultRewards.categoryMaster },
            allChallengesClaimed: idiomQuestDefaultRewards.allChallengesClaimed
        }
    };
}

let idiomQuestPreviousScreen = 'home';
let idiomQuestLevelsList = [];
let idiomQuestActiveLevelData = null;
let idiomQuestLastCompletedInfo = null;
let idiomQuestDailyCountdownIntervalId = null;

/* GAMEPLAY STATE (STRICTLY DRIVEN BY level.json) */
let idiomQuestGameplayState = {
    words: [],
    groupRefs: [],
    boxRefs: [],
    entries: [],
    hintedBoxes: [],
    solvedGroups: [],
    activeGroupIndex: 0,
    activeLetterIndex: 0,
    usedAssistOnCurrentLevel: false,
    isCheckingWrong: false,
    isLevelComplete: false,
    isRevealSelecting: false,
    wrongTimerId: null,
    completeTimerId: null
};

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

function getStrictSequentialNextLevelId(completedList) {
    const completedSet = new Set(Array.isArray(completedList) ? completedList : []);
    let levelId = 1;
    while (completedSet.has(levelId)) {
        levelId += 1;
    }
    return levelId;
}

function loadIdiomQuestState() {
    try {
        const raw = localStorage.getItem(IDIOM_QUEST_STORAGE_KEY);
        if (!raw) {
            return createFreshIdiomQuestState();
        }

        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') {
            throw new Error('Invalid saved state format');
        }
        const savedRewards = parsed.rewards && typeof parsed.rewards === 'object' ? parsed.rewards : {};
        const completedLevels = Array.isArray(parsed.completedLevels)
            ? Array.from(new Set(parsed.completedLevels.map((n) => Number(n)).filter((n) => Number.isInteger(n) && n > 0)))
            : [];
        const currentLevelId = getStrictSequentialNextLevelId(completedLevels);

        return {
            coins: typeof parsed.coins === 'number' ? parsed.coins : idiomQuestDefaultState.coins,
            hints: typeof parsed.hints === 'number' ? parsed.hints : idiomQuestDefaultState.hints,
            reveals: typeof parsed.reveals === 'number' ? parsed.reveals : idiomQuestDefaultState.reveals,
            freeSpins: typeof parsed.freeSpins === 'number' ? Math.max(0, parsed.freeSpins) : idiomQuestDefaultState.freeSpins,
            completedLevels,
            currentLevelId,
            musicEnabled: typeof parsed.musicEnabled === 'boolean' ? parsed.musicEnabled : idiomQuestDefaultState.musicEnabled,
            soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : idiomQuestDefaultState.soundEnabled,
            language: typeof parsed.language === 'string' && parsed.language.trim()
                ? parsed.language
                : idiomQuestDefaultState.language,
            rewards: {
                activeCategoryId: typeof savedRewards.activeCategoryId === 'string' && savedRewards.activeCategoryId
                    ? savedRewards.activeCategoryId
                    : getCategoryIdForLevelId(currentLevelId),
                dailyPlay: mergeRewardChallenge(savedRewards.dailyPlay, idiomQuestDefaultRewards.dailyPlay),
                freeCoins: { ...idiomQuestDefaultRewards.freeCoins },
                fiveLevelSprint: mergeRewardChallenge(savedRewards.fiveLevelSprint, idiomQuestDefaultRewards.fiveLevelSprint),
                pureWitStreak: mergeRewardChallenge(savedRewards.pureWitStreak, idiomQuestDefaultRewards.pureWitStreak),
                categoryMaster: mergeRewardChallenge(savedRewards.categoryMaster, idiomQuestDefaultRewards.categoryMaster),
                allChallengesClaimed: typeof savedRewards.allChallengesClaimed === 'boolean'
                    ? savedRewards.allChallengesClaimed
                    : idiomQuestDefaultRewards.allChallengesClaimed
            }
        };
    } catch (error) {
        console.error('idiomQuest: Could not load saved game state.', error);
        return createFreshIdiomQuestState();
    }
}

const idiomQuestState = loadIdiomQuestState();

function getStrictCurrentLevelId() {
    const strictId = getStrictSequentialNextLevelId(idiomQuestState.completedLevels);
    if (idiomQuestLevelsList.length > 0) {
        const maxLevelId = idiomQuestLevelsList.reduce(
            (max, lvl) => Math.max(max, Number(lvl.id) || 1),
            1
        );
        const clampedId = Math.min(strictId, maxLevelId);
        idiomQuestState.currentLevelId = clampedId;
        return clampedId;
    }
    idiomQuestState.currentLevelId = strictId;
    return strictId;
}

function saveIdiomQuestState() {
    try {
        localStorage.setItem(IDIOM_QUEST_STORAGE_KEY, JSON.stringify({
            coins: idiomQuestState.coins,
            hints: idiomQuestState.hints,
            reveals: idiomQuestState.reveals,
            freeSpins: idiomQuestState.freeSpins,
            completedLevels: idiomQuestState.completedLevels,
            currentLevelId: idiomQuestState.currentLevelId,
            musicEnabled: idiomQuestState.musicEnabled,
            soundEnabled: idiomQuestState.soundEnabled,
            language: idiomQuestState.language,
            rewards: {
                activeCategoryId: idiomQuestState.rewards.activeCategoryId,
                dailyPlay: {
                    current: idiomQuestState.rewards.dailyPlay.current,
                    target: idiomQuestState.rewards.dailyPlay.target,
                    claimedDateKey: idiomQuestState.rewards.dailyPlay.claimedDateKey,
                    claimed: idiomQuestState.rewards.dailyPlay.claimed
                },
                fiveLevelSprint: {
                    current: idiomQuestState.rewards.fiveLevelSprint.current,
                    target: idiomQuestState.rewards.fiveLevelSprint.target,
                    claimed: idiomQuestState.rewards.fiveLevelSprint.claimed
                },
                pureWitStreak: {
                    current: idiomQuestState.rewards.pureWitStreak.current,
                    target: idiomQuestState.rewards.pureWitStreak.target,
                    claimed: idiomQuestState.rewards.pureWitStreak.claimed
                },
                categoryMaster: {
                    current: idiomQuestState.rewards.categoryMaster.current,
                    target: idiomQuestState.rewards.categoryMaster.target,
                    claimed: idiomQuestState.rewards.categoryMaster.claimed
                },
                allChallengesClaimed: idiomQuestState.rewards.allChallengesClaimed
            }
        }));
    } catch (error) {
        console.error('idiomQuest: Could not save game state.', error);
    }
}

/* COMPLETE ACCOUNT RESET (BRAND-NEW USER STATE) */
function resetIdiomQuestAccountCompletely() {
    if (idiomQuestGameplayState.wrongTimerId) {
        clearTimeout(idiomQuestGameplayState.wrongTimerId);
    }
    if (idiomQuestGameplayState.completeTimerId) {
        clearTimeout(idiomQuestGameplayState.completeTimerId);
    }
    stopDailyCountdownTimer();
    stopPrizeWheelAnimation();

    try {
        localStorage.removeItem(IDIOM_QUEST_STORAGE_KEY);
    } catch (error) {
        console.error('idiomQuest: Could not clear saved account storage.', error);
    }

    const freshState = createFreshIdiomQuestState();
    idiomQuestState.coins = freshState.coins;
    idiomQuestState.hints = freshState.hints;
    idiomQuestState.reveals = freshState.reveals;
    idiomQuestState.freeSpins = freshState.freeSpins;
    idiomQuestState.completedLevels = [];
    idiomQuestState.currentLevelId = 1;
    idiomQuestState.musicEnabled = freshState.musicEnabled;
    idiomQuestState.soundEnabled = freshState.soundEnabled;
    idiomQuestState.language = freshState.language;
    idiomQuestState.rewards = freshState.rewards;

    idiomQuestPreviousScreen = 'home';
    idiomQuestLastCompletedInfo = null;

    idiomQuestCategories.forEach((category, idx) => {
        category.unlocked = idx === 0;
        category.expanded = idx === 0;
    });

    if (idiomQuestLevelsList.length > 0) {
        idiomQuestActiveLevelData = getLevelById(1) || idiomQuestLevelsList[0];
    } else {
        idiomQuestActiveLevelData = null;
    }

    syncDailyPlayState();
    updateIdiomQuestCoins();
    updatePrizeWheelControlsUi();
    syncIdiomQuestAudioUi();
    renderIdiomQuestProgressList();
    renderIdiomQuestRewardsList();
    renderIdiomQuestStoreList();
    renderActiveGameplayLevel();
}

/* ============================================================================
   PRIZE WHEEL:
   A. WEIGHTED RANDOM SELECTION
   B. EXACT MATHEMATICAL STOPPING ANGLE CALCULATION
   C. CONSTANT-DECELERATION ROTATIONAL PHYSICS ENGINE
   ============================================================================ */

function getPrizeWheelSpecialIconSvg(iconType) {
    if (iconType === 'free-spin') {
        return `
            <svg class="idiomquest-wheel-prize-svg" viewBox="0 0 64 64" aria-hidden="true">
                <defs>
                    <linearGradient id="iqFreeSpinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="#ffffff"/>
                        <stop offset="100%" stop-color="#cde9ff"/>
                    </linearGradient>
                </defs>
                <g stroke="#182334" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
                    <path d="M17 28a15 15 0 0 1 25.5-10.6L46 14v13H33l4.2-4.2A8.5 8.5 0 0 0 23.5 28h-6.5Z" fill="url(#iqFreeSpinGrad)"/>
                    <path d="M47 36a15 15 0 0 1-25.5 10.6L18 50V37h13l-4.2 4.2A8.5 8.5 0 0 0 40.5 36H47Z" fill="url(#iqFreeSpinGrad)"/>
                </g>
            </svg>
        `;
    }

    return `
        <svg class="idiomquest-wheel-prize-svg" viewBox="0 0 64 64" aria-hidden="true">
            <defs>
                <linearGradient id="iqNoRewardGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#ffffff"/>
                    <stop offset="100%" stop-color="#e2e8f0"/>
                </linearGradient>
            </defs>
            <path d="M19 14.5 32 27.5l13-13a3.2 3.2 0 0 1 4.5 4.5L36.5 32l13 13a3.2 3.2 0 0 1-4.5 4.5L32 36.5l-13 13a3.2 3.2 0 0 1-4.5-4.5l13-13-13-13a3.2 3.2 0 0 1 4.5-4.5Z"
                fill="url(#iqNoRewardGrad)"
                stroke="#182334"
                stroke-width="4"
                stroke-linejoin="round"/>
        </svg>
    `;
}

function renderPrizeWheelSections() {
    const rotorEl = document.getElementById('idiomQuestWheelRotor');
    if (!rotorEl) return;

    rotorEl.innerHTML = '';

    IDIOM_QUEST_WHEEL_SECTIONS.forEach((section) => {
        const wedgeEl = document.createElement('div');
        wedgeEl.className = 'idiomquest-wheel-wedge';
        wedgeEl.dataset.sectionIndex = String(section.index);
        wedgeEl.dataset.prizeId = section.id;
        wedgeEl.style.background = section.gradient;
        wedgeEl.style.transform = `rotate(${section.centerAngleDeg}deg)`;

        const contentEl = document.createElement('div');
        contentEl.className = 'idiomquest-wheel-card-content';

        if (section.iconSrc) {
            const imgEl = document.createElement('img');
            imgEl.className = 'idiomquest-wheel-prize-icon';
            imgEl.src = section.iconSrc;
            imgEl.alt = '';
            imgEl.setAttribute('aria-hidden', 'true');
            if (section.fallbackIconSrc) {
                imgEl.addEventListener('error', () => {
                    if (!imgEl.dataset.fallbackApplied) {
                        imgEl.dataset.fallbackApplied = '1';
                        imgEl.src = section.fallbackIconSrc;
                    }
                }, { once: true });
            }
            contentEl.appendChild(imgEl);
        } else {
            contentEl.insertAdjacentHTML('beforeend', getPrizeWheelSpecialIconSvg(section.iconType));
        }

        const valueEl = document.createElement('span');
        valueEl.className = 'idiomquest-wheel-prize-value' + (section.isTextLabel ? ' idiomquest-wheel-prize-value--text' : '');
        valueEl.textContent = section.displayValue;
        contentEl.appendChild(valueEl);

        wedgeEl.appendChild(contentEl);
        rotorEl.appendChild(wedgeEl);
    });

    // Add crisp dark radial divider lines at the 8 wedge boundaries (22.5°, 67.5°, ..., 337.5°)
    for (let i = 0; i < IDIOM_QUEST_WHEEL_SECTIONS.length; i += 1) {
        const boundaryAngleDeg = i * 45 + 22.5;
        const spokeEl = document.createElement('div');
        spokeEl.className = 'idiomquest-wheel-spoke';
        spokeEl.setAttribute('aria-hidden', 'true');
        spokeEl.style.transform = `rotate(${boundaryAngleDeg}deg)`;
        rotorEl.appendChild(spokeEl);
    }

    rotorEl.style.transform = `rotate(${idiomQuestWheelPhysicsState.currentAngleDeg}deg)`;
}

/**
 * Generates an independent uniform random float R in [0, 100)
 * using crypto.getRandomValues when available (falling back to Math.random).
 */
function generateIndependentWheelRandomNumber() {
    if (window.crypto && typeof window.crypto.getRandomValues === 'function') {
        const array = new Uint32Array(1);
        window.crypto.getRandomValues(array);
        return (array[0] / 4294967296) * 100;
    }
    return Math.random() * 100;
}

/**
 * A. WEIGHTED RANDOM SELECTION
 * Selects a prize strictly from non-overlapping probability intervals:
 * [0, 20), [20, 35), [35, 60), [60, 65), [65, 80), [80, 90), [90, 95), [95, 100).
 * Completely memoryless: previous results never alter probabilities.
 */
function selectWeightedWheelPrize(randomValue) {
    const r = Math.min(Math.max(randomValue, 0), 99.999999999);
    for (let i = 0; i < IDIOM_QUEST_WHEEL_SECTIONS.length; i += 1) {
        const section = IDIOM_QUEST_WHEEL_SECTIONS[i];
        if (r >= section.rangeMin && r < section.rangeMax) {
            return section;
        }
    }
    return IDIOM_QUEST_WHEEL_SECTIONS[IDIOM_QUEST_WHEEL_SECTIONS.length - 1];
}

function normalizeDegrees360(deg) {
    return ((deg % 360) + 360) % 360;
}

/**
 * B. STOPPING ANGLE & KINEMATIC DISPLACEMENT CALCULATION
 * Each section i has centre angle phi_i = i * 45° inside the wheel rotor.
 * Because CSS rotate(theta) rotates clockwise and the fixed pointer is at 0° (top),
 * aligning section i with the top pointer requires:
 *   (phi_i + theta_final) mod 360° === 0°
 *   => theta_target = (360° - phi_i) mod 360°.
 */
function calculateWheelSpinKinematics(currentAngleDeg, selectedSection, fullRotations = 6, durationSec = 4.4) {
    const pointerAngleDeg = 0;
    const targetNormalizedDeg = normalizeDegrees360(pointerAngleDeg - selectedSection.centerAngleDeg);
    const currentNormalizedDeg = normalizeDegrees360(currentAngleDeg);

    const deltaToTargetDeg = normalizeDegrees360(targetNormalizedDeg - currentNormalizedDeg);
    const totalDisplacementDeg = fullRotations * 360 + deltaToTargetDeg;
    const finalAngleDeg = currentAngleDeg + totalDisplacementDeg;

    // Convert angular displacement to radians for constant-deceleration rotational kinematics
    const theta0Rad = currentAngleDeg * IDIOM_QUEST_DEG_TO_RAD;
    const deltaThetaRad = totalDisplacementDeg * IDIOM_QUEST_DEG_TO_RAD;
    const omega0RadPerSec = (2 * deltaThetaRad) / durationSec;
    const alphaRadPerSecSq = (2 * deltaThetaRad) / (durationSec * durationSec);

    return {
        theta0Rad,
        deltaThetaRad,
        omega0RadPerSec,
        alphaRadPerSecSq,
        durationSec,
        targetNormalizedDeg,
        finalAngleDeg
    };
}

function stopPrizeWheelAnimation() {
    if (idiomQuestWheelPhysicsState.rafId !== null) {
        cancelAnimationFrame(idiomQuestWheelPhysicsState.rafId);
        idiomQuestWheelPhysicsState.rafId = null;
    }
    idiomQuestWheelPhysicsState.isSpinning = false;
}

function updatePrizeWheelControlsUi() {
    const spinBtn = document.getElementById('idiomQuestWheelSpinBtn');
    const spinBtnLabel = document.getElementById('idiomQuestWheelSpinBtnLabel');
    const closeWheelBtn = document.getElementById('idiomQuestCloseWheelBtn');
    const homeSpinBadge = document.getElementById('idiomQuestWheelSpinBadge');

    const freeSpins = Math.max(0, Number(idiomQuestState.freeSpins) || 0);
    const hasFreeSpin = freeSpins > 0;
    const canAffordPaidSpin = idiomQuestState.coins >= IDIOM_QUEST_WHEEL_SPIN_COST;

    if (homeSpinBadge) {
        homeSpinBadge.textContent = String(freeSpins);
        homeSpinBadge.classList.toggle('is-hidden', freeSpins <= 0);
    }

    if (spinBtnLabel) {
        if (idiomQuestWheelPhysicsState.isSpinning) {
            spinBtnLabel.textContent = 'SPINNING...';
        } else if (hasFreeSpin) {
            spinBtnLabel.textContent = freeSpins > 1 ? `FREE SPIN (${freeSpins})` : 'FREE SPIN';
        } else {
            spinBtnLabel.textContent = `SPIN (${IDIOM_QUEST_WHEEL_SPIN_COST} COINS)`;
        }
    }

    if (spinBtn) {
        spinBtn.disabled = idiomQuestWheelPhysicsState.isSpinning || (!hasFreeSpin && !canAffordPaidSpin);
    }

    if (closeWheelBtn) {
        closeWheelBtn.disabled = idiomQuestWheelPhysicsState.isSpinning;
    }
}

/**
 * Credits the winning prize strictly once after the wheel has come to a complete stop.
 */
function deliverWheelPrizeOnce(spinToken, winningSection) {
    if (idiomQuestWheelPhysicsState.rewardCreditedForToken === spinToken) {
        return;
    }
    idiomQuestWheelPhysicsState.rewardCreditedForToken = spinToken;

    const resultPill = document.getElementById('idiomQuestWheelResultPill');

    if (winningSection.type === 'coins') {
        idiomQuestState.coins += winningSection.amount;
        if (resultPill) {
            resultPill.classList.add('is-winner');
            resultPill.textContent = `You won +${winningSection.amount} Coins!`;
        }
    } else if (winningSection.type === 'hint') {
        idiomQuestState.hints += winningSection.amount;
        if (resultPill) {
            resultPill.classList.add('is-winner');
            resultPill.textContent = `You won +${winningSection.amount} Hint! (Total: ${idiomQuestState.hints})`;
        }
    } else if (winningSection.type === 'reveal') {
        idiomQuestState.reveals += winningSection.amount;
        if (resultPill) {
            resultPill.classList.add('is-winner');
            resultPill.textContent = `You won +${winningSection.amount} Reveal! (Total: ${idiomQuestState.reveals})`;
        }
    } else if (winningSection.type === 'free-spin') {
        idiomQuestState.freeSpins = (Number(idiomQuestState.freeSpins) || 0) + 1;
        if (resultPill) {
            resultPill.classList.add('is-winner');
            resultPill.textContent = 'You won a Free Spin!';
        }
    } else {
        if (resultPill) {
            resultPill.classList.remove('is-winner');
            resultPill.textContent = 'No Reward — Spin again!';
        }
    }

    updateIdiomQuestCoins();
    saveIdiomQuestState();
    updatePrizeWheelControlsUi();
}

/**
 * Initiates a single spin:
 * 1. Validates lock & spin cost / free spin balance
 * 2. Generates fresh random number R in [0, 100)
 * 3. Selects winning section via weighted probability ranges
 * 4. Calculates exact mathematical stopping angle & kinematics
 * 5. Runs constant-deceleration physics animation via requestAnimationFrame
 * 6. Delivers reward strictly once upon full stop
 */
function handlePrizeWheelSpin() {
    if (idiomQuestWheelPhysicsState.isSpinning) return;

    const freeSpins = Math.max(0, Number(idiomQuestState.freeSpins) || 0);
    if (freeSpins > 0) {
        idiomQuestState.freeSpins = freeSpins - 1;
    } else if (idiomQuestState.coins >= IDIOM_QUEST_WHEEL_SPIN_COST) {
        idiomQuestState.coins -= IDIOM_QUEST_WHEEL_SPIN_COST;
    } else {
        return;
    }

    updateIdiomQuestCoins();
    saveIdiomQuestState();

    // 1. Fresh independent random number in [0, 100)
    const randomR = generateIndependentWheelRandomNumber();

    // 2. Weighted random prize selection BEFORE spinning starts
    const winningSection = selectWeightedWheelPrize(randomR);

    // 3. Exact mathematical stopping angle & constant-deceleration parameters
    const fullRotations = 6;
    const durationSec = 4.5;
    const kinematics = calculateWheelSpinKinematics(
        idiomQuestWheelPhysicsState.currentAngleDeg,
        winningSection,
        fullRotations,
        durationSec
    );

    const spinToken = idiomQuestWheelPhysicsState.activeSpinToken + 1;
    idiomQuestWheelPhysicsState.activeSpinToken = spinToken;
    idiomQuestWheelPhysicsState.isSpinning = true;

    const resultPill = document.getElementById('idiomQuestWheelResultPill');
    if (resultPill) {
        resultPill.classList.remove('is-winner');
        resultPill.textContent = 'Spinning...';
    }

    updatePrizeWheelControlsUi();

    const rotorEl = document.getElementById('idiomQuestWheelRotor');
    const startTimestamp = performance.now();

    function stepWheelPhysics(nowTimestamp) {
        if (idiomQuestWheelPhysicsState.activeSpinToken !== spinToken) return;

        const elapsedSec = Math.min((nowTimestamp - startTimestamp) / 1000, kinematics.durationSec);

        // Fundamental constant-deceleration rotational equation:
        // theta(t) = theta_0 + omega_0 * t - 0.5 * alpha * t^2
        const thetaRad = kinematics.theta0Rad
            + kinematics.omega0RadPerSec * elapsedSec
            - 0.5 * kinematics.alphaRadPerSecSq * elapsedSec * elapsedSec;

        const currentDeg = thetaRad * IDIOM_QUEST_RAD_TO_DEG;
        idiomQuestWheelPhysicsState.currentAngleDeg = currentDeg;

        if (rotorEl) {
            rotorEl.style.transform = `rotate(${currentDeg}deg)`;
        }

        if (elapsedSec < kinematics.durationSec) {
            idiomQuestWheelPhysicsState.rafId = requestAnimationFrame(stepWheelPhysics);
        } else {
            // Snap cleanly to the exact normalized target angle so accumulated rotations never drift
            const exactNormalizedAngle = kinematics.targetNormalizedDeg;
            idiomQuestWheelPhysicsState.currentAngleDeg = exactNormalizedAngle;
            idiomQuestWheelPhysicsState.rafId = null;
            idiomQuestWheelPhysicsState.isSpinning = false;

            if (rotorEl) {
                rotorEl.style.transform = `rotate(${exactNormalizedAngle}deg)`;
            }

            deliverWheelPrizeOnce(spinToken, winningSection);
        }
    }

    idiomQuestWheelPhysicsState.rafId = requestAnimationFrame(stepWheelPhysics);
}

/* SYNC DAILY PLAY & CATEGORY REWARD RESET */
function syncDailyPlayState() {
    const daily = idiomQuestState.rewards.dailyPlay;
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

function syncCategoryRewardsForCategory(categoryId) {
    const normalizedId = String(categoryId || 'animals').toLowerCase();
    const r = idiomQuestState.rewards;

    if (r.activeCategoryId !== normalizedId) {
        r.activeCategoryId = normalizedId;

        r.fiveLevelSprint.current = 0;
        r.fiveLevelSprint.claimed = false;

        r.pureWitStreak.current = 0;
        r.pureWitStreak.claimed = false;

        r.categoryMaster.current = 0;
        r.categoryMaster.claimed = false;

        r.allChallengesClaimed = false;
        saveIdiomQuestState();
    }
}

/* PORTRAIT ORIENTATION */
function lockIdiomQuestPortrait() {
    if (screen.orientation && typeof screen.orientation.lock === 'function') {
        screen.orientation.lock('portrait').catch(() => {
            // Orientation locking may not be supported by every browser.
        });
    }
}

/* COIN COUNTER */
function updateIdiomQuestCoins() {
    const coinEls = document.querySelectorAll('.idiomquest-coin-value');
    coinEls.forEach((coinEl) => {
        coinEl.textContent = String(idiomQuestState.coins);
    });
    updatePrizeWheelControlsUi();
}

/* SETTINGS UI SYNC */
function syncIdiomQuestAudioUi() {
    const musicBtn = document.getElementById('idiomQuestMusicBtn');
    const soundBtn = document.getElementById('idiomQuestSoundBtn');
    const langValueEl = document.getElementById('idiomQuestLanguageValue');

    if (musicBtn) {
        musicBtn.classList.toggle('is-on', idiomQuestState.musicEnabled);
        musicBtn.setAttribute('aria-pressed', String(idiomQuestState.musicEnabled));
    }

    if (soundBtn) {
        soundBtn.classList.toggle('is-on', idiomQuestState.soundEnabled);
        soundBtn.setAttribute('aria-pressed', String(idiomQuestState.soundEnabled));
    }

    if (langValueEl) {
        langValueEl.textContent = idiomQuestState.language;
    }
}

/* LEVEL DATA & TRAY BUILDER (STRICTLY FROM level.json) */
function shuffleArray(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = copy[i];
        copy[i] = copy[j];
        copy[j] = temp;
    }
    return copy;
}

function buildLevelTrayLetters(answerText, extraLetters) {
    const cleanedAnswer = String(answerText || '').toUpperCase().replace(/[^A-Z]/g, '');
    const uniqueAnswerLetters = Array.from(new Set(cleanedAnswer.split('')));
    const answerSet = new Set(uniqueAnswerLetters);

    const uniqueExtras = [];
    const seenExtras = new Set();
    const fallbackAlphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

    const candidateExtras = Array.isArray(extraLetters) && extraLetters.length > 0
        ? extraLetters
        : fallbackAlphabet;

    candidateExtras.forEach((ch) => {
        const upper = String(ch || '').toUpperCase();
        if (/^[A-Z]$/.test(upper) && !answerSet.has(upper) && !seenExtras.has(upper)) {
            seenExtras.add(upper);
            uniqueExtras.push(upper);
        }
    });

    const neededExtrasCount = Math.max(1, Math.round(uniqueAnswerLetters.length / 3));
    const chosenExtras = uniqueExtras.slice(0, neededExtrasCount);

    return shuffleArray([...uniqueAnswerLetters, ...chosenExtras]);
}

function getLevelById(levelId) {
    const numId = Number(levelId);
    return idiomQuestLevelsList.find((lvl) => Number(lvl.id) === numId) || null;
}

async function loadLevelsFromJson() {
    try {
        const response = await fetch(IDIOM_QUEST_LEVELS_URL, { cache: 'no-store' });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const payload = await response.json();
        const levelList = Array.isArray(payload.levels) ? payload.levels : [];
        if (levelList.length === 0) {
            throw new Error('No levels found in level.json');
        }
        idiomQuestLevelsList = levelList;
        const strictCurrentId = getStrictCurrentLevelId();
        idiomQuestActiveLevelData = getLevelById(strictCurrentId) || levelList[0];
        if (idiomQuestActiveLevelData) {
            const activeCat = idiomQuestActiveLevelData.category || getCategoryIdForLevelId(idiomQuestActiveLevelData.id);
            syncCategoryRewardsForCategory(activeCat);
        }
    } catch (error) {
        console.error('idiomQuest: Failed to load level.json.', error);
        idiomQuestLevelsList = [];
        idiomQuestActiveLevelData = null;
    }
}

function getBackspaceIconSvg() {
    return '<svg viewBox="0 0 36 28" aria-hidden="true"><path d="M12.5 5.5H31a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H12.5L4.8 15.2a1.8 1.8 0 0 1 0-2.4L12.5 5.5Z" fill="currentColor"/><line x1="17.5" y1="10.8" x2="23.5" y2="17.2" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/><line x1="23.5" y1="10.8" x2="17.5" y2="17.2" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/></svg>';
}

function getEligibleUnsolvedTargets() {
    const gs = idiomQuestGameplayState;
    const targets = [];

    for (let gIdx = 0; gIdx < gs.words.length; gIdx += 1) {
        if (gs.solvedGroups[gIdx]) continue;
        for (let lIdx = 0; lIdx < gs.words[gIdx].length; lIdx += 1) {
            const isHinted = Boolean(gs.hintedBoxes[gIdx] && gs.hintedBoxes[gIdx][lIdx]);
            const hasUserLetter = Boolean(gs.entries[gIdx] && gs.entries[gIdx][lIdx]);
            if (!isHinted && !hasUserLetter) {
                targets.push({ gIdx, lIdx });
            }
        }
    }

    return targets;
}

function refreshGameplayBoxesUi() {
    const gs = idiomQuestGameplayState;
    const gameplayLayer = document.getElementById('idiomQuestGameplayLayer');
    const hintBtn = document.getElementById('idiomQuestHintBtn');
    const revealBtn = document.getElementById('idiomQuestRevealBtn');

    if (gameplayLayer) {
        gameplayLayer.classList.toggle('is-reveal-selecting', Boolean(gs.isRevealSelecting));
    }

    const eligibleTargets = getEligibleUnsolvedTargets();
    const hasTargets = eligibleTargets.length > 0;
    const lockedByBusy = gs.isLevelComplete || gs.isCheckingWrong;

    const canUseHint = idiomQuestState.hints > 0 || idiomQuestState.coins >= IDIOM_QUEST_HINT_COST;
    const canUseReveal = idiomQuestState.reveals > 0 || idiomQuestState.coins >= IDIOM_QUEST_REVEAL_COST;

    if (hintBtn) {
        hintBtn.disabled = lockedByBusy || gs.isRevealSelecting || !hasTargets || !canUseHint;
    }

    if (revealBtn) {
        revealBtn.classList.toggle('is-selecting', Boolean(gs.isRevealSelecting));
        revealBtn.disabled = lockedByBusy || gs.isRevealSelecting || !hasTargets || !canUseReveal;
    }

    for (let gIdx = 0; gIdx < gs.boxRefs.length; gIdx += 1) {
        const wordBoxes = gs.boxRefs[gIdx];
        const wordLetters = gs.entries[gIdx];
        const isGroupSolved = Boolean(gs.solvedGroups[gIdx]);

        for (let lIdx = 0; lIdx < wordBoxes.length; lIdx += 1) {
            const boxEl = wordBoxes[lIdx];
            const letter = wordLetters[lIdx] || '';
            const isBoxHinted = Boolean(gs.hintedBoxes[gIdx] && gs.hintedBoxes[gIdx][lIdx]);
            const isBoxLocked = isGroupSolved || isBoxHinted;
            const isRevealEligible = !isBoxLocked && !letter;
            const isCursorHere = !gs.isLevelComplete
                && !gs.isCheckingWrong
                && !gs.isRevealSelecting
                && !isBoxLocked
                && gIdx === gs.activeGroupIndex
                && lIdx === gs.activeLetterIndex;

            boxEl.classList.toggle('has-letter', Boolean(letter));
            boxEl.classList.toggle('is-solved', isBoxLocked);
            boxEl.classList.toggle('is-active-cursor', isCursorHere);
            boxEl.classList.toggle('is-reveal-eligible', gs.isRevealSelecting && isRevealEligible);
            boxEl.classList.toggle('is-reveal-disabled', gs.isRevealSelecting && !isRevealEligible);

            const existingCursor = boxEl.querySelector('.idiomquest-box-cursor');
            if (isCursorHere) {
                if (!existingCursor) {
                    const cursorEl = document.createElement('span');
                    cursorEl.className = 'idiomquest-box-cursor';
                    cursorEl.setAttribute('aria-hidden', 'true');
                    boxEl.appendChild(cursorEl);
                }
            } else if (existingCursor) {
                existingCursor.remove();
            }

            const letterSpan = boxEl.querySelector('.idiomquest-box-letter');
            if (letterSpan) {
                letterSpan.textContent = letter;
            }
        }
    }
}

function selectGameplayBox(groupIndex, letterIndex) {
    const gs = idiomQuestGameplayState;
    if (gs.isLevelComplete || gs.isCheckingWrong) return;
    if (groupIndex < 0 || groupIndex >= gs.words.length) return;
    if (letterIndex < 0 || letterIndex >= gs.words[groupIndex].length) return;

    if (gs.isRevealSelecting) {
        const isLocked = gs.solvedGroups[groupIndex] || (gs.hintedBoxes[groupIndex] && gs.hintedBoxes[groupIndex][letterIndex]);
        const isOccupied = Boolean(gs.entries[groupIndex][letterIndex]);
        if (isLocked || isOccupied) return;
        executeRevealOnBox(groupIndex, letterIndex);
        return;
    }

    if (gs.solvedGroups[groupIndex]) return;
    if (gs.hintedBoxes[groupIndex] && gs.hintedBoxes[groupIndex][letterIndex]) return;

    gs.activeGroupIndex = groupIndex;
    gs.activeLetterIndex = letterIndex;
    refreshGameplayBoxesUi();
}

function findNextOpenBoxInGroup(groupIndex, startFromIndex) {
    const gs = idiomQuestGameplayState;
    const entries = gs.entries[groupIndex];
    const hinted = gs.hintedBoxes[groupIndex] || [];
    if (!entries) return -1;

    for (let i = startFromIndex; i < entries.length; i += 1) {
        if (!entries[i] && !hinted[i]) return i;
    }
    for (let i = 0; i < startFromIndex; i += 1) {
        if (!entries[i] && !hinted[i]) return i;
    }
    return -1;
}

function findNextUnsolvedGroup(fromGroupIndex) {
    const gs = idiomQuestGameplayState;
    for (let g = fromGroupIndex + 1; g < gs.words.length; g += 1) {
        if (!gs.solvedGroups[g]) return g;
    }
    for (let g = 0; g < fromGroupIndex; g += 1) {
        if (!gs.solvedGroups[g]) return g;
    }
    return -1;
}

function applyRevealedLetterToBox(gIdx, lIdx) {
    const gs = idiomQuestGameplayState;
    const expectedLetter = (gs.words[gIdx] && gs.words[gIdx][lIdx]) || '';
    if (!expectedLetter) return;

    gs.entries[gIdx][lIdx] = expectedLetter;
    gs.hintedBoxes[gIdx][lIdx] = true;

    const boxEl = gs.boxRefs[gIdx] && gs.boxRefs[gIdx][lIdx];
    if (boxEl) {
        boxEl.classList.remove('is-hint-burst');
        void boxEl.offsetWidth;
        boxEl.classList.add('is-hint-burst');

        const ringEl = document.createElement('span');
        ringEl.className = 'idiomquest-hint-burst-ring';
        ringEl.setAttribute('aria-hidden', 'true');
        boxEl.appendChild(ringEl);

        setTimeout(() => {
            ringEl.remove();
            boxEl.classList.remove('is-hint-burst');
        }, 600);
    }

    const entries = gs.entries[gIdx];
    const isGroupFull = entries && entries.every((ch) => Boolean(ch));

    if (isGroupFull) {
        const prevActiveGroup = gs.activeGroupIndex;
        gs.activeGroupIndex = gIdx;
        refreshGameplayBoxesUi();
        validateCurrentWordGroupAgainstJson();
        if (!gs.isCheckingWrong && !gs.isLevelComplete && prevActiveGroup !== gIdx && !gs.solvedGroups[prevActiveGroup]) {
            gs.activeGroupIndex = prevActiveGroup;
            const openIdx = findNextOpenBoxInGroup(prevActiveGroup, 0);
            if (openIdx !== -1) {
                gs.activeLetterIndex = openIdx;
            }
            refreshGameplayBoxesUi();
        }
        return;
    }

    if (gs.activeGroupIndex === gIdx && gs.activeLetterIndex === lIdx) {
        const nextOpen = findNextOpenBoxInGroup(gIdx, lIdx + 1);
        if (nextOpen !== -1) {
            gs.activeLetterIndex = nextOpen;
        }
    }

    refreshGameplayBoxesUi();
}

function handleGameplayHintPress() {
    const gs = idiomQuestGameplayState;
    if (gs.isLevelComplete || gs.isCheckingWrong || gs.isRevealSelecting) return;

    const targets = getEligibleUnsolvedTargets();
    if (targets.length === 0) return;

    if (idiomQuestState.hints > 0) {
        idiomQuestState.hints -= 1;
    } else if (idiomQuestState.coins >= IDIOM_QUEST_HINT_COST) {
        idiomQuestState.coins -= IDIOM_QUEST_HINT_COST;
    } else {
        return;
    }

    gs.usedAssistOnCurrentLevel = true;
    updateIdiomQuestCoins();
    saveIdiomQuestState();

    const chosen = targets[Math.floor(Math.random() * targets.length)];
    applyRevealedLetterToBox(chosen.gIdx, chosen.lIdx);
}

function handleGameplayRevealPress() {
    const gs = idiomQuestGameplayState;
    if (gs.isLevelComplete || gs.isCheckingWrong || gs.isRevealSelecting) return;
    if (idiomQuestState.reveals <= 0 && idiomQuestState.coins < IDIOM_QUEST_REVEAL_COST) return;

    const targets = getEligibleUnsolvedTargets();
    if (targets.length === 0) return;

    gs.isRevealSelecting = true;
    refreshGameplayBoxesUi();
}

function cancelGameplayRevealSelection() {
    const gs = idiomQuestGameplayState;
    if (!gs.isRevealSelecting) return;

    gs.isRevealSelecting = false;
    refreshGameplayBoxesUi();
}

function executeRevealOnBox(gIdx, lIdx) {
    const gs = idiomQuestGameplayState;
    if (idiomQuestState.reveals > 0) {
        idiomQuestState.reveals -= 1;
    } else if (idiomQuestState.coins >= IDIOM_QUEST_REVEAL_COST) {
        idiomQuestState.coins -= IDIOM_QUEST_REVEAL_COST;
    } else {
        gs.isRevealSelecting = false;
        refreshGameplayBoxesUi();
        return;
    }

    gs.usedAssistOnCurrentLevel = true;
    updateIdiomQuestCoins();
    saveIdiomQuestState();

    gs.isRevealSelecting = false;
    applyRevealedLetterToBox(gIdx, lIdx);
}

function getCategoryProgressCount(categoryId, levelId) {
    const completedInCategory = idiomQuestLevelsList.filter((lvl) => {
        const sameCategory = String(lvl.category || '').toLowerCase() === String(categoryId || '').toLowerCase();
        return sameCategory && idiomQuestState.completedLevels.includes(Number(lvl.id));
    }).length;

    const currentLevelInCategory = idiomQuestLevelsList.filter((lvl) => {
        const sameCategory = String(lvl.category || '').toLowerCase() === String(categoryId || '').toLowerCase();
        return sameCategory && Number(lvl.id) <= Number(levelId);
    }).length;

    return Math.max(1, Math.min(25, Math.max(completedInCategory, currentLevelInCategory)));
}

function recordLevelCompletionForRewards(categoryId, isFirstTimeLevelWin, wonWithoutAssist) {
    syncCategoryRewardsForCategory(categoryId);
    const r = idiomQuestState.rewards;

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

        const catMeta = idiomQuestCategories.find((c) => c.id === String(categoryId).toLowerCase());
        const startLvl = catMeta ? catMeta.startLevel : 1;
        const endLvl = startLvl + 24;
        const completedInThisCategory = idiomQuestState.completedLevels.filter(
            (id) => id >= startLvl && id <= endLvl
        ).length;

        r.categoryMaster.current = Math.min(
            r.categoryMaster.target,
            Math.max(r.categoryMaster.current + 1, completedInThisCategory)
        );
    }
}

function completeCurrentLevel() {
    const gs = idiomQuestGameplayState;
    const data = idiomQuestActiveLevelData;
    if (!data || gs.isLevelComplete) return;

    gs.isLevelComplete = true;
    refreshGameplayBoxesUi();

    const levelNum = Number(data.id) || 1;
    const earnedCoins = typeof data.rewardCoins === 'number' ? data.rewardCoins : 25;
    const categoryId = String(data.category || getCategoryIdForLevelId(levelNum));
    const categoryMeta = idiomQuestCategories.find((c) => c.id === categoryId) || idiomQuestCategories[0];
    const categoryTitle = data.categoryTitle || (categoryMeta ? categoryMeta.title : 'Animals');
    const categoryImage = data.categoryImage || (categoryMeta ? categoryMeta.imageSrc : './assets/animals.webp') || './assets/animals.webp';

    const isFirstTimeLevelWin = !idiomQuestState.completedLevels.includes(levelNum);
    if (isFirstTimeLevelWin) {
        idiomQuestState.completedLevels.push(levelNum);
    }

    recordLevelCompletionForRewards(
        categoryId,
        isFirstTimeLevelWin,
        !gs.usedAssistOnCurrentLevel
    );

    idiomQuestState.coins += earnedCoins;

    const nextSequentialId = getStrictCurrentLevelId();
    const nextLevelObj = !idiomQuestState.completedLevels.includes(nextSequentialId)
        ? getLevelById(nextSequentialId)
        : null;
    idiomQuestState.currentLevelId = nextLevelObj ? Number(nextLevelObj.id) : levelNum;

    const completedCount = getCategoryProgressCount(categoryId, levelNum);

    idiomQuestLastCompletedInfo = {
        levelId: levelNum,
        earnedCoins,
        doubleClaimed: false,
        categoryId,
        categoryTitle,
        categoryImage,
        categoryCompleted: completedCount,
        categoryTotal: 25,
        hasNextLevel: Boolean(nextLevelObj),
        nextLevelId: nextLevelObj ? Number(nextLevelObj.id) : null,
        nextLevelCategoryId: nextLevelObj
            ? String(nextLevelObj.category || getCategoryIdForLevelId(nextLevelObj.id))
            : null
    };

    updateIdiomQuestCoins();
    saveIdiomQuestState();

    if (gs.completeTimerId) {
        clearTimeout(gs.completeTimerId);
    }

    gs.completeTimerId = setTimeout(() => {
        openIdiomQuestCompleteScreen();
    }, 450);
}

function validateCurrentWordGroupAgainstJson() {
    const gs = idiomQuestGameplayState;
    const gIdx = gs.activeGroupIndex;
    const entries = gs.entries[gIdx];
    if (!entries || entries.some((ch) => !ch)) return;

    const enteredWord = entries.join('').toUpperCase();

    const jsonWords = String((idiomQuestActiveLevelData && idiomQuestActiveLevelData.answer) || '')
        .trim()
        .toUpperCase()
        .split(/\s+/)
        .filter(Boolean);
    const expectedWordFromJson = jsonWords[gIdx] || '';

    if (enteredWord === expectedWordFromJson) {
        gs.solvedGroups[gIdx] = true;

        const nextGroup = findNextUnsolvedGroup(gIdx);
        if (nextGroup === -1) {
            completeCurrentLevel();
        } else {
            gs.activeGroupIndex = nextGroup;
            const nextBox = findNextOpenBoxInGroup(nextGroup, 0);
            gs.activeLetterIndex = nextBox !== -1 ? nextBox : 0;
            refreshGameplayBoxesUi();
        }
        return;
    }

    gs.isCheckingWrong = true;
    const wrongGroupEl = gs.groupRefs[gIdx];
    if (wrongGroupEl) {
        wrongGroupEl.classList.remove('is-wrong');
        void wrongGroupEl.offsetWidth;
        wrongGroupEl.classList.add('is-wrong');
    }
    refreshGameplayBoxesUi();

    if (gs.wrongTimerId) {
        clearTimeout(gs.wrongTimerId);
    }

    gs.wrongTimerId = setTimeout(() => {
        if (wrongGroupEl) {
            wrongGroupEl.classList.remove('is-wrong');
        }
        const hinted = gs.hintedBoxes[gIdx] || [];
        gs.entries[gIdx] = gs.words[gIdx].split('').map((ch, idx) => (hinted[idx] ? ch : ''));
        const firstOpen = findNextOpenBoxInGroup(gIdx, 0);
        gs.activeLetterIndex = firstOpen !== -1 ? firstOpen : 0;
        gs.isCheckingWrong = false;
        gs.wrongTimerId = null;
        refreshGameplayBoxesUi();
    }, 1000);
}

function handleGameplayLetterPress(letter) {
    const gs = idiomQuestGameplayState;
    if (gs.isLevelComplete || gs.isCheckingWrong || gs.isRevealSelecting) return;

    const gIdx = gs.activeGroupIndex;
    if (gs.solvedGroups[gIdx]) return;

    const lIdx = gs.activeLetterIndex;
    if (gs.hintedBoxes[gIdx] && gs.hintedBoxes[gIdx][lIdx]) return;

    const cleanLetter = String(letter || '').toUpperCase().replace(/[^A-Z]/g, '');
    if (!cleanLetter) return;

    gs.entries[gIdx][lIdx] = cleanLetter;

    const nextOpenIdx = findNextOpenBoxInGroup(gIdx, lIdx + 1);
    if (nextOpenIdx !== -1) {
        gs.activeLetterIndex = nextOpenIdx;
        refreshGameplayBoxesUi();
        return;
    }

    refreshGameplayBoxesUi();
    validateCurrentWordGroupAgainstJson();
}

function handleGameplayBackspacePress() {
    const gs = idiomQuestGameplayState;
    if (gs.isLevelComplete || gs.isCheckingWrong || gs.isRevealSelecting) return;

    const gIdx = gs.activeGroupIndex;
    if (gs.solvedGroups[gIdx]) return;

    const entries = gs.entries[gIdx];
    const hinted = gs.hintedBoxes[gIdx] || [];
    const lIdx = gs.activeLetterIndex;

    if (entries[lIdx] && !hinted[lIdx]) {
        entries[lIdx] = '';
        refreshGameplayBoxesUi();
        return;
    }

    for (let prevIdx = lIdx - 1; prevIdx >= 0; prevIdx -= 1) {
        if (!hinted[prevIdx]) {
            entries[prevIdx] = '';
            gs.activeLetterIndex = prevIdx;
            refreshGameplayBoxesUi();
            return;
        }
    }
}

function renderActiveGameplayLevel() {
    const data = idiomQuestActiveLevelData;
    if (!data) {
        console.warn('idiomQuest: Level data not loaded yet.');
        return;
    }

    const levelCategory = String(data.category || getCategoryIdForLevelId(data.id));
    syncCategoryRewardsForCategory(levelCategory);

    if (idiomQuestGameplayState.wrongTimerId) {
        clearTimeout(idiomQuestGameplayState.wrongTimerId);
    }
    if (idiomQuestGameplayState.completeTimerId) {
        clearTimeout(idiomQuestGameplayState.completeTimerId);
    }

    const photoImgEl = document.getElementById('idiomQuestPuzzlePhotoImg');
    if (photoImgEl && data.image) {
        photoImgEl.src = data.image;
        photoImgEl.alt = `Level ${data.id} Idiom Clue`;
    }

    const words = String(data.answer || '')
        .trim()
        .toUpperCase()
        .split(/\s+/)
        .filter(Boolean);

    idiomQuestGameplayState = {
        words,
        groupRefs: [],
        boxRefs: [],
        entries: words.map((w) => Array(w.length).fill('')),
        hintedBoxes: words.map((w) => Array(w.length).fill(false)),
        solvedGroups: words.map(() => false),
        activeGroupIndex: 0,
        activeLetterIndex: 0,
        usedAssistOnCurrentLevel: false,
        isCheckingWrong: false,
        isLevelComplete: false,
        isRevealSelecting: false,
        wrongTimerId: null,
        completeTimerId: null
    };

    const slotsEl = document.getElementById('idiomQuestSentenceSlots');
    if (slotsEl) {
        slotsEl.innerHTML = '';

        words.forEach((word, gIdx) => {
            const wordGroupEl = document.createElement('div');
            wordGroupEl.className = 'idiomquest-word-group';
            const currentGroupBoxes = [];

            for (let lIdx = 0; lIdx < word.length; lIdx += 1) {
                const boxEl = document.createElement('div');
                boxEl.className = 'idiomquest-answer-box';

                const letterSpan = document.createElement('span');
                letterSpan.className = 'idiomquest-box-letter';
                boxEl.appendChild(letterSpan);

                boxEl.addEventListener('click', () => {
                    selectGameplayBox(gIdx, lIdx);
                });

                currentGroupBoxes.push(boxEl);
                wordGroupEl.appendChild(boxEl);
            }

            idiomQuestGameplayState.groupRefs.push(wordGroupEl);
            idiomQuestGameplayState.boxRefs.push(currentGroupBoxes);
            slotsEl.appendChild(wordGroupEl);
        });
    }

    refreshGameplayBoxesUi();

    const trayEl = document.getElementById('idiomQuestLetterTray');
    if (trayEl) {
        trayEl.innerHTML = '';
        const trayLetters = buildLevelTrayLetters(data.answer, data.extraLetters);

        trayLetters.forEach((letter) => {
            const tileBtn = document.createElement('button');
            tileBtn.type = 'button';
            tileBtn.className = 'idiomquest-letter-tile';
            tileBtn.textContent = letter;
            tileBtn.addEventListener('click', () => {
                handleGameplayLetterPress(letter);
            });
            trayEl.appendChild(tileBtn);
        });

        const backspaceBtn = document.createElement('button');
        backspaceBtn.type = 'button';
        backspaceBtn.className = 'idiomquest-letter-tile idiomquest-letter-tile--backspace';
        backspaceBtn.setAttribute('aria-label', 'Backspace');
        backspaceBtn.innerHTML = getBackspaceIconSvg();
        backspaceBtn.addEventListener('click', handleGameplayBackspacePress);
        trayEl.appendChild(backspaceBtn);
    }
}

/* LEVEL COMPLETED SCREEN */
function openIdiomQuestCompleteScreen() {
    const info = idiomQuestLastCompletedInfo;
    if (!info) return;

    const levelTitleEl = document.getElementById('idiomQuestCompleteLevelTitle');
    const earnedValEl = document.getElementById('idiomQuestCompleteEarnedValue');
    const doubleBtn = document.getElementById('idiomQuestDoubleCoinsBtn');
    const catNameEl = document.getElementById('idiomQuestCompleteCategoryName');
    const catImgEl = document.getElementById('idiomQuestCompleteCategoryImg');
    const barFillEl = document.getElementById('idiomQuestCompleteBarFill');
    const barTextEl = document.getElementById('idiomQuestCompleteBarText');
    const nextBtnSpan = document.querySelector('#idiomQuestNextLevelBtn span');

    if (levelTitleEl) {
        levelTitleEl.textContent = `Level ${info.levelId}`;
    }

    if (earnedValEl) {
        const displayEarned = info.doubleClaimed ? info.earnedCoins * 2 : info.earnedCoins;
        earnedValEl.textContent = String(displayEarned);
    }

    if (doubleBtn) {
        doubleBtn.disabled = Boolean(info.doubleClaimed);
        const subBadge = doubleBtn.querySelector('.idiomquest-double-coins-sub');
        if (subBadge) {
            subBadge.textContent = info.doubleClaimed ? 'Claimed' : 'Claim';
        }
    }

    if (catNameEl) {
        catNameEl.textContent = info.categoryTitle;
    }

    if (catImgEl && info.categoryImage) {
        catImgEl.src = info.categoryImage;
        catImgEl.alt = `${info.categoryTitle} Category`;
    }

    const percent = Math.min(100, Math.round((info.categoryCompleted / info.categoryTotal) * 100));
    if (barFillEl) {
        barFillEl.style.width = `${percent}%`;
    }

    if (barTextEl) {
        barTextEl.textContent = `${info.categoryCompleted}/${info.categoryTotal}`;
    }

    if (nextBtnSpan) {
        nextBtnSpan.textContent = info.hasNextLevel ? 'Next Level' : 'Home';
    }

    setActiveIdiomQuestScreen('complete');
}

function handleDoubleCoinsClaim() {
    const info = idiomQuestLastCompletedInfo;
    if (!info || info.doubleClaimed) return;

    info.doubleClaimed = true;
    idiomQuestState.coins += info.earnedCoins;
    updateIdiomQuestCoins();
    saveIdiomQuestState();

    const earnedValEl = document.getElementById('idiomQuestCompleteEarnedValue');
    if (earnedValEl) {
        earnedValEl.textContent = String(info.earnedCoins * 2);
    }

    const doubleBtn = document.getElementById('idiomQuestDoubleCoinsBtn');
    if (doubleBtn) {
        doubleBtn.disabled = true;
        const subBadge = doubleBtn.querySelector('.idiomquest-double-coins-sub');
        if (subBadge) {
            subBadge.textContent = 'Claimed';
        }
    }
}

function handleNextLevelFromComplete() {
    const info = idiomQuestLastCompletedInfo;
    const strictNextId = getStrictCurrentLevelId();
    const nextLvl = !idiomQuestState.completedLevels.includes(strictNextId)
        ? getLevelById(strictNextId)
        : null;

    if (nextLvl) {
        if (info && info.nextLevelCategoryId) {
            syncCategoryRewardsForCategory(info.nextLevelCategoryId);
        }
        idiomQuestActiveLevelData = nextLvl;
        idiomQuestState.currentLevelId = Number(nextLvl.id);
        saveIdiomQuestState();
        openIdiomQuestGameplay();
        return;
    }

    setActiveIdiomQuestScreen('home');
}

/* CATEGORY ICONS */
function getCategoryIconSvg(iconType) {
    switch (iconType) {
        case 'paw':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6.2" cy="8.5" r="2.1"/><circle cx="10.2" cy="5.8" r="2.1"/><circle cx="14.6" cy="6.1" r="2.1"/><circle cx="18.2" cy="9.2" r="2"/><path d="M12 11.2c-3.1 0-5.8 2.2-5.8 4.8 0 1.6 1.3 2.8 3 2.8 1.1 0 1.9-.4 2.8-.4s1.7.4 2.8.4c1.7 0 3-1.2 3-2.8 0-2.6-2.7-4.8-5.8-4.8Z"/></svg>';
        case 'food':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3v7a2 2 0 0 0 2 2v9h2v-9a2 2 0 0 0 2-2V3h-1.5v6h-1V3H9.5v6h-1V3H7Zm10.5 0C15.5 3 14 5.2 14 8v4h2v9h2V3h-.5Z"/></svg>';
        case 'heart':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.7-7.5-10.3C4.5 7.4 6.7 5.3 9.3 5.3c1.6 0 3 .8 3.7 2 .7-1.2 2.1-2 3.7-2 2.6 0 4.8 2.1 4.8 4.9 0 5.6-9.5 10.3-9.5 10.3Z"/></svg>';
        case 'tree':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 6.5 11h3.2L6 17h5v4h2v-4h5l-3.7-6h3.2L12 3Z"/></svg>';
        case 'coins':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="7" rx="7" ry="3"/><path d="M5 10.2V13c0 1.7 3.1 3 7 3s7-1.3 7-3v-2.8c-1.5 1.1-4.1 1.8-7 1.8s-5.5-.7-7-1.8Zm0 5V18c0 1.7 3.1 3 7 3s7-1.3 7-3v-2.8c-1.5 1.1-4.1 1.8-7 1.8s-5.5-.7-7-1.8Z"/></svg>';
        case 'clock':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm1 9.4 3.4 2-.9 1.5L11 13.4V7h2v5.4Z"/></svg>';
        case 'trophy':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v3a5 5 0 0 1-4 4.9V15h3v2H7v-2h3v-3.1A5 5 0 0 1 6 7V4Zm-2 1h1v2.5A2.5 2.5 0 0 1 3 5h1Zm15 0h1a2.5 2.5 0 0 1-2 2.5V5h1Z"/></svg>';
        case 'compass':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm3.8 5.2-2.2 5.4-5.4 2.2 2.2-5.4 5.4-2.2Z"/></svg>';
        case 'smile':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-3 6.5a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6Zm6 0a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6Zm-6.6 5.1h7.2a4 4 0 0 1-7.2 0Z"/></svg>';
        case 'chat':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"/></svg>';
        case 'palette':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0 0 18h1.5a2 2 0 0 0 0-4H13a1.5 1.5 0 0 1 0-3h4a4 4 0 0 0 4-4c0-3.9-4-7-9-7Zm-4.2 7.5a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Zm3-2.5a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Zm3.6 0a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Z"/></svg>';
        case 'puzzle':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3a2.2 2.2 0 0 1 2.2 2.2V7H18a2 2 0 0 1 2 2v2.8h-1.8a2.2 2.2 0 0 0 0 4.4H20V19a2 2 0 0 1-2 2h-2.8v-1.8a2.2 2.2 0 0 0-4.4 0V21H8a2 2 0 0 1-2-2v-2.8h1.8a2.2 2.2 0 0 0 0-4.4H6V9a2 2 0 0 1 2-2h2.8V5.2A2.2 2.2 0 0 1 13 3Z"/></svg>';
        case 'brain':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 4A3.5 3.5 0 0 0 6 7.5c0 .4.07.78.2 1.13A3.5 3.5 0 0 0 5 11.3c0 1.34.76 2.5 1.87 3.08A3.2 3.2 0 0 0 10 18h1.5V4h-2Zm5 0h-2v14H14a3.2 3.2 0 0 0 3.13-3.62A3.5 3.5 0 0 0 19 11.3c0-1.08-.49-2.05-1.2-2.67.13-.35.2-.73.2-1.13A3.5 3.5 0 0 0 14.5 4Z"/></svg>';
        case 'home':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 3 11h2.5v8h5v-5h3v5h5v-8H21L12 4Z"/></svg>';
        default:
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 5 6v6c0 4.6 3 8.8 7 10 4-1.2 7-5.4 7-10V6l-7-3Z"/></svg>';
    }
}

/* RENDER PROGRESS CATEGORIES & 25 LEVEL SLOTS */
function renderIdiomQuestProgressList() {
    const listEl = document.getElementById('idiomQuestProgressList');
    if (!listEl) return;

    listEl.innerHTML = '';

    idiomQuestCategories.forEach((category) => {
        const card = document.createElement('div');
        card.className = 'idiomquest-category-card' + (category.expanded ? ' is-expanded' : '');

        const headerBtn = document.createElement('button');
        headerBtn.type = 'button';
        headerBtn.className = 'idiomquest-category-header';
        headerBtn.setAttribute('aria-expanded', String(category.expanded));

        const iconWrap = document.createElement('div');
        iconWrap.className = 'idiomquest-category-icon-wrap';
        if (category.imageSrc) {
            const categoryImg = document.createElement('img');
            categoryImg.src = category.imageSrc;
            categoryImg.alt = `${category.title} icon`;
            iconWrap.appendChild(categoryImg);
        } else {
            iconWrap.innerHTML = getCategoryIconSvg(category.iconType);
        }

        const divider = document.createElement('div');
        divider.className = 'idiomquest-category-divider';

        const meta = document.createElement('div');
        meta.className = 'idiomquest-category-meta';

        const titleEl = document.createElement('div');
        titleEl.className = 'idiomquest-category-title';
        titleEl.textContent = category.title;

        const levelsEl = document.createElement('div');
        levelsEl.className = 'idiomquest-category-levels';
        levelsEl.textContent = category.levelsLabel;

        meta.appendChild(titleEl);
        meta.appendChild(levelsEl);

        const statusBadge = document.createElement('div');
        statusBadge.className = 'idiomquest-category-status';
        if (category.unlocked) {
            statusBadge.classList.add('is-arrow-badge');
            statusBadge.innerHTML = category.expanded
                ? '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 15 12 9 18 15"/></svg>'
                : '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';
        } else {
            statusBadge.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2Zm-7-2a2 2 0 1 1 4 0v2h-4V7Z"/></svg>';
        }

        headerBtn.appendChild(iconWrap);
        headerBtn.appendChild(divider);
        headerBtn.appendChild(meta);
        headerBtn.appendChild(statusBadge);

        headerBtn.addEventListener('click', () => {
            category.expanded = !category.expanded;
            renderIdiomQuestProgressList();
        });

        card.appendChild(headerBtn);

        const slotsGrid = document.createElement('div');
        slotsGrid.className = 'idiomquest-category-slots';

        const strictCurrentId = getStrictCurrentLevelId();

        for (let offset = 0; offset < 25; offset += 1) {
            const levelNum = category.startLevel + offset;
            const isCompleted = idiomQuestState.completedLevels.includes(levelNum);
            const isCurrentUnlocked = category.unlocked && !isCompleted && levelNum === strictCurrentId;
            const levelJsonEntry = getLevelById(levelNum);
            const levelPhotoSrc = levelJsonEntry && levelJsonEntry.image ? levelJsonEntry.image : '';

            const slot = document.createElement('div');
            slot.className = 'idiomquest-level-slot';

            if (levelPhotoSrc) {
                slot.classList.add('has-photo');
                const slotImg = document.createElement('img');
                slotImg.className = 'idiomquest-level-slot-img';
                slotImg.src = levelPhotoSrc;
                slotImg.alt = `Level ${levelNum}`;
                slotImg.loading = 'lazy';
                slot.appendChild(slotImg);

                const scrim = document.createElement('div');
                scrim.className = 'idiomquest-level-slot-scrim';
                scrim.setAttribute('aria-hidden', 'true');
                slot.appendChild(scrim);
            }

            if (isCompleted) {
                slot.classList.add('is-completed');
                slot.innerHTML += `
                    <svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="5 12.5 9.5 17 19 7.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    <span>${levelNum}</span>
                `;
            } else if (isCurrentUnlocked) {
                slot.classList.add('is-unlocked');
                slot.innerHTML += `
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5L8 5.5Z"/></svg>
                    <span>${levelNum}</span>
                `;
                slot.addEventListener('click', () => {
                    idiomQuestState.currentLevelId = levelNum;
                    const chosenLevel = getLevelById(levelNum);
                    if (chosenLevel) {
                        idiomQuestActiveLevelData = chosenLevel;
                    }
                    saveIdiomQuestState();
                    openIdiomQuestGameplay();
                });
            } else {
                slot.classList.add('is-locked');
                slot.innerHTML += `
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2Zm-7-2a2 2 0 1 1 4 0v2h-4V7Z"/></svg>
                    <span>${levelNum}</span>
                `;
            }

            slotsGrid.appendChild(slot);
        }

        card.appendChild(slotsGrid);
        listEl.appendChild(card);
    });
}

/* RENDER REWARDS SCREEN (CHALLENGES + ALL CHALLENGES SUMMARY CARD) */
function stopDailyCountdownTimer() {
    if (idiomQuestDailyCountdownIntervalId) {
        clearInterval(idiomQuestDailyCountdownIntervalId);
        idiomQuestDailyCountdownIntervalId = null;
    }
}

function startDailyCountdownTimer() {
    stopDailyCountdownTimer();
    idiomQuestDailyCountdownIntervalId = setInterval(() => {
        const rewardsLayer = document.getElementById('idiomQuestRewardsLayer');
        if (!rewardsLayer || !rewardsLayer.classList.contains('is-active')) {
            stopDailyCountdownTimer();
            return;
        }
        const previousClaimed = idiomQuestState.rewards.dailyPlay.claimed;
        syncDailyPlayState();
        if (previousClaimed !== idiomQuestState.rewards.dailyPlay.claimed) {
            renderIdiomQuestRewardsList();
            return;
        }
        const countdownEl = document.getElementById('idiomQuestDailyCountdownLabel');
        if (countdownEl) {
            countdownEl.textContent = getTimeUntilLocalMidnightText();
        }
    }, 30000);
}

function renderIdiomQuestRewardsList() {
    const listEl = document.getElementById('idiomQuestRewardsList');
    const summaryEl = document.getElementById('idiomQuestRewardsSummary');
    if (!listEl) return;

    syncDailyPlayState();
    listEl.innerHTML = '';

    const r = idiomQuestState.rewards;
    const rewardCards = [
        r.dailyPlay,
        r.freeCoins,
        r.fiveLevelSprint,
        r.pureWitStreak,
        r.categoryMaster
    ];

    rewardCards.forEach((item) => {
        const card = document.createElement('div');
        card.className = 'idiomquest-reward-card';

        const iconWrap = document.createElement('div');
        iconWrap.className = 'idiomquest-reward-icon-wrap';
        const img = document.createElement('img');
        img.src = item.imageSrc;
        img.alt = '';
        img.setAttribute('aria-hidden', 'true');
        iconWrap.appendChild(img);

        const divider = document.createElement('div');
        divider.className = 'idiomquest-reward-divider';

        const meta = document.createElement('div');
        meta.className = 'idiomquest-reward-meta';

        const titleEl = document.createElement('div');
        titleEl.className = 'idiomquest-reward-title';
        titleEl.textContent = item.title;

        const subEl = document.createElement('div');
        subEl.className = 'idiomquest-reward-sub';
        subEl.textContent = item.subtitle;

        meta.appendChild(titleEl);
        meta.appendChild(subEl);

        if (!item.isAd && typeof item.target === 'number') {
            const safeCurrent = Math.min(item.current, item.target);
            const pct = Math.round((safeCurrent / item.target) * 100);

            const progressRow = document.createElement('div');
            progressRow.className = 'idiomquest-reward-progress-row';

            const track = document.createElement('div');
            track.className = 'idiomquest-reward-mini-track';

            const fill = document.createElement('div');
            fill.className = 'idiomquest-reward-mini-fill' + (safeCurrent >= item.target ? ' is-complete' : '');
            fill.style.width = `${pct}%`;
            track.appendChild(fill);

            const progLabel = document.createElement('span');
            progLabel.className = 'idiomquest-reward-progress-label';
            progLabel.textContent = `${safeCurrent}/${item.target}`;

            progressRow.appendChild(track);
            progressRow.appendChild(progLabel);
            meta.appendChild(progressRow);
        }

        const actionBtn = document.createElement('button');
        actionBtn.type = 'button';
        actionBtn.className = 'idiomquest-reward-action-btn';

        if (item.isAd) {
            actionBtn.classList.add('is-active');
            actionBtn.innerHTML = `
                <span class="idiomquest-reward-action-top">WATCH</span>
                <span class="idiomquest-reward-action-bottom">+${item.rewardCoins}</span>
            `;
            actionBtn.addEventListener('click', () => {
                idiomQuestState.coins += item.rewardCoins;
                updateIdiomQuestCoins();
                saveIdiomQuestState();
            });
        } else if (item.id === 'daily-play' && item.claimed) {
            actionBtn.classList.add('is-claimed');
            actionBtn.disabled = true;
            actionBtn.innerHTML = `
                <span class="idiomquest-reward-action-top">NEXT IN</span>
                <span class="idiomquest-reward-action-bottom" id="idiomQuestDailyCountdownLabel">${getTimeUntilLocalMidnightText()}</span>
            `;
        } else if (item.claimed) {
            actionBtn.classList.add('is-claimed');
            actionBtn.disabled = true;
            actionBtn.innerHTML = `
                <span class="idiomquest-reward-action-top">DONE</span>
                <span class="idiomquest-reward-action-bottom">Claimed</span>
            `;
        } else if (item.current >= item.target) {
            actionBtn.classList.add('is-active');
            actionBtn.innerHTML = `
                <span class="idiomquest-reward-action-top">CLAIM</span>
                <span class="idiomquest-reward-action-bottom">+${item.rewardCoins}</span>
            `;
            actionBtn.addEventListener('click', () => {
                if (item.claimed) return;
                item.claimed = true;
                if (item.id === 'daily-play') {
                    item.claimedDateKey = getLocalCalendarDateKey();
                }
                idiomQuestState.coins += item.rewardCoins;
                updateIdiomQuestCoins();
                saveIdiomQuestState();
                renderIdiomQuestRewardsList();
            });
        } else {
            actionBtn.classList.add('is-locked');
            actionBtn.disabled = true;
            actionBtn.innerHTML = `
                <span class="idiomquest-reward-action-top">REWARD</span>
                <span class="idiomquest-reward-action-bottom">+${item.rewardCoins}</span>
            `;
        }

        card.appendChild(iconWrap);
        card.appendChild(divider);
        card.appendChild(meta);
        card.appendChild(actionBtn);
        listEl.appendChild(card);
    });

    if (summaryEl) {
        const categoryChallenges = [
            r.fiveLevelSprint,
            r.pureWitStreak,
            r.categoryMaster
        ];
        const completedCount = categoryChallenges.filter(
            (c) => c.claimed || c.current >= c.target
        ).length;
        const allThreeDone = completedCount >= 3;

        summaryEl.innerHTML = `
            <div class="idiomquest-all-challenges-card">
                <div class="idiomquest-all-challenges-trophy">
                    <img src="./assets/trophy.webp" alt="" aria-hidden="true">
                </div>
                <div class="idiomquest-all-challenges-body">
                    <div class="idiomquest-all-challenges-top">
                        <span class="idiomquest-all-challenges-title">All Challenges</span>
                        ${
                            r.allChallengesClaimed
                                ? '<span class="idiomquest-all-challenges-badge">Claimed</span>'
                                : allThreeDone
                                    ? '<button type="button" class="idiomquest-all-challenges-claim-btn" id="idiomQuestClaimAllChallengesBtn">CLAIM</button>'
                                    : `<span class="idiomquest-all-challenges-count">${completedCount}/3</span>`
                        }
                    </div>
                    <div class="idiomquest-all-challenges-segments" aria-hidden="true">
                        <span class="idiomquest-all-challenges-seg ${completedCount >= 1 ? 'is-filled' : ''}"></span>
                        <span class="idiomquest-all-challenges-seg ${completedCount >= 2 ? 'is-filled' : ''}"></span>
                        <span class="idiomquest-all-challenges-seg ${completedCount >= 3 ? 'is-filled' : ''}"></span>
                    </div>
                    <div class="idiomquest-all-challenges-rewards">
                        <span class="idiomquest-all-challenges-reward-item">
                            <img src="./assets/coin.webp" alt="" aria-hidden="true">
                            <span>${IDIOM_QUEST_ALL_CHALLENGES_REWARD.coins}</span>
                        </span>
                        <span class="idiomquest-all-challenges-sep">|</span>
                        <span class="idiomquest-all-challenges-reward-item">
                            <img src="./assets/hint.webp" alt="" class="idiomquest-rewards-tool-icon" aria-hidden="true">
                            <span>${IDIOM_QUEST_ALL_CHALLENGES_REWARD.hints}</span>
                        </span>
                        <span class="idiomquest-all-challenges-sep">|</span>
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
            claimAllBtn.addEventListener('click', () => {
                if (idiomQuestState.rewards.allChallengesClaimed) return;
                idiomQuestState.rewards.allChallengesClaimed = true;
                idiomQuestState.coins += IDIOM_QUEST_ALL_CHALLENGES_REWARD.coins;
                idiomQuestState.hints += IDIOM_QUEST_ALL_CHALLENGES_REWARD.hints;
                idiomQuestState.reveals += IDIOM_QUEST_ALL_CHALLENGES_REWARD.reveals;
                updateIdiomQuestCoins();
                saveIdiomQuestState();
                renderIdiomQuestRewardsList();
            });
        }
    }
}

/* STORE ICONS */
function getStoreIconSvg(iconType) {
    switch (iconType) {
        case 'pass-week':
            return '<div class="idiomquest-pass-calendar" aria-hidden="true"><div class="idiomquest-pass-calendar-header"></div><div class="idiomquest-pass-calendar-rings"><span class="idiomquest-pass-calendar-ring"></span><span class="idiomquest-pass-calendar-ring"></span></div><span class="idiomquest-pass-calendar-body">7</span></div>';
        case 'pass-month':
            return '<div class="idiomquest-pass-calendar" aria-hidden="true"><div class="idiomquest-pass-calendar-header"></div><div class="idiomquest-pass-calendar-rings"><span class="idiomquest-pass-calendar-ring"></span><span class="idiomquest-pass-calendar-ring"></span></div><span class="idiomquest-pass-calendar-body idiomquest-pass-calendar-body--30">30</span></div>';
        case 'pass-year':
            return '<div class="idiomquest-pass-calendar" aria-hidden="true"><div class="idiomquest-pass-calendar-header"></div><div class="idiomquest-pass-calendar-rings"><span class="idiomquest-pass-calendar-ring"></span><span class="idiomquest-pass-calendar-ring"></span></div><span class="idiomquest-pass-calendar-body idiomquest-pass-calendar-body--365">365</span></div>';
        case 'pass-forever':
            return '<span class="idiomquest-pass-infinity" aria-hidden="true">&infin;</span>';
        case 'diamond':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 4h11l3.5 5.2L12 20.5 3 9.2 6.5 4Zm1.3 2L5.6 9.2 12 17.3l6.4-8.1L16.2 6H7.8Z"/></svg>';
        case 'no-ads':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="#0753a5" stroke-width="2.4"/><line x1="6.3" y1="6.3" x2="17.7" y2="17.7" stroke="#0753a5" stroke-width="2.4" stroke-linecap="round"/></svg>';
        default:
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5.3" fill="none" stroke="#ffffff" stroke-width="1.6"/></svg>';
    }
}

/* RENDER STORE ITEMS */
function renderIdiomQuestStoreList() {
    const listEl = document.getElementById('idiomQuestStoreList');
    if (!listEl) return;

    listEl.innerHTML = '';

    idiomQuestStoreSections.forEach((group) => {
        const sectionHeading = document.createElement('div');
        sectionHeading.className = 'idiomquest-store-section-label';
        sectionHeading.textContent = group.section;
        listEl.appendChild(sectionHeading);

        group.items.forEach((item) => {
            const card = document.createElement('div');
            card.className = 'idiomquest-store-card';
            card.dataset.storeId = item.id;

            const iconWrap = document.createElement('div');
            iconWrap.className = 'idiomquest-store-icon-wrap';
            if (item.imageSrc) {
                const storeImg = document.createElement('img');
                storeImg.src = item.imageSrc;
                storeImg.alt = `${item.title} icon`;
                iconWrap.appendChild(storeImg);
            } else {
                iconWrap.innerHTML = getStoreIconSvg(item.iconType);
            }

            const divider = document.createElement('div');
            divider.className = 'idiomquest-store-divider';

            const meta = document.createElement('div');
            meta.className = 'idiomquest-store-meta';

            const titleEl = document.createElement('div');
            titleEl.className = 'idiomquest-store-title';
            titleEl.textContent = item.title;
            meta.appendChild(titleEl);

            if (item.type === 'pass' && Array.isArray(item.perks)) {
                card.classList.add('idiomquest-store-card--pass');

                const perksList = document.createElement('ul');
                perksList.className = 'idiomquest-pass-perks';

                item.perks.forEach((perkText) => {
                    const li = document.createElement('li');
                    li.innerHTML = `<span class="idiomquest-pass-check" aria-hidden="true">&#10003;</span><span>${perkText}</span>`;
                    perksList.appendChild(li);
                });

                meta.appendChild(perksList);

                const rightCol = document.createElement('div');
                rightCol.className = 'idiomquest-pass-right';

                const totalBlock = document.createElement('div');
                totalBlock.className = 'idiomquest-pass-total-block';

                const totalHeading = document.createElement('div');
                totalHeading.className = 'idiomquest-pass-total-title';
                totalHeading.textContent = 'Total';
                totalBlock.appendChild(totalHeading);

                if (Array.isArray(item.totals)) {
                    item.totals.forEach((totalLine) => {
                        const lineEl = document.createElement('div');
                        lineEl.className = 'idiomquest-pass-total-line';
                        lineEl.textContent = totalLine;
                        totalBlock.appendChild(lineEl);
                    });
                }

                const buyBtn = document.createElement('button');
                buyBtn.type = 'button';
                buyBtn.className = 'idiomquest-store-buy-btn';
                buyBtn.setAttribute('aria-label', `Buy ${item.title} for ${item.price}`);
                buyBtn.innerHTML = `
                    <span class="idiomquest-store-buy-label">BUY</span>
                    <span class="idiomquest-store-buy-price">${item.price}</span>
                `;

                rightCol.appendChild(totalBlock);
                rightCol.appendChild(buyBtn);

                card.appendChild(iconWrap);
                card.appendChild(divider);
                card.appendChild(meta);
                card.appendChild(rightCol);
                listEl.appendChild(card);
                return;
            }

            const subEl = document.createElement('div');
            subEl.className = 'idiomquest-store-sub';
            subEl.textContent = item.subtitle;
            meta.appendChild(subEl);

            const buyBtn = document.createElement('button');
            buyBtn.type = 'button';
            buyBtn.className = 'idiomquest-store-buy-btn';
            buyBtn.setAttribute('aria-label', `Buy ${item.title} for ${item.price}`);
            buyBtn.innerHTML = `
                <span class="idiomquest-store-buy-label">BUY</span>
                <span class="idiomquest-store-buy-price">${item.price}</span>
            `;

            if (item.type === 'coin' && typeof item.coins === 'number') {
                buyBtn.addEventListener('click', () => {
                    idiomQuestState.coins += item.coins;
                    updateIdiomQuestCoins();
                    saveIdiomQuestState();
                });
            }

            card.appendChild(iconWrap);
            card.appendChild(divider);
            card.appendChild(meta);
            card.appendChild(buyBtn);
            listEl.appendChild(card);
        });
    });
}

/* SCREEN NAVIGATION */
function setActiveIdiomQuestScreen(screenName) {
    const logoScreen = document.getElementById('idiomQuestLogoScreen');
    const bgImg = document.getElementById('idiomQuestBgImg');
    const loadingLayer = document.getElementById('idiomQuestLoadingLayer');
    const homeLayer = document.getElementById('idiomQuestHomeLayer');
    const wheelLayer = document.getElementById('idiomQuestWheelLayer');
    const progressLayer = document.getElementById('idiomQuestProgressLayer');
    const rewardsLayer = document.getElementById('idiomQuestRewardsLayer');
    const storeLayer = document.getElementById('idiomQuestStoreLayer');
    const settingsLayer = document.getElementById('idiomQuestSettingsLayer');
    const gameplayLayer = document.getElementById('idiomQuestGameplayLayer');
    const completeLayer = document.getElementById('idiomQuestCompleteLayer');

    if (logoScreen) logoScreen.classList.toggle('is-active', screenName === 'logo');
    if (bgImg) bgImg.classList.toggle('is-active', screenName !== 'logo');
    if (loadingLayer) loadingLayer.classList.toggle('is-active', screenName === 'loading');
    if (homeLayer) homeLayer.classList.toggle('is-active', screenName === 'home');
    if (wheelLayer) wheelLayer.classList.toggle('is-active', screenName === 'wheel');
    if (progressLayer) progressLayer.classList.toggle('is-active', screenName === 'progress');
    if (rewardsLayer) rewardsLayer.classList.toggle('is-active', screenName === 'rewards');
    if (storeLayer) storeLayer.classList.toggle('is-active', screenName === 'store');
    if (settingsLayer) settingsLayer.classList.toggle('is-active', screenName === 'settings');
    if (gameplayLayer) gameplayLayer.classList.toggle('is-active', screenName === 'gameplay');
    if (completeLayer) completeLayer.classList.toggle('is-active', screenName === 'complete');

    if (screenName === 'rewards') {
        startDailyCountdownTimer();
    } else {
        stopDailyCountdownTimer();
    }
}

function openIdiomQuestWheel() {
    updatePrizeWheelControlsUi();
    const resultPill = document.getElementById('idiomQuestWheelResultPill');
    if (resultPill && !idiomQuestWheelPhysicsState.isSpinning) {
        resultPill.classList.remove('is-winner');
        const freeSpins = Math.max(0, Number(idiomQuestState.freeSpins) || 0);
        resultPill.textContent = freeSpins > 0
            ? `You have ${freeSpins} Free Spin${freeSpins > 1 ? 's' : ''}!`
            : `Spin for ${IDIOM_QUEST_WHEEL_SPIN_COST} Coins!`;
    }
    setActiveIdiomQuestScreen('wheel');
}

function closeIdiomQuestWheel() {
    if (idiomQuestWheelPhysicsState.isSpinning) return;
    setActiveIdiomQuestScreen('home');
}

function openIdiomQuestProgress() {
    renderIdiomQuestProgressList();
    setActiveIdiomQuestScreen('progress');
}

function closeIdiomQuestProgress() {
    setActiveIdiomQuestScreen('home');
}

function openIdiomQuestRewards() {
    renderIdiomQuestRewardsList();
    setActiveIdiomQuestScreen('rewards');
}

function closeIdiomQuestRewards() {
    setActiveIdiomQuestScreen('home');
}

function openIdiomQuestStore(fromScreen = 'home') {
    idiomQuestPreviousScreen = fromScreen;
    updateIdiomQuestCoins();
    setActiveIdiomQuestScreen('store');
}

function closeIdiomQuestStore() {
    setActiveIdiomQuestScreen(idiomQuestPreviousScreen === 'settings' ? 'settings' : 'home');
}

function openIdiomQuestSettings() {
    syncIdiomQuestAudioUi();
    setActiveIdiomQuestScreen('settings');
}

function closeIdiomQuestSettings() {
    closeIdiomQuestDeleteModal();
    setActiveIdiomQuestScreen('home');
}

function openIdiomQuestGameplay() {
    const strictCurrentId = getStrictCurrentLevelId();
    const strictLevelData = getLevelById(strictCurrentId);
    if (strictLevelData) {
        idiomQuestActiveLevelData = strictLevelData;
    }
    renderActiveGameplayLevel();
    setActiveIdiomQuestScreen('gameplay');
}

function closeIdiomQuestGameplay() {
    if (idiomQuestGameplayState.wrongTimerId) {
        clearTimeout(idiomQuestGameplayState.wrongTimerId);
        idiomQuestGameplayState.wrongTimerId = null;
    }
    if (idiomQuestGameplayState.completeTimerId) {
        clearTimeout(idiomQuestGameplayState.completeTimerId);
        idiomQuestGameplayState.completeTimerId = null;
    }
    setActiveIdiomQuestScreen('home');
}

/* DELETE ACCOUNT MODAL CONTROLS */
function openIdiomQuestDeleteModal() {
    const modal = document.getElementById('idiomQuestDeleteModal');
    if (modal) {
        modal.classList.add('is-active');
    }
}

function closeIdiomQuestDeleteModal() {
    const modal = document.getElementById('idiomQuestDeleteModal');
    if (modal) {
        modal.classList.remove('is-active');
    }
}

/* BOOT SEQUENCE */
function runIdiomQuestBootSequence() {
    const progressFill = document.getElementById('idiomQuestProgressFill');
    const logoDuration = 2000;
    const loadingDuration = 2600;

    setActiveIdiomQuestScreen('logo');

    setTimeout(() => {
        setActiveIdiomQuestScreen('loading');

        const startTime = performance.now();

        function animateProgress(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / loadingDuration, 1);
            const eased = 1 - Math.pow(1 - progress, 2);

            if (progressFill) {
                progressFill.style.width = `${Math.round(eased * 100)}%`;
            }

            if (progress < 1) {
                requestAnimationFrame(animateProgress);
            } else {
                setTimeout(() => {
                    setActiveIdiomQuestScreen('home');
                }, 160);
            }
        }

        requestAnimationFrame(animateProgress);
    }, logoDuration);
}

/* INTERACTIVE CONTROLS */
function setupIdiomQuestControls() {
    const playBtn = document.getElementById('idiomQuestPlayBtn');
    const wheelBtn = document.getElementById('idiomQuestWheelBtn');
    const closeWheelBtn = document.getElementById('idiomQuestCloseWheelBtn');
    const wheelSpinBtn = document.getElementById('idiomQuestWheelSpinBtn');
    const wheelCoinPill = document.getElementById('idiomQuestWheelCoinPill');
    const settingsBtn = document.getElementById('idiomQuestSettingsBtn');
    const statsBtn = document.getElementById('idiomQuestStatsBtn');
    const giftBtn = document.getElementById('idiomQuestGiftBtn');
    const storeBtn = document.getElementById('idiomQuestStoreBtn');
    const coinPill = document.getElementById('idiomQuestCoinPill');
    const storeCoinPill = document.getElementById('idiomQuestStoreCoinPill');
    const rewardsCoinPill = document.getElementById('idiomQuestRewardsCoinPill');
    const gameplayCoinPill = document.getElementById('idiomQuestGameplayCoinPill');
    const gameplayHomeBtn = document.getElementById('idiomQuestGameplayHomeBtn');
    const completeCoinPill = document.getElementById('idiomQuestCompleteCoinPill');
    const completeHomeBtn = document.getElementById('idiomQuestCompleteHomeBtn');
    const doubleCoinsBtn = document.getElementById('idiomQuestDoubleCoinsBtn');
    const nextLevelBtn = document.getElementById('idiomQuestNextLevelBtn');
    const closeProgressBtn = document.getElementById('idiomQuestCloseProgressBtn');
    const closeRewardsBtn = document.getElementById('idiomQuestCloseRewardsBtn');
    const closeStoreBtn = document.getElementById('idiomQuestCloseStoreBtn');
    const closeSettingsBtn = document.getElementById('idiomQuestCloseSettingsBtn');
    const musicBtn = document.getElementById('idiomQuestMusicBtn');
    const soundBtn = document.getElementById('idiomQuestSoundBtn');
    const hintBtn = document.getElementById('idiomQuestHintBtn');
    const revealBtn = document.getElementById('idiomQuestRevealBtn');
    const revealCancelBtn = document.getElementById('idiomQuestRevealCancelBtn');
    const deleteAccountBtn = document.querySelector('[data-footer="delete-account"]');
    const deleteModalBackdrop = document.getElementById('idiomQuestDeleteModal');
    const deleteCloseBtn = document.getElementById('idiomQuestDeleteCloseBtn');
    const deleteNoBtn = document.getElementById('idiomQuestDeleteNoBtn');
    const deleteYesBtn = document.getElementById('idiomQuestDeleteYesBtn');

    if (playBtn) {
        playBtn.addEventListener('click', openIdiomQuestGameplay);
    }

    if (wheelBtn) {
        wheelBtn.addEventListener('click', openIdiomQuestWheel);
    }

    if (closeWheelBtn) {
        closeWheelBtn.addEventListener('click', closeIdiomQuestWheel);
    }

    if (wheelSpinBtn) {
        wheelSpinBtn.addEventListener('click', handlePrizeWheelSpin);
    }

    if (wheelCoinPill) {
        wheelCoinPill.addEventListener('click', () => {
            if (!idiomQuestWheelPhysicsState.isSpinning) {
                openIdiomQuestStore('home');
            }
        });
    }

    if (settingsBtn) {
        settingsBtn.addEventListener('click', openIdiomQuestSettings);
    }

    if (statsBtn) {
        statsBtn.addEventListener('click', openIdiomQuestProgress);
    }

    if (giftBtn) {
        giftBtn.addEventListener('click', openIdiomQuestRewards);
    }

    if (storeBtn) {
        storeBtn.addEventListener('click', () => openIdiomQuestStore('home'));
    }

    if (coinPill) {
        coinPill.addEventListener('click', () => openIdiomQuestStore('home'));
    }

    if (storeCoinPill) {
        storeCoinPill.addEventListener('click', () => openIdiomQuestStore('home'));
    }

    if (rewardsCoinPill) {
        rewardsCoinPill.addEventListener('click', () => openIdiomQuestStore('home'));
    }

    if (gameplayCoinPill) {
        gameplayCoinPill.addEventListener('click', () => openIdiomQuestStore('home'));
    }

    if (gameplayHomeBtn) {
        gameplayHomeBtn.addEventListener('click', closeIdiomQuestGameplay);
    }

    if (completeCoinPill) {
        completeCoinPill.addEventListener('click', () => openIdiomQuestStore('home'));
    }

    if (completeHomeBtn) {
        completeHomeBtn.addEventListener('click', () => setActiveIdiomQuestScreen('home'));
    }

    if (doubleCoinsBtn) {
        doubleCoinsBtn.addEventListener('click', handleDoubleCoinsClaim);
    }

    if (nextLevelBtn) {
        nextLevelBtn.addEventListener('click', handleNextLevelFromComplete);
    }

    if (hintBtn) {
        hintBtn.addEventListener('click', handleGameplayHintPress);
    }

    if (revealBtn) {
        revealBtn.addEventListener('click', handleGameplayRevealPress);
    }

    if (revealCancelBtn) {
        revealCancelBtn.addEventListener('click', cancelGameplayRevealSelection);
    }

    if (closeProgressBtn) {
        closeProgressBtn.addEventListener('click', closeIdiomQuestProgress);
    }

    if (closeRewardsBtn) {
        closeRewardsBtn.addEventListener('click', closeIdiomQuestRewards);
    }

    if (closeStoreBtn) {
        closeStoreBtn.addEventListener('click', closeIdiomQuestStore);
    }

    if (closeSettingsBtn) {
        closeSettingsBtn.addEventListener('click', closeIdiomQuestSettings);
    }

    if (musicBtn) {
        musicBtn.addEventListener('click', () => {
            idiomQuestState.musicEnabled = !idiomQuestState.musicEnabled;
            syncIdiomQuestAudioUi();
            saveIdiomQuestState();
        });
    }

    if (soundBtn) {
        soundBtn.addEventListener('click', () => {
            idiomQuestState.soundEnabled = !idiomQuestState.soundEnabled;
            syncIdiomQuestAudioUi();
            saveIdiomQuestState();
        });
    }

    if (deleteAccountBtn) {
        deleteAccountBtn.addEventListener('click', openIdiomQuestDeleteModal);
    }

    if (deleteCloseBtn) {
        deleteCloseBtn.addEventListener('click', closeIdiomQuestDeleteModal);
    }

    if (deleteNoBtn) {
        deleteNoBtn.addEventListener('click', closeIdiomQuestDeleteModal);
    }

    if (deleteYesBtn) {
        deleteYesBtn.addEventListener('click', () => {
            resetIdiomQuestAccountCompletely();
            closeIdiomQuestDeleteModal();
            setActiveIdiomQuestScreen('home');
        });
    }

    if (deleteModalBackdrop) {
        deleteModalBackdrop.addEventListener('click', (event) => {
            if (event.target === deleteModalBackdrop) {
                closeIdiomQuestDeleteModal();
            }
        });
    }

    window.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            if (idiomQuestGameplayState.isRevealSelecting) {
                cancelGameplayRevealSelection();
            } else {
                closeIdiomQuestDeleteModal();
            }
        }
    });

    document.addEventListener('touchmove', (event) => {
        if (event.touches.length > 1) {
            event.preventDefault();
        }
    }, { passive: false });

    document.addEventListener('gesturestart', (event) => {
        event.preventDefault();
    }, { passive: false });
}

/* INITIALIZE */
window.addEventListener('DOMContentLoaded', async () => {
    lockIdiomQuestPortrait();
    syncDailyPlayState();
    await loadLevelsFromJson();
    renderPrizeWheelSections();
    updateIdiomQuestCoins();
    updatePrizeWheelControlsUi();
    syncIdiomQuestAudioUi();
    renderIdiomQuestProgressList();
    renderIdiomQuestRewardsList();
    renderIdiomQuestStoreList();
    setupIdiomQuestControls();
    runIdiomQuestBootSequence();
});
