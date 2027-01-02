const STYLE_ID = 'idiomquest-gameplay-styles';
const LAYER_ID = 'idiomQuestGameplayLayer';

const IDIOM_QUEST_HINT_COST = 100;
const IDIOM_QUEST_REVEAL_COST = 200;

const PHOTO_INTRO_HOLD_MS = 1200;
const PHOTO_INTRO_FLY_MS = 340;
const PHOTO_INTRO_IMPACT_MS = 220;

let callbacks = {
    getState: null,
    getActiveLevelData: null,
    isIqChallengeMode: null,
    getCategoryIdForLevelId: null,
    getCategoryMeta: null,
    getStrictCurrentLevelId: null,
    getLevelById: null,
    onSyncCategoryRewards: null,
    onRecordLevelCompletion: null,
    onIqChallengeComplete: null,
    onCoinsChange: null,
    onSave: null,
    onLevelComplete: null,
    onHome: null
};

let isInitialized = false;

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
    isPhotoIntroPlaying: false,
    wrongTimerId: null,
    completeTimerId: null,
    introHoldTimerId: null,
    introFlyTimerId: null,
    introImpactTimerId: null
};

function injectGameplayStyles() {
    if (document.getElementById(STYLE_ID)) return;

    const styleEl = document.createElement('style');
    styleEl.id = STYLE_ID;
    styleEl.textContent = `
        /* GAMEPLAY SCREEN */
        .idiomquest-gameplay-layer {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: space-between;
            padding: max(12px, calc(env(safe-area-inset-top) + 8px)) 14px max(8px, calc(env(safe-area-inset-bottom) + 6px));
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.45s ease-in-out;
            z-index: 6;
        }

        .idiomquest-gameplay-layer.is-active {
            opacity: 1;
            pointer-events: auto;
        }

        .idiomquest-gameplay-top-row {
            width: 100%;
            max-width: 440px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-shrink: 0;
            z-index: 2;
        }

        .idiomquest-gameplay-layer .idiomquest-coin-pill {
            height: clamp(30px, 3.8vw, 38px);
            padding: 0 clamp(12px, 2vw, 18px) 0 clamp(36px, 4.8vw, 48px);
        }

        .idiomquest-gameplay-layer .idiomquest-coin-img {
            width: clamp(34px, 4.6vw, 46px);
            height: clamp(34px, 4.6vw, 46px);
            left: -2px;
        }

        .idiomquest-gameplay-layer .idiomquest-coin-value {
            font-size: clamp(0.92rem, 2.1vw, 1.22rem);
        }

        .idiomquest-gameplay-layer .idiomquest-settings-btn {
            width: clamp(36px, 4.6vw, 46px);
            height: clamp(36px, 4.6vw, 46px);
        }

        .idiomquest-gameplay-main {
            width: 100%;
            max-width: 440px;
            flex: 1;
            min-height: 0;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: space-evenly;
            padding: 6px 0 10px;
            gap: 10px;
        }

        .idiomquest-puzzle-photo-frame {
            position: relative;
            width: min(86vw, 310px);
            aspect-ratio: 3 / 2;
            border-radius: 0;
            border: none;
            background: transparent;
            box-shadow: none;
            padding: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: visible;
            flex-shrink: 0;
            z-index: 31;
        }

        .idiomquest-puzzle-photo-img {
            position: relative;
            z-index: 1;
            width: 100%;
            height: 100%;
            object-fit: cover;
            border-radius: 0;
            display: block;
            transform-origin: center center;
            will-change: transform;
        }

        /* UNSKIPPABLE PHOTO INTRO BLUR BACKDROP */
        .idiomquest-photo-intro-backdrop {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            background: rgba(6, 36, 74, 0.42);
            backdrop-filter: blur(4px);
            -webkit-backdrop-filter: blur(4px);
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.28s ease-out;
            z-index: 30;
        }

        .idiomquest-photo-intro-backdrop.is-active {
            opacity: 1;
            pointer-events: auto;
        }

        .idiomquest-photo-intro-backdrop.is-blocking {
            pointer-events: auto;
        }

        @keyframes idiomquest-photo-slap-impact {
            0% {
                transform: translate3d(0, 0, 0) scale(1);
            }
            30% {
                transform: translate3d(0, 2px, 0) scale(1.06, 0.94);
            }
            60% {
                transform: translate3d(0, -1px, 0) scale(0.985, 1.015);
            }
            100% {
                transform: translate3d(0, 0, 0) scale(1);
            }
        }

        .idiomquest-puzzle-photo-img.is-slap-impact {
            animation: idiomquest-photo-slap-impact ${PHOTO_INTRO_IMPACT_MS}ms ease-out forwards;
        }

        .idiomquest-slots-section {
            width: 100%;
            display: flex;
            flex-direction: column;
            gap: 4px;
        }

        .idiomquest-sentence-slots {
            width: 100%;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: flex-start;
            align-content: flex-start;
            column-gap: 14px;
            row-gap: 7px;
            padding: 0;
        }

        .idiomquest-word-group {
            display: inline-flex;
            align-items: center;
            gap: 0px;
            flex-shrink: 0;
            break-inside: avoid;
        }

        @keyframes idiomquest-word-shake {
            0%, 100% { transform: translateX(0); }
            15% { transform: translateX(-5px); }
            30% { transform: translateX(5px); }
            45% { transform: translateX(-4px); }
            60% { transform: translateX(4px); }
            75% { transform: translateX(-2px); }
            90% { transform: translateX(2px); }
        }

        .idiomquest-word-group.is-wrong {
            animation: idiomquest-word-shake 0.42s ease-in-out;
        }

        .idiomquest-answer-box {
            position: relative;
            width: clamp(21px, 5.4vw, 27px);
            height: clamp(28px, 7.2vw, 36px);
            flex-shrink: 0;
            border-radius: 6px;
            border: 1.5px solid #78c9f5;
            background: linear-gradient(150deg, rgba(255, 255, 255, 0.95), rgba(214, 237, 255, 0.85));
            box-shadow:
                0 2px 5px rgba(14, 75, 132, 0.12),
                inset 0 1px 2px rgba(255, 255, 255, 0.95);
            display: inline-flex;
            align-items: center;
            justify-content: center;
            color: #0750a0;
            font-size: clamp(0.85rem, 2.2vw, 1.05rem);
            font-weight: 900;
            line-height: 1;
            cursor: pointer;
            transition: border-color 0.2s ease, box-shadow 0.2s ease, opacity 0.22s ease, filter 0.22s ease, transform 0.22s ease;
        }

        .idiomquest-word-group.is-wrong .idiomquest-answer-box {
            border-color: #e53935;
            box-shadow:
                0 2px 6px rgba(229, 57, 53, 0.28),
                inset 0 1px 2px rgba(255, 255, 255, 0.95);
        }

        .idiomquest-answer-box.is-solved {
            cursor: default;
        }

        /* HINT & REVEAL POP-OUT BURST ANIMATION */
        @keyframes idiomquest-hint-letter-pop {
            0% {
                transform: scale(0.25);
                opacity: 0;
            }
            38% {
                transform: scale(2.05);
                opacity: 1;
                color: #168bea;
                text-shadow: 0 0 12px rgba(255, 214, 90, 0.95), 0 2px 8px rgba(14, 75, 132, 0.35);
            }
            65% {
                transform: scale(0.86);
            }
            82% {
                transform: scale(1.16);
            }
            100% {
                transform: scale(1);
                opacity: 1;
            }
        }

        @keyframes idiomquest-hint-burst-ring {
            0% {
                transform: translate(-50%, -50%) scale(0.45);
                opacity: 0.95;
            }
            100% {
                transform: translate(-50%, -50%) scale(2.15);
                opacity: 0;
            }
        }

        .idiomquest-answer-box.is-hint-burst {
            z-index: 5;
        }

        .idiomquest-answer-box.is-hint-burst .idiomquest-box-letter {
            display: inline-block;
            animation: idiomquest-hint-letter-pop 0.56s cubic-bezier(0.22, 1.25, 0.36, 1) forwards;
        }

        .idiomquest-hint-burst-ring {
            position: absolute;
            top: 50%;
            left: 50%;
            width: 24px;
            height: 24px;
            border-radius: 50%;
            border: 2.5px solid #ffd65a;
            box-shadow: 0 0 10px rgba(255, 214, 90, 0.85), inset 0 0 6px rgba(114, 202, 250, 0.75);
            pointer-events: none;
            z-index: 4;
            animation: idiomquest-hint-burst-ring 0.52s ease-out forwards;
        }

        /* REVEAL OVERLAY CARD */
        .idiomquest-tray-wrap {
            position: relative;
            width: 100%;
        }

        .idiomquest-reveal-overlay {
            position: absolute;
            inset: 0;
            z-index: 10;
            display: none;
            align-items: center;
            justify-content: center;
            gap: 10px;
            padding: 8px 12px;
            border-radius: 18px;
            background: rgba(6, 36, 74, 0.32);
            backdrop-filter: blur(2px);
            -webkit-backdrop-filter: blur(2px);
        }

        .idiomquest-gameplay-layer.is-reveal-selecting .idiomquest-reveal-overlay {
            display: flex;
        }

        .idiomquest-reveal-cancel-btn {
            position: relative;
            width: 44px;
            height: 44px;
            border-radius: 50%;
            border: 2px solid rgba(255, 255, 255, 0.98);
            background: radial-gradient(circle at 35% 25%, rgba(255, 255, 255, 0.98), rgba(222, 242, 255, 0.92) 65%, rgba(166, 215, 248, 0.88));
            box-shadow:
                0 5px 12px rgba(14, 75, 132, 0.28),
                inset 0 2px 4px rgba(255, 255, 255, 0.95);
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            cursor: pointer;
            transition: transform 0.12s ease;
        }

        .idiomquest-reveal-cancel-btn:active {
            transform: scale(0.92);
        }

        .idiomquest-reveal-cancel-btn svg {
            width: 46%;
            height: 46%;
            stroke: #0753a5;
            stroke-width: 3.2;
            stroke-linecap: round;
        }

        .idiomquest-reveal-card {
            position: relative;
            flex: 1;
            min-height: 54px;
            padding: 12px 16px;
            border-radius: 18px;
            border: 2px solid #78c9f5;
            background: linear-gradient(145deg, rgba(255, 255, 255, 0.97), rgba(225, 242, 255, 0.92));
            box-shadow:
                0 8px 18px rgba(10, 52, 102, 0.28),
                inset 0 2px 5px rgba(255, 255, 255, 0.95);
            color: #0750a0;
            font-size: clamp(0.88rem, 2.4vw, 1.02rem);
            font-weight: 900;
            text-align: center;
            line-height: 1.25;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .idiomquest-reveal-card::after {
            content: "";
            position: absolute;
            inset: 3px;
            border: 1px solid rgba(255, 255, 255, 0.85);
            border-radius: 14px;
            pointer-events: none;
        }

        /* REVEAL SELECTION MODE */
        .idiomquest-gameplay-layer.is-reveal-selecting .idiomquest-answer-box.is-reveal-eligible {
            cursor: pointer;
            border-color: #38a8f5;
            box-shadow:
                0 3px 8px rgba(14, 75, 132, 0.22),
                inset 0 1px 2px rgba(255, 255, 255, 0.95);
        }

        .idiomquest-gameplay-layer.is-reveal-selecting .idiomquest-answer-box.is-reveal-disabled {
            background: linear-gradient(150deg, rgba(214, 222, 232, 0.78), rgba(188, 198, 212, 0.72));
            border-color: rgba(154, 168, 188, 0.75);
            color: rgba(88, 102, 122, 0.65);
            filter: grayscale(1) opacity(0.52);
            pointer-events: none;
            cursor: not-allowed;
        }

        .idiomquest-box-letter {
            position: relative;
            z-index: 1;
        }

        @keyframes idiomquest-cursor-pulse {
            0%, 100% {
                opacity: 0;
                transform: translate(-50%, -50%) scaleY(0.82);
            }
            50% {
                opacity: 1;
                transform: translate(-50%, -50%) scaleY(1);
            }
        }

        .idiomquest-box-cursor {
            position: absolute;
            top: 50%;
            left: 50%;
            width: 2px;
            height: 60%;
            border-radius: 999px;
            background: #0750a0;
            pointer-events: none;
            z-index: 2;
            animation: idiomquest-cursor-pulse 2s ease-in-out infinite;
        }

        .idiomquest-answer-box.has-letter .idiomquest-box-cursor {
            left: calc(50% + 7px);
        }

        .idiomquest-letter-tray {
            position: relative;
            width: 100%;
            border-radius: 18px;
            border: 1.5px solid #78c9f5;
            background: linear-gradient(145deg, rgba(255, 255, 255, 0.92), rgba(225, 242, 255, 0.84));
            box-shadow:
                0 5px 12px rgba(14, 75, 132, 0.15),
                inset 0 2px 4px rgba(255, 255, 255, 0.95),
                inset 0 -2px 4px rgba(100, 174, 224, 0.18);
            padding: 8px;
            display: grid;
            grid-template-columns: repeat(8, minmax(0, 1fr));
            gap: 5px;
        }

        .idiomquest-letter-tray::after {
            content: "";
            position: absolute;
            inset: 3px;
            border: 1px solid rgba(255, 255, 255, 0.82);
            border-radius: 15px;
            pointer-events: none;
        }

        .idiomquest-letter-tile {
            position: relative;
            z-index: 1;
            aspect-ratio: 1 / 1.05;
            border-radius: 8px;
            border: 1.5px solid #8ad2fa;
            background: linear-gradient(160deg, rgba(255, 255, 255, 0.98), rgba(212, 236, 255, 0.9));
            box-shadow:
                0 2px 5px rgba(14, 75, 132, 0.14),
                inset 0 1px 2px rgba(255, 255, 255, 0.95);
            color: #0750a0;
            font-family: inherit;
            font-size: clamp(0.8rem, 2.2vw, 0.98rem);
            font-weight: 900;
            line-height: 1;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: transform 0.1s ease;
        }

        .idiomquest-letter-tile:active {
            transform: scale(0.92);
        }

        .idiomquest-letter-tile--backspace {
            background: linear-gradient(160deg, rgba(255, 255, 255, 0.98), rgba(212, 236, 255, 0.9));
            border-color: #8ad2fa;
            color: #168bea;
        }

        .idiomquest-letter-tile--backspace svg {
            width: 72%;
            height: 72%;
            display: block;
        }

        .idiomquest-gameplay-actions {
            width: 100%;
            max-width: 420px;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
            margin-bottom: 6px;
            flex-shrink: 0;
            z-index: 2;
        }

        .idiomquest-gameplay-tool-btn {
            position: relative;
            height: clamp(44px, 5.8vw, 50px);
            border-radius: 999px;
            border: 2px solid #78c9f5;
            background: linear-gradient(145deg, rgba(255, 255, 255, 0.94), rgba(225, 242, 255, 0.86));
            color: #0750a0;
            font-family: inherit;
            font-size: clamp(0.86rem, 2.25vw, 1rem);
            font-weight: 900;
            letter-spacing: 0.03em;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
            box-shadow:
                0 5px 12px rgba(14, 75, 132, 0.16),
                inset 0 2px 4px rgba(255, 255, 255, 0.95),
                inset 0 -2px 4px rgba(100, 174, 224, 0.18);
            cursor: pointer;
            transition: transform 0.12s ease, box-shadow 0.2s ease, border-color 0.2s ease, opacity 0.2s ease;
            overflow: hidden;
        }

        .idiomquest-gameplay-tool-btn:active:not(:disabled) {
            transform: scale(0.94);
        }

        .idiomquest-gameplay-tool-btn:disabled {
            opacity: 0.65;
            cursor: default;
        }

        .idiomquest-gameplay-tool-btn.is-selecting {
            border-color: #ffbe1a;
            box-shadow:
                0 0 12px rgba(255, 214, 90, 0.85),
                inset 0 2px 4px rgba(255, 255, 255, 0.95);
        }

        .idiomquest-gameplay-tool-btn::before {
            content: "";
            position: absolute;
            inset: 3px;
            border-radius: 999px;
            border: 1px solid #78c9f5;
            pointer-events: none;
        }

        .idiomquest-gameplay-tool-btn::after {
            content: "";
            position: absolute;
            inset: 5px;
            border-radius: 999px;
            border: 1px solid rgba(255, 255, 255, 0.82);
            pointer-events: none;
        }

        .idiomquest-gameplay-tool-icon {
            position: relative;
            z-index: 1;
            width: 28px;
            height: 28px;
            object-fit: contain;
            display: block;
            flex-shrink: 0;
            filter: brightness(0) saturate(100%) invert(21%) sepia(93%) saturate(2697%) hue-rotate(199deg) brightness(96%) contrast(101%) drop-shadow(0 1px 1px rgba(255, 255, 255, 0.75));
        }

        .idiomquest-gameplay-tool-btn span {
            position: relative;
            z-index: 1;
            color: #0750a0;
            text-shadow: 0 1px 1px rgba(255, 255, 255, 0.8);
        }

        .idiomquest-gameplay-tool-coin {
            position: relative;
            z-index: 1;
            width: 18px;
            height: 18px;
            object-fit: contain;
            display: block;
            flex-shrink: 0;
            filter: drop-shadow(0 2px 3px rgba(102, 65, 0, 0.28));
        }

        /* RESERVED BOTTOM BANNER AD SLOT */
        .idiomquest-banner-ad-slot {
            width: 100%;
            max-width: 420px;
            height: clamp(50px, 7.2vh, 64px);
            flex-shrink: 0;
            z-index: 2;
        }

        @media (max-width: 360px) {
            .idiomquest-gameplay-top-row {
                padding-left: 0;
                padding-right: 0;
            }
            .idiomquest-answer-box {
                width: 19px;
                height: 25px;
            }
        }

        @media (max-height: 650px) {
            .idiomquest-puzzle-photo-frame {
                width: min(74vw, 240px);
            }
            .idiomquest-banner-ad-slot {
                height: 48px;
            }
        }
    `;
    document.head.appendChild(styleEl);
}

