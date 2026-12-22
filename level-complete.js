const STYLE_ID = 'idiomquest-level-complete-styles';
const LAYER_ID = 'idiomQuestLevelCompleteLayer';

let callbacks = {
    onNextLevel: null,
    onHome: null
};

let isInitialized = false;

function injectLevelCompleteStyles() {
    if (document.getElementById(STYLE_ID)) return;

    const styleEl = document.createElement('style');
    styleEl.id = STYLE_ID;
    styleEl.textContent = `
        .idiomquest-complete-layer {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: space-between;
            padding: max(18px, calc(env(safe-area-inset-top) + 12px)) 20px max(26px, calc(env(safe-area-inset-bottom) + 18px));
            background-image: url('./assets/background.webp');
            background-size: cover;
            background-position: center;
            background-repeat: no-repeat;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.35s ease-in-out;
            z-index: 12;
        }

        .idiomquest-complete-layer.is-active {
            opacity: 1;
            pointer-events: auto;
        }

        .idiomquest-complete-top-bar {
            width: 100%;
            max-width: 440px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-shrink: 0;
            z-index: 2;
        }

        .idiomquest-complete-center {
            width: 100%;
            max-width: 400px;
            flex: 1;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: clamp(14px, 3vh, 26px);
            text-align: center;
            margin-top: -12px;
        }

        /* TICK ORB */
        .idiomquest-complete-tick-wrap {
            position: relative;
            width: clamp(112px, 30vw, 148px);
            height: clamp(112px, 30vw, 148px);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            filter: drop-shadow(0 8px 18px rgba(10, 128, 232, 0.42));
            will-change: transform;
            animation:
                idiomquest-complete-pop 0.45s cubic-bezier(0.22, 1.25, 0.36, 1) forwards,
                idiomquest-complete-bubble 3.2s linear 0.45s infinite;
        }

        .idiomquest-complete-tick-img {
            width: 100%;
            height: 100%;
            object-fit: contain;
            display: block;
        }

        @keyframes idiomquest-complete-pop {
            0% {
                transform: scale(0.5);
                opacity: 0;
            }
            70% {
                transform: scale(1.14);
                opacity: 1;
            }
            100% {
                transform: scale(1);
                opacity: 1;
            }
        }

        @keyframes idiomquest-complete-bubble {
            0% {
                transform: scale(1, 1);
            }
            12.5% {
                transform: scale(0.975, 0.972);
            }
            25% {
                transform: scale(0.95, 0.945);
            }
            37.5% {
                transform: scale(0.978, 0.976);
            }
            50% {
                transform: scale(1.015, 1.018);
            }
            62.5% {
                transform: scale(1.052, 1.058);
            }
            75% {
                transform: scale(1.06, 1.065);
            }
            87.5% {
                transform: scale(1.032, 1.035);
            }
            100% {
                transform: scale(1, 1);
            }
        }

        /* HEADINGS */
        .idiomquest-complete-headings {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 4px;
        }

        .idiomquest-complete-title {
            color: #075cc4;
            font-size: clamp(1.9rem, 6.2vw, 2.75rem);
            font-weight: 900;
            letter-spacing: 0.02em;
            line-height: 1.08;
            text-shadow:
                0 2px 3px rgba(255, 255, 255, 0.92),
                0 4px 10px rgba(20, 94, 178, 0.2);
        }

        .idiomquest-complete-subtitle {
            color: #0751b5;
            font-size: clamp(1.25rem, 4.1vw, 1.75rem);
            font-weight: 900;
            line-height: 1.15;
            text-shadow:
                0 2px 3px rgba(255, 255, 255, 0.9),
                0 3px 8px rgba(20, 94, 178, 0.16);
        }

        /* REWARDS ROW */
        .idiomquest-complete-earned-row {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: clamp(4px, 1.5vw, 10px);
            margin: 4px 0;
        }

        .idiomquest-complete-coins-img {
            width: clamp(98.9px, 27.6vw, 135.7px);
            height: auto;
            object-fit: contain;
            display: block;
            filter: drop-shadow(0 6px 12px rgba(102, 65, 0, 0.28));
            flex-shrink: 0;
        }

        .idiomquest-complete-earned-text {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            text-align: left;
            line-height: 1;
        }

        .idiomquest-complete-earned-label {
            color: #0a78df;
            font-size: clamp(1.1rem, 3.6vw, 1.4rem);
            font-weight: 900;
            margin-bottom: 4px;
            text-shadow: 0 1px 2px rgba(255, 255, 255, 0.85);
        }

        .idiomquest-complete-earned-amount {
            color: #097ce8;
            font-size: clamp(2.65rem, 9.2vw, 3.65rem);
            font-weight: 900;
            letter-spacing: -0.02em;
            text-shadow:
                0 2px 3px rgba(255, 255, 255, 0.9),
                0 4px 10px rgba(8, 92, 184, 0.2);
        }

        /* CATEGORY PROGRESS BAR */
        .idiomquest-complete-progress-wrap {
            position: relative;
            width: 88%;
            max-width: 320px;
            display: flex;
            align-items: center;
            margin-top: 8px;
            margin-bottom: 6px;
        }

        .idiomquest-complete-progress-track {
            position: relative;
            width: 100%;
            height: clamp(22px, 5.2vw, 28px);
            padding: 0;
            border-radius: 999px;
            border: 2px solid rgba(255, 255, 255, 0.96);
            background: rgba(235, 246, 255, 0.84);
            box-shadow:
                0 4px 10px rgba(14, 75, 132, 0.16),
                inset 0 2px 4px rgba(100, 174, 224, 0.25);
            overflow: hidden;
        }

        .idiomquest-complete-progress-fill {
            position: absolute;
            top: 0;
            bottom: 0;
            left: 0;
            width: 0%;
            border-radius: 999px;
            background: linear-gradient(90deg, #1ea3ff 0%, #097ce8 55%, #4ac6ff 100%);
            box-shadow: inset 0 2px 3px rgba(255, 255, 255, 0.65);
            transition: width 0.55s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .idiomquest-complete-progress-text {
            position: absolute;
            inset: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #0744a6;
            font-size: clamp(0.84rem, 2.5vw, 1rem);
            font-weight: 900;
            letter-spacing: 0.03em;
            text-shadow: 0 1px 2px rgba(255, 255, 255, 0.95);
            pointer-events: none;
            z-index: 2;
        }

        .idiomquest-complete-cat-badge {
            position: absolute;
            right: -14px;
            top: 50%;
            width: clamp(54px, 14vw, 66px);
            height: clamp(54px, 14vw, 66px);
            transform: translateY(-50%) rotate(12deg);
            border-radius: 12px;
            border: 2.5px solid #ffffff;
            background: linear-gradient(145deg, #e7f5ff, #c5e6ff);
            box-shadow:
                0 6px 14px rgba(11, 66, 125, 0.28),
                0 0 8px rgba(114, 202, 250, 0.65);
            overflow: hidden;
            z-index: 3;
            flex-shrink: 0;
        }

        .idiomquest-complete-cat-badge img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
        }

        /* NEXT LEVEL BUTTON */
        .idiomquest-complete-next-btn {
            position: relative;
            width: 82%;
            max-width: 340px;
            height: clamp(56px, 7.8vw, 72px);
            border-radius: 999px;
            border: 2.5px solid #d4f1ff;
            background: linear-gradient(160deg, #62c9ff 0%, #1592f2 28%, #0774de 62%, #0657b8 100%);
            color: #ffffff;
            font-family: inherit;
            font-size: clamp(1.3rem, 4.1vw, 1.85rem);
            font-weight: 900;
            letter-spacing: 0.03em;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: clamp(46px, 10vh, 92px);
            box-shadow:
                0 8px 20px rgba(11, 66, 125, 0.30),
                0 0 14px rgba(105, 210, 255, 0.85),
                inset 0 3px 6px rgba(255, 255, 255, 0.78),
                inset 0 -5px 9px rgba(0, 34, 105, 0.28);
            cursor: pointer;
            overflow: hidden;
            transition: transform 0.12s ease, filter 0.12s ease;
            flex-shrink: 0;
        }

        .idiomquest-complete-next-btn::before {
            content: "";
            position: absolute;
            inset: 4px;
            border-radius: 999px;
            border: 1px solid rgba(255, 255, 255, 0.48);
            pointer-events: none;
        }

        .idiomquest-complete-next-btn::after {
            content: "";
            position: absolute;
            top: 0;
            left: 12%;
            width: 76%;
            height: 44%;
            border-radius: 50%;
            background: linear-gradient(to bottom, rgba(255, 255, 255, 0.34), rgba(255, 255, 255, 0));
            pointer-events: none;
        }

        .idiomquest-complete-next-btn:active {
            transform: scale(0.94);
            filter: brightness(0.96);
        }

        .idiomquest-complete-next-label {
            position: relative;
            z-index: 1;
            text-shadow: 0 2px 3px rgba(0, 35, 90, 0.22);
        }

        .idiomquest-complete-next-arrow {
            position: absolute;
            right: clamp(18px, 5vw, 28px);
            z-index: 1;
            width: clamp(20px, 5vw, 26px);
            height: clamp(20px, 5vw, 26px);
            stroke: #ffffff;
            stroke-width: 3.4;
            stroke-linecap: round;
            stroke-linejoin: round;
            fill: none;
            filter: drop-shadow(0 1px 2px rgba(0, 35, 90, 0.22));
        }

        @media (max-height: 650px) {
            .idiomquest-complete-tick-wrap {
                width: 92px;
                height: 92px;
            }
            .idiomquest-complete-coins-img {
                width: 85.1px;
            }
            .idiomquest-complete-next-btn {
                margin-bottom: 24px;
            }
        }
    `;
    document.head.appendChild(styleEl);
}

