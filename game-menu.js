const IDIOM_QUEST_STORAGE_KEY = 'idiomquest_save_v1';
const IDIOM_QUEST_LEVELS_URL = './level.json';
const IDIOM_QUEST_HINT_COST = 100;
const IDIOM_QUEST_REVEAL_COST = 200;

/* PRIZE WHEEL CONFIGURATION (8 EQUALLY SIZED 45° SECTIONS, NON-OVERLAPPING [min, max)) */
const IDIOM_QUEST_WHEEL_SECTION_COUNT = 8;
const IDIOM_QUEST_WHEEL_SECTION_ANGLE_DEG = 360 / IDIOM_QUEST_WHEEL_SECTION_COUNT; // 45°
const IDIOM_QUEST_WHEEL_POINTER_ANGLE_DEG = 0; // Top pointer at 12 o'clock (0°)
const IDIOM_QUEST_WHEEL_AD_SPINS_PER_DAY = 2;
const IDIOM_QUEST_WHEEL_SPIN_DURATION_SEC = 4.4;
const IDIOM_QUEST_WHEEL_MIN_EXTRA_TURNS = 5;

const idiomQuestWheelPrizes = [
    {
        index: 0,
        id: 'coins-50',
        label: '50 Coins',
        displayValue: '50',
        minProb: 0,
        maxProb: 20,
        color: '#ffe600',
        iconType: 'image',
        iconSrc: './assets/coin.webp',
        rewardType: 'coins',
        amount: 50
    },
    {
        index: 1,
        id: 'hint-1',
        label: '1 Hint',
        displayValue: '1',
        minProb: 20,
        maxProb: 35,
        color: '#168bea',
        iconType: 'image',
        iconSrc: './assets/hint.webp',
        rewardType: 'hints',
        amount: 1
    },
    {
        index: 2,
        id: 'coins-10',
        label: '10 Coins',
        displayValue: '10',
        minProb: 35,
        maxProb: 60,
        color: '#4cd932',
        iconType: 'image',
        iconSrc: './assets/coin.webp',
        rewardType: 'coins',
        amount: 10
    },
    {
        index: 3,
        id: 'free-spin',
        label: 'Free Spin',
        displayValue: 'Free Spin',
        minProb: 60,
        maxProb: 65,
        color: '#9b4dff',
        iconType: 'symbol',
        symbol: '↻',
        rewardType: 'free_spin',
        amount: 1
    },
    {
        index: 4,
        id: 'coins-100',
        label: '100 Coins',
        displayValue: '100',
        minProb: 65,
        maxProb: 80,
        color: '#1cd8f6',
        iconType: 'image',
        iconSrc: './assets/coin.webp',
        rewardType: 'coins',
        amount: 100
    },
    {
        index: 5,
        id: 'no-reward',
        label: 'No Reward',
        displayValue: 'No Reward',
        minProb: 80,
        maxProb: 90,
        color: '#f23827',
        iconType: 'symbol',
        symbol: '✕',
        rewardType: 'none',
        amount: 0
    },
    {
        index: 6,
        id: 'reveal-1',
        label: '1 Reveal',
        displayValue: '1',
        minProb: 90,
        maxProb: 95,
        color: '#8c3eff',
        iconType: 'image',
        iconSrc: './assets/reveals.webp',
        rewardType: 'reveals',
        amount: 1
    },
    {
        index: 7,
        id: 'coins-200',
        label: '200 Coins',
        displayValue: '200',
        minProb: 95,
        maxProb: 100,
        color: '#00c4a7',
        iconType: 'image',
        iconSrc: './assets/coin.webp',
        rewardType: 'coins',
        amount: 200
    }
];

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

const idiomQuestDefaultWheel = {
    dateKey: null,
    freeSpinUsed: false,
    adSpinsUsed: 0,
    bonusSpins: 0,
    currentAngleDeg: 0
};

const idiomQuestDefaultState = {
    coins: 1200,
    hints: 0,
    reveals: 0,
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
    },
    wheel: { ...idiomQuestDefaultWheel }
};

function createFreshIdiomQuestState() {
    return {
        coins: idiomQuestDefaultState.coins,
        hints: idiomQuestDefaultState.hints,
        reveals: idiomQuestDefaultState.reveals,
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
        },
        wheel: { ...idiomQuestDefaultWheel }
    };
}

let idiomQuestPreviousScreen = 'home';
let idiomQuestLevelsList = [];
let idiomQuestActiveLevelData = null;
let idiomQuestLastCompletedInfo = null;
let idiomQuestDailyCountdownIntervalId = null;

/* WHEEL PHYSICS & SPIN RUNTIME STATE */
let idiomQuestWheelRuntime = {
    isSpinning: false,
    rafId: null,
    spinToken: 0,
    currentAngleDeg: 0
};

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

function mergeWheelState(savedWheel) {
    if (!savedWheel || typeof savedWheel !== 'object') {
        return { ...idiomQuestDefaultWheel };
    }
    const rawAngle = typeof savedWheel.currentAngleDeg === 'number' && Number.isFinite(savedWheel.currentAngleDeg)
        ? savedWheel.currentAngleDeg
        : 0;
    return {
        dateKey: typeof savedWheel.dateKey === 'string' ? savedWheel.dateKey : null,
        freeSpinUsed: Boolean(savedWheel.freeSpinUsed),
        adSpinsUsed: typeof savedWheel.adSpinsUsed === 'number' && savedWheel.adSpinsUsed >= 0
            ? Math.min(IDIOM_QUEST_WHEEL_AD_SPINS_PER_DAY, Math.floor(savedWheel.adSpinsUsed))
            : 0,
        bonusSpins: typeof savedWheel.bonusSpins === 'number' && savedWheel.bonusSpins >= 0
            ? Math.floor(savedWheel.bonusSpins)
            : 0,
        currentAngleDeg: normalizeDegrees360(rawAngle)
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
            },
            wheel: mergeWheelState(parsed.wheel)
        };
    } catch (error) {
        console.error('idiomQuest: Could not load saved game state.', error);
        return createFreshIdiomQuestState();
    }
}

const idiomQuestState = loadIdiomQuestState();
idiomQuestWheelRuntime.currentAngleDeg = normalizeDegrees360(idiomQuestState.wheel.currentAngleDeg || 0);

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
            },
            wheel: {
                dateKey: idiomQuestState.wheel.dateKey,
                freeSpinUsed: idiomQuestState.wheel.freeSpinUsed,
                adSpinsUsed: idiomQuestState.wheel.adSpinsUsed,
                bonusSpins: idiomQuestState.wheel.bonusSpins,
                currentAngleDeg: normalizeDegrees360(idiomQuestWheelRuntime.currentAngleDeg)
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
    cancelActiveWheelAnimation();

    try {
        localStorage.removeItem(IDIOM_QUEST_STORAGE_KEY);
    } catch (error) {
        console.error('idiomQuest: Could not clear saved account storage.', error);
    }

    const freshState = createFreshIdiomQuestState();
    idiomQuestState.coins = freshState.coins;
    idiomQuestState.hints = freshState.hints;
    idiomQuestState.reveals = freshState.reveals;
    idiomQuestState.completedLevels = [];
    idiomQuestState.currentLevelId = 1;
    idiomQuestState.musicEnabled = freshState.musicEnabled;
    idiomQuestState.soundEnabled = freshState.soundEnabled;
    idiomQuestState.language = freshState.language;
    idiomQuestState.rewards = freshState.rewards;
    idiomQuestState.wheel = freshState.wheel;

    idiomQuestWheelRuntime.isSpinning = false;
    idiomQuestWheelRuntime.currentAngleDeg = 0;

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

    const bannerEl = document.getElementById('idiomQuestWheelResultBanner');
    if (bannerEl) {
        bannerEl.textContent = 'Spin to win coins, hints, reveals or a free spin!';
    }

    syncDailyPlayState();
    syncWheelDailyState();
    applyWheelRotationDegrees(0);
    updateIdiomQuestCoins();
    syncIdiomQuestAudioUi();
    renderIdiomQuestProgressList();
    renderIdiomQuestRewardsList();
    renderIdiomQuestStoreList();
    renderIdiomQuestWheelSlices();
    syncIdiomQuestWheelUi();
    renderActiveGameplayLevel();
}

/* =========================================================================
   PRIZE WHEEL: ANGLE MATH, WEIGHTED RANDOMNESS, PHYSICS & DAILY LOOP
   ========================================================================= */

function normalizeDegrees360(deg) {
    const mod = ((Number(deg) % 360) + 360) % 360;
    return mod === 360 ? 0 : mod;
}

function degToRad(deg) {
    return (deg * Math.PI) / 180;
}

function radToDeg(rad) {
    return (rad * 180) / Math.PI;
}

/**
 * Generates an independent random number R in [0, 100) and maps via
 * non-overlapping [minProb, maxProb) intervals to select the winning prize.
 */