function buildGameplayLayer() {
    let layerEl = document.getElementById(LAYER_ID);
    if (layerEl) return layerEl;

    const containerEl = document.getElementById('idiomQuestContainer') || document.body;

    layerEl = document.createElement('div');
    layerEl.id = LAYER_ID;
    layerEl.className = 'idiomquest-gameplay-layer';
    layerEl.innerHTML = `
        <div class="idiomquest-gameplay-top-row">
            <div class="idiomquest-coin-pill" id="idiomQuestGameplayCoinPill" aria-label="Coins">
                <img src="./assets/coin.webp" alt="" class="idiomquest-coin-img" aria-hidden="true">
                <span class="idiomquest-coin-value" id="idiomQuestGameplayCoinCount">1200</span>
            </div>

            <button type="button" class="idiomquest-settings-btn" id="idiomQuestGameplayHomeBtn" aria-label="Home">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 3.2 3.5 11H6v9h5v-5h2v5h5v-9h2.5L12 3.2Z"/>
                </svg>
            </button>
        </div>

        <div class="idiomquest-gameplay-main">
            <div class="idiomquest-puzzle-photo-frame" id="idiomQuestPuzzlePhotoFrame">
                <img src="./assets/level-1.webp" alt="Idiom Clue" class="idiomquest-puzzle-photo-img" id="idiomQuestPuzzlePhotoImg">
            </div>

            <div class="idiomquest-slots-section">
                <div class="idiomquest-sentence-slots" id="idiomQuestSentenceSlots" aria-label="Idiom word boxes"></div>
            </div>

            <div class="idiomquest-tray-wrap">
                <div class="idiomquest-letter-tray" id="idiomQuestLetterTray" aria-label="Letter choices"></div>

                <div class="idiomquest-reveal-overlay" id="idiomQuestRevealOverlay" role="dialog" aria-live="polite">
                    <button type="button" class="idiomquest-reveal-cancel-btn" id="idiomQuestRevealCancelBtn" aria-label="Cancel reveal">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <line x1="6" y1="6" x2="18" y2="18"/>
                            <line x1="18" y1="6" x2="6" y2="18"/>
                        </svg>
                    </button>
                    <div class="idiomquest-reveal-card">
                        Tap any tile to reveal its letter
                    </div>
                </div>
            </div>
        </div>

        <div class="idiomquest-gameplay-actions">
            <button type="button" class="idiomquest-gameplay-tool-btn" id="idiomQuestHintBtn" aria-label="Hint costs 100 coins">
                <img src="./assets/hint.webp" alt="" class="idiomquest-gameplay-tool-icon" aria-hidden="true">
                <span>100</span>
                <img src="./assets/coin.webp" alt="" class="idiomquest-gameplay-tool-coin" aria-hidden="true">
            </button>

            <button type="button" class="idiomquest-gameplay-tool-btn" id="idiomQuestRevealBtn" aria-label="Reveal costs 200 coins">
                <img src="./assets/reveals.webp" alt="" class="idiomquest-gameplay-tool-icon" aria-hidden="true">
                <span>200</span>
                <img src="./assets/coin.webp" alt="" class="idiomquest-gameplay-tool-coin" aria-hidden="true">
            </button>
        </div>

        <div class="idiomquest-banner-ad-slot" id="idiomQuestBannerAdSlot" aria-hidden="true"></div>

        <div class="idiomquest-photo-intro-backdrop" id="idiomQuestPhotoIntroBackdrop" aria-hidden="true"></div>
    `;

    containerEl.appendChild(layerEl);

    const homeBtn = layerEl.querySelector('#idiomQuestGameplayHomeBtn');
    const hintBtn = layerEl.querySelector('#idiomQuestHintBtn');
    const revealBtn = layerEl.querySelector('#idiomQuestRevealBtn');
    const revealCancelBtn = layerEl.querySelector('#idiomQuestRevealCancelBtn');

    if (homeBtn) {
        homeBtn.addEventListener('click', () => {
            if (idiomQuestGameplayState.isPhotoIntroPlaying) return;
            if (typeof callbacks.onHome === 'function') {
                callbacks.onHome();
            } else {
                hideGameplay();
            }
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
            cancelRevealSelection();
        });
    }

    return layerEl;
}

