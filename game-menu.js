const IDIOM_QUEST_STORAGE_KEY = 'idiomquest_save_v1';
const IDIOM_QUEST_LEVELS_URL = './level.json';
const IDIOM_QUEST_HINT_COST = 100;
const IDIOM_QUEST_REVEAL_COST = 200;
const IDIOM_QUEST_WHEEL_DAILY_AD_SPINS_MAX = 2;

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
    isWatchingAd: false,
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

function createFreshWheelDailyState(dateKey = getLocalCalendarDateKey()) {
    return {
        dateKey,
        freeSpinUsed: false,
        adSpinsUsed: 0,
        bonusSpins: 0
    };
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
    wheel: createFreshWheelDailyState(),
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
        wheel: createFreshWheelDailyState(),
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
let idiomQuestWheelCountdownIntervalId = null;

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
        const savedWheel = parsed.wheel && typeof parsed.wheel === 'object' ? parsed.wheel : {};
        const todayKey = getLocalCalendarDateKey();

        const completedLevels = Array.isArray(parsed.completedLevels)
            ? Array.from(new Set(parsed.completedLevels.map((n) => Number(n)).filter((n) => Number.isInteger(n) && n > 0)))
            : [];
        const currentLevelId = getStrictSequentialNextLevelId(completedLevels);

        const wheelState = savedWheel.dateKey === todayKey
            ? {
                dateKey: todayKey,
                freeSpinUsed: Boolean(savedWheel.freeSpinUsed),
                adSpinsUsed: Math.min(
                    IDIOM_QUEST_WHEEL_DAILY_AD_SPINS_MAX,
                    Math.max(0, Number(savedWheel.adSpinsUsed) || 0)
                ),
                bonusSpins: Math.max(0, Number(savedWheel.bonusSpins) || 0)
            }
            : createFreshWheelDailyState(todayKey);

        return {
            coins: typeof parsed.coins === 'number' ? parsed.coins : idiomQuestDefaultState.coins,
            hints: typeof parsed.hints === 'number' ? parsed.hints : idiomQuestDefaultState.hints,
            reveals: typeof parsed.reveals === 'number' ? parsed.reveals : idiomQuestDefaultState.reveals,
            wheel: wheelState,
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
            wheel: {
                dateKey: idiomQuestState.wheel.dateKey,
                freeSpinUsed: Boolean(idiomQuestState.wheel.freeSpinUsed),
                adSpinsUsed: Math.min(
                    IDIOM_QUEST_WHEEL_DAILY_AD_SPINS_MAX,
                    Math.max(0, Number(idiomQuestState.wheel.adSpinsUsed) || 0)
                ),
                bonusSpins: Math.max(0, Number(idiomQuestState.wheel.bonusSpins) || 0)
            },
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
    stopWheelMidnightCountdownTimer();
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
    idiomQuestState.wheel = freshState.wheel;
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
    syncWheelDailyState();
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
   A. DAILY RESET & SPIN ALLOWANCE (1 FREE + 2 WATCH-AD + BONUS SLICE)
   B. WEIGHTED RANDOM SELECTION
   C. EXACT MATHEMATICAL STOPPING ANGLE & CONSTANT-DECELERATION PHYSICS
   ============================================================================ */

/**
 * Resets the Spin-to-Win wheel automatically at local midnight
 * using the game's local calendar date check (getLocalCalendarDateKey).
 */
function syncWheelDailyState() {
    const todayKey = getLocalCalendarDateKey();
    if (!idiomQuestState.wheel || idiomQuestState.wheel.dateKey !== todayKey) {
        idiomQuestState.wheel = createFreshWheelDailyState(todayKey);
        saveIdiomQuestState();
    }
}

function getWheelSpinAllowance() {
    syncWheelDailyState();
    const w = idiomQuestState.wheel;
    const bonusSpins = Math.max(0, Number(w.bonusSpins) || 0);
    const hasDailyFreeSpin = !w.freeSpinUsed;
    const adSpinsRemaining = Math.max(
        0,
        IDIOM_QUEST_WHEEL_DAILY_AD_SPINS_MAX - (Number(w.adSpinsUsed) || 0)
    );
    const totalSpinsLeft = bonusSpins + (hasDailyFreeSpin ? 1 : 0) + adSpinsRemaining;

    return {
        bonusSpins,
        hasDailyFreeSpin,
        adSpinsRemaining,
        totalSpinsLeft
    };
}

function stopWheelMidnightCountdownTimer() {
    if (idiomQuestWheelCountdownIntervalId) {
        clearInterval(idiomQuestWheelCountdownIntervalId);
        idiomQuestWheelCountdownIntervalId = null;
    }
}

function startWheelMidnightCountdownTimer() {
    stopWheelMidnightCountdownTimer();
    idiomQuestWheelCountdownIntervalId = setInterval(() => {
        const wheelLayer = document.getElementById('idiomQuestWheelLayer');
        const prevDateKey = idiomQuestState.wheel ? idiomQuestState.wheel.dateKey : '';
        syncWheelDailyState();

        if (!wheelLayer || !wheelLayer.classList.contains('is-active')) {
            if (prevDateKey !== idiomQuestState.wheel.dateKey) {
                updatePrizeWheelControlsUi();
            }
            stopWheelMidnightCountdownTimer();
            return;
        }

        updatePrizeWheelControlsUi();

        if (prevDateKey !== idiomQuestState.wheel.dateKey && !idiomQuestWheelPhysicsState.isSpinning) {
            const resultPill = document.getElementById('idiomQuestWheelResultPill');
            if (resultPill) {
                resultPill.classList.remove('is-winner');
                resultPill.textContent = 'New day! Tap SPIN (FREE) to try your luck!';
            }
        }
    }, 15000);
}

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
 * WEIGHTED RANDOM SELECTION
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
 * STOPPING ANGLE & KINEMATIC DISPLACEMENT CALCULATION
 * Each section i has centre angle phi_i = i * 45° inside the wheel rotor.
 * Aligning section i with the top pointer (0°) requires:
 *   (phi_i + theta_final) mod 360° === 0°
 *   => theta_target = (360° - phi_i) mod 360°.
 */
function calculateWheelSpinKinematics(currentAngleDeg, selectedSection, fullRotations = 6, durationSec = 4.5) {
    const pointerAngleDeg = 0;
    const targetNormalizedDeg = normalizeDegrees360(pointerAngleDeg - selectedSection.centerAngleDeg);
    const currentNormalizedDeg = normalizeDegrees360(currentAngleDeg);

    const deltaToTargetDeg = normalizeDegrees360(targetNormalizedDeg - currentNormalizedDeg);
    const totalDisplacementDeg = fullRotations * 360 + deltaToTargetDeg;
    const finalAngleDeg = currentAngleDeg + totalDisplacementDeg;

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
    idiomQuestWheelPhysicsState.isWatchingAd = false;
}

function updatePrizeWheelControlsUi() {
    const spinBtn = document.getElementById('idiomQuestWheelSpinBtn');
    const spinBtnMain = document.getElementById('idiomQuestWheelSpinBtnMain');
    const spinBtnSub = document.getElementById('idiomQuestWheelSpinBtnSub');
    const closeWheelBtn = document.getElementById('idiomQuestCloseWheelBtn');
    const homeSpinBadge = document.getElementById('idiomQuestWheelSpinBadge');

    const { bonusSpins, hasDailyFreeSpin, adSpinsRemaining, totalSpinsLeft } = getWheelSpinAllowance();
    const isBusy = idiomQuestWheelPhysicsState.isSpinning || idiomQuestWheelPhysicsState.isWatchingAd;

    if (homeSpinBadge) {
        homeSpinBadge.textContent = String(totalSpinsLeft);
        homeSpinBadge.classList.toggle('is-hidden', totalSpinsLeft <= 0);
    }

    if (spinBtn && spinBtnMain && spinBtnSub) {
        spinBtn.classList.remove('is-ad-mode');
        spinBtnSub.classList.add('is-hidden');
        spinBtnSub.textContent = '';

        if (idiomQuestWheelPhysicsState.isWatchingAd) {
            spinBtn.disabled = true;
            spinBtnMain.textContent = 'LOADING AD...';
        } else if (idiomQuestWheelPhysicsState.isSpinning) {
            spinBtn.disabled = true;
            spinBtnMain.textContent = 'SPINNING...';
        } else if (bonusSpins > 0) {
            // Bonus spin won from the "Free Spin" slice — uses neither daily free spin nor ad spins
            spinBtn.disabled = false;
            spinBtnMain.textContent = 'SPIN (FREE)';
            spinBtnSub.textContent = bonusSpins > 1 ? `BONUS EXTRA SPINS (${bonusSpins} LEFT)` : 'BONUS EXTRA SPIN';
            spinBtnSub.classList.remove('is-hidden');
        } else if (hasDailyFreeSpin) {
            // Spin #1: 1 Free Daily Spin
            spinBtn.disabled = false;
            spinBtnMain.textContent = 'SPIN (FREE)';
        } else if (adSpinsRemaining > 0) {
            // Spins #2 & #3: 2 Watch-Ad Spins
            spinBtn.disabled = false;
            spinBtn.classList.add('is-ad-mode');
            spinBtnMain.textContent = 'WATCH AD TO SPIN';
            spinBtnSub.textContent = `${adSpinsRemaining} LEFT`;
            spinBtnSub.classList.remove('is-hidden');
        } else {
            // Midnight Countdown Lock
            spinBtn.disabled = true;
            spinBtnMain.textContent = 'NO SPINS LEFT';
            spinBtnSub.textContent = `Next: ${getTimeUntilLocalMidnightText()}`;
            spinBtnSub.classList.remove('is-hidden');
        }
    }

    if (closeWheelBtn) {
        closeWheelBtn.disabled = isBusy;
    }
}

/**
 * Credits the winning prize strictly once after the wheel has come to a complete stop,
 * immediately adding won Coins, Hints, or Reveals (or Bonus Free Spin) to saved totals.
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
        // Immediate extra spin without using up the daily free spin or the 2 ad spins
        idiomQuestState.wheel.bonusSpins = (Number(idiomQuestState.wheel.bonusSpins) || 0) + 1;
        if (resultPill) {
            resultPill.classList.add('is-winner');
            resultPill.textContent = 'Free Spin! Tap SPIN (FREE) for your extra spin!';
        }
    } else {
        const { totalSpinsLeft } = getWheelSpinAllowance();
        if (resultPill) {
            resultPill.classList.remove('is-winner');
            resultPill.textContent = totalSpinsLeft > 0
                ? 'No Reward — Try another spin!'
                : `No Reward — Come back in ${getTimeUntilLocalMidnightText()}!`;
        }
    }

    updateIdiomQuestCoins();
    saveIdiomQuestState();
    updatePrizeWheelControlsUi();
}

/**
 * Rewarded ad hook for Spins #2 & #3.
 * Replace or connect `window.idiomQuestShowRewardedAd` if integrating a native ad SDK.
 */
function triggerWheelRewardedAd(onCompleted) {
    if (typeof window.idiomQuestShowRewardedAd === 'function') {
        window.idiomQuestShowRewardedAd(() => {
            onCompleted();
        });
        return;
    }

    idiomQuestWheelPhysicsState.isWatchingAd = true;
    const resultPill = document.getElementById('idiomQuestWheelResultPill');
    if (resultPill) {
        resultPill.classList.remove('is-winner');
        resultPill.textContent = 'Watching short ad...';
    }
    updatePrizeWheelControlsUi();

    setTimeout(() => {
        idiomQuestWheelPhysicsState.isWatchingAd = false;
        onCompleted();
    }, 900);
}

/**
 * Executes the hybrid weighted-RNG + constant-deceleration physics spin.
 */
function executeWheelSpinPhysics() {
    if (idiomQuestWheelPhysicsState.isSpinning) return;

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

/**
 * Handles tapping the main action button underneath the wheel:
 * - Bonus Free Spin (from Free Spin slice) -> spins immediately
 * - Spin #1 -> 1 Free Daily Spin (spins immediately with no ad)
 * - Spins #2 & #3 -> 2 Watch-Ad Spins (triggers ad, then spins)
 * - All used -> locked until local midnight
 */
function handlePrizeWheelSpin() {
    if (idiomQuestWheelPhysicsState.isSpinning || idiomQuestWheelPhysicsState.isWatchingAd) {
        return;
    }

    const { bonusSpins, hasDailyFreeSpin, adSpinsRemaining } = getWheelSpinAllowance();

    if (bonusSpins > 0) {
        idiomQuestState.wheel.bonusSpins = bonusSpins - 1;
        saveIdiomQuestState();
        executeWheelSpinPhysics();
        return;
    }

    if (hasDailyFreeSpin) {
        idiomQuestState.wheel.freeSpinUsed = true;
        saveIdiomQuestState();
        executeWheelSpinPhysics();
        return;
    }

    if (adSpinsRemaining > 0) {
        triggerWheelRewardedAd(() => {
            syncWheelDailyState();
            const currentAdUsed = Math.max(0, Number(idiomQuestState.wheel.adSpinsUsed) || 0);
            if (currentAdUsed < IDIOM_QUEST_WHEEL_DAILY_AD_SPINS_MAX) {
                idiomQuestState.wheel.adSpinsUsed = currentAdUsed + 1;
                saveIdiomQuestState();
            }
            executeWheelSpinPhysics();
        });
    }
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

    gs.isRevealSelecting = false;
    gs.usedAssistOnCurrentLevel = true;
    updateIdiomQuestCoins();
    saveIdiomQuestState();

    applyRevealedLetterToBox(gIdx, lIdx);
}

function getCategoryMetaForLevel(levelData) {
    const rawCat = String((levelData && levelData.category) || '').toLowerCase();
    const matched = idiomQuestCategories.find((cat) => cat.id === rawCat)
        || idiomQuestCategories.find((cat) => {
            const numId = Number(levelData && levelData.id) || 1;
            return numId >= cat.startLevel && numId < cat.startLevel + 25;
        })
        || idiomQuestCategories[0];

    const completedSet = new Set(idiomQuestState.completedLevels);
    let completedInCategory = 0;
    for (let lvl = matched.startLevel; lvl < matched.startLevel + 25; lvl += 1) {
        if (completedSet.has(lvl)) {
            completedInCategory += 1;
        }
    }

    return {
        category: matched,
        completedCount: Math.min(25, completedInCategory),
        totalCount: 25
    };
}

function completeCurrentGameplayLevel() {
    const gs = idiomQuestGameplayState;
    if (gs.isLevelComplete) return;
    gs.isLevelComplete = true;
    refreshGameplayBoxesUi();

    const levelData = idiomQuestActiveLevelData;
    const completedLevelId = Number(levelData && levelData.id) || getStrictCurrentLevelId();
    const rewardCoins = typeof (levelData && levelData.rewardCoins) === 'number'
        ? levelData.rewardCoins
        : 25;

    const alreadyCompleted = idiomQuestState.completedLevels.includes(completedLevelId);

    if (!alreadyCompleted) {
        idiomQuestState.completedLevels.push(completedLevelId);
        idiomQuestState.coins += rewardCoins;

        const catMetaBefore = getCategoryMetaForLevel(levelData);
        syncCategoryRewardsForCategory(catMetaBefore.category.id);

        const r = idiomQuestState.rewards;
        r.fiveLevelSprint.current = Math.min(
            r.fiveLevelSprint.target,
            r.fiveLevelSprint.current + 1
        );

        if (!gs.usedAssistOnCurrentLevel) {
            r.pureWitStreak.current = Math.min(
                r.pureWitStreak.target,
                r.pureWitStreak.current + 1
            );
        } else {
            r.pureWitStreak.current = 0;
        }

        r.categoryMaster.current = Math.min(
            r.categoryMaster.target,
            catMetaBefore.completedCount
        );
    }

    const nextLevelId = getStrictCurrentLevelId();
    idiomQuestState.currentLevelId = nextLevelId;

    updateIdiomQuestCoins();
    saveIdiomQuestState();

    const catMeta = getCategoryMetaForLevel(levelData);

    idiomQuestLastCompletedInfo = {
        levelId: completedLevelId,
        nextLevelId,
        rewardCoins,
        alreadyCompleted,
        doubled: false,
        categoryTitle: catMeta.category.title,
        categoryImageSrc: catMeta.category.imageSrc || './assets/animals.webp',
        completedCount: catMeta.completedCount,
        totalCount: catMeta.totalCount
    };

    gs.completeTimerId = setTimeout(() => {
        gs.completeTimerId = null;
        openLevelCompletedScreen();
    }, 380);
}

function validateCurrentWordGroupAgainstJson() {
    const gs = idiomQuestGameplayState;
    const gIdx = gs.activeGroupIndex;
    const expectedWord = gs.words[gIdx] || '';
    const enteredWord = (gs.entries[gIdx] || []).join('');

    if (enteredWord.length < expectedWord.length) return;

    if (enteredWord === expectedWord) {
        gs.solvedGroups[gIdx] = true;

        const nextGroup = findNextUnsolvedGroup(gIdx);
        if (nextGroup === -1) {
            completeCurrentGameplayLevel();
            return;
        }

        gs.activeGroupIndex = nextGroup;
        const firstOpenInNext = findNextOpenBoxInGroup(nextGroup, 0);
        gs.activeLetterIndex = firstOpenInNext !== -1 ? firstOpenInNext : 0;
        refreshGameplayBoxesUi();
        return;
    }

    gs.isCheckingWrong = true;
    const groupEl = gs.groupRefs[gIdx];
    if (groupEl) {
        groupEl.classList.remove('is-wrong');
        void groupEl.offsetWidth;
        groupEl.classList.add('is-wrong');
    }
    refreshGameplayBoxesUi();

    gs.wrongTimerId = setTimeout(() => {
        gs.wrongTimerId = null;
        if (groupEl) {
            groupEl.classList.remove('is-wrong');
        }
        const hinted = gs.hintedBoxes[gIdx] || [];
        gs.entries[gIdx] = gs.words[gIdx]
            .split('')
            .map((ch, idx) => (hinted[idx] ? ch : ''));
        gs.isCheckingWrong = false;
        const firstEditable = findNextOpenBoxInGroup(gIdx, 0);
        gs.activeLetterIndex = firstEditable !== -1 ? firstEditable : 0;
        refreshGameplayBoxesUi();
    }, 450);
}

function handleGameplayLetterPress(letter) {
    const gs = idiomQuestGameplayState;
    if (gs.isLevelComplete || gs.isCheckingWrong || gs.isRevealSelecting) return;

    const gIdx = gs.activeGroupIndex;
    const lIdx = gs.activeLetterIndex;

    if (gs.solvedGroups[gIdx]) return;
    if (!gs.entries[gIdx] || lIdx < 0 || lIdx >= gs.entries[gIdx].length) return;
    if (gs.hintedBoxes[gIdx] && gs.hintedBoxes[gIdx][lIdx]) return;

    gs.entries[gIdx][lIdx] = letter;

    const nextOpenIndex = findNextOpenBoxInGroup(gIdx, lIdx + 1);
    if (nextOpenIndex !== -1) {
        gs.activeLetterIndex = nextOpenIndex;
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
    const lIdx = gs.activeLetterIndex;

    if (gs.solvedGroups[gIdx]) return;
    if (!gs.entries[gIdx]) return;

    const hinted = gs.hintedBoxes[gIdx] || [];

    if (gs.entries[gIdx][lIdx] && !hinted[lIdx]) {
        gs.entries[gIdx][lIdx] = '';
        refreshGameplayBoxesUi();
        return;
    }

    for (let i = lIdx - 1; i >= 0; i -= 1) {
        if (gs.entries[gIdx][i] && !hinted[i]) {
            gs.entries[gIdx][i] = '';
            gs.activeLetterIndex = i;
            refreshGameplayBoxesUi();
            return;
        }
    }
}

function renderActiveGameplayLevel() {
    const photoImgEl = document.getElementById('idiomQuestPuzzlePhotoImg');
    const slotsContainerEl = document.getElementById('idiomQuestSentenceSlots');
    const trayContainerEl = document.getElementById('idiomQuestLetterTray');

    if (!photoImgEl || !slotsContainerEl || !trayContainerEl) return;

    if (idiomQuestGameplayState.wrongTimerId) {
        clearTimeout(idiomQuestGameplayState.wrongTimerId);
    }
    if (idiomQuestGameplayState.completeTimerId) {
        clearTimeout(idiomQuestGameplayState.completeTimerId);
    }

    if (!idiomQuestActiveLevelData) {
        const strictCurrentId = getStrictCurrentLevelId();
        idiomQuestActiveLevelData = getLevelById(strictCurrentId) || idiomQuestLevelsList[0] || null;
    }

    const levelData = idiomQuestActiveLevelData;
    if (!levelData) {
        slotsContainerEl.innerHTML = '';
        trayContainerEl.innerHTML = '';
        return;
    }

    const levelCat = levelData.category || getCategoryIdForLevelId(levelData.id);
    syncCategoryRewardsForCategory(levelCat);

    photoImgEl.src = levelData.image || `./assets/level-${levelData.id}.webp`;
    photoImgEl.alt = `Level ${levelData.id} Idiom Clue`;

    const words = String(levelData.answer || '')
        .toUpperCase()
        .trim()
        .split(/\s+/)
        .filter(Boolean);

    idiomQuestGameplayState = {
        words,
        groupRefs: [],
        boxRefs: [],
        entries: words.map((word) => Array(word.length).fill('')),
        hintedBoxes: words.map((word) => Array(word.length).fill(false)),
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

    slotsContainerEl.innerHTML = '';
    words.forEach((word, gIdx) => {
        const wordGroup = document.createElement('div');
        wordGroup.className = 'idiomquest-word-group';
        const wordBoxes = [];

        for (let lIdx = 0; lIdx < word.length; lIdx += 1) {
            const box = document.createElement('div');
            box.className = 'idiomquest-answer-box';

            const letterSpan = document.createElement('span');
            letterSpan.className = 'idiomquest-box-letter';
            box.appendChild(letterSpan);

            box.addEventListener('click', () => {
                selectGameplayBox(gIdx, lIdx);
            });

            wordGroup.appendChild(box);
            wordBoxes.push(box);
        }

        slotsContainerEl.appendChild(wordGroup);
        idiomQuestGameplayState.groupRefs.push(wordGroup);
        idiomQuestGameplayState.boxRefs.push(wordBoxes);
    });

    refreshGameplayBoxesUi();

    const trayLetters = buildLevelTrayLetters(levelData.answer, levelData.extraLetters);
    trayContainerEl.innerHTML = '';

    trayLetters.forEach((letter) => {
        const tileBtn = document.createElement('button');
        tileBtn.type = 'button';
        tileBtn.className = 'idiomquest-letter-tile';
        tileBtn.textContent = letter;
        tileBtn.setAttribute('aria-label', `Letter ${letter}`);
        tileBtn.addEventListener('click', () => {
            handleGameplayLetterPress(letter);
        });
        trayContainerEl.appendChild(tileBtn);
    });

    const backspaceBtn = document.createElement('button');
    backspaceBtn.type = 'button';
    backspaceBtn.className = 'idiomquest-letter-tile idiomquest-letter-tile--backspace';
    backspaceBtn.setAttribute('aria-label', 'Backspace');
    backspaceBtn.innerHTML = getBackspaceIconSvg();
    backspaceBtn.addEventListener('click', handleGameplayBackspacePress);
    trayContainerEl.appendChild(backspaceBtn);
}

/* LEVEL COMPLETED SCREEN RENDERING */
function renderLevelCompletedScreen() {
    const info = idiomQuestLastCompletedInfo;
    if (!info) return;

    const levelTitleEl = document.getElementById('idiomQuestCompleteLevelTitle');
    const earnedValueEl = document.getElementById('idiomQuestCompleteEarnedValue');
    const doubleBtnEl = document.getElementById('idiomQuestDoubleCoinsBtn');
    const catNameEl = document.getElementById('idiomQuestCompleteCategoryName');
    const barFillEl = document.getElementById('idiomQuestCompleteBarFill');
    const barTextEl = document.getElementById('idiomQuestCompleteBarText');
    const catImgEl = document.getElementById('idiomQuestCompleteCategoryImg');

    if (levelTitleEl) {
        levelTitleEl.textContent = `Level ${info.levelId}`;
    }

    if (earnedValueEl) {
        const displayedCoins = info.doubled ? info.rewardCoins * 2 : info.rewardCoins;
        earnedValueEl.textContent = String(displayedCoins);
    }

    if (doubleBtnEl) {
        doubleBtnEl.disabled = Boolean(info.doubled);
        const subEl = doubleBtnEl.querySelector('.idiomquest-double-coins-sub');
        if (subEl) {
            subEl.textContent = info.doubled ? 'Claimed' : 'Claim';
        }
    }

    if (catNameEl) {
        catNameEl.textContent = info.categoryTitle;
    }

    if (barFillEl) {
        const pct = Math.min(100, Math.round((info.completedCount / info.totalCount) * 100));
        barFillEl.style.width = `${pct}%`;
    }

    if (barTextEl) {
        barTextEl.textContent = `${info.completedCount}/${info.totalCount}`;
    }

    if (catImgEl) {
        catImgEl.src = info.categoryImageSrc;
        catImgEl.alt = `${info.categoryTitle} Category`;
    }
}

function handleDoubleCoinsClaim() {
    const info = idiomQuestLastCompletedInfo;
    if (!info || info.doubled) return;

    info.doubled = true;
    idiomQuestState.coins += info.rewardCoins;
    updateIdiomQuestCoins();
    saveIdiomQuestState();
    renderLevelCompletedScreen();
}

function handleNextLevelFromComplete() {
    const nextLevelId = getStrictCurrentLevelId();
    const nextLevel = getLevelById(nextLevelId);

    if (nextLevel) {
        idiomQuestActiveLevelData = nextLevel;
        openGameplayScreen(nextLevel.id);
    } else {
        showIdiomQuestScreen('home');
    }
}

/* CATEGORY ICONS */
function getCategoryIconSvg(type) {
    const icons = {
        paw: '<svg viewBox="0 0 24 24"><circle cx="6.5" cy="9.5" r="2"/><circle cx="10" cy="6.5" r="2"/><circle cx="14" cy="6.5" r="2"/><circle cx="17.5" cy="9.5" r="2"/><path d="M12 11.5c-3 0-5.5 2.1-5.5 4.6 0 1.4 1.1 2.4 2.5 2.4 1.1 0 1.9-.4 3-.4s1.9.4 3 .4c1.4 0 2.5-1 2.5-2.4 0-2.5-2.5-4.6-5.5-4.6Z"/></svg>',
        food: '<svg viewBox="0 0 24 24"><path d="M11 3v6a2 2 0 0 1-2 2v10H7V11a2 2 0 0 1-2-2V3h2v5h1V3h2v5h1V3h2Zm6 0c1.7 0 3 2.2 3 5 0 2.1-.8 3.9-2 4.6V21h-2v-8.4c-1.2-.7-2-2.5-2-4.6 0-2.8 1.3-5 3-5Z"/></svg>',
        heart: '<svg viewBox="0 0 24 24"><path d="M12 20.5 4.6 13.4A4.7 4.7 0 0 1 11.2 6.8L12 7.6l.8-.8a4.7 4.7 0 0 1 6.6 6.6L12 20.5Z"/></svg>',
        tree: '<svg viewBox="0 0 24 24"><path d="M12 3 6.5 11h3.2L6 16.5h4.8V21h2.4v-4.5H18L14.3 11h3.2L12 3Z"/></svg>',
        coins: '<svg viewBox="0 0 24 24"><ellipse cx="10" cy="7" rx="6" ry="2.8"/><path d="M4 10.5v3c0 1.5 2.7 2.8 6 2.8s6-1.3 6-2.8v-3c-1.3 1.1-3.5 1.8-6 1.8s-4.7-.7-6-1.8Zm0 5v3c0 1.5 2.7 2.8 6 2.8s6-1.3 6-2.8v-3c-1.3 1.1-3.5 1.8-6 1.8s-4.7-.7-6-1.8Z"/></svg>',
        clock: '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm1 9.4 3.2 1.9-1 1.7L11 13.5V7h2v5.4Z"/></svg>',
        trophy: '<svg viewBox="0 0 24 24"><path d="M7 4h10v3a5 5 0 0 1-4 4.9V15h3v2H8v-2h3v-3.1A5 5 0 0 1 7 7V4Zm-3 1h2v3a3 3 0 0 1-2-2.8V5Zm16 0v.2A3 3 0 0 1 18 8V5h2Z"/></svg>',
        compass: '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm3.7 5.3-2.2 5.2-5.2 2.2 2.2-5.2 5.2-2.2Z"/></svg>',
        smile: '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-3 6.2a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6Zm6 0a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6ZM12 17.2c-2.3 0-4.2-1.4-4.8-3.4h9.6c-.6 2-2.5 3.4-4.8 3.4Z"/></svg>',
        chat: '<svg viewBox="0 0 24 24"><path d="M4 5h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"/></svg>',
        palette: '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 0 0 18h1.5a2 2 0 0 0 0-4H12a1.5 1.5 0 0 1 0-3h4a5 5 0 0 0 5-5c0-3.3-4-6-9-6Zm-4.5 7A1.3 1.3 0 1 1 7.5 7.4a1.3 1.3 0 0 1 0 2.6Zm3-2.5a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Zm4 0a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Z"/></svg>',
        puzzle: '<svg viewBox="0 0 24 24"><path d="M13 3a2.2 2.2 0 0 1 2.2 2.2V7H18a2 2 0 0 1 2 2v2.8h-1.8a2.2 2.2 0 1 0 0 4.4H20V19a2 2 0 0 1-2 2h-2.8v-1.8a2.2 2.2 0 1 0-4.4 0V21H8a2 2 0 0 1-2-2v-2.8h1.8a2.2 2.2 0 1 0 0-4.4H6V9a2 2 0 0 1 2-2h2.8V5.2A2.2 2.2 0 0 1 13 3Z"/></svg>',
        brain: '<svg viewBox="0 0 24 24"><path d="M9.5 4A3.5 3.5 0 0 0 6 7.5c0 .4.1.8.2 1.2A3.2 3.2 0 0 0 4.5 11.5c0 1.2.7 2.3 1.7 2.8-.1.4-.2.8-.2 1.2A3.5 3.5 0 0 0 9.5 19H11V4H9.5Zm5 0H13v15h1.5a3.5 3.5 0 0 0 3.5-3.5c0-.4-.1-.8-.2-1.2 1-.5 1.7-1.6 1.7-2.8 0-1.3-.8-2.4-1.7-2.8.1-.4.2-.8.2-1.2A3.5 3.5 0 0 0 14.5 4Z"/></svg>',
        home: '<svg viewBox="0 0 24 24"><path d="M12 3.5 3.5 11H6v9h5v-5h2v5h5v-9h2.5L12 3.5Z"/></svg>',
        shield: '<svg viewBox="0 0 24 24"><path d="M12 3 4.5 6.3v5.4c0 4.8 3.2 9.2 7.5 10.3 4.3-1.1 7.5-5.5 7.5-10.3V6.3L12 3Z"/></svg>'
    };
    return icons[type] || icons.paw;
}

function getStoreIconMarkup(item) {
    if (item.imageSrc) {
        return `<img src="${item.imageSrc}" alt="" aria-hidden="true">`;
    }

    if (item.iconType === 'pass-week' || item.iconType === 'pass-month' || item.iconType === 'pass-year') {
        const dayText = item.iconType === 'pass-week'
            ? '7'
            : item.iconType === 'pass-month'
                ? '30'
                : '365';
        const bodyModifier = item.iconType === 'pass-month'
            ? ' idiomquest-pass-calendar-body--30'
            : item.iconType === 'pass-year'
                ? ' idiomquest-pass-calendar-body--365'
                : '';

        return `
            <div class="idiomquest-pass-calendar" aria-hidden="true">
                <div class="idiomquest-pass-calendar-header"></div>
                <div class="idiomquest-pass-calendar-rings">
                    <span class="idiomquest-pass-calendar-ring"></span>
                    <span class="idiomquest-pass-calendar-ring"></span>
                </div>
                <span class="idiomquest-pass-calendar-body${bodyModifier}">${dayText}</span>
            </div>
        `;
    }

    if (item.iconType === 'pass-forever') {
        return '<span class="idiomquest-pass-infinity" aria-hidden="true">&infin;</span>';
    }

    if (item.iconType === 'diamond') {
        return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 4h11l3.5 5.2L12 20.5 3 9.2 6.5 4Zm1.7 2L6.2 9h4.5l1.3-3H8.2Zm7.6 0h-3.8l1.3 3h4.5l-2-3Zm-9.1 5 4.3 6.2L9.6 11H6.7Zm5.3 6.8L14.8 11H9.2l2.8 6.8Zm2.4-.6L18.7 11h-2.9l-1.4 6.2Z"/></svg>';
    }

    if (item.iconType === 'no-ads') {
        return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="#0753a5" stroke-width="2.2"/><line x1="6.2" y1="6.2" x2="17.8" y2="17.8" stroke="#0753a5" stroke-width="2.2" stroke-linecap="round"/><text x="12" y="14.5" text-anchor="middle" font-size="6.8" font-weight="900" fill="#0753a5">ADS</text></svg>';
    }

    return '<img src="./assets/coin.webp" alt="" aria-hidden="true">';
}

/* RENDER PROGRESS CATEGORIES & SLOTS (STRICT SEQUENTIAL UNLOCK) */
function renderIdiomQuestProgressList() {
    const listEl = document.getElementById('idiomQuestProgressList');
    if (!listEl) return;

    listEl.innerHTML = '';
    const completedSet = new Set(idiomQuestState.completedLevels);
    const strictCurrentLevelId = getStrictCurrentLevelId();

    idiomQuestCategories.forEach((category) => {
        const isCategoryUnlocked = category.unlocked || strictCurrentLevelId >= category.startLevel;
        category.unlocked = isCategoryUnlocked;

        const card = document.createElement('div');
        card.className = 'idiomquest-category-card' + (category.expanded && isCategoryUnlocked ? ' is-expanded' : '');

        const headerBtn = document.createElement('button');
        headerBtn.type = 'button';
        headerBtn.className = 'idiomquest-category-header';
        headerBtn.setAttribute('aria-expanded', String(Boolean(category.expanded && isCategoryUnlocked)));

        const iconWrap = document.createElement('div');
        iconWrap.className = 'idiomquest-category-icon-wrap';
        if (category.imageSrc) {
            const catImg = document.createElement('img');
            catImg.src = category.imageSrc;
            catImg.alt = `${category.title} Category`;
            iconWrap.appendChild(catImg);
        } else {
            iconWrap.innerHTML = getCategoryIconSvg(category.iconType);
        }

        const divider = document.createElement('div');
        divider.className = 'idiomquest-category-divider';

        const meta = document.createElement('div');
        meta.className = 'idiomquest-category-meta';

        const title = document.createElement('div');
        title.className = 'idiomquest-category-title';
        title.textContent = category.title;

        const levels = document.createElement('div');
        levels.className = 'idiomquest-category-levels';
        levels.textContent = category.levelsLabel;

        meta.appendChild(title);
        meta.appendChild(levels);

        const statusBadge = document.createElement('div');
        statusBadge.className = 'idiomquest-category-status';
        if (isCategoryUnlocked) {
            statusBadge.classList.add('is-arrow-badge');
            const isExpanded = Boolean(category.expanded);
            statusBadge.innerHTML = isExpanded
                ? '<svg viewBox="0 0 24 24"><polyline points="7 10 12 15 17 10"/></svg>'
                : '<svg viewBox="0 0 24 24"><polyline points="10 7 15 12 10 17"/></svg>';
        } else {
            statusBadge.innerHTML = '<svg viewBox="0 0 24 24"><path d="M17 10h-1V7a4 4 0 0 0-8 0v3H7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2Zm-7-3a2 2 0 1 1 4 0v3h-4V7Z"/></svg>';
        }

        headerBtn.appendChild(iconWrap);
        headerBtn.appendChild(divider);
        headerBtn.appendChild(meta);
        headerBtn.appendChild(statusBadge);

        headerBtn.addEventListener('click', () => {
            if (!isCategoryUnlocked) {
                return;
            }
            category.expanded = !category.expanded;
            renderIdiomQuestProgressList();
        });

        card.appendChild(headerBtn);

        if (isCategoryUnlocked) {
            const slotsRow = document.createElement('div');
            slotsRow.className = 'idiomquest-category-slots';

            for (let offset = 0; offset < 25; offset += 1) {
                const levelNum = category.startLevel + offset;
                const isCompleted = completedSet.has(levelNum);
                const isPlayableCurrent = !isCompleted && levelNum === strictCurrentLevelId;
                const levelInfo = getLevelById(levelNum);
                const slot = document.createElement('button');
                slot.type = 'button';
                slot.className = 'idiomquest-level-slot';

                if (levelInfo && levelInfo.image) {
                    slot.classList.add('has-photo');
                    const slotImg = document.createElement('img');
                    slotImg.src = levelInfo.image;
                    slotImg.alt = `Level ${levelNum} Preview`;
                    slotImg.className = 'idiomquest-level-slot-img';
                    slotImg.loading = 'lazy';
                    slot.appendChild(slotImg);

                    const scrim = document.createElement('span');
                    scrim.className = 'idiomquest-level-slot-scrim';
                    scrim.setAttribute('aria-hidden', 'true');
                    slot.appendChild(scrim);
                }

                if (isCompleted) {
                    slot.classList.add('is-completed');
                    slot.disabled = true;
                    slot.setAttribute('aria-label', `Level ${levelNum} completed`);
                    slot.insertAdjacentHTML(
                        'beforeend',
                        `<svg viewBox="0 0 24 24"><path d="M9.5 16.6 5.4 12.5l1.4-1.4 2.7 2.7 7.7-7.7 1.4 1.4-9.1 9.1Z"/></svg><span>${levelNum}</span>`
                    );
                } else if (isPlayableCurrent) {
                    slot.classList.add('is-unlocked');
                    slot.setAttribute('aria-label', `Play Level ${levelNum}`);
                    slot.insertAdjacentHTML(
                        'beforeend',
                        `<svg viewBox="0 0 24 24"><path d="M8 5.5c0-.7.8-1.1 1.4-.7l10 6.5a.9.9 0 0 1 0 1.4l-10 6.5c-.6.4-1.4 0-1.4-.7v-13Z"/></svg><span>${levelNum}</span>`
                    );
                    slot.addEventListener('click', () => {
                        openGameplayScreen(levelNum);
                    });
                } else {
                    slot.classList.add('is-locked');
                    slot.disabled = true;
                    slot.setAttribute('aria-label', `Level ${levelNum} locked`);
                    slot.insertAdjacentHTML(
                        'beforeend',
                        `<svg viewBox="0 0 24 24"><path d="M17 10h-1V7a4 4 0 0 0-8 0v3H7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2Zm-7-3a2 2 0 1 1 4 0v3h-4V7Z"/></svg><span>${levelNum}</span>`
                    );
                }

                slotsRow.appendChild(slot);
            }

            card.appendChild(slotsRow);
        }

        listEl.appendChild(card);
    });
}

/* RENDER REWARDS LIST & ALL-CHALLENGES CARD */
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
        renderIdiomQuestRewardsList();
    }, 30000);
}

function renderIdiomQuestRewardsList() {
    const listEl = document.getElementById('idiomQuestRewardsList');
    const summaryEl = document.getElementById('idiomQuestRewardsSummary');
    if (!listEl || !summaryEl) return;

    syncDailyPlayState();
    const r = idiomQuestState.rewards;
    const cards = [
        r.dailyPlay,
        r.freeCoins,
        r.fiveLevelSprint,
        r.pureWitStreak,
        r.categoryMaster
    ];

    listEl.innerHTML = '';

    cards.forEach((item) => {
        const card = document.createElement('div');
        card.className = 'idiomquest-reward-card';

        const iconWrap = document.createElement('div');
        iconWrap.className = 'idiomquest-reward-icon-wrap';
        const iconImg = document.createElement('img');
        iconImg.src = item.imageSrc;
        iconImg.alt = '';
        iconImg.setAttribute('aria-hidden', 'true');
        iconWrap.appendChild(iconImg);

        const divider = document.createElement('div');
        divider.className = 'idiomquest-reward-divider';

        const meta = document.createElement('div');
        meta.className = 'idiomquest-reward-meta';

        const titleEl = document.createElement('div');
        titleEl.className = 'idiomquest-reward-title';
        titleEl.textContent = item.title;

        const subEl = document.createElement('div');
        subEl.className = 'idiomquest-reward-sub';
        if (item.id === 'daily-play' && item.claimed) {
            subEl.textContent = `Next: ${getTimeUntilLocalMidnightText()}`;
        } else {
            subEl.textContent = item.subtitle;
        }

        meta.appendChild(titleEl);
        meta.appendChild(subEl);

        if (!item.isAd) {
            const progressRow = document.createElement('div');
            progressRow.className = 'idiomquest-reward-progress-row';

            const miniTrack = document.createElement('div');
            miniTrack.className = 'idiomquest-reward-mini-track';

            const miniFill = document.createElement('div');
            const ratio = Math.min(1, Math.max(0, item.current / item.target));
            miniFill.className = 'idiomquest-reward-mini-fill' + (ratio >= 1 ? ' is-complete' : '');
            miniFill.style.width = `${Math.round(ratio * 100)}%`;
            miniTrack.appendChild(miniFill);

            const progressLabel = document.createElement('span');
            progressLabel.className = 'idiomquest-reward-progress-label';
            progressLabel.textContent = `${Math.min(item.current, item.target)}/${item.target}`;

            progressRow.appendChild(miniTrack);
            progressRow.appendChild(progressLabel);
            meta.appendChild(progressRow);
        }

        const actionBtn = document.createElement('button');
        actionBtn.type = 'button';
        actionBtn.className = 'idiomquest-reward-action-btn';

        const isReady = item.isAd || (!item.claimed && item.current >= item.target);

        if (item.claimed && !item.isAd) {
            actionBtn.classList.add('is-claimed');
            actionBtn.disabled = true;
            actionBtn.innerHTML = '<span class="idiomquest-reward-action-top">CLAIMED</span>';
        } else if (isReady) {
            actionBtn.classList.add('is-active');
            const topLabel = item.isAd ? 'WATCH AD' : 'CLAIM';
            actionBtn.innerHTML = `
                <span class="idiomquest-reward-action-top">${topLabel}</span>
                <span class="idiomquest-reward-action-bottom">+${item.rewardCoins}</span>
            `;
            actionBtn.addEventListener('click', () => {
                handleClaimSingleReward(item.id);
            });
        } else {
            actionBtn.classList.add('is-locked');
            actionBtn.disabled = true;
            actionBtn.innerHTML = `
                <span class="idiomquest-reward-action-top">LOCKED</span>
                <span class="idiomquest-reward-action-bottom">+${item.rewardCoins}</span>
            `;
        }

        card.appendChild(iconWrap);
        card.appendChild(divider);
        card.appendChild(meta);
        card.appendChild(actionBtn);
        listEl.appendChild(card);
    });

    const threeChallenges = [r.fiveLevelSprint, r.pureWitStreak, r.categoryMaster];
    const completedChallengesCount = threeChallenges.filter((c) => c.claimed).length;
    const allThreeDone = completedChallengesCount === 3;

    let topRightMarkup = `<span class="idiomquest-all-challenges-count">${completedChallengesCount}/3</span>`;
    if (r.allChallengesClaimed) {
        topRightMarkup = '<span class="idiomquest-all-challenges-badge">CLAIMED</span>';
    } else if (allThreeDone) {
        topRightMarkup = '<button type="button" class="idiomquest-all-challenges-claim-btn" id="idiomQuestClaimAllChallengesBtn">CLAIM</button>';
    }

    summaryEl.innerHTML = `
        <div class="idiomquest-all-challenges-card">
            <div class="idiomquest-all-challenges-trophy">
                <img src="./assets/trophy.webp" alt="" aria-hidden="true">
            </div>
            <div class="idiomquest-all-challenges-body">
                <div class="idiomquest-all-challenges-top">
                    <span class="idiomquest-all-challenges-title">All Challenges Completed</span>
                    ${topRightMarkup}
                </div>
                <div class="idiomquest-all-challenges-segments" aria-hidden="true">
                    <span class="idiomquest-all-challenges-seg${completedChallengesCount >= 1 ? ' is-filled' : ''}"></span>
                    <span class="idiomquest-all-challenges-seg${completedChallengesCount >= 2 ? ' is-filled' : ''}"></span>
                    <span class="idiomquest-all-challenges-seg${completedChallengesCount >= 3 ? ' is-filled' : ''}"></span>
                </div>
                <div class="idiomquest-all-challenges-rewards">
                    <span class="idiomquest-all-challenges-reward-item">
                        <img src="./assets/coin.webp" alt="" aria-hidden="true">
                        <span>+${IDIOM_QUEST_ALL_CHALLENGES_REWARD.coins}</span>
                    </span>
                    <span class="idiomquest-all-challenges-sep" aria-hidden="true">|</span>
                    <span class="idiomquest-all-challenges-reward-item">
                        <img src="./assets/hint.webp" alt="" class="idiomquest-rewards-tool-icon" aria-hidden="true">
                        <span>+${IDIOM_QUEST_ALL_CHALLENGES_REWARD.hints}</span>
                    </span>
                    <span class="idiomquest-all-challenges-sep" aria-hidden="true">|</span>
                    <span class="idiomquest-all-challenges-reward-item">
                        <img src="./assets/reveals.webp" alt="" class="idiomquest-rewards-tool-icon" aria-hidden="true">
                        <span>+${IDIOM_QUEST_ALL_CHALLENGES_REWARD.reveals}</span>
                    </span>
                </div>
            </div>
        </div>
    `;

    const claimAllBtn = document.getElementById('idiomQuestClaimAllChallengesBtn');
    if (claimAllBtn) {
        claimAllBtn.addEventListener('click', handleClaimAllChallengesReward);
    }

    if (r.dailyPlay.claimed) {
        startDailyCountdownTimer();
    } else {
        stopDailyCountdownTimer();
    }
}

function handleClaimSingleReward(rewardId) {
    const r = idiomQuestState.rewards;

    if (rewardId === 'free-coins') {
        idiomQuestState.coins += r.freeCoins.rewardCoins;
        updateIdiomQuestCoins();
        saveIdiomQuestState();
        renderIdiomQuestRewardsList();
        return;
    }

    if (rewardId === 'daily-play') {
        syncDailyPlayState();
        if (r.dailyPlay.claimed || r.dailyPlay.current < r.dailyPlay.target) {
            return;
        }
        r.dailyPlay.claimed = true;
        r.dailyPlay.claimedDateKey = getLocalCalendarDateKey();
        idiomQuestState.coins += r.dailyPlay.rewardCoins;
        updateIdiomQuestCoins();
        saveIdiomQuestState();
        renderIdiomQuestRewardsList();
        return;
    }

    const map = {
        '5-level-sprint': r.fiveLevelSprint,
        'pure-wit-streak': r.pureWitStreak,
        'category-master': r.categoryMaster
    };

    const targetItem = map[rewardId];
    if (!targetItem || targetItem.claimed || targetItem.current < targetItem.target) {
        return;
    }

    targetItem.claimed = true;
    idiomQuestState.coins += targetItem.rewardCoins;
    updateIdiomQuestCoins();
    saveIdiomQuestState();
    renderIdiomQuestRewardsList();
}

function handleClaimAllChallengesReward() {
    const r = idiomQuestState.rewards;
    const allDone = r.fiveLevelSprint.claimed && r.pureWitStreak.claimed && r.categoryMaster.claimed;

    if (!allDone || r.allChallengesClaimed) {
        return;
    }

    r.allChallengesClaimed = true;
    idiomQuestState.coins += IDIOM_QUEST_ALL_CHALLENGES_REWARD.coins;
    idiomQuestState.hints += IDIOM_QUEST_ALL_CHALLENGES_REWARD.hints;
    idiomQuestState.reveals += IDIOM_QUEST_ALL_CHALLENGES_REWARD.reveals;

    updateIdiomQuestCoins();
    saveIdiomQuestState();
    renderIdiomQuestRewardsList();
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
            iconWrap.innerHTML = getStoreIconMarkup(item);

            const divider = document.createElement('div');
            divider.className = 'idiomquest-store-divider';

            const meta = document.createElement('div');
            meta.className = 'idiomquest-store-meta';

            const title = document.createElement('div');
            title.className = 'idiomquest-store-title';
            title.textContent = item.title;
            meta.appendChild(title);

            const buyBtn = document.createElement('button');
            buyBtn.type = 'button';
            buyBtn.className = 'idiomquest-store-buy-btn';
            buyBtn.setAttribute('aria-label', `Buy ${item.title} for ${item.price}`);
            buyBtn.innerHTML = `<span class="idiomquest-store-buy-label">BUY</span><span class="idiomquest-store-buy-price">${item.price}</span>`;

            buyBtn.addEventListener('click', () => {
                if (item.type === 'coin' && typeof item.coins === 'number') {
                    idiomQuestState.coins += item.coins;
                    updateIdiomQuestCoins();
                    saveIdiomQuestState();
                }
            });

            if (item.type === 'pass') {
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

                const totalTitle = document.createElement('div');
                totalTitle.className = 'idiomquest-pass-total-title';
                totalTitle.textContent = 'TOTAL';
                totalBlock.appendChild(totalTitle);

                item.totals.forEach((totalLine) => {
                    const lineEl = document.createElement('div');
                    lineEl.className = 'idiomquest-pass-total-line';
                    lineEl.textContent = totalLine;
                    totalBlock.appendChild(lineEl);
                });

                rightCol.appendChild(totalBlock);
                rightCol.appendChild(buyBtn);

                card.appendChild(iconWrap);
                card.appendChild(divider);
                card.appendChild(meta);
                card.appendChild(rightCol);
            } else {
                const sub = document.createElement('div');
                sub.className = 'idiomquest-store-sub';
                sub.textContent = item.subtitle;
                meta.appendChild(sub);

                card.appendChild(iconWrap);
                card.appendChild(divider);
                card.appendChild(meta);
                card.appendChild(buyBtn);
            }

            listEl.appendChild(card);
        });
    });
}

