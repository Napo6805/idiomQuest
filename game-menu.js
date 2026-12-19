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

/* SPIN-TO-WIN CONFIG (CARTOON SLICES + WEBP COIN/REVEAL ICONS + 200 COINS JACKPOT) */
const IDIOM_QUEST_SPIN_SLICES = [
    { id: 'coins-10', labelTop: '10', labelBottom: 'Coins', iconSrc: './assets/coin.webp', valueLabel: '10', color: '#ffd447', weight: 25, coins: 10, hints: 0, reveals: 0, freeSpin: false, summary: 'Won 10 Coins!' },
    { id: 'coins-50', labelTop: '50', labelBottom: 'Coins', iconSrc: './assets/coin.webp', valueLabel: '50', color: '#8ad4ff', weight: 20, coins: 50, hints: 0, reveals: 0, freeSpin: false, summary: 'Won 50 Coins!' },
    { id: 'no-reward', labelTop: 'No', labelBottom: 'Reward', iconSrc: null, valueLabel: '', color: '#f7f9fc', weight: 13, coins: 0, hints: 0, reveals: 0, freeSpin: false, summary: 'No Reward this time!' },
    { id: 'hint-1', labelTop: '1', labelBottom: 'Hint', iconSrc: null, valueLabel: '', color: '#c8adff', weight: 12, coins: 0, hints: 1, reveals: 0, freeSpin: false, summary: 'Won 1 Hint!' },
    { id: 'coins-100', labelTop: '100', labelBottom: 'Coins', iconSrc: './assets/coin.webp', valueLabel: '100', color: '#9cf075', weight: 10, coins: 100, hints: 0, reveals: 0, freeSpin: false, summary: 'Won 100 Coins!' },
    { id: 'free-spin', labelTop: 'Free', labelBottom: 'Spin', iconSrc: null, valueLabel: '', color: '#ff96ba', weight: 10, coins: 0, hints: 0, reveals: 0, freeSpin: true, summary: 'Bonus Free Spin!' },
    { id: 'reveal-1', labelTop: '1', labelBottom: 'Reveal', iconSrc: './assets/reveals.webp', valueLabel: '1', color: '#7ef2db', weight: 8, coins: 0, hints: 0, reveals: 1, freeSpin: false, summary: 'Won 1 Reveal!' },
    { id: 'jackpot', labelTop: '200', labelBottom: 'Coins', iconSrc: './assets/coin.webp', valueLabel: '200', color: '#c3b2ff', weight: 2, coins: 200, hints: 0, reveals: 0, freeSpin: false, summary: 'Won 200 Coins!' }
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
    const miniSvgEl = document.getElementById('idiomQuestMiniWheelSvg');
    const rimEl = document.getElementById('idiomQuestWheelRim');
    if (!svgEl) return;

    const sliceCount = IDIOM_QUEST_SPIN_SLICES.length;
    const sliceAngle = 360 / sliceCount;
    const cx = 200;
    const cy = 200;
    const r = 198;

    let markup = '';
    let miniMarkup = '';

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

        const textColor = slice.color === '#f7f9fc' ? '#2c3e5e' : '#1b2b48';
        const iconPos = polarToCartesian(cx, cy, 144, midAngle);
        const numPos = polarToCartesian(cx, cy, 102, midAngle);
        const labelPos = polarToCartesian(cx, cy, 126, midAngle);

        markup += `<path d="${pathD}" fill="${slice.color}" stroke="#ffffff" stroke-width="5" stroke-linejoin="round"/>`;
        miniMarkup += `<path d="${pathD}" fill="${slice.color}" stroke="#ffffff" stroke-width="5" stroke-linejoin="round"/>`;

        if (slice.iconSrc) {
            markup += `
                <image
                    href="${slice.iconSrc}"
                    x="${(iconPos.x - 24).toFixed(2)}"
                    y="${(iconPos.y - 24).toFixed(2)}"
                    width="48"
                    height="48"
                    preserveAspectRatio="xMidYMid meet"
                    transform="rotate(${midAngle.toFixed(2)} ${iconPos.x.toFixed(2)} ${iconPos.y.toFixed(2)})"
                />
                <text
                    x="${numPos.x.toFixed(2)}"
                    y="${numPos.y.toFixed(2)}"
                    fill="${textColor}"
                    font-family="Trebuchet MS, Nunito, sans-serif"
                    font-size="24"
                    font-weight="900"
                    text-anchor="middle"
                    dominant-baseline="central"
                    transform="rotate(${midAngle.toFixed(2)} ${numPos.x.toFixed(2)} ${numPos.y.toFixed(2)})"
                >${slice.valueLabel}</text>
            `;
        } else {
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
        }
    });

    markup += `<circle cx="${cx}" cy="${cy}" r="195" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="6"/>`;
    svgEl.innerHTML = markup;

    if (miniSvgEl) {
        miniSvgEl.innerHTML = miniMarkup;
    }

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
        if (wasClaimed && !idiomQuestState.rewards.dailyPlay.claimed) {
            saveIdiomQuestState();
        }
        renderIdiomQuestRewardsList();
    }, 15000);
}