function buildLevelCompleteLayer() {
    let layerEl = document.getElementById(LAYER_ID);
    if (layerEl) return layerEl;

    const containerEl = document.getElementById('idiomQuestContainer') || document.body;

    layerEl = document.createElement('div');
    layerEl.id = LAYER_ID;
    layerEl.className = 'idiomquest-complete-layer';
    layerEl.setAttribute('aria-hidden', 'true');
    layerEl.innerHTML = `
        <div class="idiomquest-complete-top-bar">
            <div class="idiomquest-coin-pill" aria-label="Coins">
                <img src="./assets/coin.webp" alt="" class="idiomquest-coin-img" aria-hidden="true">
                <span class="idiomquest-coin-value" id="idiomQuestCompleteTotalCoins">0</span>
            </div>

            <button type="button" class="idiomquest-settings-btn" id="idiomQuestCompleteHomeBtn" aria-label="Home">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 3.2 3.5 11H6v9h5v-5h2v5h5v-9h2.5L12 3.2Z"/>
                </svg>
            </button>
        </div>

        <div class="idiomquest-complete-center">
            <div class="idiomquest-complete-tick-wrap">
                <img src="./assets/tick.webp" alt="Completed" class="idiomquest-complete-tick-img">
            </div>

            <div class="idiomquest-complete-headings">
                <div class="idiomquest-complete-title">Level Completed!</div>
                <div class="idiomquest-complete-subtitle">Great job!</div>
            </div>

            <div class="idiomquest-complete-earned-row">
                <img src="./assets/small.webp" alt="Coins earned" class="idiomquest-complete-coins-img">
                <div class="idiomquest-complete-earned-text">
                    <span class="idiomquest-complete-earned-label">You earned:</span>
                    <span class="idiomquest-complete-earned-amount" id="idiomQuestCompleteEarnedCoins">+0</span>
                </div>
            </div>

            <div class="idiomquest-complete-progress-wrap">
                <div class="idiomquest-complete-progress-track">
                    <div class="idiomquest-complete-progress-fill" id="idiomQuestCompleteProgressFill"></div>
                    <div class="idiomquest-complete-progress-text" id="idiomQuestCompleteProgressText">0/25</div>
                </div>
                <div class="idiomquest-complete-cat-badge" id="idiomQuestCompleteCatBadge">
                    <img src="./assets/animals.webp" alt="Category" id="idiomQuestCompleteCatImg">
                </div>
            </div>
        </div>

        <button type="button" class="idiomquest-complete-next-btn" id="idiomQuestCompleteNextBtn">
            <span class="idiomquest-complete-next-label" id="idiomQuestCompleteNextLabel">Next Level</span>
            <svg class="idiomquest-complete-next-arrow" viewBox="0 0 24 24" aria-hidden="true">
                <polyline points="9 6 15 12 9 18"/>
            </svg>
        </button>
    `;

    containerEl.appendChild(layerEl);

    const homeBtn = layerEl.querySelector('#idiomQuestCompleteHomeBtn');
    const nextBtn = layerEl.querySelector('#idiomQuestCompleteNextBtn');

    if (homeBtn) {
        homeBtn.addEventListener('click', () => {
            hideLevelComplete();
            if (typeof callbacks.onHome === 'function') {
                callbacks.onHome();
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            hideLevelComplete();
            if (typeof callbacks.onNextLevel === 'function') {
                callbacks.onNextLevel();
            }
        });
    }

    return layerEl;
}

function ensureInitialized() {
    if (isInitialized) return;
    injectLevelCompleteStyles();
    buildLevelCompleteLayer();
    isInitialized = true;
}

export function showLevelComplete({
    totalCoins = 0,
    earnedCoins = 0,
    categoryCompleted = 0,
    categoryTotal = 25,
    categoryImage = './assets/animals.webp',
    categoryTitle = 'Category',
    hasNextLevel = true,
    onNextLevel = null,
    onHome = null
} = {}) {
    ensureInitialized();

    const layerEl = document.getElementById(LAYER_ID);
    if (!layerEl) return;

    callbacks.onNextLevel = onNextLevel;
    callbacks.onHome = onHome;

    const totalCoinsEl = layerEl.querySelector('#idiomQuestCompleteTotalCoins');
    const earnedCoinsEl = layerEl.querySelector('#idiomQuestCompleteEarnedCoins');
    const progressFillEl = layerEl.querySelector('#idiomQuestCompleteProgressFill');
    const progressTextEl = layerEl.querySelector('#idiomQuestCompleteProgressText');
    const catImgEl = layerEl.querySelector('#idiomQuestCompleteCatImg');
    const catBadgeEl = layerEl.querySelector('#idiomQuestCompleteCatBadge');
    const nextLabelEl = layerEl.querySelector('#idiomQuestCompleteNextLabel');

    if (totalCoinsEl) totalCoinsEl.textContent = String(totalCoins);
    if (earnedCoinsEl) earnedCoinsEl.textContent = `+${earnedCoins}`;

    const safeTotal = Math.max(1, Number(categoryTotal) || 25);
    const safeCompleted = Math.max(0, Math.min(safeTotal, Number(categoryCompleted) || 0));
    const percent = Math.round((safeCompleted / safeTotal) * 100);

    if (progressTextEl) progressTextEl.textContent = `${safeCompleted}/${safeTotal}`;
    if (progressFillEl) {
        progressFillEl.style.width = '0%';
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                progressFillEl.style.width = `${percent}%`;
            });
        });
    }

    if (catBadgeEl && catImgEl) {
        if (categoryImage) {
            catBadgeEl.style.display = 'block';
            catImgEl.alt = categoryTitle;
            catImgEl.src = categoryImage;
            catImgEl.onerror = () => {
                catBadgeEl.style.display = 'none';
            };
        } else {
            catBadgeEl.style.display = 'none';
        }
    }

    if (nextLabelEl) {
        nextLabelEl.textContent = hasNextLevel ? 'Next Level' : 'Home';
    }

    layerEl.setAttribute('aria-hidden', 'false');
    layerEl.classList.add('is-active');
}

export function hideLevelComplete() {
    const layerEl = document.getElementById(LAYER_ID);
    if (!layerEl) return;

    layerEl.classList.remove('is-active');
    layerEl.setAttribute('aria-hidden', 'true');
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensureInitialized);
} else {
    ensureInitialized();
}
