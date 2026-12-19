const IDIOM_QUEST_STORAGE_KEY = 'idiomquest_save_v1';
const IDIOM_QUEST_LEVELS_URL = './level.json';
const IDIOM_QUEST_HINT_COST = 100;
const IDIOM_QUEST_REVEAL_COST = 200;

/* SPIN WHEEL TABLE (8 EQUAL VISUAL SLICES, EXACT PROBABILITIES) */
const IDIOM_QUEST_WHEEL_SLICES = [
    {
        id: 'coins-50',
        line1: '50',
        line2: 'COINS',
        weight: 20,
        bgColor: '#168bea',
        textColor: '#ffffff',
        coins: 50,
        hints: 0,
        reveals: 0,
        freeSpin: false,
        resultText: 'You won 50 Coins!'
    },
    {
        id: 'hint-1',
        line1: '1',
        line2: 'HINT',
        weight: 12,
        bgColor: '#ffffff',
        textColor: '#0750a0',
        coins: 0,
        hints: 1,
        reveals: 0,
        freeSpin: false,
        resultText: 'You won 1 Hint!'
    },
    {
        id: 'coins-10',
        line1: '10',
        line2: 'COINS',
        weight: 25,
        bgColor: '#58c4ff',
        textColor: '#ffffff',
        coins: 10,
        hints: 0,
        reveals: 0,
        freeSpin: false,
        resultText: 'You won 10 Coins!'
    },
    {
        id: 'free-spin',
        line1: 'FREE',
        line2: 'SPIN',
        weight: 10,
        bgColor: '#ffd65a',
        textColor: '#073b78',
        coins: 0,
        hints: 0,
        reveals: 0,
        freeSpin: true,
        resultText: 'Bonus Free Spin! Spin again!'
    },
    {
        id: 'coins-100',
        line1: '100',
        line2: 'COINS',
        weight: 10,
        bgColor: '#0870d4',
        textColor: '#ffffff',
        coins: 100,
        hints: 0,
        reveals: 0,
        freeSpin: false,
        resultText: 'You won 100 Coins!'
    },
    {
        id: 'no-reward',
        line1: 'NO',
        line2: 'REWARD',
        weight: 13,
        bgColor: '#e2f3ff',
        textColor: '#0750a0',
        coins: 0,
        hints: 0,
        reveals: 0,
        freeSpin: false,
        resultText: 'No reward this time. Try again!'
    },
    {
        id: 'reveal-1',
        line1: '1',
        line2: 'REVEAL',
        weight: 8,
        bgColor: '#168bea',
        textColor: '#ffffff',
        coins: 0,
        hints: 0,
        reveals: 1,
        freeSpin: false,
        resultText: 'You won 1 Reveal!'
    },
    {
        id: 'jackpot-150-reveal',
        line1: '150 + 1',
        line2: 'REVEAL',
        weight: 2,
        bgColor: '#ffbe1a',
        textColor: '#073b78',
        coins: 150,
        hints: 0,
        reveals: 1,
        freeSpin: false,
        resultText: 'JACKPOT! 150 Coins + 1 Reveal!'
    }
];

const IDIOM_QUEST_MAX_DAILY_AD_SPINS = 2;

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

