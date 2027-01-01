import { showLevelComplete, hideLevelComplete } from './level-complete.js';
import { initWheel, syncWheelVisibility, hideWheel, resetWheelState } from './wheel.js';
import { initGt, syncGtVisibility, hideGt, resetGtState, recordLevelCompletionForGt } from './gt.js';
import { initSettings, showSettings, hideSettings, syncSettingsUi, isDeleteModalOpen, closeDeleteModal } from './settings.js';
import { initProgress, showProgress, hideProgress, resetProgressState, getCategoryIdForLevelId, getCategoryMeta } from './progress.js';
import { initStore, showStore, hideStore, renderStoreList } from './store.js';
import { initGameplay, showGameplay, hideGameplay, renderActiveGameplayLevel, resetGameplayState, isGameplayActive, isRevealSelecting, cancelRevealSelection, handleGameplayLetterPress, handleGameplayBackspacePress } from './gameplay.js';
import { initRewards, showRewards, hideRewards, renderRewards, createDefaultRewardsState, mergeRewardsState, serializeRewardsState, syncDailyPlayState, syncCategoryRewardsForCategory, recordLevelCompletionForRewards, stopDailyCountdownTimer } from './rewards.js';

const IDIOM_QUEST_STORAGE_KEY = 'idiomquest_save_v1';
const IDIOM_QUEST_LEVELS_URL = './level.json';

const idiomQuestDefaultState = {
    coins: 1200,
    hints: 0,
    reveals: 0,
    completedLevels: [],
    currentLevelId: 1,
    musicEnabled: true,
    soundEnabled: true,
    language: 'English'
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
        rewards: createDefaultRewardsState()
    };
}

let idiomQuestPreviousScreen = 'home';
let idiomQuestLevelsList = [];
let idiomQuestActiveLevelData = null;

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
            rewards: mergeRewardsState(parsed.rewards, getCategoryIdForLevelId(currentLevelId))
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
            rewards: serializeRewardsState(idiomQuestState.rewards)
        }));
    } catch (error) {
        console.error('idiomQuest: Could not save game state.', error);
    }
}

/* COMPLETE ACCOUNT RESET (BRAND-NEW USER STATE) */
function resetIdiomQuestAccountCompletely() {
    resetGameplayState();
    stopDailyCountdownTimer();
    hideLevelComplete();
    resetWheelState();
    resetGtState();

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

    idiomQuestPreviousScreen = 'home';

    if (idiomQuestLevelsList.length > 0) {
        idiomQuestActiveLevelData = getLevelById(1) || idiomQuestLevelsList[0];
    } else {
        idiomQuestActiveLevelData = null;
    }

    syncDailyPlayState(idiomQuestState);
    updateIdiomQuestCoins();
    syncSettingsUi();
    resetProgressState();
    renderRewards();
    renderStoreList();
    renderActiveGameplayLevel();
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
    syncWheelVisibility();
    syncGtVisibility();
}

/* LEVEL DATA LOADER */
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
            syncCategoryRewardsForCategory(activeCat, idiomQuestState);
        }
    } catch (error) {
        console.error('idiomQuest: Failed to load level.json.', error);
        idiomQuestLevelsList = [];
        idiomQuestActiveLevelData = null;
    }
}

/* SCREEN SWITCHING */
function hideAllIdiomQuestLayers() {
    const layers = [
        'idiomQuestLogoScreen',
        'idiomQuestLoadingLayer',
        'idiomQuestHomeLayer'
    ];
    layers.forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.classList.remove('is-active');
    });
    hideGameplay();
    hideStore();
    hideRewards();
    hideLevelComplete();
    hideWheel();
    hideGt();
    hideSettings();
    hideProgress();
}

function showIdiomQuestHomeScreen() {
    const bgImg = document.getElementById('idiomQuestBgImg');
    const homeLayer = document.getElementById('idiomQuestHomeLayer');

    hideAllIdiomQuestLayers();
    if (bgImg) bgImg.classList.add('is-active');
    if (homeLayer) homeLayer.classList.add('is-active');
    syncWheelVisibility();
    syncGtVisibility();
}

function openIdiomQuestSettingsScreen(fromScreen) {
    idiomQuestPreviousScreen = fromScreen || 'home';
    hideAllIdiomQuestLayers();
    showSettings();
}