function clearPhotoIntroTimers() {
    const gs = idiomQuestGameplayState;
    if (gs.introHoldTimerId) {
        clearTimeout(gs.introHoldTimerId);
        gs.introHoldTimerId = null;
    }
    if (gs.introFlyTimerId) {
        clearTimeout(gs.introFlyTimerId);
        gs.introFlyTimerId = null;
    }
    if (gs.introImpactTimerId) {
        clearTimeout(gs.introImpactTimerId);
        gs.introImpactTimerId = null;
    }
}

function stopPhotoIntroImmediately() {
    clearPhotoIntroTimers();
    const gs = idiomQuestGameplayState;
    gs.isPhotoIntroPlaying = false;

    const backdropEl = document.getElementById('idiomQuestPhotoIntroBackdrop');
    if (backdropEl) {
        backdropEl.classList.remove('is-active', 'is-blocking');
    }

    const photoImgEl = document.getElementById('idiomQuestPuzzlePhotoImg');
    if (photoImgEl) {
        photoImgEl.style.transition = '';
        photoImgEl.style.transform = '';
        photoImgEl.classList.remove('is-slap-impact');
    }
}

function playPhotoIntroAnimation() {
    clearPhotoIntroTimers();

    const gs = idiomQuestGameplayState;
    const layerEl = document.getElementById(LAYER_ID);
    const frameEl = document.getElementById('idiomQuestPuzzlePhotoFrame');
    const photoImgEl = document.getElementById('idiomQuestPuzzlePhotoImg');
    const backdropEl = document.getElementById('idiomQuestPhotoIntroBackdrop');

    if (!layerEl || !frameEl || !photoImgEl || !backdropEl) {
        gs.isPhotoIntroPlaying = false;
        return;
    }

    gs.isPhotoIntroPlaying = true;
    photoImgEl.classList.remove('is-slap-impact');
    photoImgEl.style.transition = 'none';
    photoImgEl.style.transform = 'none';

    const layerRect = layerEl.getBoundingClientRect();
    const frameRect = frameEl.getBoundingClientRect();

    const layerCenterX = layerRect.left + (layerRect.width / 2);
    const layerCenterY = layerRect.top + (layerRect.height / 2);
    const frameCenterX = frameRect.left + (frameRect.width / 2);
    const frameCenterY = frameRect.top + (frameRect.height / 2);

    const deltaX = layerCenterX - frameCenterX;
    const deltaY = layerCenterY - frameCenterY;
    const maxScale = frameRect.width > 0 ? Math.min(1.18, (layerRect.width * 0.9) / frameRect.width) : 1.08;

    backdropEl.classList.add('is-active', 'is-blocking');
    photoImgEl.style.transform = `translate3d(${deltaX}px, ${deltaY}px, 0) scale(${maxScale})`;

    // Force layout flush so the starting center position is locked before the timer
    void photoImgEl.offsetWidth;

    gs.introHoldTimerId = setTimeout(() => {
        gs.introHoldTimerId = null;

        // Fade out the blur while the image slams rapidly into its resting slot
        backdropEl.classList.remove('is-active');
        photoImgEl.style.transition = `transform ${PHOTO_INTRO_FLY_MS}ms cubic-bezier(0.7, 0, 1, 0.6)`;
        photoImgEl.style.transform = 'translate3d(0, 0, 0) scale(1)';

        gs.introFlyTimerId = setTimeout(() => {
            gs.introFlyTimerId = null;

            photoImgEl.style.transition = '';
            photoImgEl.style.transform = '';
            photoImgEl.classList.remove('is-slap-impact');
            void photoImgEl.offsetWidth;
            photoImgEl.classList.add('is-slap-impact');

            gs.introImpactTimerId = setTimeout(() => {
                gs.introImpactTimerId = null;
                photoImgEl.classList.remove('is-slap-impact');
                backdropEl.classList.remove('is-blocking');
                gs.isPhotoIntroPlaying = false;
                refreshGameplayBoxesUi();
            }, PHOTO_INTRO_IMPACT_MS);
        }, PHOTO_INTRO_FLY_MS);
    }, PHOTO_INTRO_HOLD_MS);

    refreshGameplayBoxesUi();
}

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
    const state = typeof callbacks.getState === 'function' ? callbacks.getState() : { coins: 0 };
    const gameplayLayer = document.getElementById(LAYER_ID);
    const hintBtn = document.getElementById('idiomQuestHintBtn');
    const revealBtn = document.getElementById('idiomQuestRevealBtn');

    if (gameplayLayer) {
        gameplayLayer.classList.toggle('is-reveal-selecting', Boolean(gs.isRevealSelecting));
    }

    const eligibleTargets = getEligibleUnsolvedTargets();
    const hasTargets = eligibleTargets.length > 0;
    const lockedByBusy = gs.isLevelComplete || gs.isCheckingWrong || gs.isPhotoIntroPlaying;

    if (hintBtn) {
        hintBtn.disabled = lockedByBusy || gs.isRevealSelecting || !hasTargets || state.coins < IDIOM_QUEST_HINT_COST;
    }

    if (revealBtn) {
        revealBtn.classList.toggle('is-selecting', Boolean(gs.isRevealSelecting));
        revealBtn.disabled = lockedByBusy || gs.isRevealSelecting || !hasTargets || state.coins < IDIOM_QUEST_REVEAL_COST;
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
                && !gs.isPhotoIntroPlaying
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
    if (gs.isLevelComplete || gs.isCheckingWrong || gs.isPhotoIntroPlaying) return;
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
    const state = typeof callbacks.getState === 'function' ? callbacks.getState() : null;
    if (!state || gs.isLevelComplete || gs.isCheckingWrong || gs.isRevealSelecting || gs.isPhotoIntroPlaying) return;
    if (state.coins < IDIOM_QUEST_HINT_COST) return;

    const targets = getEligibleUnsolvedTargets();
    if (targets.length === 0) return;

    gs.usedAssistOnCurrentLevel = true;
    state.coins -= IDIOM_QUEST_HINT_COST;
    if (typeof callbacks.onCoinsChange === 'function') callbacks.onCoinsChange();
    if (typeof callbacks.onSave === 'function') callbacks.onSave();

    const chosen = targets[Math.floor(Math.random() * targets.length)];
    applyRevealedLetterToBox(chosen.gIdx, chosen.lIdx);
}