const idiomQuestDefaultSpinWheel = {
    dateKey: null,
    freeSpinUsed: false,
    adSpinsUsed: 0,
    bonusFreeSpinPending: false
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
    spinWheel: { ...idiomQuestDefaultSpinWheel },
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
        completedLevels: [],
        currentLevelId: 1,
        musicEnabled: idiomQuestDefaultState.musicEnabled,
        soundEnabled: idiomQuestDefaultState.soundEnabled,
        language: idiomQuestDefaultState.language,
        spinWheel: { ...idiomQuestDefaultSpinWheel },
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
let idiomQuestWheelRotationDeg = 0;
let idiomQuestIsWheelSpinning = false;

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
        const savedSpinWheel = parsed.spinWheel && typeof parsed.spinWheel === 'object' ? parsed.spinWheel : {};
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
            spinWheel: {
                dateKey: typeof savedSpinWheel.dateKey === 'string' ? savedSpinWheel.dateKey : null,
                freeSpinUsed: typeof savedSpinWheel.freeSpinUsed === 'boolean' ? savedSpinWheel.freeSpinUsed : false,
                adSpinsUsed: typeof savedSpinWheel.adSpinsUsed === 'number'
                    ? Math.max(0, Math.min(IDIOM_QUEST_MAX_DAILY_AD_SPINS, savedSpinWheel.adSpinsUsed))
                    : 0,
                bonusFreeSpinPending: typeof savedSpinWheel.bonusFreeSpinPending === 'boolean'
                    ? savedSpinWheel.bonusFreeSpinPending
                    : false
            },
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
            completedLevels: idiomQuestState.completedLevels,
            currentLevelId: idiomQuestState.currentLevelId,
            musicEnabled: idiomQuestState.musicEnabled,
            soundEnabled: idiomQuestState.soundEnabled,
            language: idiomQuestState.language,
            spinWheel: {
                dateKey: idiomQuestState.spinWheel.dateKey,
                freeSpinUsed: idiomQuestState.spinWheel.freeSpinUsed,
                adSpinsUsed: idiomQuestState.spinWheel.adSpinsUsed,
                bonusFreeSpinPending: idiomQuestState.spinWheel.bonusFreeSpinPending
            },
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
    stopWheelCountdownTimer();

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
    idiomQuestState.spinWheel = freshState.spinWheel;
    idiomQuestState.rewards = freshState.rewards;

    idiomQuestPreviousScreen = 'home';
    idiomQuestLastCompletedInfo = null;
    idiomQuestIsWheelSpinning = false;
    idiomQuestWheelRotationDeg = 0;

    const wheelRotor = document.getElementById('idiomQuestWheelRotor');
    if (wheelRotor) {
        wheelRotor.style.transition = 'none';
        wheelRotor.style.transform = 'rotate(0deg)';
    }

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
    syncSpinWheelState();
    updateIdiomQuestCoins();
    syncIdiomQuestAudioUi();
    syncSpinWheelUi();
    renderIdiomQuestProgressList();
    renderIdiomQuestRewardsList();
    renderIdiomQuestStoreList();
    renderActiveGameplayLevel();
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

/* SPIN-TO-WIN WHEEL LOGIC (LOCAL MIDNIGHT RESET + 1 FREE + 2 AD SPINS + BONUS FREE SPIN) */
function syncSpinWheelState() {
    const wheel = idiomQuestState.spinWheel;
    const todayKey = getLocalCalendarDateKey();

    if (wheel.dateKey !== todayKey) {
        wheel.dateKey = todayKey;
        wheel.freeSpinUsed = false;
        wheel.adSpinsUsed = 0;
        wheel.bonusFreeSpinPending = false;
    }
}

function buildSpinWheelSvgMarkup() {
    const total = IDIOM_QUEST_WHEEL_SLICES.length;
    const sliceAngle = 360 / total;
    const cx = 150;
    const cy = 150;
    const r = 148;

    const slicesSvg = IDIOM_QUEST_WHEEL_SLICES.map((slice, idx) => {
        const startDeg = -90 + idx * sliceAngle;
        const endDeg = startDeg + sliceAngle;
        const midDeg = startDeg + sliceAngle / 2;

        const startRad = (startDeg * Math.PI) / 180;
        const endRad = (endDeg * Math.PI) / 180;

        const x1 = cx + r * Math.cos(startRad);
        const y1 = cy + r * Math.sin(startRad);
        const x2 = cx + r * Math.cos(endRad);
        const y2 = cy + r * Math.sin(endRad);

        const textRotateDeg = midDeg + 90;

        return `
            <g>
                <path d="M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z"
                      fill="${slice.bgColor}"
                      stroke="#ffffff"
                      stroke-width="2.2"/>
                <g transform="translate(${cx}, ${cy}) rotate(${textRotateDeg}) translate(0, -102)">
                    <text x="0" y="-4"
                          text-anchor="middle"
                          dominant-baseline="middle"
                          fill="${slice.textColor}"
                          font-family="Trebuchet MS, Nunito, Segoe UI, sans-serif"
                          font-size="14.5"
                          font-weight="900"
                          letter-spacing="0.4">${slice.line1}</text>
                    <text x="0" y="12"
                          text-anchor="middle"
                          dominant-baseline="middle"
                          fill="${slice.textColor}"
                          font-family="Trebuchet MS, Nunito, Segoe UI, sans-serif"
                          font-size="11.5"
                          font-weight="900"
                          letter-spacing="0.5">${slice.line2}</text>
                </g>
            </g>
        `;
    }).join('');

    return `
        <svg class="idiomquest-wheel-svg" viewBox="0 0 300 300" aria-hidden="true">
            ${slicesSvg}
        </svg>
    `;
}

function renderSpinWheelGraphic() {
    const rotorEl = document.getElementById('idiomQuestWheelRotor');
    if (!rotorEl) return;
    rotorEl.innerHTML = buildSpinWheelSvgMarkup();
}

function pickWeightedWheelSliceIndex() {
    const totalWeight = IDIOM_QUEST_WHEEL_SLICES.reduce((sum, slice) => sum + slice.weight, 0);
    let roll = Math.random() * totalWeight;
    for (let i = 0; i < IDIOM_QUEST_WHEEL_SLICES.length; i += 1) {
        roll -= IDIOM_QUEST_WHEEL_SLICES[i].weight;
        if (roll < 0) {
            return i;
        }
    }
    return 0;
}

function syncSpinWheelUi() {
    const wasDateKey = idiomQuestState.spinWheel.dateKey;
    syncSpinWheelState();
    if (wasDateKey !== idiomQuestState.spinWheel.dateKey) {
        saveIdiomQuestState();
    }

    const wheel = idiomQuestState.spinWheel;
    const adSpinsLeft = Math.max(0, IDIOM_QUEST_MAX_DAILY_AD_SPINS - wheel.adSpinsUsed);

    const homeBadge = document.getElementById('idiomQuestHomeWheelBadge');
    const spinBtn = document.getElementById('idiomQuestWheelSpinBtn');
    const spinMain = document.getElementById('idiomQuestWheelSpinMain');
    const spinSub = document.getElementById('idiomQuestWheelSpinSub');

    if (homeBadge) {
        if (wheel.bonusFreeSpinPending || !wheel.freeSpinUsed) {
            homeBadge.textContent = 'FREE';
            homeBadge.classList.remove('is-locked');
        } else if (adSpinsLeft > 0) {
            homeBadge.textContent = `${adSpinsLeft} AD`;
            homeBadge.classList.remove('is-locked');
        } else {
            homeBadge.textContent = '0/3';
            homeBadge.classList.add('is-locked');
        }
    }

    if (!spinBtn || !spinMain || !spinSub) return;

    if (idiomQuestIsWheelSpinning) {
        spinBtn.disabled = true;
        spinMain.textContent = 'SPINNING...';
        spinSub.textContent = 'Good luck!';
        return;
    }

    if (wheel.bonusFreeSpinPending) {
        spinBtn.disabled = false;
        spinMain.textContent = 'BONUS FREE SPIN';
        spinSub.textContent = 'Extra spin won! Tap to spin now';
        return;
    }

    if (!wheel.freeSpinUsed) {
        spinBtn.disabled = false;
        spinMain.textContent = 'SPIN (FREE)';
        spinSub.textContent = '1 Free Daily Spin Available';
        return;
    }

    if (adSpinsLeft > 0) {
        spinBtn.disabled = false;
        spinMain.textContent = 'WATCH AD TO SPIN';
        spinSub.textContent = `${adSpinsLeft} ${adSpinsLeft === 1 ? 'ad spin' : 'ad spins'} left today`;
        return;
    }

    spinBtn.disabled = true;
    spinMain.textContent = `Next: ${getTimeUntilLocalMidnightText()}`;
    spinSub.textContent = 'Come back tomorrow for more spins';
}

function applySpinWheelSliceReward(slice) {
    if (!slice) return;

    if (slice.coins > 0) {
        idiomQuestState.coins += slice.coins;
    }
    if (slice.hints > 0) {
        idiomQuestState.hints += slice.hints;
    }
    if (slice.reveals > 0) {
        idiomQuestState.reveals += slice.reveals;
    }
    if (slice.freeSpin) {
        idiomQuestState.spinWheel.bonusFreeSpinPending = true;
    }

    updateIdiomQuestCoins();
    saveIdiomQuestState();

    const resultEl = document.getElementById('idiomQuestWheelResultText');
    if (resultEl) {
        resultEl.textContent = slice.resultText;
    }
}

function handleSpinWheelButtonClick() {
    if (idiomQuestIsWheelSpinning) return;

    syncSpinWheelState();
    const wheel = idiomQuestState.spinWheel;
    const adSpinsLeft = Math.max(0, IDIOM_QUEST_MAX_DAILY_AD_SPINS - wheel.adSpinsUsed);

    if (wheel.bonusFreeSpinPending) {
        wheel.bonusFreeSpinPending = false;
    } else if (!wheel.freeSpinUsed) {
        wheel.freeSpinUsed = true;
    } else if (adSpinsLeft > 0) {
        wheel.adSpinsUsed += 1;
        console.log('idiomQuest: Watch-ad spin triggered');
    } else {
        syncSpinWheelUi();
        return;
    }

    saveIdiomQuestState();

    const chosenIndex = pickWeightedWheelSliceIndex();
    const chosenSlice = IDIOM_QUEST_WHEEL_SLICES[chosenIndex];
    const sliceAngle = 360 / IDIOM_QUEST_WHEEL_SLICES.length;
    const sliceCenterAngle = chosenIndex * sliceAngle + sliceAngle / 2;
    const targetMod = (360 - sliceCenterAngle) % 360;
    const currentMod = ((idiomQuestWheelRotationDeg % 360) + 360) % 360;
    const delta = (targetMod - currentMod + 360) % 360;
    const extraTurns = 5 * 360;

    idiomQuestWheelRotationDeg += extraTurns + delta;
    idiomQuestIsWheelSpinning = true;

    const resultEl = document.getElementById('idiomQuestWheelResultText');
    if (resultEl) {
        resultEl.textContent = 'Spinning...';
    }
    syncSpinWheelUi();

    const rotorEl = document.getElementById('idiomQuestWheelRotor');
    if (rotorEl) {
        rotorEl.style.transition = 'transform 3.6s cubic-bezier(0.14, 0.85, 0.22, 1)';
        rotorEl.style.transform = `rotate(${idiomQuestWheelRotationDeg}deg)`;
    }

    setTimeout(() => {
        idiomQuestIsWheelSpinning = false;
        applySpinWheelSliceReward(chosenSlice);
        syncSpinWheelUi();
    }, 3650);
}

function startWheelCountdownTimer() {
    stopWheelCountdownTimer();
    idiomQuestWheelCountdownIntervalId = setInterval(() => {
        const wheelLayer = document.getElementById('idiomQuestWheelLayer');
        const homeLayer = document.getElementById('idiomQuestHomeLayer');
        const isWheelOrHomeVisible = (wheelLayer && wheelLayer.classList.contains('is-active'))
            || (homeLayer && homeLayer.classList.contains('is-active'));
        if (!isWheelOrHomeVisible) {
            stopWheelCountdownTimer();
            return;
        }
        syncSpinWheelUi();
    }, 15000);
}

function stopWheelCountdownTimer() {
    if (idiomQuestWheelCountdownIntervalId) {
        clearInterval(idiomQuestWheelCountdownIntervalId);
        idiomQuestWheelCountdownIntervalId = null;
    }
}

function openIdiomQuestWheelScreen(fromScreen) {
    idiomQuestPreviousScreen = fromScreen || 'home';
    const wheelLayer = document.getElementById('idiomQuestWheelLayer');
    const resultEl = document.getElementById('idiomQuestWheelResultText');

    updateIdiomQuestCoins();
    syncSpinWheelUi();
    if (resultEl && !idiomQuestIsWheelSpinning) {
        resultEl.textContent = 'Spin the wheel to win prizes!';
    }

    hideAllIdiomQuestLayers();
    if (wheelLayer) wheelLayer.classList.add('is-active');
    startWheelCountdownTimer();
}

function closeIdiomQuestWheelScreen() {
    if (idiomQuestIsWheelSpinning) return;
    showIdiomQuestHomeScreen();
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
    const item = idiomQuestState.rewards[key];
    if (!item) return;

    if (item.isAd) {
        idiomQuestState.coins += item.rewardCoins;
        updateIdiomQuestCoins();
        saveIdiomQuestState();
        renderIdiomQuestRewardsList();
        console.log('idiomQuest: Free Coins ad reward claimed (+25)');
        return;
    }

    if (key === 'dailyPlay') {
        syncDailyPlayState();
        if (item.claimed) return;

        item.claimed = true;
        item.claimedDateKey = getLocalCalendarDateKey();
        idiomQuestState.coins += item.rewardCoins;
        updateIdiomQuestCoins();
        saveIdiomQuestState();
        renderIdiomQuestRewardsList();
        console.log('idiomQuest: Daily Play claimed (+15) for', item.claimedDateKey);
        return;
    }

    const { isComplete } = getRewardCardProgressInfo(item);
    if (!isComplete || item.claimed) return;

    item.claimed = true;
    idiomQuestState.coins += item.rewardCoins;
    updateIdiomQuestCoins();
    saveIdiomQuestState();
    renderIdiomQuestRewardsList();
    console.log(`idiomQuest: ${item.title} claimed (+${item.rewardCoins})`);
}

function handleAllChallengesClaim() {
    const completedCount = getCompletedCategoryChallengesCount();
    if (completedCount < 3 || idiomQuestState.rewards.allChallengesClaimed) return;

    idiomQuestState.rewards.allChallengesClaimed = true;
    idiomQuestState.coins += IDIOM_QUEST_ALL_CHALLENGES_REWARD.coins;
    idiomQuestState.hints += IDIOM_QUEST_ALL_CHALLENGES_REWARD.hints;
    idiomQuestState.reveals += IDIOM_QUEST_ALL_CHALLENGES_REWARD.reveals;

    updateIdiomQuestCoins();
    saveIdiomQuestState();
    renderIdiomQuestRewardsList();
    console.log('idiomQuest: All Challenges bonus claimed (+50 coins, +2 hints, +1 reveal)');
}

function renderIdiomQuestRewardsList() {
    const listEl = document.getElementById('idiomQuestRewardsList');
    const summaryEl = document.getElementById('idiomQuestRewardsSummary');
    if (!listEl || !summaryEl) return;

    const wasDateKey = idiomQuestState.rewards.dailyPlay.claimedDateKey;
    syncDailyPlayState();
    if (wasDateKey !== idiomQuestState.rewards.dailyPlay.claimedDateKey) {
        saveIdiomQuestState();
    }

    const r = idiomQuestState.rewards;
    const rewardEntries = [
        { key: 'dailyPlay', item: r.dailyPlay },
        { key: 'freeCoins', item: r.freeCoins },
        { key: 'fiveLevelSprint', item: r.fiveLevelSprint },
        { key: 'pureWitStreak', item: r.pureWitStreak },
        { key: 'categoryMaster', item: r.categoryMaster }
    ];

    listEl.innerHTML = '';

    rewardEntries.forEach(({ key, item }) => {
        const card = document.createElement('div');
        card.className = 'idiomquest-reward-card';
        card.dataset.rewardId = item.id;

        let middleBlockHtml = '';
        let buttonStateClass = 'is-locked';
        let buttonTopText = 'LOCKED';
        let buttonBottomText = `+${item.rewardCoins}`;
        let buttonDisabled = true;

        if (item.isAd) {
            middleBlockHtml = '';
            buttonStateClass = 'is-active';
            buttonTopText = 'WATCH';
            buttonBottomText = `+${item.rewardCoins}`;
            buttonDisabled = false;
        } else {
            const { percent, isComplete, counterText } = getRewardCardProgressInfo(item);
            middleBlockHtml = `
                <div class="idiomquest-reward-progress-row">
                    <div class="idiomquest-reward-mini-track">
                        <div class="idiomquest-reward-mini-fill ${isComplete ? 'is-complete' : ''}" style="width: ${percent}%"></div>
                    </div>
                    <span class="idiomquest-reward-progress-label" ${item.id === 'daily-play' ? 'data-daily-countdown="true"' : ''}>${counterText}</span>
                </div>
            `;

            if (item.claimed) {
                buttonStateClass = 'is-claimed';
                buttonTopText = 'CLAIMED';
                buttonBottomText = `+${item.rewardCoins}`;
                buttonDisabled = true;
            } else if (isComplete) {
                buttonStateClass = 'is-active';
                buttonTopText = 'CLAIM';
                buttonBottomText = `+${item.rewardCoins}`;
                buttonDisabled = false;
            } else {
                buttonStateClass = 'is-locked';
                buttonTopText = 'LOCKED';
                buttonBottomText = `+${item.rewardCoins}`;
                buttonDisabled = true;
            }
        }

        card.innerHTML = `
            <div class="idiomquest-reward-icon-wrap">
                <img src="${item.imageSrc}" alt="${item.title}">
            </div>
            <div class="idiomquest-reward-divider"></div>
            <div class="idiomquest-reward-meta">
                <div class="idiomquest-reward-title">${item.title}</div>
                <div class="idiomquest-reward-sub">${item.subtitle}</div>
                ${middleBlockHtml}
            </div>
            <button type="button" class="idiomquest-reward-action-btn ${buttonStateClass}" ${buttonDisabled ? 'disabled' : ''}>
                <span class="idiomquest-reward-action-top">${buttonTopText}</span>
                <span class="idiomquest-reward-action-bottom">${buttonBottomText}</span>
            </button>
        `;

        const actionBtn = card.querySelector('.idiomquest-reward-action-btn');
        if (actionBtn && !buttonDisabled) {
            actionBtn.addEventListener('click', () => {
                handleRewardClaim(key);
            });
        }

        listEl.appendChild(card);
    });

    const completedCount = getCompletedCategoryChallengesCount();
    const isAllReady = completedCount >= 3 && !r.allChallengesClaimed;

    let rightHeaderHtml = `<span class="idiomquest-all-challenges-count">${completedCount}/3</span>`;
    if (r.allChallengesClaimed) {
        rightHeaderHtml = '<span class="idiomquest-all-challenges-badge">CLAIMED</span>';
    } else if (isAllReady) {
        rightHeaderHtml = '<button type="button" class="idiomquest-all-challenges-claim-btn" id="idiomQuestClaimAllChallengesBtn">CLAIM</button>';
    }

    summaryEl.innerHTML = `
        <div class="idiomquest-all-challenges-card">
            <div class="idiomquest-all-challenges-trophy">
                <img src="./assets/trophy.webp" alt="All Challenges Trophy">
            </div>
            <div class="idiomquest-all-challenges-body">
                <div class="idiomquest-all-challenges-top">
                    <span class="idiomquest-all-challenges-title">All Challenges</span>
                    ${rightHeaderHtml}
                </div>
                <div class="idiomquest-all-challenges-segments">
                    <span class="idiomquest-all-challenges-seg ${completedCount >= 1 ? 'is-filled' : ''}"></span>
                    <span class="idiomquest-all-challenges-seg ${completedCount >= 2 ? 'is-filled' : ''}"></span>
                    <span class="idiomquest-all-challenges-seg ${completedCount >= 3 ? 'is-filled' : ''}"></span>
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
        claimAllBtn.addEventListener('click', handleAllChallengesClaim);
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
        const daily = idiomQuestState.rewards.dailyPlay;
        const todayKey = getLocalCalendarDateKey();
        if (daily.claimed && daily.claimedDateKey !== todayKey) {
            renderIdiomQuestRewardsList();
            return;
        }
        const countdownEl = rewardsLayer.querySelector('[data-daily-countdown="true"]');
        if (countdownEl && daily.claimed) {
            countdownEl.textContent = `Next: ${getTimeUntilLocalMidnightText()}`;
        }
    }, 15000);
}

function stopDailyCountdownTimer() {
    if (idiomQuestDailyCountdownIntervalId) {
        clearInterval(idiomQuestDailyCountdownIntervalId);
        idiomQuestDailyCountdownIntervalId = null;
    }
}

/* PROGRESS SCREEN RENDERING */
function getCategoryIconSvg(type) {
    switch (type) {
        case 'paw':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6.5" cy="8.5" r="2.2"/><circle cx="10.2" cy="5.8" r="2.2"/><circle cx="14.2" cy="5.8" r="2.2"/><circle cx="17.8" cy="8.5" r="2.2"/><path d="M12 11.2c-3.1 0-5.8 2.3-5.8 4.9 0 1.7 1.3 2.9 3 2.9 1.1 0 1.9-.4 2.8-.4s1.7.4 2.8.4c1.7 0 3-1.2 3-2.9 0-2.6-2.7-4.9-5.8-4.9Z"/></svg>';
        case 'food':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13h16a8 8 0 0 1-16 0Zm2-2h12a6 6 0 0 0-12 0Zm-2 6h16v2H4v-2Z"/></svg>';
        case 'heart':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.8-9.3-9.3C1.4 7.9 3.8 4.5 7.3 4.5c2 0 3.7 1 4.7 2.5 1-1.5 2.7-2.5 4.7-2.5 3.5 0 5.9 3.4 4.6 6.7-1.8 4.5-9.3 9.3-9.3 9.3Z"/></svg>';
        case 'tree':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 5.5 12h4l-3 5h4.2v4h2.6v-4h4.2l-3-5h4L12 3Z"/></svg>';
        case 'coins':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="6.5" rx="7" ry="3"/><path d="M5 6.5v4c0 1.7 3.1 3 7 3s7-1.3 7-3v-4c0 1.7-3.1 3-7 3s-7-1.3-7-3Zm0 6v4c0 1.7 3.1 3 7 3s7-1.3 7-3v-4c0 1.7-3.1 3-7 3s-7-1.3-7-3Z"/></svg>';
        case 'clock':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5A9.5 9.5 0 1 0 21.5 12 9.51 9.51 0 0 0 12 2.5Zm1 10.2-4.2 2.5-1-1.7 3.2-1.9V6.5h2v6.2Z"/></svg>';
        case 'trophy':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v3h3v3a5 5 0 0 1-4.3 4.95A6.01 6.01 0 0 1 13 16.9V19h4v2H7v-2h4v-2.1a6.01 6.01 0 0 1-3.7-2.95A5 5 0 0 1 3 9V6h3V3Zm-1 5v1a3 3 0 0 0 2.1 2.86A6.2 6.2 0 0 1 6 9V8H5Zm14 0h-1v1a6.2 6.2 0 0 1-1.1 2.86A3 3 0 0 0 19 9V8Z"/></svg>';
        case 'compass':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5A9.5 9.5 0 1 0 21.5 12 9.51 9.51 0 0 0 12 2.5Zm3.9 5.6-2.2 5.6-5.6 2.2 2.2-5.6 5.6-2.2Z"/></svg>';
        case 'smile':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5A9.5 9.5 0 1 0 21.5 12 9.51 9.51 0 0 0 12 2.5ZM8.8 9.2a1.3 1.3 0 1 1-1.3 1.3 1.3 1.3 0 0 1 1.3-1.3Zm6.4 0a1.3 1.3 0 1 1-1.3 1.3 1.3 1.3 0 0 1 1.3-1.3ZM12 17.5a5.5 5.5 0 0 1-4.8-2.8l1.7-1a3.5 3.5 0 0 0 6.2 0l1.7 1A5.5 5.5 0 0 1 12 17.5Z"/></svg>';
        case 'chat':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2Z"/></svg>';
        case 'palette':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0 0 18h1.5a2.5 2.5 0 0 0 2.4-3.2c-.3-1 .4-2 1.5-2H19a3 3 0 0 0 3-3c0-5.4-4.5-9.8-10-9.8Zm-4.2 8.5a1.3 1.3 0 1 1 1.3-1.3 1.3 1.3 0 0 1-1.3 1.3Zm2.8-3.7a1.3 1.3 0 1 1 1.3-1.3 1.3 1.3 0 0 1-1.3 1.3Zm4.4 0a1.3 1.3 0 1 1 1.3-1.3 1.3 1.3 0 0 1-1.3 1.3Zm2.5 3.7a1.3 1.3 0 1 1 1.3-1.3 1.3 1.3 0 0 1-1.3 1.3Z"/></svg>';
        case 'puzzle':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3a2.5 2.5 0 0 1 2.45 2H19a2 2 0 0 1 2 2v3.55a2.5 2.5 0 0 1 0 4.9V19a2 2 0 0 1-2 2h-3.55a2.5 2.5 0 0 1-4.9 0H7a2 2 0 0 1-2-2v-3.55a2.5 2.5 0 0 0 0-4.9V7a2 2 0 0 1 2-2h3.55A2.5 2.5 0 0 1 13 3Z"/></svg>';
        case 'brain':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 3.5A3.5 3.5 0 0 0 6 7a3.5 3.5 0 0 0-2 3.2A3.5 3.5 0 0 0 5.5 16 3.5 3.5 0 0 0 9 20.5h2v-17H9.5Zm5 0H13v17h2a3.5 3.5 0 0 0 3.5-4.5A3.5 3.5 0 0 0 20 10.2 3.5 3.5 0 0 0 18 7a3.5 3.5 0 0 0-3.5-3.5Z"/></svg>';
        case 'home':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2 3 10.8h2.5V20h5v-5.5h3V20h5v-9.2H21L12 3.2Z"/></svg>';
        case 'shield':
        default:
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5 4.5 5.8v5.7c0 4.9 3.2 9.4 7.5 10.5 4.3-1.1 7.5-5.6 7.5-10.5V5.8L12 2.5Z"/></svg>';
    }
}

function getLockSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2Zm-7-2a2 2 0 1 1 4 0v2h-4V7Z"/></svg>';
}

function getCheckSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.2 16.6 4.9 12.3l1.4-1.4 2.9 2.9 8.5-8.5 1.4 1.4-9.9 9.9Z"/></svg>';
}

function getChevronSvg(expanded) {
    return expanded
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 15 12 9 18 15"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';
}

function getStoreItemIconHtml(item) {
    if (item.imageSrc) {
        return `<img src="${item.imageSrc}" alt="${item.title}">`;
    }

    switch (item.iconType) {
        case 'pass-week':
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
        case 'pass-month':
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
        case 'pass-year':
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
        case 'pass-forever':
            return '<span class="idiomquest-pass-infinity" aria-hidden="true">&infin;</span>';
        default:
            return '<img src="./assets/coin.webp" alt="" aria-hidden="true">';
    }
}

function renderIdiomQuestStoreList() {
    const listEl = document.getElementById('idiomQuestStoreList');
    if (!listEl) return;

    listEl.innerHTML = '';

    idiomQuestStoreSections.forEach((group) => {
        const sectionHeader = document.createElement('div');
        sectionHeader.className = 'idiomquest-store-section-label';
        sectionHeader.textContent = group.section;
        listEl.appendChild(sectionHeader);

        group.items.forEach((item) => {
            const card = document.createElement('div');
            card.className = 'idiomquest-store-card';
            card.dataset.storeId = item.id;

            if (item.type === 'pass') {
                card.classList.add('idiomquest-store-card--pass');
                const perksHtml = item.perks
                    .map((perk) => `<li><span class="idiomquest-pass-check">&#10003;</span><span>${perk}</span></li>`)
                    .join('');
                const totalsHtml = item.totals
                    .map((totalLine) => `<div class="idiomquest-pass-total-line">${totalLine}</div>`)
                    .join('');

                card.innerHTML = `
                    <div class="idiomquest-store-icon-wrap">
                        ${getStoreItemIconHtml(item)}
                    </div>
                    <div class="idiomquest-store-divider"></div>
                    <div class="idiomquest-store-meta">
                        <div class="idiomquest-store-title">${item.title}</div>
                        <ul class="idiomquest-pass-perks">
                            ${perksHtml}
                        </ul>
                    </div>
                    <div class="idiomquest-pass-right">
                        <div class="idiomquest-pass-total-block">
                            <div class="idiomquest-pass-total-title">Total:</div>
                            ${totalsHtml}
                        </div>
                        <button type="button" class="idiomquest-store-buy-btn" aria-label="Buy ${item.title} for ${item.price}">
                            <span class="idiomquest-store-buy-label">BUY</span>
                            <span class="idiomquest-store-buy-price">${item.price}</span>
                        </button>
                    </div>
                `;
            } else {
                card.innerHTML = `
                    <div class="idiomquest-store-icon-wrap">
                        ${getStoreItemIconHtml(item)}
                    </div>
                    <div class="idiomquest-store-divider"></div>
                    <div class="idiomquest-store-meta">
                        <div class="idiomquest-store-title">${item.title}</div>
                        <div class="idiomquest-store-sub">${item.subtitle}</div>
                    </div>
                    <button type="button" class="idiomquest-store-buy-btn" aria-label="Buy ${item.title} for ${item.price}">
                        <span class="idiomquest-store-buy-label">BUY</span>
                        <span class="idiomquest-store-buy-price">${item.price}</span>
                    </button>
                `;
            }

            const buyBtn = card.querySelector('.idiomquest-store-buy-btn');
            if (buyBtn) {
                buyBtn.addEventListener('click', () => {
                    console.log(`idiomQuest Store selected: ${item.title} (${item.price})`);
                });
            }

            listEl.appendChild(card);
        });
    });
}