function stopDailyCountdownTimer() {
    if (idiomQuestDailyCountdownIntervalId) {
        clearInterval(idiomQuestDailyCountdownIntervalId);
        idiomQuestDailyCountdownIntervalId = null;
    }
}

function renderIdiomQuestRewardsList() {
    const listEl = document.getElementById('idiomQuestRewardsList');
    const summaryEl = document.getElementById('idiomQuestRewardsSummary');
    if (!listEl || !summaryEl) return;

    syncDailyPlayState();

    const r = idiomQuestState.rewards;
    const activeCatMeta = idiomQuestCategories.find((c) => c.id === r.activeCategoryId) || idiomQuestCategories[0];
    const activeCatTitle = activeCatMeta ? activeCatMeta.title : 'Animals';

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

        const iconWrap = document.createElement('div');
        iconWrap.className = 'idiomquest-reward-icon-wrap';
        iconWrap.innerHTML = `<img src="${item.imageSrc}" alt="${item.title}">`;

        const divider = document.createElement('div');
        divider.className = 'idiomquest-reward-divider';

        const meta = document.createElement('div');
        meta.className = 'idiomquest-reward-meta';

        const subtitleText = key === 'categoryMaster'
            ? `Complete all 25 levels in ${activeCatTitle}`
            : item.subtitle;

        let progressHtml = '';
        if (item.isAd) {
            progressHtml = `
                <div class="idiomquest-reward-progress-row">
                    <div class="idiomquest-reward-mini-track">
                        <div class="idiomquest-reward-mini-fill is-complete" style="width: 100%;"></div>
                    </div>
                    <span class="idiomquest-reward-progress-label">Ready</span>
                </div>
            `;
        } else {
            const { percent, isComplete, counterText } = getRewardCardProgressInfo(item);
            progressHtml = `
                <div class="idiomquest-reward-progress-row">
                    <div class="idiomquest-reward-mini-track">
                        <div class="idiomquest-reward-mini-fill ${isComplete ? 'is-complete' : ''}" style="width: ${percent}%;"></div>
                    </div>
                    <span class="idiomquest-reward-progress-label">${counterText}</span>
                </div>
            `;
        }

        meta.innerHTML = `
            <div class="idiomquest-reward-title">${item.title}</div>
            <div class="idiomquest-reward-sub">${subtitleText}</div>
            ${progressHtml}
        `;

        const actionBtn = document.createElement('button');
        actionBtn.type = 'button';
        actionBtn.className = 'idiomquest-reward-action-btn';

        if (item.isAd) {
            actionBtn.classList.add('is-active');
            actionBtn.innerHTML = `
                <span class="idiomquest-reward-action-top">WATCH</span>
                <span class="idiomquest-reward-action-bottom">+${item.rewardCoins}</span>
            `;
            actionBtn.addEventListener('click', () => handleRewardClaim(key));
        } else if (item.claimed) {
            actionBtn.classList.add('is-claimed');
            actionBtn.disabled = true;
            actionBtn.innerHTML = `
                <span class="idiomquest-reward-action-top">DONE</span>
                <span class="idiomquest-reward-action-bottom">CLAIMED</span>
            `;
        } else {
            const { isComplete } = getRewardCardProgressInfo(item);
            if (isComplete) {
                actionBtn.classList.add('is-active');
                actionBtn.innerHTML = `
                    <span class="idiomquest-reward-action-top">CLAIM</span>
                    <span class="idiomquest-reward-action-bottom">+${item.rewardCoins}</span>
                `;
                actionBtn.addEventListener('click', () => handleRewardClaim(key));
            } else {
                actionBtn.classList.add('is-locked');
                actionBtn.disabled = true;
                actionBtn.innerHTML = `
                    <span class="idiomquest-reward-action-top">LOCKED</span>
                    <span class="idiomquest-reward-action-bottom">+${item.rewardCoins}</span>
                `;
            }
        }

        card.appendChild(iconWrap);
        card.appendChild(divider);
        card.appendChild(meta);
        card.appendChild(actionBtn);
        listEl.appendChild(card);
    });

    const completedChallengesCount = getCompletedCategoryChallengesCount();
    const canClaimAll = completedChallengesCount >= 3 && !r.allChallengesClaimed;

    let rightControlHtml = `<span class="idiomquest-all-challenges-count">${completedChallengesCount}/3</span>`;
    if (r.allChallengesClaimed) {
        rightControlHtml = `<span class="idiomquest-all-challenges-badge">CLAIMED</span>`;
    } else if (canClaimAll) {
        rightControlHtml = `<button type="button" class="idiomquest-all-challenges-claim-btn" id="idiomQuestAllChallengesClaimBtn">CLAIM</button>`;
    }

    const segmentsHtml = [0, 1, 2]
        .map((idx) => `<span class="idiomquest-all-challenges-seg ${idx < completedChallengesCount ? 'is-filled' : ''}"></span>`)
        .join('');

    summaryEl.innerHTML = `
        <div class="idiomquest-all-challenges-card">
            <div class="idiomquest-all-challenges-trophy">
                <img src="./assets/trophy.webp" alt="All Challenges Trophy">
            </div>
            <div class="idiomquest-all-challenges-body">
                <div class="idiomquest-all-challenges-top">
                    <span class="idiomquest-all-challenges-title">All ${activeCatTitle} Challenges</span>
                    ${rightControlHtml}
                </div>
                <div class="idiomquest-all-challenges-segments">${segmentsHtml}</div>
                <div class="idiomquest-all-challenges-rewards">
                    <span class="idiomquest-all-challenges-reward-item">
                        <img src="./assets/coin.webp" alt="">
                        <span>+${IDIOM_QUEST_ALL_CHALLENGES_REWARD.coins}</span>
                    </span>
                    <span class="idiomquest-all-challenges-sep">|</span>
                    <span class="idiomquest-all-challenges-reward-item">
                        <img src="./assets/hint.webp" alt="" class="idiomquest-rewards-tool-icon">
                        <span>+${IDIOM_QUEST_ALL_CHALLENGES_REWARD.hints}</span>
                    </span>
                    <span class="idiomquest-all-challenges-sep">|</span>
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
        claimAllBtn.addEventListener('click', handleAllChallengesClaim);
    }
}

/* PROGRESS SCREEN RENDERING */
function getCategoryIconSvg(iconType) {
    switch (iconType) {
        case 'paw':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="7.2" cy="8.2" r="2"/><circle cx="12" cy="6.4" r="2"/><circle cx="16.8" cy="8.2" r="2"/><path d="M12 11.4c-3.1 0-5.4 2.1-5.4 4.5 0 1.7 1.3 2.7 2.8 2.7 1 0 1.8-.4 2.6-.4.8 0 1.6.4 2.6.4 1.5 0 2.8-1 2.8-2.7 0-2.4-2.3-4.5-5.4-4.5Z"/></svg>';
        case 'food':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3v8.5c0 1.4.9 2.5 2.2 2.8V21h1.6v-6.7c1.3-.3 2.2-1.4 2.2-2.8V3h-1.4v5.8h-1.1V3H9.5v5.8H8.4V3H7Zm9.5 0v11h1.5v7h1.5V3h-3Z"/></svg>';
        case 'heart':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5 4.8 13.7a4.6 4.6 0 0 1 6.5-6.5L12 7.9l.7-.7a4.6 4.6 0 0 1 6.5 6.5L12 20.5Z"/></svg>';
        case 'tree':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 6.2 10.6h2.7L5.2 16h5.8v5h2v-5h5.8l-3.7-5.4h2.7L12 3Z"/></svg>';
        case 'coins':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="7.5" rx="6.5" ry="3.2"/><path d="M5.5 11.2c0 1.8 2.9 3.2 6.5 3.2s6.5-1.4 6.5-3.2V14c0 1.8-2.9 3.2-6.5 3.2S5.5 15.8 5.5 14v-2.8Zm0 5.5c0 1.8 2.9 3.2 6.5 3.2s6.5-1.4 6.5-3.2V19c0 1.8-2.9 3.2-6.5 3.2S5.5 20.8 5.5 19v-2.3Z"/></svg>';
        case 'clock':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9Zm4.2 12.6-5.2-3.1V6.8h1.7v4.8l4.4 2.6-.9 1.4Z"/></svg>';
        case 'trophy':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v3h3v2.5c0 2.3-1.6 4.2-3.8 4.6-.8 1.6-2.2 2.7-4 3V20h3v2H8v-2h3v-2.9c-1.8-.3-3.2-1.4-4-3C4.8 13.7 3 11.8 3 9.5V7h3V4Zm0 5.5c0 1.1.6 2 1.5 2.5V7H6v2.5Zm12 0V7h-1.5V12c.9-.5 1.5-1.4 1.5-2.5Z"/></svg>';
        case 'compass':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9Zm3.9 5.1-1.9 5.8-5.8 1.9 1.9-5.8 5.8-1.9Z"/></svg>';
        case 'smile':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9Zm-3.2 6.8a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6Zm6.4 0a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6ZM12 17.5a4.8 4.8 0 0 1-4.2-2.5h8.4a4.8 4.8 0 0 1-4.2 2.5Z"/></svg>';
        case 'chat':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v9a2.5 2.5 0 0 1-2.5 2.5H10l-4.2 3.5V17H6.5A2.5 2.5 0 0 1 4 14.5v-9Z"/></svg>';
        case 'palette':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0 0 18c1.4 0 2.3-1 2.3-2.2 0-.6-.2-1.1-.6-1.5-.4-.4-.5-.8-.5-1.2 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.9-4-8.3-9-8.3Zm-3.5 8.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm3-3a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm4.2 1.2a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z"/></svg>';
        case 'puzzle':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 3a2.2 2.2 0 0 1 2.2 2.2c0 .5-.2 1-.5 1.3H18a2 2 0 0 1 2 2v5.8c-.3-.3-.8-.5-1.3-.5a2.2 2.2 0 1 0 0 4.4c.5 0 1-.2 1.3-.5V20a2 2 0 0 1-2 2h-5.8c.3-.3.5-.8.5-1.3a2.2 2.2 0 1 0-4.4 0c0 .5.2 1 .5 1.3H6a2 2 0 0 1-2-2v-5.8c.3.3.8.5 1.3.5a2.2 2.2 0 1 0 0-4.4c-.5 0-1 .2-1.3.5V8.5a2 2 0 0 1 2-2h5.8c-.3-.3-.5-.8-.5-1.3A2.2 2.2 0 0 1 10.5 3Z"/></svg>';
        case 'brain':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 4.5a3.3 3.3 0 0 0-3.3 3.3c0 .4.1.8.2 1.2A3.6 3.6 0 0 0 4 12.4c0 1.4.8 2.6 2 3.2-.1.4-.1.8-.1 1.2a3.3 3.3 0 0 0 5.6 2.3V4.5H9.5Zm5 0h-2v14.6a3.3 3.3 0 0 0 5.6-2.3c0-.4 0-.8-.1-1.2 1.2-.6 2-1.8 2-3.2 0-1.5-.9-2.8-2.4-3.4.1-.4.2-.8.2-1.2a3.3 3.3 0 0 0-3.5-3.5Z"/></svg>';
        case 'home':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2 3.5 11H6v9h5v-5h2v5h5v-9h2.5L12 3.2Z"/></svg>';
        case 'shield':
        default:
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4.8 6.2v5.4c0 4.8 3.1 9.1 7.2 10.4 4.1-1.3 7.2-5.6 7.2-10.4V6.2L12 3Z"/></svg>';
    }
}

function getLockIconSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 10h-1V7a4 4 0 0 0-8 0v3H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2Zm-6.8-3a1.8 1.8 0 0 1 3.6 0v3h-3.6V7Z"/></svg>';
}

function getCheckIconSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.4 16.6 5.2 12.4l1.4-1.4 2.8 2.8 8-8 1.4 1.4-9.4 9.4Z"/></svg>';
}

function getChevronRightSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="9 6 15 12 9 18"/></svg>';
}

function getSlotPlayIconSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5c0-.7.8-1.2 1.4-.8l9.5 6.5c.5.4.5 1.2 0 1.6l-9.5 6.5c-.6.4-1.4-.1-1.4-.8v-13Z"/></svg>';
}

function getSlotLockIconSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 10h-1V7a4 4 0 0 0-8 0v3H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2Zm-6.8-3a1.8 1.8 0 0 1 3.6 0v3h-3.6V7Z"/></svg>';
}

function getSlotCheckIconSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.2 16.8 5 12.6l1.5-1.5 2.7 2.7 8.3-8.3 1.5 1.5-9.8 9.8Z"/></svg>';
}

function renderIdiomQuestProgressList() {
    const listEl = document.getElementById('idiomQuestProgressList');
    if (!listEl) return;

    const currentLevelId = getStrictCurrentLevelId();
    const completedSet = new Set(idiomQuestState.completedLevels);

    listEl.innerHTML = '';

    idiomQuestCategories.forEach((category) => {
        const card = document.createElement('div');
        card.className = 'idiomquest-category-card';
        if (category.expanded) {
            card.classList.add('is-expanded');
        }

        const headerBtn = document.createElement('button');
        headerBtn.type = 'button';
        headerBtn.className = 'idiomquest-category-header';
        headerBtn.setAttribute('aria-expanded', String(Boolean(category.expanded)));

        const iconWrap = document.createElement('div');
        iconWrap.className = 'idiomquest-category-icon-wrap';
        if (category.imageSrc) {
            iconWrap.innerHTML = `<img src="${category.imageSrc}" alt="${category.title}">`;
        } else {
            iconWrap.innerHTML = getCategoryIconSvg(category.iconType);
        }

        const divider = document.createElement('div');
        divider.className = 'idiomquest-category-divider';

        const meta = document.createElement('div');
        meta.className = 'idiomquest-category-meta';
        meta.innerHTML = `
            <div class="idiomquest-category-title">${category.title}</div>
            <div class="idiomquest-category-levels">${category.levelsLabel}</div>
        `;

        const statusBadge = document.createElement('div');
        statusBadge.className = 'idiomquest-category-status';
        if (category.unlocked) {
            statusBadge.classList.add('is-arrow-badge');
            statusBadge.innerHTML = getChevronRightSvg();
        } else {
            statusBadge.innerHTML = getLockIconSvg();
        }

        headerBtn.appendChild(iconWrap);
        headerBtn.appendChild(divider);
        headerBtn.appendChild(meta);
        headerBtn.appendChild(statusBadge);

        const slotsRow = document.createElement('div');
        slotsRow.className = 'idiomquest-category-slots';

        for (let offset = 0; offset < 25; offset += 1) {
            const levelNum = category.startLevel + offset;
            const levelData = getLevelById(levelNum);
            const isCompleted = completedSet.has(levelNum);
            const isUnlocked = category.unlocked && !isCompleted && levelNum === currentLevelId;

            const slot = document.createElement('button');
            slot.type = 'button';
            slot.className = 'idiomquest-level-slot';

            if (isCompleted) {
                slot.classList.add('is-completed');
                slot.disabled = true;
            } else if (isUnlocked) {
                slot.classList.add('is-unlocked');
            } else {
                slot.classList.add('is-locked');
                slot.disabled = true;
            }

            if (levelData && levelData.image) {
                slot.classList.add('has-photo');
                const photoImg = document.createElement('img');
                photoImg.className = 'idiomquest-level-slot-img';
                photoImg.src = levelData.image;
                photoImg.alt = `Level ${levelNum}`;
                slot.appendChild(photoImg);

                const scrim = document.createElement('div');
                scrim.className = 'idiomquest-level-slot-scrim';
                scrim.setAttribute('aria-hidden', 'true');
                slot.appendChild(scrim);
            }

            const iconHtml = isCompleted
                ? getSlotCheckIconSvg()
                : (isUnlocked ? getSlotPlayIconSvg() : getSlotLockIconSvg());

            slot.insertAdjacentHTML('beforeend', `${iconHtml}<span>${levelNum}</span>`);

            if (isUnlocked) {
                slot.addEventListener('click', () => {
                    const targetLevel = getLevelById(levelNum);
                    if (!targetLevel) return;
                    idiomQuestActiveLevelData = targetLevel;
                    idiomQuestState.currentLevelId = levelNum;
                    saveIdiomQuestState();
                    openIdiomQuestGameplayScreen('progress', true);
                });
            }

            slotsRow.appendChild(slot);
        }

        headerBtn.addEventListener('click', () => {
            category.expanded = !category.expanded;
            renderIdiomQuestProgressList();
        });

        card.appendChild(headerBtn);
        card.appendChild(slotsRow);
        listEl.appendChild(card);
    });
}

/* STORE SCREEN RENDERING */
function getStoreIconMarkup(item) {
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
            return '<span class="idiomquest-pass-infinity" aria-hidden="true">∞</span>';
        default:
            return '';
    }
}

function renderIdiomQuestStoreList() {
    const listEl = document.getElementById('idiomQuestStoreList');
    if (!listEl) return;

    listEl.innerHTML = '';

    idiomQuestStoreSections.forEach((group) => {
        const label = document.createElement('div');
        label.className = 'idiomquest-store-section-label';
        label.textContent = group.section;
        listEl.appendChild(label);

        group.items.forEach((item) => {
            const card = document.createElement('div');
            card.className = 'idiomquest-store-card';
            card.dataset.storeId = item.id;

            const iconWrap = document.createElement('div');
            iconWrap.className = 'idiomquest-store-icon-wrap';
            iconWrap.innerHTML = getStoreIconMarkup(item);

            const divider = document.createElement('div');
            divider.className = 'idiomquest-store-divider';

            const buyBtn = document.createElement('button');
            buyBtn.type = 'button';
            buyBtn.className = 'idiomquest-store-buy-btn';
            buyBtn.setAttribute('aria-label', `Buy ${item.title} for ${item.price}`);
            buyBtn.innerHTML = `
                <span class="idiomquest-store-buy-label">BUY</span>
                <span class="idiomquest-store-buy-price">${item.price}</span>
            `;

            buyBtn.addEventListener('click', () => {
                if (item.type === 'coin' && typeof item.coins === 'number') {
                    idiomQuestState.coins += item.coins;
                    updateIdiomQuestCoins();
                    saveIdiomQuestState();
                }
                console.log('idiomQuest: Store purchase triggered:', item.id, item.price);
            });

            if (item.type === 'pass') {
                card.classList.add('idiomquest-store-card--pass');

                const meta = document.createElement('div');
                meta.className = 'idiomquest-store-meta';

                const perksHtml = (item.perks || [])
                    .map((perk) => `<li><span class="idiomquest-pass-check">✓</span><span>${perk}</span></li>`)
                    .join('');

                meta.innerHTML = `
                    <div class="idiomquest-store-title">${item.title}</div>
                    <ul class="idiomquest-pass-perks">${perksHtml}</ul>
                `;

                const rightCol = document.createElement('div');
                rightCol.className = 'idiomquest-pass-right';

                const totalsHtml = (item.totals || [])
                    .map((line) => `<div class="idiomquest-pass-total-line">${line}</div>`)
                    .join('');

                const totalBlock = document.createElement('div');
                totalBlock.className = 'idiomquest-pass-total-block';
                totalBlock.innerHTML = `
                    <div class="idiomquest-pass-total-title">TOTAL</div>
                    ${totalsHtml}
                `;

                rightCol.appendChild(totalBlock);
                rightCol.appendChild(buyBtn);

                card.appendChild(iconWrap);
                card.appendChild(divider);
                card.appendChild(meta);
                card.appendChild(rightCol);
            } else {
                const meta = document.createElement('div');
                meta.className = 'idiomquest-store-meta';
                meta.innerHTML = `
                    <div class="idiomquest-store-title">${item.title}</div>
                    <div class="idiomquest-store-sub">${item.subtitle}</div>
                `;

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
function setActiveOverlayScreen(screenName) {
    const homeLayer = document.getElementById('idiomQuestHomeLayer');
    const spinLayer = document.getElementById('idiomQuestSpinLayer');
    const settingsLayer = document.getElementById('idiomQuestSettingsLayer');
    const progressLayer = document.getElementById('idiomQuestProgressLayer');
    const storeLayer = document.getElementById('idiomQuestStoreLayer');
    const rewardsLayer = document.getElementById('idiomQuestRewardsLayer');
    const gameplayLayer = document.getElementById('idiomQuestGameplayLayer');
    const completeLayer = document.getElementById('idiomQuestCompleteLayer');

    if (homeLayer) homeLayer.classList.toggle('is-active', screenName === 'home');
    if (spinLayer) spinLayer.classList.toggle('is-active', screenName === 'spin');
    if (settingsLayer) settingsLayer.classList.toggle('is-active', screenName === 'settings');
    if (progressLayer) progressLayer.classList.toggle('is-active', screenName === 'progress');
    if (storeLayer) storeLayer.classList.toggle('is-active', screenName === 'store');
    if (rewardsLayer) rewardsLayer.classList.toggle('is-active', screenName === 'rewards');
    if (gameplayLayer) gameplayLayer.classList.toggle('is-active', screenName === 'gameplay');
    if (completeLayer) completeLayer.classList.toggle('is-active', screenName === 'complete');

    if (screenName === 'rewards') {
        startDailyCountdownTimer();
    } else {
        stopDailyCountdownTimer();
    }

    if (screenName === 'spin') {
        startSpinCountdownTimer();
    } else {
        stopSpinCountdownTimer();
    }
}

function showIdiomQuestHomeScreen() {
    closeDeleteAccountModal();
    setActiveOverlayScreen('home');
}

function openIdiomQuestSpinScreen() {
    closeDeleteAccountModal();
    renderSpinToWinUi();
    setActiveOverlayScreen('spin');
}

function openIdiomQuestSettingsScreen(fromScreen = 'home') {
    idiomQuestPreviousScreen = fromScreen;
    closeDeleteAccountModal();
    syncIdiomQuestAudioUi();
    setActiveOverlayScreen('settings');
}

function openIdiomQuestProgressScreen() {
    closeDeleteAccountModal();
    renderIdiomQuestProgressList();
    setActiveOverlayScreen('progress');
}

function openIdiomQuestStoreScreen() {
    closeDeleteAccountModal();
    renderIdiomQuestStoreList();
    setActiveOverlayScreen('store');
}

function openIdiomQuestRewardsScreen() {
    closeDeleteAccountModal();
    renderIdiomQuestRewardsList();
    setActiveOverlayScreen('rewards');
}

function openIdiomQuestGameplayScreen(fromScreen = 'home', forceResetLevel = false) {
    idiomQuestPreviousScreen = fromScreen;
    closeDeleteAccountModal();
    const strictLevelId = getStrictCurrentLevelId();
    const targetLevel = getLevelById(strictLevelId) || idiomQuestActiveLevelData || idiomQuestLevelsList[0] || null;
    const isSameLevel = idiomQuestActiveLevelData
        && targetLevel
        && Number(idiomQuestActiveLevelData.id) === Number(targetLevel.id);

    idiomQuestActiveLevelData = targetLevel;

    if (forceResetLevel || !isSameLevel || idiomQuestGameplayState.words.length === 0) {
        renderActiveGameplayLevel();
    } else {
        refreshGameplayBoxesUi();
    }

    setActiveOverlayScreen('gameplay');
}

function openIdiomQuestCompleteScreen() {
    closeDeleteAccountModal();
    renderCompleteScreen();
    setActiveOverlayScreen('complete');
}

/* DELETE ACCOUNT MODAL */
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

/* BOOTSTRAP */
function initIdiomQuestMenu() {
    lockIdiomQuestPortrait();
    buildSpinWheelSvg();
    syncDailyPlayState();
    syncSpinToWinState();
    updateIdiomQuestCoins();
    syncIdiomQuestAudioUi();
    renderIdiomQuestProgressList();
    renderIdiomQuestRewardsList();
    renderIdiomQuestStoreList();
    renderSpinToWinUi();
    loadLevelsFromJson();

    const homeLayer = document.getElementById('idiomQuestHomeLayer');
    const playBtn = document.getElementById('idiomQuestPlayBtn');
    const statsBtn = document.getElementById('idiomQuestStatsBtn');
    const giftBtn = document.getElementById('idiomQuestGiftBtn');
    const storeBtn = document.getElementById('idiomQuestStoreBtn');
    const spinMiniCard = document.getElementById('idiomQuestSpinMiniCard');
    const closeSpinBtn = document.getElementById('idiomQuestCloseSpinBtn');
    const spinActionBtn = document.getElementById('idiomQuestSpinActionBtn');
    const settingsBtn = document.getElementById('idiomQuestSettingsBtn');
    const closeSettingsBtn = document.getElementById('idiomQuestCloseSettingsBtn');
    const closeProgressBtn = document.getElementById('idiomQuestCloseProgressBtn');
    const closeStoreBtn = document.getElementById('idiomQuestCloseStoreBtn');
    const closeRewardsBtn = document.getElementById('idiomQuestCloseRewardsBtn');
    const gameplayHomeBtn = document.getElementById('idiomQuestGameplayHomeBtn');
    const hintBtn = document.getElementById('idiomQuestHintBtn');
    const revealBtn = document.getElementById('idiomQuestRevealBtn');
    const revealCancelBtn = document.getElementById('idiomQuestRevealCancelBtn');
    const completeHomeBtn = document.getElementById('idiomQuestCompleteHomeBtn');
    const doubleCoinsBtn = document.getElementById('idiomQuestDoubleCoinsBtn');
    const nextLevelBtn = document.getElementById('idiomQuestNextLevelBtn');
    const musicBtn = document.getElementById('idiomQuestMusicBtn');
    const soundBtn = document.getElementById('idiomQuestSoundBtn');
    const languageCard = document.getElementById('idiomQuestLanguageCard');
    const helpCard = document.getElementById('idiomQuestHelpCard');
    const deleteAccountBtn = document.querySelector('[data-footer="delete-account"]');
    const privacyDataBtn = document.querySelector('[data-footer="privacy-data"]');
    const deleteModal = document.getElementById('idiomQuestDeleteModal');
    const deleteCloseBtn = document.getElementById('idiomQuestDeleteCloseBtn');
    const deleteNoBtn = document.getElementById('idiomQuestDeleteNoBtn');
    const deleteYesBtn = document.getElementById('idiomQuestDeleteYesBtn');

    if (playBtn) {
        playBtn.addEventListener('click', () => {
            openIdiomQuestGameplayScreen('home', false);
        });
    }

    if (statsBtn) {
        statsBtn.addEventListener('click', () => {
            openIdiomQuestProgressScreen();
        });
    }

    if (giftBtn) {
        giftBtn.addEventListener('click', () => {
            openIdiomQuestRewardsScreen();
        });
    }

    if (storeBtn) {
        storeBtn.addEventListener('click', () => {
            openIdiomQuestStoreScreen();
        });
    }

    if (spinMiniCard) {
        spinMiniCard.addEventListener('click', () => {
            openIdiomQuestSpinScreen();
        });
    }

    if (closeSpinBtn) {
        closeSpinBtn.addEventListener('click', () => {
            showIdiomQuestHomeScreen();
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
            if (idiomQuestPreviousScreen === 'gameplay') {
                openIdiomQuestGameplayScreen('home', false);
            } else {
                showIdiomQuestHomeScreen();
            }
        });
    }

    if (closeProgressBtn) {
        closeProgressBtn.addEventListener('click', () => {
            showIdiomQuestHomeScreen();
        });
    }

    if (closeStoreBtn) {
        closeStoreBtn.addEventListener('click', () => {
            showIdiomQuestHomeScreen();
        });
    }

    if (closeRewardsBtn) {
        closeRewardsBtn.addEventListener('click', () => {
            showIdiomQuestHomeScreen();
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
            console.log('idiomQuest: Language option clicked.');
        });
    }

    if (helpCard) {
        helpCard.addEventListener('click', () => {
            console.log('idiomQuest: Help option clicked.');
        });
    }

    if (deleteAccountBtn) {
        deleteAccountBtn.addEventListener('click', () => {
            openDeleteAccountModal();
        });
    }

    if (privacyDataBtn) {
        privacyDataBtn.addEventListener('click', () => {
            console.log('idiomQuest: Privacy & Data footer clicked.');
        });
    }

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
            console.log('idiomQuest: Account formatted and reset to fresh state.');
        });
    }

    if (deleteModal) {
        deleteModal.addEventListener('click', (event) => {
            if (event.target === deleteModal) {
                closeDeleteAccountModal();
            }
        });
    }

    if (homeLayer) {
        const observer = new MutationObserver(() => {
            if (homeLayer.classList.contains('is-active')) {
                updateIdiomQuestCoins();
            }
        });
        observer.observe(homeLayer, { attributes: true, attributeFilter: ['class'] });
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initIdiomQuestMenu);
} else {
    initIdiomQuestMenu();
}
