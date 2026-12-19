const IDIOM_QUEST_STORAGE_KEY = 'idiomquest_save_v1';
const IDIOM_QUEST_LEVELS_URL = './level.json';
const IDIOM_QUEST_HINT_COST = 100;
const IDIOM_QUEST_REVEAL_COST = 200;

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

/* SPIN-TO-WIN CONFIG (MATCHING REFERENCE IMAGE LAYOUT & WEIGHTS) */
const IDIOM_QUEST_SPIN_SLICES = [
    { id: 'coins-10', labelTop: '10', labelBottom: 'Coins', color: '#ffc425', weight: 25, coins: 10, hints: 0, reveals: 0, freeSpin: false, summary: 'Won 10 Coins!' },
    { id: 'coins-50', labelTop: '50', labelBottom: 'Coins', color: '#70c6ff', weight: 20, coins: 50, hints: 0, reveals: 0, freeSpin: false, summary: 'Won 50 Coins!' },
    { id: 'no-reward', labelTop: 'No', labelBottom: 'Reward', color: '#f2f5fa', weight: 13, coins: 0, hints: 0, reveals: 0, freeSpin: false, summary: 'No Reward this time!' },
    { id: 'hint-1', labelTop: '1', labelBottom: 'Hint', color: '#b894ff', weight: 12, coins: 0, hints: 1, reveals: 0, freeSpin: false, summary: 'Won 1 Hint!' },
    { id: 'coins-100', labelTop: '100', labelBottom: 'Coins', color: '#82e854', weight: 10, coins: 100, hints: 0, reveals: 0, freeSpin: false, summary: 'Won 100 Coins!' },
    { id: 'free-spin', labelTop: 'Free', labelBottom: 'Spin', color: '#ff7ca8', weight: 10, coins: 0, hints: 0, reveals: 0, freeSpin: true, summary: 'Bonus Free Spin!' },
    { id: 'reveal-1', labelTop: '1', labelBottom: 'Reveal', color: '#61ebd0', weight: 8, coins: 0, hints: 0, reveals: 1, freeSpin: false, summary: 'Won 1 Reveal!' },
    { id: 'jackpot', labelTop: '150 Coins +', labelBottom: '1 Reveal', color: '#b29cff', weight: 2, coins: 150, hints: 0, reveals: 1, freeSpin: false, summary: 'Won 150 Coins + 1 Reveal!' }
];

const IDIOM_QUEST_SPIN_MAX_AD_SPINS = 2;

function createFreshSpinState() {
    return {
        dateKey: null,
        freeSpinUsed: false,
        adSpinsUsed: 0
    };
}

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
    spinToWin: createFreshSpinState()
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
        spinToWin: createFreshSpinState()
    };
}

let idiomQuestPreviousScreen = 'home';
let idiomQuestLevelsList = [];
let idiomQuestActiveLevelData = null;
let idiomQuestLastCompletedInfo = null;
let idiomQuestDailyCountdownIntervalId = null;
let idiomQuestSpinCountdownIntervalId = null;
let idiomQuestWheelRotation = 0;
let idiomQuestIsSpinning = false;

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