function renderIdiomQuestProgressList() {
    const listEl = document.getElementById('idiomQuestProgressList');
    if (!listEl) return;

    const strictCurrentId = getStrictCurrentLevelId();
    listEl.innerHTML = '';

    idiomQuestCategories.forEach((category) => {
        const endLevel = category.startLevel + 24;
        const isCategoryUnlocked = category.id === 'animals' || strictCurrentId >= category.startLevel;
        category.unlocked = isCategoryUnlocked;

        const card = document.createElement('div');
        card.className = 'idiomquest-category-card';
        if (isCategoryUnlocked && category.expanded) {
            card.classList.add('is-expanded');
        }

        const headerBtn = document.createElement('button');
        headerBtn.type = 'button';
        headerBtn.className = 'idiomquest-category-header';
        headerBtn.setAttribute('aria-expanded', String(isCategoryUnlocked && category.expanded));

        const iconMediaHtml = category.imageSrc
            ? `<img src="${category.imageSrc}" alt="${category.title}">`
            : getCategoryIconSvg(category.iconType);

        const statusClass = isCategoryUnlocked
            ? 'idiomquest-category-status is-arrow-badge'
            : 'idiomquest-category-status';

        headerBtn.innerHTML = `
            <div class="idiomquest-category-icon-wrap">
                ${iconMediaHtml}
            </div>
            <div class="idiomquest-category-divider"></div>
            <div class="idiomquest-category-meta">
                <div class="idiomquest-category-title">${category.title}</div>
                <div class="idiomquest-category-levels">${category.levelsLabel}</div>
            </div>
            <div class="${statusClass}">
                ${isCategoryUnlocked ? getChevronSvg(category.expanded) : getLockSvg()}
            </div>
        `;

        if (isCategoryUnlocked) {
            headerBtn.addEventListener('click', () => {
                category.expanded = !category.expanded;
                renderIdiomQuestProgressList();
            });
        }

        card.appendChild(headerBtn);

        if (isCategoryUnlocked) {
            const slotsGrid = document.createElement('div');
            slotsGrid.className = 'idiomquest-category-slots';

            for (let levelNum = category.startLevel; levelNum <= endLevel; levelNum += 1) {
                const isCompleted = idiomQuestState.completedLevels.includes(levelNum);
                const isPlayableCurrent = !isCompleted && levelNum === strictCurrentId;
                const levelJsonEntry = getLevelById(levelNum);
                const slotImageSrc = levelJsonEntry && levelJsonEntry.image
                    ? levelJsonEntry.image
                    : '';

                const slotEl = document.createElement('div');
                slotEl.className = 'idiomquest-level-slot';
                if (slotImageSrc) {
                    slotEl.classList.add('has-photo');
                }

                const photoLayerHtml = slotImageSrc
                    ? `<img src="${slotImageSrc}" alt="" class="idiomquest-level-slot-img" aria-hidden="true"><span class="idiomquest-level-slot-scrim" aria-hidden="true"></span>`
                    : '';

                if (isCompleted) {
                    slotEl.classList.add('is-completed');
                    slotEl.innerHTML = `${photoLayerHtml}${getCheckSvg()}<span>Lvl ${levelNum}</span>`;
                } else if (isPlayableCurrent) {
                    slotEl.classList.add('is-unlocked');
                    slotEl.setAttribute('role', 'button');
                    slotEl.setAttribute('tabindex', '0');
                    slotEl.setAttribute('aria-label', `Play Level ${levelNum}`);
                    slotEl.innerHTML = `${photoLayerHtml}<span>Lvl ${levelNum}</span>`;
                    slotEl.addEventListener('click', () => {
                        if (levelJsonEntry) {
                            const selectedCat = String(levelJsonEntry.category || getCategoryIdForLevelId(levelJsonEntry.id));
                            syncCategoryRewardsForCategory(selectedCat);
                            idiomQuestActiveLevelData = levelJsonEntry;
                            idiomQuestState.currentLevelId = Number(levelJsonEntry.id);
                            saveIdiomQuestState();
                        }
                        openIdiomQuestGameplayScreen('progress');
                    });
                } else {
                    slotEl.classList.add('is-locked');
                    slotEl.innerHTML = `${photoLayerHtml}${getLockSvg()}<span>Lvl ${levelNum}</span>`;
                }

                slotsGrid.appendChild(slotEl);
            }

            card.appendChild(slotsGrid);
        }

        listEl.appendChild(card);
    });
}