/* SCREEN NAVIGATION */
function showIdiomQuestScreen(screenName) {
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

    if (logoScreen) logoScreen.classList.remove('is-active');
    if (bgImg) bgImg.classList.add('is-active');
    if (loadingLayer) loadingLayer.classList.remove('is-active');

    if (homeLayer) homeLayer.classList.toggle('is-active', screenName === 'home');
    if (wheelLayer) wheelLayer.classList.toggle('is-active', screenName === 'wheel');
    if (progressLayer) progressLayer.classList.toggle('is-active', screenName === 'progress');
    if (rewardsLayer) rewardsLayer.classList.toggle('is-active', screenName === 'rewards');
    if (storeLayer) storeLayer.classList.toggle('is-active', screenName === 'store');
    if (settingsLayer) settingsLayer.classList.toggle('is-active', screenName === 'settings');
    if (gameplayLayer) gameplayLayer.classList.toggle('is-active', screenName === 'gameplay');
    if (completeLayer) completeLayer.classList.toggle('is-active', screenName === 'complete');

    if (screenName === 'rewards') {
        renderIdiomQuestRewardsList();
    } else {
        stopDailyCountdownTimer();
    }

    if (screenName === 'wheel') {
        syncWheelDailyState();
        updatePrizeWheelControlsUi();
        startWheelMidnightCountdownTimer();
    } else {
        stopWheelMidnightCountdownTimer();
    }

    if (screenName === 'home') {
        syncWheelDailyState();
        updatePrizeWheelControlsUi();
    }
}