function handleGameplayRevealPress() {
    const gs = idiomQuestGameplayState;
    const state = typeof callbacks.getState === 'function' ? callbacks.getState() : null;
    if (!state || gs.isLevelComplete || gs.isCheckingWrong || gs.isRevealSelecting || gs.isPhotoIntroPlaying) return;
    if (state.coins < IDIOM_QUEST_REVEAL_COST) return;

    const targets = getEligibleUnsolvedTargets();
    if (targets.length === 0) return;

    gs.isRevealSelecting = true;
    refreshGameplayBoxesUi();
}

export function cancelRevealSelection() {
    const gs = idiomQuestGameplayState;
    if (!gs.isRevealSelecting) return;

    gs.isRevealSelecting = false;
    refreshGameplayBoxesUi();
}

function executeRevealOnBox(gIdx, lIdx) {
    const gs = idiomQuestGameplayState;
    const state = typeof callbacks.getState === 'function' ? callbacks.getState() : null;
    if (!state || state.coins < IDIOM_QUEST_REVEAL_COST) {
        gs.isRevealSelecting = false;
        refreshGameplayBoxesUi();
        return;
    }

    gs.usedAssistOnCurrentLevel = true;
    state.coins -= IDIOM_QUEST_REVEAL_COST;
    if (typeof callbacks.onCoinsChange === 'function') callbacks.onCoinsChange();
    if (typeof callbacks.onSave === 'function') callbacks.onSave();

    gs.isRevealSelecting = false;
    applyRevealedLetterToBox(gIdx, lIdx);
}