/* SCREEN TRANSITIONS */
function hideAllIdiomQuestLayers() {
    const homeLayer = document.getElementById('idiomQuestHomeLayer');
    const settingsLayer = document.getElementById('idiomQuestSettingsLayer');
    const progressLayer = document.getElementById('idiomQuestProgressLayer');
    const rewardsLayer = document.getElementById('idiomQuestRewardsLayer');
    const storeLayer = document.getElementById('idiomQuestStoreLayer');
    const gameplayLayer = document.getElementById('idiomQuestGameplayLayer');
    const completeLayer = document.getElementById('idiomQuestCompleteLayer');
    const wheelLayer = document.getElementById('idiomQuestWheelLayer');

    stopDailyCountdownTimer();
    stopWheelCountdownTimer();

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
    const logoScreen = document.getElementById('idiomQuestLogoScreen');
    const loadingLayer = document.getElementById('idiomQuestLoadingLayer');
    const homeLayer = document.getElementById('idiomQuestHomeLayer');

    if (logoScreen) logoScreen.classList.remove('is-active');
    if (loadingLayer) loadingLayer.classList.remove('is-active');

    hideAllIdiomQuestLayers();
    syncSpinWheelUi();
    if (homeLayer) homeLayer.classList.add('is-active');
    startWheelCountdownTimer();
}