function openPrizeWheelScreen() {
    idiomQuestPreviousScreen = 'home';
    syncWheelDailyState();
    const resultPill = document.getElementById('idiomQuestWheelResultPill');
    const { bonusSpins, hasDailyFreeSpin, adSpinsRemaining } = getWheelSpinAllowance();

    if (resultPill && !idiomQuestWheelPhysicsState.isSpinning && !idiomQuestWheelPhysicsState.isWatchingAd) {
        resultPill.classList.remove('is-winner');
        if (bonusSpins > 0) {
            resultPill.textContent = 'Bonus Free Spin ready! Tap SPIN (FREE)!';
        } else if (hasDailyFreeSpin) {
            resultPill.textContent = 'Tap SPIN (FREE) to try your luck!';
        } else if (adSpinsRemaining > 0) {
            resultPill.textContent = `Watch a short ad for a spin (${adSpinsRemaining} left today)!`;
        } else {
            resultPill.textContent = `Daily spins used! Resets in ${getTimeUntilLocalMidnightText()}.`;
        }
    }

    updatePrizeWheelControlsUi();
    showIdiomQuestScreen('wheel');
}

function openGameplayScreen(levelId) {
    const strictCurrentId = getStrictCurrentLevelId();
    const requestedId = Number(levelId);
    const targetLevelId = requestedId === strictCurrentId ? requestedId : strictCurrentId;
    const foundLevel = getLevelById(targetLevelId) || idiomQuestLevelsList[0] || null;
    if (foundLevel) {
        idiomQuestActiveLevelData = foundLevel;
    }
    renderActiveGameplayLevel();
    showIdiomQuestScreen('gameplay');
}