function mergeSpinState(savedSpin) {
    if (!savedSpin || typeof savedSpin !== 'object') {
        return createFreshSpinState();
    }
    return {
        dateKey: typeof savedSpin.dateKey === 'string' ? savedSpin.dateKey : null,
        freeSpinUsed: Boolean(savedSpin.freeSpinUsed),
        adSpinsUsed: typeof savedSpin.adSpinsUsed === 'number'
            ? Math.max(0, Math.min(IDIOM_QUEST_SPIN_MAX_AD_SPINS, Math.floor(savedSpin.adSpinsUsed)))
            : 0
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
            spinToWin: mergeSpinState(parsed.spinToWin)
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
            spinToWin: {
                dateKey: idiomQuestState.spinToWin.dateKey,
                freeSpinUsed: idiomQuestState.spinToWin.freeSpinUsed,
                adSpinsUsed: idiomQuestState.spinToWin.adSpinsUsed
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
    stopSpinCountdownTimer();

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
    idiomQuestState.spinToWin = freshState.spinToWin;

    idiomQuestPreviousScreen = 'home';
    idiomQuestLastCompletedInfo = null;
    idiomQuestWheelRotation = 0;
    idiomQuestIsSpinning = false;

    const spinnerEl = document.getElementById('idiomQuestWheelSpinner');
    if (spinnerEl) {
        spinnerEl.style.transition = 'none';
        spinnerEl.style.transform = 'rotate(0deg)';
        void spinnerEl.offsetWidth;
        spinnerEl.style.transition = '';
    }

    const bannerEl = document.getElementById('idiomQuestSpinResultBanner');
    if (bannerEl) {
        bannerEl.textContent = 'Tap below to spin!';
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
    syncSpinToWinState();
    updateIdiomQuestCoins();
    syncIdiomQuestAudioUi();
    renderIdiomQuestProgressList();
    renderIdiomQuestRewardsList();
    renderIdiomQuestStoreList();
    renderSpinToWinUi();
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

/* SPIN-TO-WIN STATE, WHEEL RENDERING & LOGIC */
function syncSpinToWinState() {
    const spin = idiomQuestState.spinToWin;
    const todayKey = getLocalCalendarDateKey();
    if (spin.dateKey !== todayKey) {
        spin.dateKey = todayKey;
        spin.freeSpinUsed = false;
        spin.adSpinsUsed = 0;
    }
}

function polarToCartesian(cx, cy, r, angleDeg) {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return {
        x: cx + r * Math.cos(rad),
        y: cy + r * Math.sin(rad)
    };
}

function buildSpinWheelSvg() {
    const svgEl = document.getElementById('idiomQuestWheelSvg');
    const rimEl = document.getElementById('idiomQuestWheelRim');
    if (!svgEl) return;

    const sliceCount = IDIOM_QUEST_SPIN_SLICES.length;
    const sliceAngle = 360 / sliceCount;
    const cx = 200;
    const cy = 200;
    const r = 198;

    let markup = '';

    IDIOM_QUEST_SPIN_SLICES.forEach((slice, idx) => {
        const startAngle = idx * sliceAngle;
        const endAngle = (idx + 1) * sliceAngle;
        const midAngle = startAngle + sliceAngle / 2;

        const p1 = polarToCartesian(cx, cy, r, startAngle);
        const p2 = polarToCartesian(cx, cy, r, endAngle);

        const pathD = [
            `M ${cx} ${cy}`,
            `L ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
            `A ${r} ${r} 0 0 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
            'Z'
        ].join(' ');

        const labelPos = polarToCartesian(cx, cy, 126, midAngle);
        const textColor = slice.color === '#f2f5fa' ? '#1a2740' : '#111d33';

        markup += `<path d="${pathD}" fill="${slice.color}" stroke="#ffffff" stroke-width="3"/>`;
        markup += `
            <text
                x="${labelPos.x.toFixed(2)}"
                y="${labelPos.y.toFixed(2)}"
                fill="${textColor}"
                font-family="Trebuchet MS, Nunito, sans-serif"
                font-size="22"
                font-weight="900"
                text-anchor="middle"
                transform="rotate(${midAngle.toFixed(2)} ${labelPos.x.toFixed(2)} ${labelPos.y.toFixed(2)})"
            >
                <tspan x="${labelPos.x.toFixed(2)}" dy="-4">${slice.labelTop}</tspan>
                <tspan x="${labelPos.x.toFixed(2)}" dy="24">${slice.labelBottom}</tspan>
            </text>
        `;
    });

    svgEl.innerHTML = markup;

    if (rimEl && !rimEl.querySelector('.idiomquest-wheel-bulb')) {
        const bulbCount = 16;
        for (let i = 0; i < bulbCount; i += 1) {
            const angle = (i * 360) / bulbCount;
            const bulb = document.createElement('span');
            bulb.className = 'idiomquest-wheel-bulb';
            bulb.style.transform = `rotate(${angle}deg) translateY(-158px)`;
            rimEl.appendChild(bulb);
        }
    }
}

function pickWeightedSpinSliceIndex() {
    const totalWeight = IDIOM_QUEST_SPIN_SLICES.reduce((sum, s) => sum + s.weight, 0);
    let roll = Math.random() * totalWeight;
    for (let i = 0; i < IDIOM_QUEST_SPIN_SLICES.length; i += 1) {
        roll -= IDIOM_QUEST_SPIN_SLICES[i].weight;
        if (roll <= 0) return i;
    }
    return 0;
}

function renderSpinToWinUi() {
    syncSpinToWinState();

    const btnEl = document.getElementById('idiomQuestSpinActionBtn');
    const mainEl = document.getElementById('idiomQuestSpinActionMain');
    const subEl = document.getElementById('idiomQuestSpinActionSub');
    if (!btnEl || !mainEl || !subEl) return;

    const spin = idiomQuestState.spinToWin;
    const adLeft = Math.max(0, IDIOM_QUEST_SPIN_MAX_AD_SPINS - spin.adSpinsUsed);

    if (idiomQuestIsSpinning) {
        btnEl.disabled = true;
        mainEl.textContent = 'SPINNING...';
        subEl.textContent = 'Good luck!';
        return;
    }

    if (!spin.freeSpinUsed) {
        btnEl.disabled = false;
        mainEl.textContent = 'SPIN (FREE)';
        subEl.textContent = '1 Free Daily Spin';
        return;
    }

    if (adLeft > 0) {
        btnEl.disabled = false;
        mainEl.textContent = 'WATCH AD TO SPIN';
        subEl.textContent = `${adLeft} left today`;
        return;
    }

    btnEl.disabled = true;
    mainEl.textContent = `Next: ${getTimeUntilLocalMidnightText()}`;
    subEl.textContent = 'Daily spins used';
}

function startSpinCountdownTimer() {
    stopSpinCountdownTimer();
    idiomQuestSpinCountdownIntervalId = setInterval(() => {
        const spinLayer = document.getElementById('idiomQuestSpinLayer');
        if (!spinLayer || !spinLayer.classList.contains('is-active')) {
            stopSpinCountdownTimer();
            return;
        }
        const prevDate = idiomQuestState.spinToWin.dateKey;
        syncSpinToWinState();
        if (prevDate !== idiomQuestState.spinToWin.dateKey) {
            saveIdiomQuestState();
        }
        renderSpinToWinUi();
    }, 15000);
}

function stopSpinCountdownTimer() {
    if (idiomQuestSpinCountdownIntervalId) {
        clearInterval(idiomQuestSpinCountdownIntervalId);
        idiomQuestSpinCountdownIntervalId = null;
    }
}

function triggerMockRewardedAd() {
    return new Promise((resolve) => {
        setTimeout(() => resolve(true), 350);
    });
}

async function handleSpinToWinAction() {
    if (idiomQuestIsSpinning) return;
    syncSpinToWinState();

    const spin = idiomQuestState.spinToWin;
    const adLeft = Math.max(0, IDIOM_QUEST_SPIN_MAX_AD_SPINS - spin.adSpinsUsed);
    const isFreeSpin = !spin.freeSpinUsed;

    if (!isFreeSpin && adLeft <= 0) {
        renderSpinToWinUi();
        return;
    }

    idiomQuestIsSpinning = true;
    renderSpinToWinUi();

    if (!isFreeSpin) {
        const bannerEl = document.getElementById('idiomQuestSpinResultBanner');
        if (bannerEl) bannerEl.textContent = 'Watching ad...';
        await triggerMockRewardedAd();
        spin.adSpinsUsed += 1;
    } else {
        spin.freeSpinUsed = true;
    }

    saveIdiomQuestState();

    const sliceCount = IDIOM_QUEST_SPIN_SLICES.length;
    const sliceAngle = 360 / sliceCount;
    const winningIndex = pickWeightedSpinSliceIndex();
    const winningSlice = IDIOM_QUEST_SPIN_SLICES[winningIndex];

    const sliceCenterAngle = winningIndex * sliceAngle + sliceAngle / 2;
    const targetMod = (360 - sliceCenterAngle) % 360;
    const currentMod = ((idiomQuestWheelRotation % 360) + 360) % 360;
    const delta = (targetMod - currentMod + 360) % 360;
    idiomQuestWheelRotation += 360 * 6 + delta;

    const spinnerEl = document.getElementById('idiomQuestWheelSpinner');
    if (spinnerEl) {
        spinnerEl.style.transform = `rotate(${idiomQuestWheelRotation}deg)`;
    }

    const bannerEl = document.getElementById('idiomQuestSpinResultBanner');
    if (bannerEl) {
        bannerEl.textContent = 'Spinning...';
    }

    setTimeout(() => {
        if (winningSlice.freeSpin) {
            if (!spin.freeSpinUsed) {
                spin.freeSpinUsed = false;
            } else if (spin.adSpinsUsed > 0) {
                spin.adSpinsUsed = Math.max(0, spin.adSpinsUsed - 1);
            } else {
                spin.freeSpinUsed = false;
            }
        } else {
            if (winningSlice.coins > 0) idiomQuestState.coins += winningSlice.coins;
            if (winningSlice.hints > 0) idiomQuestState.hints += winningSlice.hints;
            if (winningSlice.reveals > 0) idiomQuestState.reveals += winningSlice.reveals;
            updateIdiomQuestCoins();
        }

        saveIdiomQuestState();

        if (bannerEl) {
            bannerEl.textContent = winningSlice.summary;
        }

        idiomQuestIsSpinning = false;
        renderSpinToWinUi();
    }, 4450);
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
    console.log('idiomQuest: Reward claimed:', item.id, `+${item.rewardCoins}`);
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
    console.log('idiomQuest: All 3 category challenges claimed (+50 coins, +2 hints, +1 reveal)');
}

function startDailyCountdownTimer() {
    stopDailyCountdownTimer();
    idiomQuestDailyCountdownIntervalId = setInterval(() => {
        const rewardsLayer = document.getElementById('idiomQuestRewardsLayer');
        if (!rewardsLayer || !rewardsLayer.classList.contains('is-active')) {
            stopDailyCountdownTimer();
            return;
        }
        const wasClaimed = idiomQuestState.rewards.dailyPlay.claimed;
        syncDailyPlayState();
        if (wasClaimed !== idiomQuestState.rewards.dailyPlay.claimed) {
            saveIdiomQuestState();
            renderIdiomQuestRewardsList();
            return;
        }
        const dailyLabelEl = document.getElementById('idiomQuestDailyPlayProgressLabel');
        if (dailyLabelEl && idiomQuestState.rewards.dailyPlay.claimed) {
            dailyLabelEl.textContent = `Next: ${getTimeUntilLocalMidnightText()}`;
        }
    }, 15000);
}

function stopDailyCountdownTimer() {
    if (idiomQuestDailyCountdownIntervalId) {
        clearInterval(idiomQuestDailyCountdownIntervalId);
        idiomQuestDailyCountdownIntervalId = null;
    }
}

function renderIdiomQuestRewardsList() {
    syncDailyPlayState();

    const listEl = document.getElementById('idiomQuestRewardsList');
    const summaryEl = document.getElementById('idiomQuestRewardsSummary');
    if (!listEl || !summaryEl) return;

    listEl.innerHTML = '';

    const r = idiomQuestState.rewards;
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

    const completedCount = getCompletedCategoryChallengesCount();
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

/* PROGRESS SCREEN SVG & IMAGE HELPERS */
function getCategoryIconSvg(iconType) {
    switch (iconType) {
        case 'paw':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6.5" cy="8.5" r="2.1"/><circle cx="10.5" cy="6" r="2.2"/><circle cx="14.5" cy="6.5" r="2.1"/><circle cx="17.8" cy="9.5" r="2"/><path d="M12 11.2c-3.1 0-5.6 2.1-5.6 4.7 0 1.8 1.5 2.8 3.2 2.5.8-.2 1.6-.5 2.4-.5s1.6.3 2.4.5c1.7.3 3.2-.7 3.2-2.5 0-2.6-2.5-4.7-5.6-4.7Z"/></svg>';
        case 'food':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3v7h2V3h1.5v7H12V3h1.5v8.5c0 1.4-.9 2.5-2.2 2.8V21H8.7v-6.7c-1.3-.3-2.2-1.4-2.2-2.8V3H7Zm9.5 0c1.9 0 3.5 1.8 3.5 4.5v6.5h-2V21h-2.5V3h1Z"/></svg>';
        case 'heart':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5 4.6 13.2a4.8 4.8 0 0 1 6.8-6.8l.6.6.6-.6a4.8 4.8 0 0 1 6.8 6.8L12 20.5Z"/></svg>';
        case 'tree':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8a5.2 5.2 0 0 0-5.1 4.2A4.4 4.4 0 0 0 7.5 15.6H11v5.6h2v-5.6h3.5a4.4 4.4 0 0 0 .6-8.6A5.2 5.2 0 0 0 12 2.8Z"/></svg>';
        case 'coins':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="9" cy="7.5" rx="5" ry="2.5"/><path d="M4 7.5v3c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-3c0 1.4-2.2 2.5-5 2.5s-5-1.1-5-2.5Zm0 4.5v3c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-3c0 1.4-2.2 2.5-5 2.5s-5-1.1-5-2.5Zm10.5 1.5c2.5 0 5.5-.9 5.5-2.3v2.8c0 1.4-2.2 2.5-5 2.5h-.5v-3Zm0 4.2c2.5 0 5.5-.9 5.5-2.3v2.8c0 1.4-2.2 2.5-5 2.5h-.5v-3Z"/></svg>';
        case 'clock':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9Zm1 9.4 3.5 2.1-1 1.7L11 13.5V7h2v5.4Z"/></svg>';
        case 'trophy':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v4c0 2.8-1.9 5.1-4.6 5.8L14 17h3v2H7v-2h3l.6-3.2C7.9 13.1 6 10.8 6 8V4Zm-2 1h2v4c-1.4-.2-2.4-1.4-2.4-2.9V6A1 1 0 0 1 4 5Zm14 0h2a1 1 0 0 1 1 1v.1C21 7.6 20 8.8 18.6 9V5Z"/></svg>';
        case 'compass':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9Zm3.6 5.4-1.8 4.9-4.9 1.8 1.8-4.9 4.9-1.8Z"/></svg>';
        case 'smile':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9Zm-3.2 7a1.3 1.3 0 1 1 0 2.6A1.3 1.3 0 0 1 8.8 10Zm6.4 0a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6ZM12 17.5a4.6 4.6 0 0 1-4-2.3h8a4.6 4.6 0 0 1-4 2.3Z"/></svg>';
        case 'chat':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-4 4v-4H6a2 2 0 0 1-2-2V5Z"/></svg>';
        case 'palette':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0 0 18h1.5a2 2 0 0 0 0-4H12a1.5 1.5 0 0 1 0-3h4.5a4.5 4.5 0 0 0 0-9H12Zm-3.5 7.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm3.5-2a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm4 1a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z"/></svg>';
        case 'puzzle':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 3a2.5 2.5 0 0 1 2.5 2.5V7h3.5A1.5 1.5 0 0 1 18 8.5V12h1.5a2.5 2.5 0 0 1 0 5H18v2.5a1.5 1.5 0 0 1-1.5 1.5H13v-1.5a2.5 2.5 0 0 0-5 0V21H5.5A1.5 1.5 0 0 1 4 19.5V16h1.5a2.5 2.5 0 0 0 0-5H4V8.5A1.5 1.5 0 0 1 5.5 7H9V5.5A2.5 2.5 0 0 1 10.5 3Z"/></svg>';
        case 'brain':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4a3.5 3.5 0 0 0-3.5 3.5c0 .4.1.8.2 1.1A3.5 3.5 0 0 0 4 12c0 1.2.6 2.3 1.5 2.9-.1.4-.2.8-.2 1.2A3.5 3.5 0 0 0 8.8 19.6c.4.3.9.4 1.4.4H11V4H9Zm4 0v16h.8c.5 0 1-.1 1.4-.4a3.5 3.5 0 0 0 3.5-3.5c0-.4-.1-.8-.2-1.2.9-.6 1.5-1.7 1.5-2.9 0-1.3-.7-2.5-1.7-3.4.1-.3.2-.7.2-1.1A3.5 3.5 0 0 0 15 4h-2Z"/></svg>';
        case 'home':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2 3.5 11H6v9h5v-5h2v5h5v-9h2.5L12 3.2Z"/></svg>';
        case 'shield':
        default:
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8 4.8 6v5.7c0 4.8 3.1 9.1 7.2 10.5 4.1-1.4 7.2-5.7 7.2-10.5V6L12 2.8Z"/></svg>';
    }
}

function renderCategoryIconContent(category) {
    const fallbackSvg = getCategoryIconSvg(category.iconType);
    if (!category.imageSrc) {
        return fallbackSvg;
    }

    return `<img src="${category.imageSrc}" alt="${category.title}" loading="lazy">`;
}

function attachCategoryImageFallbacks(container, category) {
    if (!category.imageSrc) return;
    const imgEl = container.querySelector('.idiomquest-category-icon-wrap img');
    if (!imgEl) return;

    imgEl.addEventListener('error', () => {
        const wrapEl = imgEl.parentElement;
        if (wrapEl) {
            wrapEl.innerHTML = getCategoryIconSvg(category.iconType);
        }
    }, { once: true });
}

function getLockIconSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 10h-1V7a4 4 0 0 0-8 0v3H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2Zm-6.8-3a1.8 1.8 0 0 1 3.6 0v3h-3.6V7Zm2.7 9.4v1.8h-1.8v-1.8a1.4 1.4 0 1 1 1.8 0Z"/></svg>';
}

function getArrowChevronSvg(expanded) {
    const points = expanded ? '6 14 12 9 18 14' : '6 10 12 15 18 10';
    return `<svg viewBox="0 0 24 24" fill="none" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="${points}"/></svg>`;
}

function getLevelImageSrc(levelNum) {
    const fromJson = getLevelById(levelNum);
    if (fromJson && fromJson.image) {
        return fromJson.image;
    }
    if (levelNum >= 1 && levelNum <= 50) {
        return `./assets/level-${levelNum}.webp`;
    }
    return null;
}

function isCategoryUnlocked(category) {
    if (category.startLevel === 1) return true;
    const prevCategoryStart = category.startLevel - 25;
    if (prevCategoryStart < 1) return true;
    for (let lvl = prevCategoryStart; lvl < category.startLevel; lvl += 1) {
        if (!idiomQuestState.completedLevels.includes(lvl)) {
            return false;
        }
    }
    return true;
}

function isLevelPlayableNow(category, levelNum) {
    if (!isCategoryUnlocked(category)) return false;
    if (idiomQuestState.completedLevels.includes(levelNum)) return false;
    return levelNum === getStrictCurrentLevelId();
}

function renderIdiomQuestProgressList() {
    const listEl = document.getElementById('idiomQuestProgressList');
    if (!listEl) return;

    listEl.innerHTML = '';

    idiomQuestCategories.forEach((category) => {
        const unlocked = isCategoryUnlocked(category);
        category.unlocked = unlocked;

        const card = document.createElement('div');
        card.className = 'idiomquest-category-card' + (category.expanded ? ' is-expanded' : '');
        card.dataset.categoryId = category.id;

        const headerBtn = document.createElement('button');
        headerBtn.type = 'button';
        headerBtn.className = 'idiomquest-category-header';
        headerBtn.setAttribute('aria-expanded', String(category.expanded));

        const statusBadgeHtml = unlocked
            ? getArrowChevronSvg(category.expanded)
            : getLockIconSvg();

        headerBtn.innerHTML = `
            <span class="idiomquest-category-icon-wrap">${renderCategoryIconContent(category)}</span>
            <span class="idiomquest-category-divider" aria-hidden="true"></span>
            <span class="idiomquest-category-meta">
                <div class="idiomquest-category-title">${category.title}</div>
                <div class="idiomquest-category-levels">${category.levelsLabel}</div>
            </span>
            <span class="idiomquest-category-status${unlocked ? ' is-arrow-badge' : ''}" aria-hidden="true">${statusBadgeHtml}</span>
        `;

        attachCategoryImageFallbacks(headerBtn, category);

        headerBtn.addEventListener('click', () => {
            category.expanded = !category.expanded;
            renderIdiomQuestProgressList();
        });

        const slotsGrid = document.createElement('div');
        slotsGrid.className = 'idiomquest-category-slots';

        for (let i = 0; i < 25; i += 1) {
            const levelNum = category.startLevel + i;
            const slotBtn = document.createElement('button');
            slotBtn.type = 'button';
            const isCompleted = idiomQuestState.completedLevels.includes(levelNum);
            const isCurrentPlayable = !isCompleted && isLevelPlayableNow(category, levelNum);
            const levelImgSrc = getLevelImageSrc(levelNum);

            slotBtn.disabled = !isCurrentPlayable;
            slotBtn.setAttribute('aria-disabled', String(!isCurrentPlayable));

            slotBtn.className = 'idiomquest-level-slot'
                + (isCompleted ? ' is-completed' : (isCurrentPlayable ? ' is-unlocked' : ' is-locked'))
                + (levelImgSrc ? ' has-photo' : '');

            const labelText = isCompleted
                ? String(levelNum)
                : (isCurrentPlayable && levelNum === 1 ? 'START' : String(levelNum));

            const lockOverlay = (isCompleted || isCurrentPlayable) ? '' : getLockIconSvg();
            const photoMarkup = levelImgSrc
                ? `<img src="${levelImgSrc}" alt="Level ${levelNum}" class="idiomquest-level-slot-img" loading="lazy"><span class="idiomquest-level-slot-scrim" aria-hidden="true"></span>`
                : '';

            slotBtn.innerHTML = `${photoMarkup}${lockOverlay}<span>${labelText}</span>`;

            if (levelImgSrc) {
                const imgEl = slotBtn.querySelector('.idiomquest-level-slot-img');
                if (imgEl) {
                    imgEl.addEventListener('error', () => {
                        slotBtn.classList.remove('has-photo');
                        imgEl.remove();
                        const scrimEl = slotBtn.querySelector('.idiomquest-level-slot-scrim');
                        if (scrimEl) scrimEl.remove();
                    }, { once: true });
                }
            }

            if (isCurrentPlayable) {
                slotBtn.addEventListener('click', () => {
                    if (idiomQuestState.completedLevels.includes(levelNum)) return;
                    if (levelNum !== getStrictCurrentLevelId()) return;

                    const matchedLevel = getLevelById(levelNum);
                    if (!matchedLevel) return;

                    const selectedCat = String(matchedLevel.category || getCategoryIdForLevelId(matchedLevel.id));
                    syncCategoryRewardsForCategory(selectedCat);
                    idiomQuestActiveLevelData = matchedLevel;
                    idiomQuestState.currentLevelId = Number(matchedLevel.id);
                    saveIdiomQuestState();
                    openIdiomQuestGameplayScreen('progress', true);
                });
            }

            slotsGrid.appendChild(slotBtn);
        }

        card.appendChild(headerBtn);
        card.appendChild(slotsGrid);
        listEl.appendChild(card);
    });
}

/* STORE SCREEN ICONS & RENDERING */
function getStoreIconSvg(iconType) {
    switch (iconType) {
        case 'diamond':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.2 4h11.6L22 9.5 12 20.5 2 9.5 6.2 4Zm1.1 2L4.6 9.5 12 17.7l7.4-8.2L16.7 6H7.3Z"/></svg>';
        case 'no-ads':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8A9.2 9.2 0 1 0 21.2 12 9.2 9.2 0 0 0 12 2.8Zm0 2a7.16 7.16 0 0 1 4.55 1.63L6.43 16.55A7.2 7.2 0 0 1 12 4.8Zm0 14.4a7.16 7.16 0 0 1-4.55-1.63L17.57 7.45A7.2 7.2 0 0 1 12 19.2Z"/></svg>';
        case 'coin':
        default:
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5" fill="none" stroke="#ffffff" stroke-width="1.8"/></svg>';
    }
}

function getPassBadgeHtml(iconType) {
    switch (iconType) {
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
        default:
            return `<span class="idiomquest-pass-infinity" aria-hidden="true">∞</span>`;
    }
}

function createStoreBuyButton(item) {
    const buyBtn = document.createElement('button');
    buyBtn.type = 'button';
    buyBtn.className = 'idiomquest-store-buy-btn';
    buyBtn.setAttribute('aria-label', `Buy ${item.title} for ${item.price}`);
    buyBtn.innerHTML = `
        <span class="idiomquest-store-buy-label">BUY</span>
        <span class="idiomquest-store-buy-price">${item.price}</span>
    `;
    buyBtn.addEventListener('click', () => {
        handleIdiomQuestStorePurchase(item);
    });
    return buyBtn;
}

function renderPassStoreCard(item) {
    const card = document.createElement('div');
    card.className = 'idiomquest-store-card idiomquest-store-card--pass';
    card.dataset.storeId = item.id;

    const iconWrap = document.createElement('span');
    iconWrap.className = 'idiomquest-store-icon-wrap';
    iconWrap.innerHTML = getPassBadgeHtml(item.iconType);

    const divider = document.createElement('span');
    divider.className = 'idiomquest-store-divider';
    divider.setAttribute('aria-hidden', 'true');

    const meta = document.createElement('div');
    meta.className = 'idiomquest-store-meta';

    const titleEl = document.createElement('div');
    titleEl.className = 'idiomquest-store-title';
    titleEl.textContent = item.title;
    meta.appendChild(titleEl);

    if (Array.isArray(item.perks) && item.perks.length > 0) {
        const perksList = document.createElement('ul');
        perksList.className = 'idiomquest-pass-perks';
        item.perks.forEach((perk) => {
            const li = document.createElement('li');
            li.innerHTML = `<span class="idiomquest-pass-check" aria-hidden="true">✓</span><span>${perk}</span>`;
            perksList.appendChild(li);
        });
        meta.appendChild(perksList);
    }

    const rightCol = document.createElement('div');
    rightCol.className = 'idiomquest-pass-right';

    const totalBlock = document.createElement('div');
    totalBlock.className = 'idiomquest-pass-total-block';

    const totalTitle = document.createElement('div');
    totalTitle.className = 'idiomquest-pass-total-title';
    totalTitle.textContent = 'TOTAL';
    totalBlock.appendChild(totalTitle);

    if (Array.isArray(item.totals)) {
        item.totals.forEach((line) => {
            const lineEl = document.createElement('div');
            lineEl.className = 'idiomquest-pass-total-line';
            lineEl.textContent = line;
            totalBlock.appendChild(lineEl);
        });
    }

    rightCol.appendChild(totalBlock);
    rightCol.appendChild(createStoreBuyButton(item));

    card.appendChild(iconWrap);
    card.appendChild(divider);
    card.appendChild(meta);
    card.appendChild(rightCol);
    return card;
}

function renderIdiomQuestStoreList() {
    const listEl = document.getElementById('idiomQuestStoreList');
    if (!listEl) return;

    listEl.innerHTML = '';

    idiomQuestStoreSections.forEach((sectionGroup) => {
        const sectionLabel = document.createElement('div');
        sectionLabel.className = 'idiomquest-store-section-label';
        sectionLabel.textContent = sectionGroup.section;
        listEl.appendChild(sectionLabel);

        sectionGroup.items.forEach((item) => {
            if (item.type === 'pass') {
                listEl.appendChild(renderPassStoreCard(item));
                return;
            }

            const card = document.createElement('div');
            card.className = 'idiomquest-store-card';
            card.dataset.storeId = item.id;

            const iconWrap = document.createElement('span');
            iconWrap.className = 'idiomquest-store-icon-wrap';
            if (item.imageSrc) {
                iconWrap.innerHTML = `<img src="${item.imageSrc}" alt="${item.title}" loading="lazy">`;
                const imgEl = iconWrap.querySelector('img');
                if (imgEl) {
                    imgEl.addEventListener('error', () => {
                        iconWrap.innerHTML = getStoreIconSvg(item.iconType);
                    }, { once: true });
                }
            } else {
                iconWrap.innerHTML = getStoreIconSvg(item.iconType);
            }

            const divider = document.createElement('span');
            divider.className = 'idiomquest-store-divider';
            divider.setAttribute('aria-hidden', 'true');

            const meta = document.createElement('div');
            meta.className = 'idiomquest-store-meta';

            const titleEl = document.createElement('div');
            titleEl.className = 'idiomquest-store-title';
            titleEl.textContent = item.title;
            meta.appendChild(titleEl);

            if (item.subtitle) {
                const subEl = document.createElement('div');
                subEl.className = 'idiomquest-store-sub';
                subEl.textContent = item.subtitle;
                meta.appendChild(subEl);
            }

            const buyBtn = createStoreBuyButton(item);

            card.appendChild(iconWrap);
            card.appendChild(divider);
            card.appendChild(meta);
            card.appendChild(buyBtn);
            listEl.appendChild(card);
        });
    });
}

function handleIdiomQuestStorePurchase(item) {
    if (!item) return;

    if (item.type === 'coin' && typeof item.coins === 'number') {
        idiomQuestState.coins += item.coins;
        updateIdiomQuestCoins();
        saveIdiomQuestState();
    }

    console.log('idiomQuest: Store item selected:', item.id, item.price);
}

/* SCREEN SWITCHING */
function hideAllIdiomQuestLayers() {
    const layers = [
        'idiomQuestLogoScreen',
        'idiomQuestLoadingLayer',
        'idiomQuestHomeLayer',
        'idiomQuestSpinLayer',
        'idiomQuestSettingsLayer',
        'idiomQuestProgressLayer',
        'idiomQuestRewardsLayer',
        'idiomQuestStoreLayer',
        'idiomQuestGameplayLayer',
        'idiomQuestCompleteLayer'
    ];
    layers.forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.classList.remove('is-active');
    });
    stopDailyCountdownTimer();
    stopSpinCountdownTimer();
}

function showIdiomQuestHomeScreen() {
    const bgImg = document.getElementById('idiomQuestBgImg');
    const homeLayer = document.getElementById('idiomQuestHomeLayer');

    hideAllIdiomQuestLayers();
    if (bgImg) bgImg.classList.add('is-active');
    if (homeLayer) homeLayer.classList.add('is-active');
}

function openIdiomQuestSpinScreen(fromScreen) {
    idiomQuestPreviousScreen = fromScreen || 'home';
    const bgImg = document.getElementById('idiomQuestBgImg');
    const spinLayer = document.getElementById('idiomQuestSpinLayer');

    syncSpinToWinState();
    saveIdiomQuestState();
    updateIdiomQuestCoins();
    renderSpinToWinUi();

    hideAllIdiomQuestLayers();
    if (bgImg) bgImg.classList.add('is-active');
    if (spinLayer) spinLayer.classList.add('is-active');
    startSpinCountdownTimer();
}

function closeIdiomQuestSpinScreen() {
    if (idiomQuestIsSpinning) return;
    showIdiomQuestHomeScreen();
}

function openIdiomQuestSettingsScreen(fromScreen) {
    idiomQuestPreviousScreen = fromScreen || 'home';
    const settingsLayer = document.getElementById('idiomQuestSettingsLayer');

    syncIdiomQuestAudioUi();
    hideAllIdiomQuestLayers();
    if (settingsLayer) settingsLayer.classList.add('is-active');
}

function closeIdiomQuestSettingsScreen() {
    closeIdiomQuestDeleteModal();
    if (idiomQuestPreviousScreen === 'gameplay') {
        openIdiomQuestGameplayScreen('home', false);
    } else if (idiomQuestPreviousScreen === 'progress') {
        openIdiomQuestProgressScreen('home');
    } else if (idiomQuestPreviousScreen === 'rewards') {
        openIdiomQuestRewardsScreen('home');
    } else if (idiomQuestPreviousScreen === 'store') {
        openIdiomQuestStoreScreen('home');
    } else if (idiomQuestPreviousScreen === 'spin') {
        openIdiomQuestSpinScreen('home');
    } else {
        showIdiomQuestHomeScreen();
    }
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

function confirmIdiomQuestDeleteAccount() {
    closeIdiomQuestDeleteModal();
    resetIdiomQuestAccountCompletely();
    showIdiomQuestHomeScreen();
}

function openIdiomQuestProgressScreen(fromScreen) {
    idiomQuestPreviousScreen = fromScreen || 'home';
    const progressLayer = document.getElementById('idiomQuestProgressLayer');
    const progressList = document.getElementById('idiomQuestProgressList');

    renderIdiomQuestProgressList();
    if (progressList) progressList.scrollTop = 0;

    hideAllIdiomQuestLayers();
    if (progressLayer) progressLayer.classList.add('is-active');
}

function closeIdiomQuestProgressScreen() {
    showIdiomQuestHomeScreen();
}

function openIdiomQuestRewardsScreen(fromScreen) {
    idiomQuestPreviousScreen = fromScreen || 'home';
    const rewardsLayer = document.getElementById('idiomQuestRewardsLayer');
    const rewardsList = document.getElementById('idiomQuestRewardsList');

    updateIdiomQuestCoins();
    renderIdiomQuestRewardsList();
    if (rewardsList) rewardsList.scrollTop = 0;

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
    const storeList = document.getElementById('idiomQuestStoreList');

    updateIdiomQuestCoins();
    renderIdiomQuestStoreList();
    if (storeList) storeList.scrollTop = 0;

    hideAllIdiomQuestLayers();
    if (storeLayer) storeLayer.classList.add('is-active');
}

function closeIdiomQuestStoreScreen() {
    showIdiomQuestHomeScreen();
}

function openIdiomQuestGameplayScreen(fromScreen, shouldReloadLevel = true) {
    idiomQuestPreviousScreen = fromScreen || 'home';
    const gameplayLayer = document.getElementById('idiomQuestGameplayLayer');

    const strictCurrentId = getStrictCurrentLevelId();
    const strictLevelData = getLevelById(strictCurrentId) || idiomQuestLevelsList[0] || null;
    if (strictLevelData) {
        idiomQuestActiveLevelData = strictLevelData;
    }

    updateIdiomQuestCoins();
    if (shouldReloadLevel) {
        renderActiveGameplayLevel();
    }

    hideAllIdiomQuestLayers();
    if (gameplayLayer) gameplayLayer.classList.add('is-active');
}

function openIdiomQuestCompleteScreen() {
    const completeLayer = document.getElementById('idiomQuestCompleteLayer');

    updateIdiomQuestCoins();
    renderCompleteScreen();

    hideAllIdiomQuestLayers();
    if (completeLayer) completeLayer.classList.add('is-active');
}

/* SEQUENCE CONTROLLER */
function startIdiomQuestSequence() {
    const logoScreen = document.getElementById('idiomQuestLogoScreen');
    const bgImg = document.getElementById('idiomQuestBgImg');
    const loadingLayer = document.getElementById('idiomQuestLoadingLayer');
    const progressFill = document.getElementById('idiomQuestProgressFill');

    if (!logoScreen || !bgImg || !loadingLayer || !progressFill) {
        return;
    }

    const logoVisibleMs = 1750;
    const fadeDurationMs = 450;
    const loadingDurationMs = 2000;

    setTimeout(() => {
        logoScreen.classList.remove('is-active');
        bgImg.classList.add('is-active');
        loadingLayer.classList.add('is-active');

        setTimeout(() => {
            const startTime = performance.now();

            function animateLoadingBar(now) {
                const elapsed = now - startTime;
                const progress = Math.min((elapsed / loadingDurationMs) * 100, 100);
                progressFill.style.width = `${progress}%`;

                if (progress < 100) {
                    requestAnimationFrame(animateLoadingBar);
                } else {
                    setTimeout(() => {
                        showIdiomQuestHomeScreen();
                    }, 160);
                }
            }

            requestAnimationFrame(animateLoadingBar);
        }, fadeDurationMs * 0.45);
    }, logoVisibleMs);
}

/* EVENT WIRING */
function initIdiomQuestMenu() {
    lockIdiomQuestPortrait();
    syncDailyPlayState();
    syncSpinToWinState();
    saveIdiomQuestState();
    buildSpinWheelSvg();
    renderSpinToWinUi();
    updateIdiomQuestCoins();
    syncIdiomQuestAudioUi();
    loadLevelsFromJson();

    const playBtn = document.getElementById('idiomQuestPlayBtn');
    const settingsBtn = document.getElementById('idiomQuestSettingsBtn');
    const closeSettingsBtn = document.getElementById('idiomQuestCloseSettingsBtn');
    const musicBtn = document.getElementById('idiomQuestMusicBtn');
    const soundBtn = document.getElementById('idiomQuestSoundBtn');
    const languageCard = document.getElementById('idiomQuestLanguageCard');
    const helpCard = document.getElementById('idiomQuestHelpCard');
    const statsBtn = document.getElementById('idiomQuestStatsBtn');
    const closeProgressBtn = document.getElementById('idiomQuestCloseProgressBtn');
    const giftBtn = document.getElementById('idiomQuestGiftBtn');
    const closeRewardsBtn = document.getElementById('idiomQuestCloseRewardsBtn');
    const storeBtn = document.getElementById('idiomQuestStoreBtn');
    const closeStoreBtn = document.getElementById('idiomQuestCloseStoreBtn');
    const spinMiniCard = document.getElementById('idiomQuestSpinMiniCard');
    const closeSpinBtn = document.getElementById('idiomQuestCloseSpinBtn');
    const spinActionBtn = document.getElementById('idiomQuestSpinActionBtn');
    const gameplayHomeBtn = document.getElementById('idiomQuestGameplayHomeBtn');
    const hintBtn = document.getElementById('idiomQuestHintBtn');
    const revealBtn = document.getElementById('idiomQuestRevealBtn');
    const revealCancelBtn = document.getElementById('idiomQuestRevealCancelBtn');
    const completeHomeBtn = document.getElementById('idiomQuestCompleteHomeBtn');
    const doubleCoinsBtn = document.getElementById('idiomQuestDoubleCoinsBtn');
    const nextLevelBtn = document.getElementById('idiomQuestNextLevelBtn');
    const deleteModal = document.getElementById('idiomQuestDeleteModal');
    const deleteCloseBtn = document.getElementById('idiomQuestDeleteCloseBtn');
    const deleteNoBtn = document.getElementById('idiomQuestDeleteNoBtn');
    const deleteYesBtn = document.getElementById('idiomQuestDeleteYesBtn');

    if (playBtn) {
        playBtn.addEventListener('click', () => {
            openIdiomQuestGameplayScreen('home', true);
        });
    }

    if (spinMiniCard) {
        spinMiniCard.addEventListener('click', () => {
            openIdiomQuestSpinScreen('home');
        });
    }

    if (closeSpinBtn) {
        closeSpinBtn.addEventListener('click', () => {
            closeIdiomQuestSpinScreen();
        });
    }

    if (spinActionBtn) {
        spinActionBtn.addEventListener('click', () => {
            handleSpinToWinAction();
        });
    }

    if (settingsBtn) {
        settingsBtn.addEventListener('click', () => {
            openIdiomQuestSettingsScreen('home');
        });
    }

    if (closeSettingsBtn) {
        closeSettingsBtn.addEventListener('click', () => {
            closeIdiomQuestSettingsScreen();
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
            console.log('idiomQuest: Language option selected');
        });
    }

    if (helpCard) {
        helpCard.addEventListener('click', () => {
            console.log('idiomQuest: Help option selected');
        });
    }

    if (statsBtn) {
        statsBtn.addEventListener('click', () => {
            openIdiomQuestProgressScreen('home');
        });
    }

    if (closeProgressBtn) {
        closeProgressBtn.addEventListener('click', () => {
            closeIdiomQuestProgressScreen();
        });
    }

    if (giftBtn) {
        giftBtn.addEventListener('click', () => {
            openIdiomQuestRewardsScreen('home');
        });
    }

    if (closeRewardsBtn) {
        closeRewardsBtn.addEventListener('click', () => {
            closeIdiomQuestRewardsScreen();
        });
    }

    if (storeBtn) {
        storeBtn.addEventListener('click', () => {
            openIdiomQuestStoreScreen('home');
        });
    }

    if (closeStoreBtn) {
        closeStoreBtn.addEventListener('click', () => {
            closeIdiomQuestStoreScreen();
        });
    }

    if (gameplayHomeBtn) {
        gameplayHomeBtn.addEventListener('click', () => {
            showIdiomQuestHomeScreen();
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

    if (deleteCloseBtn) {
        deleteCloseBtn.addEventListener('click', () => {
            closeIdiomQuestDeleteModal();
        });
    }

    if (deleteNoBtn) {
        deleteNoBtn.addEventListener('click', () => {
            closeIdiomQuestDeleteModal();
        });
    }

    if (deleteYesBtn) {
        deleteYesBtn.addEventListener('click', () => {
            confirmIdiomQuestDeleteAccount();
        });
    }

    if (deleteModal) {
        deleteModal.addEventListener('click', (event) => {
            if (event.target === deleteModal) {
                closeIdiomQuestDeleteModal();
            }
        });
    }

    document.querySelectorAll('.idiomquest-footer-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const action = btn.dataset.footer;
            if (action === 'delete-account') {
                openIdiomQuestDeleteModal();
                return;
            }
            console.log('idiomQuest footer link clicked:', action);
        });
    });

    document.addEventListener('keydown', (event) => {
        const modal = document.getElementById('idiomQuestDeleteModal');
        if (modal && modal.classList.contains('is-active')) {
            if (event.key === 'Escape') {
                event.preventDefault();
                closeIdiomQuestDeleteModal();
            }
            return;
        }

        const gameplayLayer = document.getElementById('idiomQuestGameplayLayer');
        if (!gameplayLayer || !gameplayLayer.classList.contains('is-active')) return;

        if (event.key === 'Escape' && idiomQuestGameplayState.isRevealSelecting) {
            event.preventDefault();
            cancelGameplayRevealSelection();
        } else if (event.key === 'Backspace') {
            event.preventDefault();
            handleGameplayBackspacePress();
        } else if (/^[a-zA-Z]$/.test(event.key)) {
            event.preventDefault();
            handleGameplayLetterPress(event.key.toUpperCase());
        }
    });

    window.addEventListener('orientationchange', lockIdiomQuestPortrait);
    window.addEventListener('resize', lockIdiomQuestPortrait);

    startIdiomQuestSequence();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initIdiomQuestMenu);
} else {
    initIdiomQuestMenu();
}