function selectPrizeByWeightedProbability() {
    const r = Math.random() * 100;
    for (let i = 0; i < idiomQuestWheelPrizes.length; i += 1) {
        const prize = idiomQuestWheelPrizes[i];
        if (r >= prize.minProb && r < prize.maxProb) {
            return { randomNumber: r, prize };
        }
    }
    const lastPrize = idiomQuestWheelPrizes[idiomQuestWheelPrizes.length - 1];
    return { randomNumber: r, prize: lastPrize };
}

/**
 * Calculates the exact clockwise angular displacement Δθ (in degrees) needed
 * from currentRotationDeg so that the center of `sectionIndex` aligns directly
 * underneath the fixed top pointer (0°).
 *
 * Layout orientation:
 * Section `k` is centered at `k * 45°` clockwise from top when wheel rotation is 0°.
 * When the wheel rotates clockwise by `θ`, section `k`'s center is at:
 *   pointerAngleUnderWheel = normalizeDegrees360(pointerDeg - θ)
 * We want `sectionCenterDeg(sectionIndex) === normalizeDegrees360(pointerDeg - θ_final)`
 * => `θ_final (mod 360) = normalizeDegrees360(pointerDeg - sectionCenterDeg)`.
 */
function calculateWheelStoppingDisplacementDeg(currentRotationDeg, sectionIndex, extraFullTurns = IDIOM_QUEST_WHEEL_MIN_EXTRA_TURNS) {
    const safeIndex = ((Math.floor(sectionIndex) % IDIOM_QUEST_WHEEL_SECTION_COUNT) + IDIOM_QUEST_WHEEL_SECTION_COUNT) % IDIOM_QUEST_WHEEL_SECTION_COUNT;
    const currentMod = normalizeDegrees360(currentRotationDeg);
    const sectionCenterDeg = safeIndex * IDIOM_QUEST_WHEEL_SECTION_ANGLE_DEG;
    const desiredFinalMod = normalizeDegrees360(IDIOM_QUEST_WHEEL_POINTER_ANGLE_DEG - sectionCenterDeg);

    let deltaToTargetMod = normalizeDegrees360(desiredFinalMod - currentMod);
    if (deltaToTargetMod < 0.001) {
        deltaToTargetMod = 0;
    }

    const turns = Math.max(1, Math.floor(extraFullTurns));
    const totalDeltaDeg = turns * 360 + deltaToTargetMod;
    const exactFinalAngleDeg = currentRotationDeg + totalDeltaDeg;

    return {
        currentMod,
        sectionCenterDeg,
        desiredFinalMod,
        deltaToTargetMod,
        totalDeltaDeg,
        exactFinalAngleDeg
    };
}

function applyWheelRotationDegrees(deg) {
    const rotorEl = document.getElementById('idiomQuestWheelRotor');
    if (rotorEl) {
        rotorEl.style.transform = `rotate(${deg}deg)`;
    }
}

function cancelActiveWheelAnimation() {
    idiomQuestWheelRuntime.spinToken += 1;
    if (idiomQuestWheelRuntime.rafId !== null) {
        cancelAnimationFrame(idiomQuestWheelRuntime.rafId);
        idiomQuestWheelRuntime.rafId = null;
    }
    idiomQuestWheelRuntime.isSpinning = false;
}

function syncWheelDailyState() {
    const w = idiomQuestState.wheel;
    const todayKey = getLocalCalendarDateKey();
    if (w.dateKey !== todayKey) {
        w.dateKey = todayKey;
        w.freeSpinUsed = false;
        w.adSpinsUsed = 0;
        // Keep any unspent bonus spins or reset? Daily loop resets daily free & ad spins at local midnight.
        w.bonusSpins = typeof w.bonusSpins === 'number' && w.bonusSpins > 0 ? w.bonusSpins : 0;
    }
}

function getWheelSpinModeInfo() {
    syncWheelDailyState();
    const w = idiomQuestState.wheel;

    if (w.bonusSpins > 0) {
        return {
            mode: 'bonus',
            canSpin: true,
            label: 'BONUS SPIN',
            sub: `${w.bonusSpins} Extra Spin${w.bonusSpins > 1 ? 's' : ''} Ready`
        };
    }

    if (!w.freeSpinUsed) {
        return {
            mode: 'free_daily',
            canSpin: true,
            label: 'SPIN (FREE)',
            sub: '1 Free Daily Spin Available'
        };
    }

    const remainingAds = Math.max(0, IDIOM_QUEST_WHEEL_AD_SPINS_PER_DAY - w.adSpinsUsed);
    if (remainingAds > 0) {
        return {
            mode: 'watch_ad',
            canSpin: true,
            label: `WATCH AD TO SPIN (${remainingAds} LEFT)`,
            sub: `${remainingAds} of ${IDIOM_QUEST_WHEEL_AD_SPINS_PER_DAY} Daily Ad Spins Left`
        };
    }

    return {
        mode: 'locked_midnight',
        canSpin: false,
        label: `Next: ${getTimeUntilLocalMidnightText()}`,
        sub: 'Daily Spins Complete — Resets at Midnight'
    };
}

function syncIdiomQuestWheelUi() {
    const spinBtn = document.getElementById('idiomQuestWheelSpinBtn');
    const spinLabelEl = document.getElementById('idiomQuestWheelSpinLabel');
    const spinSubEl = document.getElementById('idiomQuestWheelSpinSub');

    if (!spinBtn || !spinLabelEl || !spinSubEl) return;

    const info = getWheelSpinModeInfo();
    spinLabelEl.textContent = info.label;
    spinSubEl.textContent = info.sub;
    spinBtn.disabled = idiomQuestWheelRuntime.isSpinning || !info.canSpin;
}

function renderIdiomQuestWheelSlices() {
    const rotorEl = document.getElementById('idiomQuestWheelRotor');
    if (!rotorEl) return;

    rotorEl.innerHTML = '';

    idiomQuestWheelPrizes.forEach((prize, idx) => {
        // Each slice is 45°, centered at idx * 45° (so idx=0 spans -22.5° to +22.5° around top 0°)
        const sliceCenterDeg = idx * IDIOM_QUEST_WHEEL_SECTION_ANGLE_DEG;
        const halfSlice = IDIOM_QUEST_WHEEL_SECTION_ANGLE_DEG / 2;

        const sliceEl = document.createElement('div');
        sliceEl.className = 'idiomquest-wheel-slice';
        sliceEl.style.transform = `rotate(${sliceCenterDeg}deg)`;
        sliceEl.dataset.sectionIndex = String(idx);
        sliceEl.dataset.prizeId = prize.id;

        // Clip wedge from -22.5° to +22.5° relative to slice center using a crisp CSS polygon wedge
        const bgEl = document.createElement('div');
        bgEl.className = 'idiomquest-wheel-slice-bg';
        bgEl.style.backgroundColor = prize.color;
        // Wedge pointing from center (50% 50%) outward to the top arc
        bgEl.style.clipPath = 'polygon(50% 50%, 28.8% 0%, 71.2% 0%)';
        bgEl.style.boxShadow = 'inset 0 0 0 1px rgba(255, 255, 255, 0.35)';

        const contentEl = document.createElement('div');
        contentEl.className = 'idiomquest-wheel-slice-content';

        if (prize.iconType === 'image' && prize.iconSrc) {
            const iconImg = document.createElement('img');
            iconImg.className = 'idiomquest-wheel-slice-icon';
            iconImg.src = prize.iconSrc;
            iconImg.alt = '';
            iconImg.setAttribute('aria-hidden', 'true');
            contentEl.appendChild(iconImg);
        } else {
            const symSpan = document.createElement('span');
            symSpan.className = 'idiomquest-wheel-slice-symbol';
            symSpan.textContent = prize.symbol || '';
            symSpan.setAttribute('aria-hidden', 'true');
            contentEl.appendChild(symSpan);
        }

        const valSpan = document.createElement('span');
        valSpan.className = 'idiomquest-wheel-slice-value';
        valSpan.textContent = prize.displayValue;
        contentEl.appendChild(valSpan);

        sliceEl.appendChild(bgEl);
        sliceEl.appendChild(contentEl);
        rotorEl.appendChild(sliceEl);

        // Ensure halfSlice variable is referenced cleanly
        void halfSlice;
    });

    applyWheelRotationDegrees(idiomQuestWheelRuntime.currentAngleDeg);
}