function closeIdiomQuestSettingsScreen() {
    hideSettings();
    if (idiomQuestPreviousScreen === 'gameplay') {
        openIdiomQuestGameplayScreen('home', false);
    } else if (idiomQuestPreviousScreen === 'progress') {
        openIdiomQuestProgressScreen('home');
    } else if (idiomQuestPreviousScreen === 'rewards') {
        openIdiomQuestRewardsScreen('home');
    } else if (idiomQuestPreviousScreen === 'store') {
        openIdiomQuestStoreScreen('home');
    } else {
        showIdiomQuestHomeScreen();
    }
}

function openIdiomQuestProgressScreen(fromScreen) {
    idiomQuestPreviousScreen = fromScreen || 'home';
    hideAllIdiomQuestLayers();
    showProgress();
}

function closeIdiomQuestProgressScreen() {
    showIdiomQuestHomeScreen();
}

function openIdiomQuestRewardsScreen(fromScreen) {
    idiomQuestPreviousScreen = fromScreen || 'home';
    hideAllIdiomQuestLayers();
    updateIdiomQuestCoins();
    showRewards();
}

function closeIdiomQuestRewardsScreen() {
    showIdiomQuestHomeScreen();
}

function openIdiomQuestStoreScreen(fromScreen) {
    idiomQuestPreviousScreen = fromScreen || 'home';
    hideAllIdiomQuestLayers();
    updateIdiomQuestCoins();
    showStore();
}

function closeIdiomQuestStoreScreen() {
    showIdiomQuestHomeScreen();
}