function completeCurrentLevel() {
    const gs = idiomQuestGameplayState;
    const state = typeof callbacks.getState === 'function' ? callbacks.getState() : null;
    const data = typeof callbacks.getActiveLevelData === 'function' ? callbacks.getActiveLevelData() : null;
    if (!state || !data || gs.isLevelComplete) return;

    gs.isLevelComplete = true;
    refreshGameplayBoxesUi();

    const earnedCoins = typeof data.rewardCoins === 'number' ? data.rewardCoins : 25;
    const isIqMode = typeof callbacks.isIqChallengeMode === 'function' && callbacks.isIqChallengeMode();

    /* IQ CHALLENGE MODE: NO LEVEL-COMPLETE SCREEN, NO REWARDS.JS, NO NORMAL LEVEL PROGRESS */
    if (isIqMode) {
        state.coins += earnedCoins;
        if (typeof callbacks.onCoinsChange === 'function') callbacks.onCoinsChange();

        if (gs.completeTimerId) {
            clearTimeout(gs.completeTimerId);
        }

        gs.completeTimerId = setTimeout(() => {
            if (typeof callbacks.onIqChallengeComplete === 'function') {
                callbacks.onIqChallengeComplete({ earnedCoins, levelData: data });
            } else if (typeof callbacks.onHome === 'function') {
                callbacks.onHome();
            }
        }, 400);
        return;
    }

    /* NORMAL GAMEPLAY MODE */
    const levelNum = Number(data.id) || 1;
    const categoryId = String(
        data.category
        || (typeof callbacks.getCategoryIdForLevelId === 'function'
            ? callbacks.getCategoryIdForLevelId(levelNum)
            : 'animals')
    );

    const isFirstTimeLevelWin = !state.completedLevels.includes(levelNum);
    if (isFirstTimeLevelWin) {
        state.completedLevels.push(levelNum);
    }

    if (typeof callbacks.onRecordLevelCompletion === 'function') {
        callbacks.onRecordLevelCompletion(categoryId, isFirstTimeLevelWin, !gs.usedAssistOnCurrentLevel);
    }

    state.coins += earnedCoins;

    const nextSequentialId = typeof callbacks.getStrictCurrentLevelId === 'function'
        ? callbacks.getStrictCurrentLevelId()
        : levelNum + 1;
    const nextLevelObj = !state.completedLevels.includes(nextSequentialId) && typeof callbacks.getLevelById === 'function'
        ? callbacks.getLevelById(nextSequentialId)
        : null;
    state.currentLevelId = nextLevelObj ? Number(nextLevelObj.id) : levelNum;

    if (typeof callbacks.onCoinsChange === 'function') callbacks.onCoinsChange();
    if (typeof callbacks.onSave === 'function') callbacks.onSave();

    if (gs.completeTimerId) {
        clearTimeout(gs.completeTimerId);
    }

    const catMeta = typeof callbacks.getCategoryMeta === 'function'
        ? callbacks.getCategoryMeta(categoryId)
        : null;
    const startLvl = catMeta ? catMeta.startLevel : 1;
    const endLvl = startLvl + 24;
    const completedInCategory = state.completedLevels.filter(
        (id) => id >= startLvl && id <= endLvl
    ).length;

    gs.completeTimerId = setTimeout(() => {
        if (typeof callbacks.onLevelComplete === 'function') {
            callbacks.onLevelComplete({
                totalCoins: state.coins,
                earnedCoins,
                categoryCompleted: completedInCategory,
                categoryTotal: 25,
                categoryImage: (catMeta && catMeta.imageSrc) || `./assets/${categoryId}.webp`,
                categoryTitle: catMeta ? catMeta.title : 'Category',
                nextLevelObj
            });
        }
    }, 350);
}