function openIdiomQuestSettingsScreen(fromScreen) {
    idiomQuestPreviousScreen = fromScreen || 'home';
    const settingsLayer = document.getElementById('idiomQuestSettingsLayer');

    syncIdiomQuestAudioUi();
    hideAllIdiomQuestLayers();
    if (settingsLayer) settingsLayer.classList.add('is-active');
}

function closeIdiomQuestSettingsScreen() {
    closeDeleteAccountModal();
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
        openIdiomQuestGameplayScreen('home');
        return;
    }
    showIdiomQuestHomeScreen();
}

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

function openIdiomQuestProgressScreen(fromScreen) {
    idiomQuestPreviousScreen = fromScreen || 'home';
    const progressLayer = document.getElementById('idiomQuestProgressLayer');

    renderIdiomQuestProgressList();
    hideAllIdiomQuestLayers();
    if (progressLayer) progressLayer.classList.add('is-active');
}

function closeIdiomQuestProgressScreen() {
    showIdiomQuestHomeScreen();
}

function openIdiomQuestRewardsScreen(fromScreen) {
    idiomQuestPreviousScreen = fromScreen || 'home';
    const rewardsLayer = document.getElementById('idiomQuestRewardsLayer');

    updateIdiomQuestCoins();
    renderIdiomQuestRewardsList();
    hideAllIdiomQuestLayers();
    if (rewardsLayer) rewardsLayer.classList.add('is-active');
    startDailyCountdownTimer();
}