function openIdiomQuestGameplayScreen(fromScreen, shouldReloadLevel = true) {
    idiomQuestPreviousScreen = fromScreen || 'home';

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
    showGameplay();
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
    syncDailyPlayState(idiomQuestState);
    saveIdiomQuestState();
    updateIdiomQuestCoins();
    loadLevelsFromJson();

    initGameplay({
        getState: () => idiomQuestState,
        getActiveLevelData: () => idiomQuestActiveLevelData,
        getCategoryIdForLevelId: (id) => getCategoryIdForLevelId(id),
        getCategoryMeta: (categoryId) => getCategoryMeta(categoryId),
        getStrictCurrentLevelId: () => getStrictCurrentLevelId(),
        getLevelById: (id) => getLevelById(id),
        onSyncCategoryRewards: (categoryId) => {
            syncCategoryRewardsForCategory(categoryId, idiomQuestState);
        },
        onRecordLevelCompletion: (categoryId, isFirstTimeLevelWin, noAssistUsed) => {
            recordLevelCompletionForRewards(categoryId, isFirstTimeLevelWin, noAssistUsed, idiomQuestState);
            recordLevelCompletionForGt(isFirstTimeLevelWin);
        },
        onCoinsChange: () => updateIdiomQuestCoins(),
        onSave: () => saveIdiomQuestState(),
        onLevelComplete: ({
            totalCoins,
            earnedCoins,
            categoryCompleted,
            categoryTotal,
            categoryImage,
            categoryTitle,
            nextLevelObj
        }) => {
            showLevelComplete({
                totalCoins,
                earnedCoins,
                categoryCompleted,
                categoryTotal,
                categoryImage,
                categoryTitle,
                hasNextLevel: Boolean(nextLevelObj),
                onNextLevel: () => {
                    if (nextLevelObj) {
                        const nextCat = String(nextLevelObj.category || getCategoryIdForLevelId(nextLevelObj.id));
                        syncCategoryRewardsForCategory(nextCat, idiomQuestState);
                        idiomQuestActiveLevelData = nextLevelObj;
                        idiomQuestState.currentLevelId = Number(nextLevelObj.id);
                        saveIdiomQuestState();
                        openIdiomQuestGameplayScreen(idiomQuestPreviousScreen, true);
                    } else {
                        showIdiomQuestHomeScreen();
                    }
                },
                onHome: () => {
                    showIdiomQuestHomeScreen();
                }
            });
        },
        onHome: () => {
            showIdiomQuestHomeScreen();
        }
    });

    initStore({
        getState: () => idiomQuestState,
        onCoinsChange: () => updateIdiomQuestCoins(),
        onSave: () => saveIdiomQuestState(),
        onClose: () => closeIdiomQuestStoreScreen()
    });

    initRewards({
        getState: () => idiomQuestState,
        getCategoryMeta: (categoryId) => getCategoryMeta(categoryId),
        onCoinsChange: () => updateIdiomQuestCoins(),
        onSave: () => saveIdiomQuestState(),
        onClose: () => closeIdiomQuestRewardsScreen()
    });

    initWheel({
        getState: () => idiomQuestState,
        onReward: (slice) => {
            if (!slice) return;
            if (slice.type === 'coins') {
                idiomQuestState.coins += slice.amount;
            } else if (slice.type === 'hints') {
                idiomQuestState.hints += slice.amount;
            } else if (slice.type === 'reveals') {
                idiomQuestState.reveals += slice.amount;
            }
            updateIdiomQuestCoins();
            saveIdiomQuestState();
        },
        onWatchAd: async () => true,
        onClose: () => {
            showIdiomQuestHomeScreen();
        }
    });

    initGt({
        getState: () => idiomQuestState,
        onReward: (reward) => {
            if (!reward) return;
            if (reward.type === 'coins') {
                idiomQuestState.coins += reward.amount;
            } else if (reward.type === 'hints') {
                idiomQuestState.hints += reward.amount;
            } else if (reward.type === 'reveals') {
                idiomQuestState.reveals += reward.amount;
            }
            updateIdiomQuestCoins();
            saveIdiomQuestState();
        },
        onWatchAd: async () => true,
        onClose: () => {
            showIdiomQuestHomeScreen();
        }
    });

    initSettings({
        getState: () => idiomQuestState,
        onToggleMusic: () => {
            idiomQuestState.musicEnabled = !idiomQuestState.musicEnabled;
            saveIdiomQuestState();
        },
        onToggleSound: () => {
            idiomQuestState.soundEnabled = !idiomQuestState.soundEnabled;
            saveIdiomQuestState();
        },
        onLanguage: () => {
            console.log('idiomQuest: Language option selected');
        },
        onHelp: () => {
            console.log('idiomQuest: Help option selected');
        },
        onFooterLink: (action) => {
            console.log('idiomQuest footer link clicked:', action);
        },
        onConfirmDeleteAccount: () => {
            resetIdiomQuestAccountCompletely();
            showIdiomQuestHomeScreen();
        },
        onClose: () => {
            closeIdiomQuestSettingsScreen();
        }
    });

    initProgress({
        getState: () => idiomQuestState,
        getStrictCurrentLevelId: () => getStrictCurrentLevelId(),
        getLevelById: (id) => getLevelById(id),
        onSelectLevel: (levelNum) => {
            if (idiomQuestState.completedLevels.includes(levelNum)) return;
            if (levelNum !== getStrictCurrentLevelId()) return;

            const matchedLevel = getLevelById(levelNum);
            if (!matchedLevel) return;

            const selectedCat = String(matchedLevel.category || getCategoryIdForLevelId(matchedLevel.id));
            syncCategoryRewardsForCategory(selectedCat, idiomQuestState);
            idiomQuestActiveLevelData = matchedLevel;
            idiomQuestState.currentLevelId = Number(matchedLevel.id);
            saveIdiomQuestState();
            openIdiomQuestGameplayScreen('progress', true);
        },
        onClose: () => {
            closeIdiomQuestProgressScreen();
        }
    });

    const playBtn = document.getElementById('idiomQuestPlayBtn');
    const settingsBtn = document.getElementById('idiomQuestSettingsBtn');
    const statsBtn = document.getElementById('idiomQuestStatsBtn');
    const giftBtn = document.getElementById('idiomQuestGiftBtn');
    const storeBtn = document.getElementById('idiomQuestStoreBtn');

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

    if (statsBtn) {
        statsBtn.addEventListener('click', () => {
            openIdiomQuestProgressScreen('home');
        });
    }

    if (giftBtn) {
        giftBtn.addEventListener('click', () => {
            openIdiomQuestRewardsScreen('home');
        });
    }

    if (storeBtn) {
        storeBtn.addEventListener('click', () => {
            openIdiomQuestStoreScreen('home');
        });
    }

    document.addEventListener('keydown', (event) => {
        if (isDeleteModalOpen()) {
            if (event.key === 'Escape') {
                event.preventDefault();
                closeDeleteModal();
            }
            return;
        }

        if (!isGameplayActive()) return;

        if (event.key === 'Escape' && isRevealSelecting()) {
            event.preventDefault();
            cancelRevealSelection();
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