function deliverPrizeWheelRewardOnce(prize) {
    if (!prize) return;
    const bannerEl = document.getElementById('idiomQuestWheelResultBanner');

    if (prize.rewardType === 'coins') {
        idiomQuestState.coins += prize.amount;
        if (bannerEl) bannerEl.textContent = `Won ${prize.amount} Coins!`;
    } else if (prize.rewardType === 'hints') {
        idiomQuestState.hints += prize.amount;
        if (bannerEl) bannerEl.textContent = `Won ${prize.amount} Hint!`;
    } else if (prize.rewardType === 'reveals') {
        idiomQuestState.reveals += prize.amount;
        if (bannerEl) bannerEl.textContent = `Won ${prize.amount} Reveal!`;
    } else if (prize.rewardType === 'free_spin') {
        idiomQuestState.wheel.bonusSpins += 1;
        if (bannerEl) bannerEl.textContent = 'Won a Bonus Free Spin!';
    } else {
        if (bannerEl) bannerEl.textContent = 'No Reward this spin.';
    }

    idiomQuestState.wheel.currentAngleDeg = normalizeDegrees360(idiomQuestWheelRuntime.currentAngleDeg);
    updateIdiomQuestCoins();
    saveIdiomQuestState();
    syncIdiomQuestWheelUi();
}

function handleIdiomQuestWheelSpinClick() {
    if (idiomQuestWheelRuntime.isSpinning) return;

    const spinInfo = getWheelSpinModeInfo();
    if (!spinInfo.canSpin) {
        syncIdiomQuestWheelUi();
        return;
    }

    // Consume spin quota right when spin starts (bonus spin first, then daily free spin, then ad spin)
    if (spinInfo.mode === 'bonus') {
        idiomQuestState.wheel.bonusSpins = Math.max(0, idiomQuestState.wheel.bonusSpins - 1);
    } else if (spinInfo.mode === 'free_daily') {
        idiomQuestState.wheel.freeSpinUsed = true;
    } else if (spinInfo.mode === 'watch_ad') {
        idiomQuestState.wheel.adSpinsUsed = Math.min(
            IDIOM_QUEST_WHEEL_AD_SPINS_PER_DAY,
            idiomQuestState.wheel.adSpinsUsed + 1
        );
    }

    // Step 1-3: Fresh independent random draw + weighted prize selection BEFORE animation starts
    const { prize } = selectPrizeByWeightedProbability();

    // Step 4-6: Exact stopping angle & rotational kinematics (radians internally, degrees for CSS)
    const startAngleDeg = idiomQuestWheelRuntime.currentAngleDeg;
    const { totalDeltaDeg, exactFinalAngleDeg } = calculateWheelStoppingDisplacementDeg(
        startAngleDeg,
        prize.index,
        IDIOM_QUEST_WHEEL_MIN_EXTRA_TURNS
    );

    const deltaThetaRad = degToRad(totalDeltaDeg);
    const durationSec = IDIOM_QUEST_WHEEL_SPIN_DURATION_SEC;
    // Constant deceleration model: omega_0 = 2 * deltaTheta / T, alpha = 2 * deltaTheta / T^2
    const omega0RadPerSec = (2 * deltaThetaRad) / durationSec;
    const alphaRadPerSec2 = (2 * deltaThetaRad) / (durationSec * durationSec);

    const bannerEl = document.getElementById('idiomQuestWheelResultBanner');
    if (bannerEl) {
        bannerEl.textContent = 'Spinning...';
    }

    idiomQuestWheelRuntime.isSpinning = true;
    idiomQuestWheelRuntime.spinToken += 1;
    const activeToken = idiomQuestWheelRuntime.spinToken;
    saveIdiomQuestState();
    syncIdiomQuestWheelUi();

    const startTimeMs = performance.now();
    let rewardCredited = false;

    function stepWheelPhysics(nowMs) {
        if (activeToken !== idiomQuestWheelRuntime.spinToken) return;

        const elapsedSec = Math.max(0, (nowMs - startTimeMs) / 1000);

        if (elapsedSec < durationSec) {
            // theta(t) = theta_0 + omega_0 * t - 0.5 * alpha * t^2
            const displacedRad = (omega0RadPerSec * elapsedSec) - (0.5 * alphaRadPerSec2 * elapsedSec * elapsedSec);
            const currentDeg = startAngleDeg + radToDeg(displacedRad);
            idiomQuestWheelRuntime.currentAngleDeg = currentDeg;
            applyWheelRotationDegrees(currentDeg);
            idiomQuestWheelRuntime.rafId = requestAnimationFrame(stepWheelPhysics);
            return;
        }

        // Exact arrival at target winning angle with zero residual velocity
        idiomQuestWheelRuntime.currentAngleDeg = exactFinalAngleDeg;
        applyWheelRotationDegrees(exactFinalAngleDeg);
        idiomQuestWheelRuntime.isSpinning = false;
        idiomQuestWheelRuntime.rafId = null;

        if (!rewardCredited) {
            rewardCredited = true;
            deliverPrizeWheelRewardOnce(prize);
        }
    }

    idiomQuestWheelRuntime.rafId = requestAnimationFrame(stepWheelPhysics);
}

function openIdiomQuestWheelScreen(fromScreen) {
    idiomQuestPreviousScreen = fromScreen || 'home';
    const wheelLayer = document.getElementById('idiomQuestWheelLayer');

    syncWheelDailyState();
    renderIdiomQuestWheelSlices();
    updateIdiomQuestCoins();
    syncIdiomQuestWheelUi();

    hideAllIdiomQuestLayers();
    if (wheelLayer) wheelLayer.classList.add('is-active');
    startDailyCountdownTimer();
}

function closeIdiomQuestWheelScreen() {
    if (idiomQuestWheelRuntime.isSpinning) return;
    showIdiomQuestHomeScreen();
}

/* ========================================================================= */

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

    if (hintBtn) {
        hintBtn.disabled = lockedByBusy || gs.isRevealSelecting || !hasTargets || idiomQuestState.coins < IDIOM_QUEST_HINT_COST;
    }

    if (revealBtn) {
        revealBtn.classList.toggle('is-selecting', Boolean(gs.isRevealSelecting));
        revealBtn.disabled = lockedByBusy || gs.isRevealSelecting || !hasTargets || idiomQuestState.coins < IDIOM_QUEST_REVEAL_COST;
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
    if (idiomQuestState.coins < IDIOM_QUEST_HINT_COST) return;

    const targets = getEligibleUnsolvedTargets();
    if (targets.length === 0) return;

    gs.usedAssistOnCurrentLevel = true;
    idiomQuestState.coins -= IDIOM_QUEST_HINT_COST;
    updateIdiomQuestCoins();
    saveIdiomQuestState();

    const chosen = targets[Math.floor(Math.random() * targets.length)];
    applyRevealedLetterToBox(chosen.gIdx, chosen.lIdx);
}

function handleGameplayRevealPress() {
    const gs = idiomQuestGameplayState;
    if (gs.isLevelComplete || gs.isCheckingWrong || gs.isRevealSelecting) return;
    if (idiomQuestState.coins < IDIOM_QUEST_REVEAL_COST) return;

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
    if (idiomQuestState.coins < IDIOM_QUEST_REVEAL_COST) {
        gs.isRevealSelecting = false;
        refreshGameplayBoxesUi();
        return;
    }

    gs.usedAssistOnCurrentLevel = true;
    idiomQuestState.coins -= IDIOM_QUEST_REVEAL_COST;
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

    const slotsContainer = document.getElementById('idiomQuestSentenceSlots');
    if (slotsContainer) {
        slotsContainer.innerHTML = '';

        words.forEach((word, gIdx) => {
            const wordGroupEl = document.createElement('div');
            wordGroupEl.className = 'idiomquest-word-group';
            const wordBoxEls = [];

            for (let lIdx = 0; lIdx < word.length; lIdx += 1) {
                const boxEl = document.createElement('span');
                boxEl.className = 'idiomquest-answer-box';
                boxEl.setAttribute('role', 'button');
                boxEl.setAttribute('tabindex', '0');
                boxEl.setAttribute('aria-label', `Word ${gIdx + 1}, letter ${lIdx + 1}`);

                const letterSpan = document.createElement('span');
                letterSpan.className = 'idiomquest-box-letter';
                boxEl.appendChild(letterSpan);

                boxEl.addEventListener('click', () => {
                    selectGameplayBox(gIdx, lIdx);
                });

                wordGroupEl.appendChild(boxEl);
                wordBoxEls.push(boxEl);
            }

            idiomQuestGameplayState.groupRefs.push(wordGroupEl);
            idiomQuestGameplayState.boxRefs.push(wordBoxEls);
            slotsContainer.appendChild(wordGroupEl);
        });
    }

    const trayEl = document.getElementById('idiomQuestLetterTray');
    if (trayEl) {
        trayEl.innerHTML = '';
        const trayLetters = buildLevelTrayLetters(data.answer, data.extraLetters);

        trayLetters.forEach((letter) => {
            const tileBtn = document.createElement('button');
            tileBtn.type = 'button';
            tileBtn.className = 'idiomquest-letter-tile';
            tileBtn.textContent = letter;
            tileBtn.setAttribute('aria-label', `Letter ${letter}`);
            tileBtn.addEventListener('click', () => {
                handleGameplayLetterPress(letter);
            });
            trayEl.appendChild(tileBtn);
        });

        const backspaceBtn = document.createElement('button');
        backspaceBtn.type = 'button';
        backspaceBtn.className = 'idiomquest-letter-tile idiomquest-letter-tile--backspace';
        backspaceBtn.id = 'idiomQuestBackspaceBtn';
        backspaceBtn.setAttribute('aria-label', 'Delete letter');
        backspaceBtn.innerHTML = getBackspaceIconSvg();
        backspaceBtn.addEventListener('click', () => {
            handleGameplayBackspacePress();
        });
        trayEl.appendChild(backspaceBtn);
    }

    refreshGameplayBoxesUi();
}