function validateCurrentWordGroupAgainstJson() {
    const gs = idiomQuestGameplayState;
    const data = typeof callbacks.getActiveLevelData === 'function' ? callbacks.getActiveLevelData() : null;
    const gIdx = gs.activeGroupIndex;
    const entries = gs.entries[gIdx];
    if (!entries || entries.some((ch) => !ch)) return;

    const enteredWord = entries.join('').toUpperCase();

    const jsonWords = String((data && data.answer) || '')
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

export function handleGameplayLetterPress(letter) {
    const gs = idiomQuestGameplayState;
    if (gs.isLevelComplete || gs.isCheckingWrong || gs.isRevealSelecting || gs.isPhotoIntroPlaying) return;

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

export function handleGameplayBackspacePress() {
    const gs = idiomQuestGameplayState;
    if (gs.isLevelComplete || gs.isCheckingWrong || gs.isRevealSelecting || gs.isPhotoIntroPlaying) return;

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

export function resetGameplayState() {
    if (idiomQuestGameplayState.wrongTimerId) {
        clearTimeout(idiomQuestGameplayState.wrongTimerId);
    }
    if (idiomQuestGameplayState.completeTimerId) {
        clearTimeout(idiomQuestGameplayState.completeTimerId);
    }
    idiomQuestGameplayState.wrongTimerId = null;
    idiomQuestGameplayState.completeTimerId = null;
    stopPhotoIntroImmediately();
}

export function renderActiveGameplayLevel() {
    ensureInitialized();

    const data = typeof callbacks.getActiveLevelData === 'function' ? callbacks.getActiveLevelData() : null;
    if (!data) {
        console.warn('idiomQuest: Level data not loaded yet.');
        return;
    }

    const isIqMode = typeof callbacks.isIqChallengeMode === 'function' && callbacks.isIqChallengeMode();
    if (!isIqMode) {
        const levelCategory = String(
            data.category
            || (typeof callbacks.getCategoryIdForLevelId === 'function'
                ? callbacks.getCategoryIdForLevelId(data.id)
                : 'animals')
        );
        if (typeof callbacks.onSyncCategoryRewards === 'function') {
            callbacks.onSyncCategoryRewards(levelCategory);
        }
    }

    resetGameplayState();

    const photoImgEl = document.getElementById('idiomQuestPuzzlePhotoImg');
    if (photoImgEl && data.image) {
        photoImgEl.src = data.image;
        photoImgEl.alt = isIqMode ? `IQ Challenge ${data.id} Clue` : `Level ${data.id} Idiom Clue`;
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
        isPhotoIntroPlaying: false,
        wrongTimerId: null,
        completeTimerId: null,
        introHoldTimerId: null,
        introFlyTimerId: null,
        introImpactTimerId: null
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

export function isGameplayActive() {
    const layerEl = document.getElementById(LAYER_ID);
    return Boolean(layerEl && layerEl.classList.contains('is-active'));
}

export function isRevealSelecting() {
    return Boolean(idiomQuestGameplayState.isRevealSelecting);
}

export function showGameplay() {
    ensureInitialized();
    const layerEl = document.getElementById(LAYER_ID);
    if (layerEl) {
        layerEl.classList.add('is-active');
        playPhotoIntroAnimation();
    }
}

export function hideGameplay() {
    stopPhotoIntroImmediately();
    const layerEl = document.getElementById(LAYER_ID);
    if (layerEl) {
        layerEl.classList.remove('is-active');
    }
}

function ensureInitialized() {
    if (isInitialized) return;
    injectGameplayStyles();
    buildGameplayLayer();
    isInitialized = true;
}

export function initGameplay({
    getState = null,
    getActiveLevelData = null,
    isIqChallengeMode = null,
    getCategoryIdForLevelId = null,
    getCategoryMeta = null,
    getStrictCurrentLevelId = null,
    getLevelById = null,
    onSyncCategoryRewards = null,
    onRecordLevelCompletion = null,
    onIqChallengeComplete = null,
    onCoinsChange = null,
    onSave = null,
    onLevelComplete = null,
    onHome = null
} = {}) {
    callbacks.getState = getState;
    callbacks.getActiveLevelData = getActiveLevelData;
    callbacks.isIqChallengeMode = isIqChallengeMode;
    callbacks.getCategoryIdForLevelId = getCategoryIdForLevelId;
    callbacks.getCategoryMeta = getCategoryMeta;
    callbacks.getStrictCurrentLevelId = getStrictCurrentLevelId;
    callbacks.getLevelById = getLevelById;
    callbacks.onSyncCategoryRewards = onSyncCategoryRewards;
    callbacks.onRecordLevelCompletion = onRecordLevelCompletion;
    callbacks.onIqChallengeComplete = onIqChallengeComplete;
    callbacks.onCoinsChange = onCoinsChange;
    callbacks.onSave = onSave;
    callbacks.onLevelComplete = onLevelComplete;
    callbacks.onHome = onHome;
    ensureInitialized();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensureInitialized);
} else {
    ensureInitialized();
}