function closeIdiomQuestRewardsScreen() {
    showIdiomQuestHomeScreen();
}

function openIdiomQuestStoreScreen(fromScreen) {
    idiomQuestPreviousScreen = fromScreen || 'home';
    const storeLayer = document.getElementById('idiomQuestStoreLayer');

    updateIdiomQuestCoins();
    renderIdiomQuestStoreList();
    hideAllIdiomQuestLayers();
    if (storeLayer) storeLayer.classList.add('is-active');
}

function closeIdiomQuestStoreScreen() {
    showIdiomQuestHomeScreen();
}

function openIdiomQuestGameplayScreen(fromScreen, forceRenderLevel) {
    idiomQuestPreviousScreen = fromScreen || 'home';
    const gameplayLayer = document.getElementById('idiomQuestGameplayLayer');

    const strictCurrentId = getStrictCurrentLevelId();
    if (idiomQuestLevelsList.length > 0) {
        const expectedLevel = getLevelById(strictCurrentId) || idiomQuestLevelsList[0];
        if (!idiomQuestActiveLevelData || Number(idiomQuestActiveLevelData.id) !== Number(expectedLevel.id)) {
            idiomQuestActiveLevelData = expectedLevel;
            forceRenderLevel = true;
        }
    }

    if (forceRenderLevel || idiomQuestGameplayState.words.length === 0 || idiomQuestGameplayState.isLevelComplete) {
        renderActiveGameplayLevel();
    }

    updateIdiomQuestCoins();
    hideAllIdiomQuestLayers();
    if (gameplayLayer) gameplayLayer.classList.add('is-active');
}