/* LEVEL COMPLETED SCREEN RENDERING & ACTIONS */
function renderCompleteScreen() {
    const info = idiomQuestLastCompletedInfo || {
        levelId: 1,
        earnedCoins: 25,
        doubleClaimed: false,
        categoryId: 'animals',
        categoryTitle: 'Animals',
        categoryImage: './assets/animals.webp',
        categoryCompleted: 1,
        categoryTotal: 25,
        hasNextLevel: true,
        nextLevelId: 2,
        nextLevelCategoryId: 'animals'
    };

    const titleEl = document.getElementById('idiomQuestCompleteLevelTitle');
    const earnedEl = document.getElementById('idiomQuestCompleteEarnedValue');
    const doubleBtn = document.getElementById('idiomQuestDoubleCoinsBtn');
    const catNameEl = document.getElementById('idiomQuestCompleteCategoryName');
    const barFillEl = document.getElementById('idiomQuestCompleteBarFill');
    const barTextEl = document.getElementById('idiomQuestCompleteBarText');
    const catImgEl = document.getElementById('idiomQuestCompleteCategoryImg');
    const nextBtn = document.getElementById('idiomQuestNextLevelBtn');

    if (titleEl) {
        titleEl.textContent = `Level ${info.levelId}`;
    }

    const totalEarnedShown = info.doubleClaimed ? info.earnedCoins * 2 : info.earnedCoins;
    if (earnedEl) {
        earnedEl.textContent = String(totalEarnedShown);
    }

    if (doubleBtn) {
        doubleBtn.disabled = Boolean(info.doubleClaimed);
        doubleBtn.innerHTML = info.doubleClaimed
            ? `
                <span class="idiomquest-double-coins-top">
                    <span class="idiomquest-double-coins-badge" aria-hidden="true">2x</span>
                    <span>Doubled!</span>
                </span>
                <span class="idiomquest-double-coins-sub">Claimed</span>
            `
            : `
                <span class="idiomquest-double-coins-top">
                    <span class="idiomquest-double-coins-badge" aria-hidden="true">2x</span>
                    <span>Double Your<br>Coins!</span>
                </span>
                <span class="idiomquest-double-coins-sub">Claim</span>
            `;
    }

    if (catNameEl) {
        catNameEl.textContent = info.categoryTitle;
    }

    const pct = Math.max(0, Math.min(100, Math.round((info.categoryCompleted / info.categoryTotal) * 100)));
    if (barFillEl) {
        barFillEl.style.width = `${pct}%`;
    }
    if (barTextEl) {
        barTextEl.textContent = `${info.categoryCompleted}/${info.categoryTotal}`;
    }

    if (catImgEl && info.categoryImage) {
        catImgEl.src = info.categoryImage;
        catImgEl.alt = `${info.categoryTitle} Category`;
    }

    if (nextBtn) {
        const spanEl = nextBtn.querySelector('span');
        if (spanEl) {
            spanEl.textContent = info.hasNextLevel ? 'Next Level' : 'Back to Home';
        }
    }
}

function handleDoubleCoinsClaim() {
    if (!idiomQuestLastCompletedInfo || idiomQuestLastCompletedInfo.doubleClaimed) return;
    idiomQuestLastCompletedInfo.doubleClaimed = true;
    idiomQuestState.coins += idiomQuestLastCompletedInfo.earnedCoins;
    updateIdiomQuestCoins();
    saveIdiomQuestState();
    renderCompleteScreen();
}

function handleNextLevelClick() {
    const strictNextId = getStrictCurrentLevelId();
    if (!idiomQuestState.completedLevels.includes(strictNextId)) {
        const nextLevel = getLevelById(strictNextId);
        if (nextLevel) {
            const nextCat = String(nextLevel.category || getCategoryIdForLevelId(nextLevel.id));
            syncCategoryRewardsForCategory(nextCat);

            idiomQuestActiveLevelData = nextLevel;
            idiomQuestState.currentLevelId = Number(nextLevel.id);
            saveIdiomQuestState();
            openIdiomQuestGameplayScreen(idiomQuestPreviousScreen, true);
            return;
        }
    }
    showIdiomQuestHomeScreen();
}

/* REWARDS SCREEN RENDERING & LOGIC */
function getTrackedCategoryChallenges() {
    const r = idiomQuestState.rewards;
    return [r.fiveLevelSprint, r.pureWitStreak, r.categoryMaster];
}

function getCompletedCategoryChallengesCount() {
    return getTrackedCategoryChallenges().filter((item) => item.current >= item.target).length;
}

function getRewardCardProgressInfo(item) {
    const clampedCurrent = Math.max(0, Math.min(item.current, item.target));
    const percent = item.target > 0 ? Math.min(100, (clampedCurrent / item.target) * 100) : 0;

    if (item.id === 'daily-play') {
        const countdownText = getTimeUntilLocalMidnightText();
        if (item.claimed) {
            return {
                percent: 100,
                progressText: `Next: ${countdownText}`,
                buttonState: 'claimed',
                topLabel: 'CLAIMED',
                bottomLabel: `+${item.rewardCoins}`
            };
        }
        return {
            percent: 100,
            progressText: `Next: ${countdownText}`,
            buttonState: 'active',
            topLabel: 'CLAIM',
            bottomLabel: `+${item.rewardCoins}`
        };
    }

    if (item.isAd) {
        return {
            percent: 0,
            progressText: 'Watch Ad',
            buttonState: 'active',
            topLabel: 'WATCH',
            bottomLabel: `+${item.rewardCoins}`
        };
    }

    if (item.claimed) {
        return {
            percent: 100,
            progressText: `${clampedCurrent}/${item.target}`,
            buttonState: 'claimed',
            topLabel: 'CLAIMED',
            bottomLabel: `+${item.rewardCoins}`
        };
    }

    if (clampedCurrent >= item.target) {
        return {
            percent: 100,
            progressText: `${clampedCurrent}/${item.target}`,
            buttonState: 'active',
            topLabel: 'CLAIM',
            bottomLabel: `+${item.rewardCoins}`
        };
    }

    return {
        percent,
        progressText: `${clampedCurrent}/${item.target}`,
        buttonState: 'locked',
        topLabel: 'REWARD',
        bottomLabel: `+${item.rewardCoins}`
    };
}

function handleRewardActionClick(challengeKey) {
    const r = idiomQuestState.rewards;
    const item = r[challengeKey];
    if (!item) return;

    if (item.id === 'daily-play') {
        syncDailyPlayState();
        if (item.claimed) return;
        item.claimed = true;
        item.claimedDateKey = getLocalCalendarDateKey();
        idiomQuestState.coins += item.rewardCoins;
        updateIdiomQuestCoins();
        saveIdiomQuestState();
        renderIdiomQuestRewardsList();
        return;
    }

    if (item.isAd) {
        idiomQuestState.coins += item.rewardCoins;
        updateIdiomQuestCoins();
        saveIdiomQuestState();
        renderIdiomQuestRewardsList();
        return;
    }

    if (item.claimed || item.current < item.target) return;

    item.claimed = true;
    idiomQuestState.coins += item.rewardCoins;
    updateIdiomQuestCoins();
    saveIdiomQuestState();
    renderIdiomQuestRewardsList();
}

function handleAllChallengesBonusClaim() {
    const r = idiomQuestState.rewards;
    const completedCount = getCompletedCategoryChallengesCount();
    if (r.allChallengesClaimed || completedCount < 3) return;

    r.allChallengesClaimed = true;
    idiomQuestState.coins += IDIOM_QUEST_ALL_CHALLENGES_REWARD.coins;
    idiomQuestState.hints += IDIOM_QUEST_ALL_CHALLENGES_REWARD.hints;
    idiomQuestState.reveals += IDIOM_QUEST_ALL_CHALLENGES_REWARD.reveals;

    updateIdiomQuestCoins();
    saveIdiomQuestState();
    renderIdiomQuestRewardsList();
}

function stopDailyCountdownTimer() {
    if (idiomQuestDailyCountdownIntervalId !== null) {
        clearInterval(idiomQuestDailyCountdownIntervalId);
        idiomQuestDailyCountdownIntervalId = null;
    }
}

