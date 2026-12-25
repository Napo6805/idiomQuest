/* SCREEN SWITCHING */
function showPlayScreen() {
    const logoScreen = document.getElementById('idiomQuestLogoScreen');
    const loadingLayer = document.getElementById('idiomQuestLoadingLayer');
    const bgImg = document.getElementById('idiomQuestBgImg');
    const playLayer = document.getElementById('idiomQuestPlayLayer');

    if (logoScreen) logoScreen.classList.remove('is-active');
    if (loadingLayer) loadingLayer.classList.remove('is-active');
    if (bgImg) bgImg.classList.add('is-active');
    if (playLayer) playLayer.classList.add('is-active');
}

/* SEQUENCE: WEBP -> LOADING -> PLAY */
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
                        showPlayScreen();
                    }, 160);
                }
            }

            requestAnimationFrame(animateLoadingBar);
        }, fadeDurationMs * 0.45);
    }, logoVisibleMs);
}

/* INIT */
function initIdiomQuestMenu() {
    const playBtn = document.getElementById('idiomQuestPlayBtn');
    if (playBtn) {
        playBtn.addEventListener('click', () => {
            console.log('idiomQuest: Play clicked');
        });
    }

    startIdiomQuestSequence();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initIdiomQuestMenu);
} else {
    initIdiomQuestMenu();
}