function closeIdiomQuestGameplayScreen() {
    if (idiomQuestGameplayState.isRevealSelecting) {
        cancelGameplayRevealSelection();
    }
    showIdiomQuestHomeScreen();
}

function openIdiomQuestCompleteScreen() {
    const completeLayer = document.getElementById('idiomQuestCompleteLayer');

    updateIdiomQuestCoins();
    renderCompleteScreen();
    hideAllIdiomQuestLayers();
    if (completeLayer) completeLayer.classList.add('is-active');
}

/* STARTUP SEQUENCE:
   1. Show logo.webp for 1.5s
   2. Smoothly cross-fade to background.webp + Loading bar
   3. Fill progress bar in ~1.2s
   4. Smoothly cross-fade to Home Screen */
async function startIdiomQuestSequence() {
    const logoScreen = document.getElementById('idiomQuestLogoScreen');
    const bgImg = document.getElementById('idiomQuestBgImg');
    const loadingLayer = document.getElementById('idiomQuestLoadingLayer');
    const progressFill = document.getElementById('idiomQuestProgressFill');

    const levelsPromise = loadLevelsFromJson();

    setTimeout(() => {
        if (bgImg) bgImg.classList.add('is-active');
        if (loadingLayer) loadingLayer.classList.add('is-active');
        if (logoScreen) logoScreen.classList.remove('is-active');

        const duration = 1200;
        const startTime = performance.now();

        async function step(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            if (progressFill) {
                progressFill.style.width = `${progress * 100}%`;
            }

            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                await levelsPromise;
                renderActiveGameplayLevel();
                setTimeout(() => {
                    showIdiomQuestHomeScreen();
                }, 150);
            }
        }

        requestAnimationFrame(step);
    }, 1500);
}