function startDailyCountdownTimer() {
    stopDailyCountdownTimer();
    idiomQuestDailyCountdownIntervalId = setInterval(() => {
        const rewardsLayer = document.getElementById('idiomQuestRewardsLayer');
        const wheelLayer = document.getElementById('idiomQuestWheelLayer');
        const isRewardsOpen = rewardsLayer && rewardsLayer.classList.contains('is-active');
        const isWheelOpen = wheelLayer && wheelLayer.classList.contains('is-active');

        if (!isRewardsOpen && !isWheelOpen) return;

        const prevDailyClaimed = idiomQuestState.rewards.dailyPlay.claimed;
        syncDailyPlayState();
        if (prevDailyClaimed !== idiomQuestState.rewards.dailyPlay.claimed) {
            saveIdiomQuestState();
        }

        if (isRewardsOpen) {
            renderIdiomQuestRewardsList();
        }
        if (isWheelOpen) {
            syncWheelDailyState();
            syncIdiomQuestWheelUi();
        }
    }, 30000);
}

function renderIdiomQuestRewardsList() {
    const listEl = document.getElementById('idiomQuestRewardsList');
    const summaryEl = document.getElementById('idiomQuestRewardsSummary');
    if (!listEl || !summaryEl) return;

    syncDailyPlayState();

    const r = idiomQuestState.rewards;
    const orderedChallenges = [
        { key: 'dailyPlay', data: r.dailyPlay },
        { key: 'freeCoins', data: r.freeCoins },
        { key: 'fiveLevelSprint', data: r.fiveLevelSprint },
        { key: 'pureWitStreak', data: r.pureWitStreak },
        { key: 'categoryMaster', data: r.categoryMaster }
    ];

    listEl.innerHTML = '';

    orderedChallenges.forEach(({ key, data }) => {
        const info = getRewardCardProgressInfo(data);
        const cardEl = document.createElement('div');
        cardEl.className = 'idiomquest-reward-card';
        cardEl.dataset.rewardId = data.id;

        const iconWrapEl = document.createElement('div');
        iconWrapEl.className = 'idiomquest-reward-icon-wrap';
        iconWrapEl.innerHTML = `<img src="${data.imageSrc}" alt="${data.title}">`;

        const dividerEl = document.createElement('div');
        dividerEl.className = 'idiomquest-reward-divider';

        const metaEl = document.createElement('div');
        metaEl.className = 'idiomquest-reward-meta';

        const titleEl = document.createElement('div');
        titleEl.className = 'idiomquest-reward-title';
        titleEl.textContent = data.title;

        const subEl = document.createElement('div');
        subEl.className = 'idiomquest-reward-sub';
        subEl.textContent = data.subtitle;

        const progressRowEl = document.createElement('div');
        progressRowEl.className = 'idiomquest-reward-progress-row';

        const miniTrackEl = document.createElement('div');
        miniTrackEl.className = 'idiomquest-reward-mini-track';

        const miniFillEl = document.createElement('div');
        miniFillEl.className = 'idiomquest-reward-mini-fill';
        if (info.percent >= 100) {
            miniFillEl.classList.add('is-complete');
        }
        miniFillEl.style.width = `${info.percent}%`;
        miniTrackEl.appendChild(miniFillEl);

        const progressLabelEl = document.createElement('span');
        progressLabelEl.className = 'idiomquest-reward-progress-label';
        progressLabelEl.textContent = info.progressText;

        progressRowEl.appendChild(miniTrackEl);
        progressRowEl.appendChild(progressLabelEl);

        metaEl.appendChild(titleEl);
        metaEl.appendChild(subEl);
        metaEl.appendChild(progressRowEl);

        const actionBtnEl = document.createElement('button');
        actionBtnEl.type = 'button';
        actionBtnEl.className = `idiomquest-reward-action-btn is-${info.buttonState}`;
        actionBtnEl.disabled = info.buttonState !== 'active';
        actionBtnEl.innerHTML = `
            <span class="idiomquest-reward-action-top">${info.topLabel}</span>
            <span class="idiomquest-reward-action-bottom">${info.bottomLabel}</span>
        `;

        if (info.buttonState === 'active') {
            actionBtnEl.addEventListener('click', () => {
                handleRewardActionClick(key);
            });
        }

        cardEl.appendChild(iconWrapEl);
        cardEl.appendChild(dividerEl);
        cardEl.appendChild(metaEl);
        cardEl.appendChild(actionBtnEl);

        listEl.appendChild(cardEl);
    });

    const completedCount = getCompletedCategoryChallengesCount();
    const canClaimAll = !r.allChallengesClaimed && completedCount >= 3;

    let rightControlHtml = `<span class="idiomquest-all-challenges-count">${completedCount}/3</span>`;
    if (r.allChallengesClaimed) {
        rightControlHtml = `<span class="idiomquest-all-challenges-badge">CLAIMED</span>`;
    } else if (canClaimAll) {
        rightControlHtml = `<button type="button" class="idiomquest-all-challenges-claim-btn" id="idiomQuestAllChallengesClaimBtn">CLAIM</button>`;
    }

    const segmentsHtml = [0, 1, 2]
        .map((idx) => `<span class="idiomquest-all-challenges-seg${idx < completedCount ? ' is-filled' : ''}"></span>`)
        .join('');

    summaryEl.innerHTML = `
        <div class="idiomquest-all-challenges-card">
            <div class="idiomquest-all-challenges-trophy">
                <img src="./assets/trophy.webp" alt="All Challenges Complete Trophy">
            </div>
            <div class="idiomquest-all-challenges-body">
                <div class="idiomquest-all-challenges-top">
                    <span class="idiomquest-all-challenges-title">All Challenges Complete</span>
                    ${rightControlHtml}
                </div>
                <div class="idiomquest-all-challenges-segments">${segmentsHtml}</div>
                <div class="idiomquest-all-challenges-rewards">
                    <span class="idiomquest-all-challenges-reward-item">
                        <img src="./assets/coin.webp" alt="">
                        <span>+${IDIOM_QUEST_ALL_CHALLENGES_REWARD.coins}</span>
                    </span>
                    <span class="idiomquest-all-challenges-sep" aria-hidden="true">|</span>
                    <span class="idiomquest-all-challenges-reward-item">
                        <img src="./assets/hint.webp" alt="" class="idiomquest-rewards-tool-icon">
                        <span>+${IDIOM_QUEST_ALL_CHALLENGES_REWARD.hints}</span>
                    </span>
                    <span class="idiomquest-all-challenges-sep" aria-hidden="true">|</span>
                    <span class="idiomquest-all-challenges-reward-item">
                        <img src="./assets/reveals.webp" alt="" class="idiomquest-rewards-tool-icon">
                        <span>+${IDIOM_QUEST_ALL_CHALLENGES_REWARD.reveals}</span>
                    </span>
                </div>
            </div>
        </div>
    `;

    const claimAllBtn = document.getElementById('idiomQuestAllChallengesClaimBtn');
    if (claimAllBtn) {
        claimAllBtn.addEventListener('click', handleAllChallengesBonusClaim);
    }
}

/* STORE ICON BUILDER */
function getStoreIconHtml(item) {
    if (item.imageSrc) {
        return `<img src="${item.imageSrc}" alt="${item.title}">`;
    }

    if (item.iconType === 'pass-week') {
        return `
            <div class="idiomquest-pass-calendar" aria-hidden="true">
                <div class="idiomquest-pass-calendar-rings">
                    <span class="idiomquest-pass-calendar-ring"></span>
                    <span class="idiomquest-pass-calendar-ring"></span>
                </div>
                <div class="idiomquest-pass-calendar-header"></div>
                <div class="idiomquest-pass-calendar-body">7</div>
            </div>
        `;
    }

    if (item.iconType === 'pass-month') {
        return `
            <div class="idiomquest-pass-calendar" aria-hidden="true">
                <div class="idiomquest-pass-calendar-rings">
                    <span class="idiomquest-pass-calendar-ring"></span>
                    <span class="idiomquest-pass-calendar-ring"></span>
                </div>
                <div class="idiomquest-pass-calendar-header"></div>
                <div class="idiomquest-pass-calendar-body idiomquest-pass-calendar-body--30">30</div>
            </div>
        `;
    }

    if (item.iconType === 'pass-year') {
        return `
            <div class="idiomquest-pass-calendar" aria-hidden="true">
                <div class="idiomquest-pass-calendar-rings">
                    <span class="idiomquest-pass-calendar-ring"></span>
                    <span class="idiomquest-pass-calendar-ring"></span>
                </div>
                <div class="idiomquest-pass-calendar-header"></div>
                <div class="idiomquest-pass-calendar-body idiomquest-pass-calendar-body--365">365</div>
            </div>
        `;
    }

    if (item.iconType === 'pass-forever') {
        return `<span class="idiomquest-pass-infinity" aria-hidden="true">∞</span>`;
    }

    return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/></svg>';
}