function openLevelCompletedScreen() {
    renderLevelCompletedScreen();
    showIdiomQuestScreen('complete');
}

/* BOOTSTRAP & INTRO TRANSITION */
document.addEventListener('DOMContentLoaded', () => {
    const logoScreen = document.getElementById('idiomQuestLogoScreen');
    const logoImg = document.getElementById('idiomQuestLogoImg');
    const bgImg = document.getElementById('idiomQuestBgImg');
    const loadingLayer = document.getElementById('idiomQuestLoadingLayer');
    const progressFill = document.getElementById('idiomQuestProgressFill');
    const settingsBtn = document.getElementById('idiomQuestSettingsBtn');
    const wheelBtn = document.getElementById('idiomQuestWheelBtn');
    const closeWheelBtn = document.getElementById('idiomQuestCloseWheelBtn');
    const wheelSpinBtn = document.getElementById('idiomQuestWheelSpinBtn');
    const closeSettingsBtn = document.getElementById('idiomQuestCloseSettingsBtn');
    const closeProgressBtn = document.getElementById('idiomQuestCloseProgressBtn');
    const closeRewardsBtn = document.getElementById('idiomQuestCloseRewardsBtn');
    const closeStoreBtn = document.getElementById('idiomQuestCloseStoreBtn');
    const gameplayHomeBtn = document.getElementById('idiomQuestGameplayHomeBtn');
    const completeHomeBtn = document.getElementById('idiomQuestCompleteHomeBtn');
    const doubleCoinsBtn = document.getElementById('idiomQuestDoubleCoinsBtn');
    const nextLevelBtn = document.getElementById('idiomQuestNextLevelBtn');
    const hintBtn = document.getElementById('idiomQuestHintBtn');
    const revealBtn = document.getElementById('idiomQuestRevealBtn');
    const revealCancelBtn = document.getElementById('idiomQuestRevealCancelBtn');
    const musicBtn = document.getElementById('idiomQuestMusicBtn');
    const soundBtn = document.getElementById('idiomQuestSoundBtn');
    const languageCard = document.getElementById('idiomQuestLanguageCard');
    const helpCard = document.getElementById('idiomQuestHelpCard');
    const playBtn = document.getElementById('idiomQuestPlayBtn');
    const statsBtn = document.getElementById('idiomQuestStatsBtn');
    const giftBtn = document.getElementById('idiomQuestGiftBtn');
    const storeBtn = document.getElementById('idiomQuestStoreBtn');
    const footerBtns = document.querySelectorAll('.idiomquest-footer-btn');
    const deleteModal = document.getElementById('idiomQuestDeleteModal');
    const deleteCloseBtn = document.getElementById('idiomQuestDeleteCloseBtn');
    const deleteNoBtn = document.getElementById('idiomQuestDeleteNoBtn');
    const deleteYesBtn = document.getElementById('idiomQuestDeleteYesBtn');

    let sequenceStarted = false;

    const levelsReadyPromise = loadLevelsFromJson();

    syncDailyPlayState();
    syncWheelDailyState();
    updateIdiomQuestCoins();
    syncIdiomQuestAudioUi();
    renderPrizeWheelSections();
    updatePrizeWheelControlsUi();
    renderIdiomQuestProgressList();
    renderIdiomQuestRewardsList();
    renderIdiomQuestStoreList();

    function startIntroSequence() {
        if (sequenceStarted) return;
        sequenceStarted = true;

        setTimeout(() => {
            logoScreen.classList.remove('is-active');
            bgImg.classList.add('is-active');
            loadingLayer.classList.add('is-active');

            const loadDurationMs = 1800;
            const startTime = performance.now();

            function animateProgress(now) {
                const elapsed = now - startTime;
                const progress = Math.min((elapsed / loadDurationMs) * 100, 100);
                progressFill.style.width = `${progress}%`;

                if (progress < 100) {
                    requestAnimationFrame(animateProgress);
                } else {
                    levelsReadyPromise.finally(() => {
                        renderIdiomQuestProgressList();
                        setTimeout(() => {
                            showIdiomQuestScreen('home');
                        }, 220);
                    });
                }
            }

            requestAnimationFrame(animateProgress);
        }, 2000);
    }

    if (logoImg.complete) {
        startIntroSequence();
    } else {
        logoImg.addEventListener('load', startIntroSequence, { once: true });
        logoImg.addEventListener('error', startIntroSequence, { once: true });
    }

    // Prize Wheel Controls (Home Screen Bottom-Right Mini Card -> Full-Screen Spin Wheel)
    if (wheelBtn) {
        wheelBtn.addEventListener('click', () => {
            openPrizeWheelScreen();
        });
    }

    if (closeWheelBtn) {
        closeWheelBtn.addEventListener('click', () => {
            if (idiomQuestWheelPhysicsState.isSpinning || idiomQuestWheelPhysicsState.isWatchingAd) {
                return;
            }
            showIdiomQuestScreen('home');
        });
    }

    if (wheelSpinBtn) {
        wheelSpinBtn.addEventListener('click', handlePrizeWheelSpin);
    }

    // Navigation Controls
    settingsBtn.addEventListener('click', () => {
        idiomQuestPreviousScreen = 'home';
        showIdiomQuestScreen('settings');
    });

    closeSettingsBtn.addEventListener('click', () => {
        showIdiomQuestScreen(idiomQuestPreviousScreen || 'home');
    });

    closeProgressBtn.addEventListener('click', () => {
        showIdiomQuestScreen('home');
    });

    closeRewardsBtn.addEventListener('click', () => {
        showIdiomQuestScreen('home');
    });

    closeStoreBtn.addEventListener('click', () => {
        showIdiomQuestScreen('home');
    });

    gameplayHomeBtn.addEventListener('click', () => {
        showIdiomQuestScreen('home');
    });

    if (completeHomeBtn) {
        completeHomeBtn.addEventListener('click', () => {
            showIdiomQuestScreen('home');
        });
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

    // Audio Controls
    musicBtn.addEventListener('click', () => {
        idiomQuestState.musicEnabled = !idiomQuestState.musicEnabled;
        syncIdiomQuestAudioUi();
        saveIdiomQuestState();
    });

    soundBtn.addEventListener('click', () => {
        idiomQuestState.soundEnabled = !idiomQuestState.soundEnabled;
        syncIdiomQuestAudioUi();
        saveIdiomQuestState();
    });

    // Settings Rows
    languageCard.addEventListener('click', () => {
        // Ready for Language selection view
    });

    helpCard.addEventListener('click', () => {
        // Ready for Help view
    });

    // Home Actions
    playBtn.addEventListener('click', async () => {
        if (idiomQuestLevelsList.length === 0) {
            await loadLevelsFromJson();
        }
        const strictCurrentId = getStrictCurrentLevelId();
        openGameplayScreen(strictCurrentId);
    });

    statsBtn.addEventListener('click', () => {
        renderIdiomQuestProgressList();
        showIdiomQuestScreen('progress');
    });

    giftBtn.addEventListener('click', () => {
        showIdiomQuestScreen('rewards');
    });

    storeBtn.addEventListener('click', () => {
        showIdiomQuestScreen('store');
    });

    function openDeleteAccountModal() {
        if (deleteModal) {
            deleteModal.classList.add('is-active');
        }
    }

    function closeDeleteAccountModal() {
        if (deleteModal) {
            deleteModal.classList.remove('is-active');
        }
    }

    footerBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const footerAction = btn.dataset.footer;
            if (footerAction === 'delete-account') {
                openDeleteAccountModal();
            }
        });
    });

    if (deleteCloseBtn) {
        deleteCloseBtn.addEventListener('click', closeDeleteAccountModal);
    }

    if (deleteNoBtn) {
        deleteNoBtn.addEventListener('click', closeDeleteAccountModal);
    }

    if (deleteYesBtn) {
        deleteYesBtn.addEventListener('click', () => {
            closeDeleteAccountModal();
            resetIdiomQuestAccountCompletely();
            showIdiomQuestScreen('home');
        });
    }

    if (deleteModal) {
        deleteModal.addEventListener('click', (event) => {
            if (event.target === deleteModal) {
                closeDeleteAccountModal();
            }
        });
    }

    lockIdiomQuestPortrait();
});

window.addEventListener('load', lockIdiomQuestPortrait);