/* INITIALIZE */
function initIdiomQuest() {
    lockIdiomQuestPortrait();
    syncDailyPlayState();
    syncSpinWheelState();
    saveIdiomQuestState();
    updateIdiomQuestCoins();
    syncIdiomQuestAudioUi();
    renderSpinWheelGraphic();
    syncSpinWheelUi();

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
    const footerButtons = document.querySelectorAll('.idiomquest-footer-btn');
    const deleteModal = document.getElementById('idiomQuestDeleteModal');
    const deleteCloseBtn = document.getElementById('idiomQuestDeleteCloseBtn');
    const deleteNoBtn = document.getElementById('idiomQuestDeleteNoBtn');
    const deleteYesBtn = document.getElementById('idiomQuestDeleteYesBtn');

    /* SPIN WHEEL CONTROLS */
    const homeWheelBtn = document.getElementById('idiomQuestHomeWheelBtn');
    const closeWheelBtn = document.getElementById('idiomQuestCloseWheelBtn');
    const wheelSpinBtn = document.getElementById('idiomQuestWheelSpinBtn');

    if (homeWheelBtn) {
        homeWheelBtn.addEventListener('click', () => {
            openIdiomQuestWheelScreen('home');
        });
    }

    if (closeWheelBtn) {
        closeWheelBtn.addEventListener('click', closeIdiomQuestWheelScreen);
    }

    if (wheelSpinBtn) {
        wheelSpinBtn.addEventListener('click', handleSpinWheelButtonClick);
    }

    if (playBtn) {
        playBtn.addEventListener('click', () => {
            openIdiomQuestGameplayScreen('home');
        });
    }

    if (settingsBtn) {
        settingsBtn.addEventListener('click', () => {
            openIdiomQuestSettingsScreen('home');
        });
    }

    if (closeSettingsBtn) {
        closeSettingsBtn.addEventListener('click', closeIdiomQuestSettingsScreen);
    }

    if (statsBtn) {
        statsBtn.addEventListener('click', () => {
            openIdiomQuestProgressScreen('home');
        });
    }

    if (closeProgressBtn) {
        closeProgressBtn.addEventListener('click', closeIdiomQuestProgressScreen);
    }

    if (giftBtn) {
        giftBtn.addEventListener('click', () => {
            openIdiomQuestRewardsScreen('home');
        });
    }

    if (closeRewardsBtn) {
        closeRewardsBtn.addEventListener('click', closeIdiomQuestRewardsScreen);
    }

    if (storeBtn) {
        storeBtn.addEventListener('click', () => {
            openIdiomQuestStoreScreen('home');
        });
    }

    if (closeStoreBtn) {
        closeStoreBtn.addEventListener('click', closeIdiomQuestStoreScreen);
    }

    if (gameplayHomeBtn) {
        gameplayHomeBtn.addEventListener('click', closeIdiomQuestGameplayScreen);
    }

    if (completeHomeBtn) {
        completeHomeBtn.addEventListener('click', showIdiomQuestHomeScreen);
    }

    if (doubleCoinsBtn) {
        doubleCoinsBtn.addEventListener('click', handleDoubleCoinsClaim);
    }

    if (nextLevelBtn) {
        nextLevelBtn.addEventListener('click', handleNextLevelClick);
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
            console.log('idiomQuest Settings: Language option selected');
        });
    }

    if (helpCard) {
        helpCard.addEventListener('click', () => {
            console.log('idiomQuest Settings: Help option selected');
        });
    }

    footerButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const action = btn.dataset.footer;
            if (action === 'delete-account') {
                openDeleteAccountModal();
                return;
            }
            console.log(`idiomQuest Settings Footer: ${action}`);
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
            resetIdiomQuestAccountCompletely();
            closeDeleteAccountModal();
            showIdiomQuestHomeScreen();
            console.log('idiomQuest: Account formatted and reset to fresh default state.');
        });
    }

    if (deleteModal) {
        deleteModal.addEventListener('click', (event) => {
            if (event.target === deleteModal) {
                closeDeleteAccountModal();
            }
        });
    }

    document.addEventListener('keydown', (event) => {
        const gameplayLayer = document.getElementById('idiomQuestGameplayLayer');
        if (!gameplayLayer || !gameplayLayer.classList.contains('is-active')) return;

        if (event.key === 'Escape' && idiomQuestGameplayState.isRevealSelecting) {
            event.preventDefault();
            cancelGameplayRevealSelection();
            return;
        }

        if (event.key === 'Backspace' || event.key === 'Delete') {
            event.preventDefault();
            handleGameplayBackspacePress();
            return;
        }

        if (/^[a-zA-Z]$/.test(event.key)) {
            event.preventDefault();
            handleGameplayLetterPress(event.key.toUpperCase());
        }
    });

    startIdiomQuestSequence();
}

window.addEventListener('DOMContentLoaded', initIdiomQuest);