function handleStoreItemPurchase(item) {
    if (!item) return;

    if (item.type === 'coin' && typeof item.coins === 'number') {
        idiomQuestState.coins += item.coins;
        updateIdiomQuestCoins();
        saveIdiomQuestState();
    }
}

function renderIdiomQuestStoreList() {
    const listEl = document.getElementById('idiomQuestStoreList');
    if (!listEl) return;

    listEl.innerHTML = '';

    idiomQuestStoreSections.forEach((group) => {
        const sectionLabelEl = document.createElement('div');
        sectionLabelEl.className = 'idiomquest-store-section-label';
        sectionLabelEl.textContent = group.section;
        listEl.appendChild(sectionLabelEl);

        group.items.forEach((item) => {
            const cardEl = document.createElement('div');
            cardEl.className = item.type === 'pass'
                ? 'idiomquest-store-card idiomquest-store-card--pass'
                : 'idiomquest-store-card';
            cardEl.dataset.storeId = item.id;

            const iconWrapEl = document.createElement('div');
            iconWrapEl.className = 'idiomquest-store-icon-wrap';
            iconWrapEl.innerHTML = getStoreIconHtml(item);

            const dividerEl = document.createElement('div');
            dividerEl.className = 'idiomquest-store-divider';

            const buyBtnEl = document.createElement('button');
            buyBtnEl.type = 'button';
            buyBtnEl.className = 'idiomquest-store-buy-btn';
            buyBtnEl.setAttribute('aria-label', `Buy ${item.title} for ${item.price}`);
            buyBtnEl.innerHTML = `
                <span class="idiomquest-store-buy-label">BUY</span>
                <span class="idiomquest-store-buy-price">${item.price}</span>
            `;
            buyBtnEl.addEventListener('click', () => {
                handleStoreItemPurchase(item);
            });

            if (item.type === 'pass') {
                const metaEl = document.createElement('div');
                metaEl.className = 'idiomquest-store-meta';

                const perksHtml = (item.perks || [])
                    .map((perk) => `<li><span class="idiomquest-pass-check" aria-hidden="true">✓</span><span>${perk}</span></li>`)
                    .join('');

                metaEl.innerHTML = `
                    <div class="idiomquest-store-title">${item.title}</div>
                    <ul class="idiomquest-pass-perks">${perksHtml}</ul>
                `;

                const rightColEl = document.createElement('div');
                rightColEl.className = 'idiomquest-pass-right';

                const totalsHtml = (item.totals || [])
                    .map((line) => `<div class="idiomquest-pass-total-line">${line}</div>`)
                    .join('');

                const totalsBlockEl = document.createElement('div');
                totalsBlockEl.className = 'idiomquest-pass-total-block';
                totalsBlockEl.innerHTML = `
                    <div class="idiomquest-pass-total-title">TOTAL</div>
                    ${totalsHtml}
                `;

                rightColEl.appendChild(totalsBlockEl);
                rightColEl.appendChild(buyBtnEl);

                cardEl.appendChild(iconWrapEl);
                cardEl.appendChild(dividerEl);
                cardEl.appendChild(metaEl);
                cardEl.appendChild(rightColEl);
            } else {
                const metaEl = document.createElement('div');
                metaEl.className = 'idiomquest-store-meta';
                metaEl.innerHTML = `
                    <div class="idiomquest-store-title">${item.title}</div>
                    <div class="idiomquest-store-sub">${item.subtitle}</div>
                `;

                cardEl.appendChild(iconWrapEl);
                cardEl.appendChild(dividerEl);
                cardEl.appendChild(metaEl);
                cardEl.appendChild(buyBtnEl);
            }

            listEl.appendChild(cardEl);
        });
    });
}

/* PROGRESS CATEGORY ICON BUILDER */
function getCategoryIconSvg(iconType) {
    switch (iconType) {
        case 'paw':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="7.5" cy="8.5" r="2.1"/><circle cx="12" cy="6.8" r="2.1"/><circle cx="16.5" cy="8.5" r="2.1"/><path d="M12 11.2c-3.1 0-5.4 2.2-5.4 4.7 0 1.6 1.2 2.6 2.7 2.6 1.1 0 1.9-.5 2.7-.5s1.6.5 2.7.5c1.5 0 2.7-1 2.7-2.6 0-2.5-2.3-4.7-5.4-4.7Z"/></svg>';
        case 'food':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3v8.5a2.5 2.5 0 0 0 2 2.45V21h2v-7.05A2.5 2.5 0 0 0 13 11.5V3h-1.5v5.5h-1V3H9v5.5H8V3H7Zm9.5 0c-1.7 0-3 1.6-3 4v6h2V21h2V3h-1Z"/></svg>';
        case 'heart':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.8-9.3-9.6C1.4 7.5 3.8 4.2 7.2 4.2c2 0 3.7 1 4.8 2.5 1.1-1.5 2.8-2.5 4.8-2.5 3.4 0 5.8 3.3 4.5 6.7-1.8 4.8-9.3 9.6-9.3 9.6Z"/></svg>';
        case 'tree':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 6.5 10.5H9.5L5.5 16H11v5h2v-5h5.5l-4-5.5h3L12 3Z"/></svg>';
        case 'coins':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="10" cy="14" rx="6" ry="3.2"/><path d="M4 14v3c0 1.8 2.7 3.2 6 3.2s6-1.4 6-3.2v-3"/><ellipse cx="15" cy="8.5" rx="5" ry="2.7"/><path d="M10 8.5v3.2"/></svg>';
        case 'clock':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9Zm1 9.4-3.3 2-.9-1.5 2.5-1.5V7h1.7v5.4Z"/></svg>';
        case 'trophy':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v3c0 3-2 5.2-4.8 5.8V15H16v2H8v-2h2.8v-2.2C8 12.2 6 10 6 7V4Zm-2 1h1.5v3c0 1 .2 1.9.6 2.7C4.5 10.1 4 8.7 4 7V5Zm14.5 0H20v2c0 1.7-.5 3.1-2.1 3.7.4-.8.6-1.7.6-2.7V5Z"/></svg>';
        case 'compass':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="#0753a5" stroke-width="2.2"/><polygon points="15.5,8.5 13.2,13.2 8.5,15.5 10.8,10.8"/></svg>';
        case 'smile':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="#0753a5" stroke-width="2.2"/><circle cx="9" cy="10" r="1.4"/><circle cx="15" cy="10" r="1.4"/><path d="M8 14.2c1 1.6 2.4 2.3 4 2.3s3-.7 4-2.3" fill="none" stroke="#0753a5" stroke-width="2.2" stroke-linecap="round"/></svg>';
        case 'chat':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8A2.5 2.5 0 0 1 17.5 16H9l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5v-8Z"/></svg>';
        case 'palette':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0 0 18c1.4 0 2.5-1 2.5-2.3 0-.6-.2-1.1-.6-1.5-.4-.4-.6-.9-.6-1.5 0-1.3 1.1-2.3 2.4-2.3H18a3 3 0 0 0 3-3c0-4.5-4-8.1-9-8.1Zm-3.5 7.5a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Zm3-2.5a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Zm4 1.5a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Z"/></svg>';
        case 'puzzle':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 3a2 2 0 0 1 2 2v1h3a2 2 0 0 1 2 2v3h1a2 2 0 1 1 0 4h-1v3a2 2 0 0 1-2 2h-3v1a2 2 0 1 1-4 0v-1H6.5a2 2 0 0 1-2-2v-3h1a2 2 0 1 0 0-4h-1V8a2 2 0 0 1 2-2h3V5a2 2 0 0 1 2-2Z"/></svg>';
        case 'brain':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 4.5a3 3 0 0 0-3 3c0 .4.1.8.2 1.1A3.2 3.2 0 0 0 4.5 11.8c0 1.2.7 2.3 1.7 2.8-.1.4-.2.8-.2 1.2a3.2 3.2 0 0 0 3.5 3.2V4.5Zm5 0V19a3.2 3.2 0 0 0 3.5-3.2c0-.4-.1-.8-.2-1.2 1-.5 1.7-1.6 1.7-2.8a3.2 3.2 0 0 0-2.2-3.2c.1-.3.2-.7.2-1.1a3 3 0 0 0-3-3Z"/></svg>';
        case 'home':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5 3.5 11H6v8.5h5V14h2v5.5h5V11h2.5L12 3.5Z"/></svg>';
        case 'shield':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4.5 6.2v5.6c0 4.8 3.2 9.1 7.5 10.2 4.3-1.1 7.5-5.4 7.5-10.2V6.2L12 3Z"/></svg>';
        default:
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/></svg>';
    }
}

function getLockIconSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 10h-1V7a4 4 0 0 0-8 0v3H7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2Zm-6.5-3a1.5 1.5 0 0 1 3 0v3h-3V7Z"/></svg>';
}

function getChevronRightSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="9 6 15 12 9 18"/></svg>';
}

function getPlayTriangleSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5c0-.8.9-1.3 1.6-.9l9.5 6.5c.6.4.6 1.3 0 1.7l-9.5 6.5c-.7.4-1.6-.1-1.6-.9v-13Z"/></svg>';
}

function getCheckmarkSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 16.6 5.3 12.4l-1.4 1.4 5.6 5.6L20.5 8.4l-1.4-1.4-9.6 9.6Z"/></svg>';
}

function renderIdiomQuestProgressList() {
    const listEl = document.getElementById('idiomQuestProgressList');
    if (!listEl) return;

    listEl.innerHTML = '';

    idiomQuestCategories.forEach((category) => {
        const cardEl = document.createElement('div');
        cardEl.className = 'idiomquest-category-card';
        if (category.unlocked && category.expanded) {
            cardEl.classList.add('is-expanded');
        }

        const headerBtn = document.createElement('button');
        headerBtn.type = 'button';
        headerBtn.className = 'idiomquest-category-header';
        headerBtn.setAttribute('aria-expanded', String(Boolean(category.unlocked && category.expanded)));

        const iconWrap = document.createElement('div');
        iconWrap.className = 'idiomquest-category-icon-wrap';
        if (category.unlocked && category.imageSrc) {
            iconWrap.innerHTML = `<img src="${category.imageSrc}" alt="${category.title}">`;
        } else {
            iconWrap.innerHTML = getCategoryIconSvg(category.iconType);
        }

        const dividerEl = document.createElement('div');
        dividerEl.className = 'idiomquest-category-divider';

        const metaEl = document.createElement('div');
        metaEl.className = 'idiomquest-category-meta';
        metaEl.innerHTML = `
            <div class="idiomquest-category-title">${category.title}</div>
            <div class="idiomquest-category-levels">${category.levelsLabel}</div>
        `;

        const statusEl = document.createElement('div');
        statusEl.className = 'idiomquest-category-status';
        if (category.unlocked) {
            statusEl.classList.add('is-arrow-badge');
            statusEl.innerHTML = getChevronRightSvg();
        } else {
            statusEl.innerHTML = getLockIconSvg();
        }

        headerBtn.appendChild(iconWrap);
        headerBtn.appendChild(dividerEl);
        headerBtn.appendChild(metaEl);
        headerBtn.appendChild(statusEl);

        headerBtn.addEventListener('click', () => {
            if (!category.unlocked) return;
            category.expanded = !category.expanded;
            renderIdiomQuestProgressList();
        });

        cardEl.appendChild(headerBtn);

        if (category.unlocked) {
            const slotsGrid = document.createElement('div');
            slotsGrid.className = 'idiomquest-category-slots';

            const strictCurrentLevelId = getStrictCurrentLevelId();

            for (let offset = 0; offset < 25; offset += 1) {
                const levelNumber = category.startLevel + offset;
                const levelObj = getLevelById(levelNumber);
                const hasLevelPhoto = Boolean(levelObj && levelObj.image);
                const isCompleted = idiomQuestState.completedLevels.includes(levelNumber);
                const isCurrentUnlocked = !isCompleted && levelNumber === strictCurrentLevelId;

                const slotBtn = document.createElement('button');
                slotBtn.type = 'button';
                slotBtn.className = 'idiomquest-level-slot';

                if (hasLevelPhoto) {
                    slotBtn.classList.add('has-photo');
                    const photoImg = document.createElement('img');
                    photoImg.className = 'idiomquest-level-slot-img';
                    photoImg.src = levelObj.image;
                    photoImg.alt = '';
                    photoImg.setAttribute('aria-hidden', 'true');
                    slotBtn.appendChild(photoImg);

                    const scrimEl = document.createElement('span');
                    scrimEl.className = 'idiomquest-level-slot-scrim';
                    scrimEl.setAttribute('aria-hidden', 'true');
                    slotBtn.appendChild(scrimEl);
                }

                if (isCompleted) {
                    slotBtn.classList.add('is-completed');
                    slotBtn.disabled = true;
                    slotBtn.innerHTML += `${getCheckmarkSvg()}<span>${levelNumber}</span>`;
                } else if (isCurrentUnlocked) {
                    slotBtn.classList.add('is-unlocked');
                    slotBtn.innerHTML += `${getPlayTriangleSvg()}<span>${levelNumber}</span>`;
                    slotBtn.addEventListener('click', () => {
                        if (levelObj) {
                            const targetCat = String(levelObj.category || category.id);
                            syncCategoryRewardsForCategory(targetCat);
                            idiomQuestActiveLevelData = levelObj;
                            idiomQuestState.currentLevelId = Number(levelObj.id);
                            saveIdiomQuestState();
                            openIdiomQuestGameplayScreen('progress', true);
                        }
                    });
                } else {
                    slotBtn.classList.add('is-locked');
                    slotBtn.disabled = true;
                    slotBtn.innerHTML += `${getLockIconSvg()}<span>${levelNumber}</span>`;
                }

                slotsGrid.appendChild(slotBtn);
            }

            cardEl.appendChild(slotsGrid);
        }

        listEl.appendChild(cardEl);
    });
}

/* SCREEN NAVIGATION */
function hideAllIdiomQuestLayers() {
    const homeLayer = document.getElementById('idiomQuestHomeLayer');
    const settingsLayer = document.getElementById('idiomQuestSettingsLayer');
    const progressLayer = document.getElementById('idiomQuestProgressLayer');
    const rewardsLayer = document.getElementById('idiomQuestRewardsLayer');
    const storeLayer = document.getElementById('idiomQuestStoreLayer');
    const gameplayLayer = document.getElementById('idiomQuestGameplayLayer');
    const completeLayer = document.getElementById('idiomQuestCompleteLayer');
    const wheelLayer = document.getElementById('idiomQuestWheelLayer');

    if (homeLayer) homeLayer.classList.remove('is-active');
    if (settingsLayer) settingsLayer.classList.remove('is-active');
    if (progressLayer) progressLayer.classList.remove('is-active');
    if (rewardsLayer) rewardsLayer.classList.remove('is-active');
    if (storeLayer) storeLayer.classList.remove('is-active');
    if (gameplayLayer) gameplayLayer.classList.remove('is-active');
    if (completeLayer) completeLayer.classList.remove('is-active');
    if (wheelLayer) wheelLayer.classList.remove('is-active');
}

function showIdiomQuestHomeScreen() {
    stopDailyCountdownTimer();
    cancelActiveWheelAnimation();
    closeDeleteAccountModal();
    idiomQuestPreviousScreen = 'home';
    updateIdiomQuestCoins();
    syncIdiomQuestAudioUi();
    hideAllIdiomQuestLayers();
    const homeLayer = document.getElementById('idiomQuestHomeLayer');
    if (homeLayer) homeLayer.classList.add('is-active');
}

function openIdiomQuestSettingsScreen(fromScreen) {
    idiomQuestPreviousScreen = fromScreen || 'home';
    closeDeleteAccountModal();
    syncIdiomQuestAudioUi();
    hideAllIdiomQuestLayers();
    const settingsLayer = document.getElementById('idiomQuestSettingsLayer');
    if (settingsLayer) settingsLayer.classList.add('is-active');
}

function openIdiomQuestProgressScreen(fromScreen) {
    idiomQuestPreviousScreen = fromScreen || 'home';
    renderIdiomQuestProgressList();
    hideAllIdiomQuestLayers();
    const progressLayer = document.getElementById('idiomQuestProgressLayer');
    if (progressLayer) progressLayer.classList.add('is-active');
}

function openIdiomQuestRewardsScreen(fromScreen) {
    idiomQuestPreviousScreen = fromScreen || 'home';
    updateIdiomQuestCoins();
    renderIdiomQuestRewardsList();
    hideAllIdiomQuestLayers();
    const rewardsLayer = document.getElementById('idiomQuestRewardsLayer');
    if (rewardsLayer) rewardsLayer.classList.add('is-active');
    startDailyCountdownTimer();
}

function openIdiomQuestStoreScreen(fromScreen) {
    idiomQuestPreviousScreen = fromScreen || 'home';
    updateIdiomQuestCoins();
    renderIdiomQuestStoreList();
    hideAllIdiomQuestLayers();
    const storeLayer = document.getElementById('idiomQuestStoreLayer');
    if (storeLayer) storeLayer.classList.add('is-active');
}

function openIdiomQuestGameplayScreen(fromScreen, forceReloadLevel = false) {
    idiomQuestPreviousScreen = fromScreen || 'home';
    updateIdiomQuestCoins();

    const strictId = getStrictCurrentLevelId();
    if (!idiomQuestActiveLevelData || Number(idiomQuestActiveLevelData.id) !== strictId) {
        const matched = getLevelById(strictId);
        if (matched) {
            idiomQuestActiveLevelData = matched;
        }
    }

    if (forceReloadLevel || idiomQuestGameplayState.boxRefs.length === 0) {
        renderActiveGameplayLevel();
    } else {
        refreshGameplayBoxesUi();
    }

    hideAllIdiomQuestLayers();
    const gameplayLayer = document.getElementById('idiomQuestGameplayLayer');
    if (gameplayLayer) gameplayLayer.classList.add('is-active');
}

