const IDIOM_QUEST_STORAGE_KEY = 'idiomquest_save_v1';

const idiomQuestDefaultState = {
    coins: 1200
};

function loadIdiomQuestState() {
    try {
        const raw = localStorage.getItem(IDIOM_QUEST_STORAGE_KEY);
        if (!raw) return { ...idiomQuestDefaultState };

        const parsed = JSON.parse(raw);
        return {
            coins: typeof parsed?.coins === 'number' ? parsed.coins : idiomQuestDefaultState.coins
        };
    } catch (error) {
        console.error('idiomQuest: Could not load saved game state.', error);
        return { ...idiomQuestDefaultState };
    }
}

const idiomQuestState = loadIdiomQuestState();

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
    const coinEl = document.getElementById('idiomQuestCoinCount');
    if (coinEl) {
        coinEl.textContent = String(idiomQuestState.coins);
    }
}

/* SCREEN SWITCHING */
function showIdiomQuestHomeScreen() {
    const logoScreen = document.getElementById('idiomQuestLogoScreen');
    const loadingLayer = document.getElementById('idiomQuestLoadingLayer');
    const bgImg = document.getElementById('idiomQuestBgImg');
    const homeLayer = document.getElementById('idiomQuestHomeLayer');

    if (logoScreen) logoScreen.classList.remove('is-active');
    if (loadingLayer) loadingLayer.classList.remove('is-active');
    if (bgImg) bgImg.classList.add('is-active');
    if (homeLayer) homeLayer.classList.add('is-active');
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
    updateIdiomQuestCoins();

    const playBtn = document.getElementById('idiomQuestPlayBtn');
    const iqBtn = document.getElementById('idiomQuestIqBtn');
    const settingsBtn = document.getElementById('idiomQuestSettingsBtn');
    const statsBtn = document.getElementById('idiomQuestStatsBtn');
    const giftBtn = document.getElementById('idiomQuestGiftBtn');
    const storeBtn = document.getElementById('idiomQuestStoreBtn');

    if (playBtn) {
        playBtn.addEventListener('click', () => {
            console.log('idiomQuest: Play clicked (not connected yet)');
        });
    }

    if (iqBtn) {
        iqBtn.addEventListener('click', () => {
            console.log('idiomQuest: IQ Challenge clicked (not connected yet)');
        });
    }

    if (settingsBtn) {
        settingsBtn.addEventListener('click', () => {
            console.log('idiomQuest: Settings clicked (not connected yet)');
        });
    }

    if (statsBtn) {
        statsBtn.addEventListener('click', () => {
            console.log('idiomQuest: Progress clicked (not connected yet)');
        });
    }

    if (giftBtn) {
        giftBtn.addEventListener('click', () => {
            console.log('idiomQuest: Challenges/Rewards clicked (not connected yet)');
        });
    }

    if (storeBtn) {
        storeBtn.addEventListener('click', () => {
            console.log('idiomQuest: Store clicked (not connected yet)');
        });
    }

    window.addEventListener('orientationchange', lockIdiomQuestPortrait);
    window.addEventListener('resize', lockIdiomQuestPortrait);

    startIdiomQuestSequence();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initIdiomQuestMenu);
} else {
    initIdiomQuestMenu();
}