function openIdiomQuestCompleteScreen() {
    updateIdiomQuestCoins();
    renderCompleteScreen();
    hideAllIdiomQuestLayers();
    const completeLayer = document.getElementById('idiomQuestCompleteLayer');
    if (completeLayer) completeLayer.classList.add('is-active');
}

function handleCloseScreenReturn() {
    if (idiomQuestPreviousScreen === 'progress') {
        openIdiomQuestProgressScreen('home');
        return;
    }
    if (idiomQuestPreviousScreen === 'rewards') {
        openIdiomQuestRewardsScreen('home');
        return;
    }
    if (idiomQuestPreviousScreen === 'store') {
        openIdiomQuestStoreScreen('home');
        return;
    }
    if (idiomQuestPreviousScreen === 'gameplay') {
        openIdiomQuestGameplayScreen('home', false);
        return;
    }
    showIdiomQuestHomeScreen();
}

/* DELETE ACCOUNT MODAL CONTROLS */
function openDeleteAccountModal() {
    const modal = document.getElementById('idiomQuestDeleteModal');
    if (modal) {
        modal.classList.add('is-active');
    }
}

function closeDeleteAccountModal() {
    const modal = document.getElementById('idiomQuestDeleteModal');
    if (modal) {
        modal.classList.remove('is-active');
    }
}

/* SPLASH & LOADING SEQUENCE */
function runIdiomQuestLoadingSequence() {
    const logoScreen = document.getElementById('idiomQuestLogoScreen');
    const bgImg = document.getElementById('idiomQuestBgImg');
    const loadingLayer = document.getElementById('idiomQuestLoadingLayer');
    const progressFill = document.getElementById('idiomQuestProgressFill');
    const loadingText = document.getElementById('idiomQuestLoadingText');

    setTimeout(() => {
        if (logoScreen) logoScreen.classList.remove('is-active');
        if (bgImg) bgImg.classList.add('is-active');
        if (loadingLayer) loadingLayer.classList.add('is-active');

        const duration = 3000;
        const startTime = performance.now();

        function updateProgress(now) {
            const elapsed = now - startTime;
            const progress = Math.min(100, (elapsed / duration) * 100);

            if (progressFill) {
                progressFill.style.width = `${progress}%`;
            }

            if (loadingText) {
                const percentFloor = Math.floor(progress);
                loadingText.textContent = percentFloor < 100
                    ? `LOADING... ${percentFloor}%`
                    : 'LOADING... 100%';
            }

            if (elapsed < duration) {
                requestAnimationFrame(updateProgress);
            } else {
                setTimeout(() => {
                    if (loadingLayer) loadingLayer.classList.remove('is-active');
                    showIdiomQuestHomeScreen();
                }, 220);
            }
        }

        requestAnimationFrame(updateProgress);
    }, 3000);
}

/* EVENT LISTENERS */
function bindIdiomQuestEvents() {
    const playBtn = document.getElementById('idiomQuestPlayBtn');
    const settingsBtn = document.getElementById('idiomQuestSettingsBtn');
    const closeSettingsBtn = document.getElementById('idiomQuestCloseSettingsBtn');
    const statsBtn = document.getElementById('idiomQuestStatsBtn');
    const closeProgressBtn = document.getElementById('idiomQuestCloseProgressBtn');
    const giftBtn = document.getElementById('idiomQuestGiftBtn');
    const closeRewardsBtn = document.getElementById('idiomQuestCloseRewardsBtn');
    const storeBtn = document.getElementById('idiomQuestStoreBtn');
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
    const deleteModal = document.getElementById('idiomQuestDeleteModal');
    const deleteCloseBtn = document.getElementById('idiomQuestDeleteCloseBtn');
    const deleteNoBtn = document.getElementById('idiomQuestDeleteNoBtn');
    const deleteYesBtn = document.getElementById('idiomQuestDeleteYesBtn');

    /* PRIZE WHEEL LISTENERS */
    const miniWheelBtn = document.getElementById('idiomQuestMiniWheelBtn');
    const closeWheelBtn = document.getElementById('idiomQuestCloseWheelBtn');
    const spinWheelBtn = document.getElementById('idiomQuestWheelSpinBtn');

    if (miniWheelBtn) {
        miniWheelBtn.addEventListener('click', () => {
            openIdiomQuestWheelScreen('home');
        });
    }

    if (closeWheelBtn) {
        closeWheelBtn.addEventListener('click', () => {
            closeIdiomQuestWheelScreen();
        });
    }

    if (spinWheelBtn) {
        spinWheelBtn.addEventListener('click', () => {
            handleIdiomQuestWheelSpinClick();
        });
    }

    if (playBtn) {
        playBtn.addEventListener('click', () => {
            openIdiomQuestGameplayScreen('home', true);
        });
    }

    if (settingsBtn) {
        settingsBtn.addEventListener('click', () => {
            openIdiomQuestSettingsScreen('home');
        });
    }

    if (closeSettingsBtn) {
        closeSettingsBtn.addEventListener('click', () => {
            handleCloseScreenReturn();
        });
    }

    if (statsBtn) {
        statsBtn.addEventListener('click', () => {
            openIdiomQuestProgressScreen('home');
        });
    }

    if (closeProgressBtn) {
        closeProgressBtn.addEventListener('click', () => {
            showIdiomQuestHomeScreen();
        });
    }

    if (giftBtn) {
        giftBtn.addEventListener('click', () => {
            openIdiomQuestRewardsScreen('home');
        });
    }

    if (closeRewardsBtn) {
        closeRewardsBtn.addEventListener('click', () => {
            showIdiomQuestHomeScreen();
        });
    }

    if (storeBtn) {
        storeBtn.addEventListener('click', () => {
            openIdiomQuestStoreScreen('home');
        });
    }

    if (closeStoreBtn) {
        closeStoreBtn.addEventListener('click', () => {
            showIdiomQuestHomeScreen();
        });
    }

    if (gameplayHomeBtn) {
        gameplayHomeBtn.addEventListener('click', () => {
            showIdiomQuestHomeScreen();
        });
    }

    if (completeHomeBtn) {
        completeHomeBtn.addEventListener('click', () => {
            showIdiomQuestHomeScreen();
        });
    }

    if (doubleCoinsBtn) {
        doubleCoinsBtn.addEventListener('click', () => {
            handleDoubleCoinsClaim();
        });
    }

    if (nextLevelBtn) {
        nextLevelBtn.addEventListener('click', () => {
            handleNextLevelClick();
        });
    }

    if (hintBtn) {
        hintBtn.addEventListener('click', () => {
            handleGameplayHintPress();
        });
    }

    if (revealBtn) {
        revealBtn.addEventListener('click', () => {
            handleGameplayRevealPress();
        });
    }

    if (revealCancelBtn) {
        revealCancelBtn.addEventListener('click', () => {
            cancelGameplayRevealSelection();
        });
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

    if (languageCard) {
        languageCard.addEventListener('click', () => {
            // Language selector hook
        });
    }

    if (helpCard) {
        helpCard.addEventListener('click', () => {
            // Help screen hook
        });
    }

    document.querySelectorAll('.idiomquest-footer-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const action = btn.getAttribute('data-footer');
            if (action === 'delete-account') {
                openDeleteAccountModal();
            }
        });
    });

    if (deleteCloseBtn) {
        deleteCloseBtn.addEventListener('click', () => {
            closeDeleteAccountModal();
        });
    }

    if (deleteNoBtn) {
        deleteNoBtn.addEventListener('click', () => {
            closeDeleteAccountModal();
        });
    }

    if (deleteYesBtn) {
        deleteYesBtn.addEventListener('click', () => {
            resetIdiomQuestAccountCompletely();
            closeDeleteAccountModal();
            showIdiomQuestHomeScreen();
        });
    }

    if (deleteModal) {
        deleteModal.addEventListener('click', (event) => {
            if (event.target === deleteModal) {
                closeDeleteAccountModal();
            }
        });
    }
}

/* INITIALIZATION */
document.addEventListener('DOMContentLoaded', async () => {
    lockIdiomQuestPortrait();
    syncDailyPlayState();
    syncWheelDailyState();
    updateIdiomQuestCoins();
    syncIdiomQuestAudioUi();
    renderIdiomQuestProgressList();
    renderIdiomQuestRewardsList();
    renderIdiomQuestStoreList();
    renderIdiomQuestWheelSlices();
    syncIdiomQuestWheelUi();
    bindIdiomQuestEvents();
    await loadLevelsFromJson();
    renderActiveGameplayLevel();
    runIdiomQuestLoadingSequence();
});
