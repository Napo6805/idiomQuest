const STYLE_ID = 'idiomquest-gt-styles';
const TRIGGER_ID = 'idiomQuestGtMiniBtn';
const LAYER_ID = 'idiomQuestGtLayer';
const GT_STORAGE_KEY = 'idiomquest_gt_v1';

const LEVELS_PER_STOP = 10;
const TOTAL_STOPS = 3;
const MAX_PROGRESS = LEVELS_PER_STOP * TOTAL_STOPS; // 30

const COIN_REWARD_POOL = [
    { amount: 45, weight: 25 },
    { amount: 60, weight: 20 },
    { amount: 75, weight: 15 },
    { amount: 90, weight: 12 },
    { amount: 105, weight: 9 },
    { amount: 120, weight: 6 },
    { amount: 140, weight: 5 },
    { amount: 160, weight: 4 },
    { amount: 180, weight: 2.5 },
    { amount: 200, weight: 1.5 }
];

const REVEAL_REWARD_POOL = [
    { amount: 1, weight: 71.5 },
    { amount: 2, weight: 20 },
    { amount: 3, weight: 8.5 }
];

const HINT_REWARD_POOL = [
    { amount: 1, weight: 67 },
    { amount: 2, weight: 23 },
    { amount: 3, weight: 10 }
];

let gtCallbacks = {
    getState: null,
    onReward: null,
    onWatchAd: null,
    onClose: null
};

let isInitialized = false;
let countdownTimerId = null;
let lastRewardMessage = '';
let gtDailyState = createFreshGtDailyState();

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

function createFreshGtDailyState() {
    return {
        dateKey: getLocalCalendarDateKey(),
        progress: 0,
        claimedStops: [],
        boostArmed: false
    };
}

function loadGtDailyState() {
    const todayKey = getLocalCalendarDateKey();
    try {
        const raw = localStorage.getItem(GT_STORAGE_KEY);
        if (!raw) return createFreshGtDailyState();
        const parsed = JSON.parse(raw);
        if (!parsed || parsed.dateKey !== todayKey) {
            return createFreshGtDailyState();
        }
        return {
            dateKey: todayKey,
            progress: Math.max(0, Math.min(MAX_PROGRESS, Number(parsed.progress) || 0)),
            claimedStops: Array.isArray(parsed.claimedStops)
                ? parsed.claimedStops.map((n) => Number(n)).filter((n) => [1, 2, 3].includes(n))
                : [],
            boostArmed: Boolean(parsed.boostArmed)
        };
    } catch (error) {
        console.error('idiomQuest GT: Could not load Gift Trail state.', error);
        return createFreshGtDailyState();
    }
}

function saveGtDailyState() {
    try {
        localStorage.setItem(GT_STORAGE_KEY, JSON.stringify({
            dateKey: gtDailyState.dateKey,
            progress: gtDailyState.progress,
            claimedStops: gtDailyState.claimedStops,
            boostArmed: gtDailyState.boostArmed
        }));
    } catch (error) {
        console.error('idiomQuest GT: Could not save Gift Trail state.', error);
    }
}

function syncGtDailyState() {
    const todayKey = getLocalCalendarDateKey();
    if (gtDailyState.dateKey !== todayKey) {
        gtDailyState = createFreshGtDailyState();
        lastRewardMessage = '';
        saveGtDailyState();
    }
}

function pickWeightedReward(pool) {
    const totalWeight = pool.reduce((sum, item) => sum + item.weight, 0);
    const roll = Math.random() * totalWeight;
    let running = 0;

    for (let i = 0; i < pool.length; i += 1) {
        running += pool[i].weight;
        if (roll <= running) {
            return pool[i].amount;
        }
    }
    return pool[pool.length - 1].amount;
}

function injectGtStyles() {
    if (document.getElementById(STYLE_ID)) return;

    const styleEl = document.createElement('style');
    styleEl.id = STYLE_ID;
    styleEl.textContent = `
        /* HOME SCREEN FLOATING GT BUTTON (BOTTOM-LEFT) */
        .idiomquest-gt-mini-btn {
            position: absolute;
            left: 16px;
            bottom: max(18px, calc(env(safe-area-inset-bottom) + 12px));
            width: clamp(51px, 13.5vw, 67.5px);
            padding: 0;
            border: none;
            background: transparent;
            display: none;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            z-index: 8;
            transition: transform 0.14s ease, filter 0.14s ease;
            filter: drop-shadow(0 6px 14px rgba(8, 42, 88, 0.36));
        }

        .idiomquest-gt-mini-btn.is-visible {
            display: inline-flex;
        }

        .idiomquest-gt-mini-btn:active {
            transform: scale(0.91);
            filter: drop-shadow(0 3px 8px rgba(8, 42, 88, 0.28));
        }

        .idiomquest-gt-mini-img {
            width: 100%;
            height: auto;
            object-fit: contain;
            display: block;
            pointer-events: none;
        }

        .idiomquest-gt-mini-label {
            margin-top: 2px;
            color: #ffffff;
            font-size: clamp(0.75rem, 2.85vw, 0.99rem);
            font-weight: 900;
            letter-spacing: 0.08em;
            line-height: 1;
            -webkit-text-stroke: 1.5px #0753a5;
            text-shadow:
                0 0 8px rgba(114, 202, 250, 0.95),
                0 0 14px rgba(255, 255, 255, 0.9),
                0 2px 4px rgba(6, 52, 112, 0.65);
            pointer-events: none;
        }

        /* GIFT TRAIL MODAL BACKDROP (MATCHES settings.js DELETE MODAL) */
        .idiomquest-gt-backdrop {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            background: rgba(6, 36, 74, 0.42);
            backdrop-filter: blur(4px);
            -webkit-backdrop-filter: blur(4px);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.25s ease-in-out;
            z-index: 25;
        }

        .idiomquest-gt-backdrop.is-active {
            opacity: 1;
            pointer-events: auto;
        }

        .idiomquest-gt-card {
            position: relative;
            width: 100%;
            max-width: 390px;
            border-radius: 28px;
            border: 2px solid #78c9f5;
            background: linear-gradient(145deg, rgba(255, 255, 255, 0.96), rgba(225, 242, 255, 0.90));
            box-shadow:
                0 12px 28px rgba(10, 52, 102, 0.28),
                0 0 12px rgba(114, 202, 250, 0.45),
                inset 0 2px 6px rgba(255, 255, 255, 0.98),
                inset 0 -3px 6px rgba(100, 174, 224, 0.22);
            padding: 40px 18px 22px;
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 14px;
            transform: scale(0.92);
            transition: transform 0.25s cubic-bezier(0.22, 1.2, 0.36, 1);
            margin-top: 24px;
        }

        .idiomquest-gt-backdrop.is-active .idiomquest-gt-card {
            transform: scale(1);
        }

        .idiomquest-gt-card::after {
            content: "";
            position: absolute;
            inset: 5px;
            border: 1px solid rgba(255, 255, 255, 0.86);
            border-radius: 23px;
            pointer-events: none;
        }

        .idiomquest-gt-top-orb {
            position: absolute;
            top: -38px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 3;
            width: 76px;
            height: 76px;
            border-radius: 50%;
            border: 2.5px solid #9ce2ff;
            background: radial-gradient(circle at 35% 25%, rgba(255, 255, 255, 0.98), rgba(204, 232, 255, 0.94));
            box-shadow:
                0 6px 14px rgba(14, 75, 132, 0.22),
                inset 0 2px 5px rgba(255, 255, 255, 0.96);
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 10px;
        }

        .idiomquest-gt-top-orb img {
            width: 100%;
            height: 100%;
            object-fit: contain;
            display: block;
        }

        .idiomquest-gt-close-btn {
            position: absolute;
            top: 12px;
            right: 12px;
            z-index: 3;
            width: 38px;
            height: 38px;
            border-radius: 50%;
            border: 2px solid rgba(255, 255, 255, 0.98);
            background: radial-gradient(circle at 35% 25%, rgba(255, 255, 255, 0.98), rgba(222, 242, 255, 0.92) 65%, rgba(166, 215, 248, 0.88));
            box-shadow:
                0 4px 10px rgba(20, 73, 130, 0.20),
                inset 0 2px 4px rgba(255, 255, 255, 0.95),
                inset 0 -2px 4px rgba(75, 151, 214, 0.22);
            display: inline-flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: transform 0.12s ease;
        }

        .idiomquest-gt-close-btn::after {
            content: "";
            position: absolute;
            inset: 3px;
            border: 1px solid rgba(255, 255, 255, 0.8);
            border-radius: 50%;
            pointer-events: none;
        }

        .idiomquest-gt-close-btn:active {
            transform: scale(0.92);
        }

        .idiomquest-gt-close-btn svg {
            position: relative;
            z-index: 1;
            width: 48%;
            height: 48%;
            stroke: #0753a5;
            stroke-width: 3.2;
            stroke-linecap: round;
        }

        .idiomquest-gt-title {
            position: relative;
            z-index: 1;
            color: #0751a4;
            font-size: clamp(1.38rem, 4.4vw, 1.72rem);
            font-weight: 900;
            letter-spacing: 0.05em;
            line-height: 1.1;
            text-shadow: 0 1px 2px rgba(255, 255, 255, 0.85);
        }

        .idiomquest-gt-divider {
            position: relative;
            z-index: 1;
            width: 82%;
            height: 2px;
            border-radius: 999px;
            background: linear-gradient(90deg, rgba(7, 83, 165, 0.08) 0%, rgba(7, 83, 165, 0.55) 50%, rgba(7, 83, 165, 0.08) 100%);
        }

        /* HORIZONTAL 4-NODE TRAIL */
        .idiomquest-gt-track-wrap {
            position: relative;
            z-index: 1;
            width: 100%;
            padding: 6px 2px 10px;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }

        .idiomquest-gt-pipe {
            flex: 1;
            height: 10px;
            border-top: 1.5px solid #9ce2ff;
            border-bottom: 1.5px solid #9ce2ff;
            background: rgba(214, 237, 255, 0.9);
            overflow: hidden;
            position: relative;
            z-index: 0;
        }

        .idiomquest-gt-pipe-fill {
            height: 100%;
            width: 0%;
            background: linear-gradient(90deg, #58c4ff 0%, #168bea 55%, #0657b8 100%);
            transition: width 0.35s ease;
        }

        .idiomquest-gt-node {
            position: relative;
            z-index: 1;
            width: 38px;
            height: 38px;
            border-radius: 11px;
            border: 2px solid #78c9f5;
            background: linear-gradient(145deg, rgba(255, 255, 255, 0.98), rgba(220, 240, 255, 0.94));
            box-shadow:
                0 4px 10px rgba(14, 75, 132, 0.16),
                inset 0 2px 4px rgba(255, 255, 255, 0.95);
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 5px;
            flex-shrink: 0;
        }

        .idiomquest-gt-node img {
            width: 100%;
            height: 100%;
            object-fit: contain;
            display: block;
        }

        #idiomQuestGtNode0 img {
            transform: translateX(-3px);
        }

        #idiomQuestGtNode1 img {
            transform: scale(1.65);
        }

        #idiomQuestGtNode2 img,
        #idiomQuestGtNode3 img {
            filter: brightness(0) saturate(100%) invert(21%) sepia(93%) saturate(2697%) hue-rotate(199deg) brightness(96%) contrast(101%) drop-shadow(0 1px 1px rgba(255, 255, 255, 0.75));
        }

        .idiomquest-gt-check {
            position: absolute;
            right: -5px;
            bottom: -5px;
            width: 18px;
            height: 18px;
            border-radius: 50%;
            border: 1.5px solid #ffffff;
            background: linear-gradient(160deg, #4ae064, #14a635);
            box-shadow: 0 2px 5px rgba(8, 70, 24, 0.32);
            display: none;
            align-items: center;
            justify-content: center;
        }

        .idiomquest-gt-node.is-checked .idiomquest-gt-check {
            display: inline-flex;
        }

        .idiomquest-gt-check svg {
            width: 11px;
            height: 11px;
            stroke: #ffffff;
            stroke-width: 3.2;
            stroke-linecap: round;
            stroke-linejoin: round;
            fill: none;
        }

        .idiomquest-gt-desc {
            position: relative;
            z-index: 1;
            color: #0750a0;
            font-size: clamp(0.92rem, 2.7vw, 1.05rem);
            font-weight: 800;
            line-height: 1.38;
            padding: 0 6px;
        }

        .idiomquest-gt-status {
            position: relative;
            z-index: 1;
            min-height: 18px;
            color: #0a78df;
            font-size: 0.9rem;
            font-weight: 900;
            letter-spacing: 0.02em;
        }

        .idiomquest-gt-bottom-row {
            position: relative;
            z-index: 1;
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            margin-top: 2px;
        }

        .idiomquest-gt-timer {
            color: #0751a4;
            font-size: clamp(0.82rem, 2.3vw, 0.96rem);
            font-weight: 900;
            white-space: nowrap;
            text-align: left;
            padding-left: 2px;
        }

        .idiomquest-gt-boost-btn {
            position: relative;
            flex: 1;
            max-width: 196px;
            height: 48px;
            padding: 0 14px;
            border-radius: 999px;
            border: 2px solid #9ce2ff;
            background: linear-gradient(160deg, #58c4ff 0%, #168bea 22%, #0870d4 55%, #0646a5 100%);
            color: #ffffff;
            font-family: inherit;
            font-size: clamp(0.9rem, 2.6vw, 1.02rem);
            font-weight: 900;
            letter-spacing: 0.03em;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            box-shadow:
                0 6px 13px rgba(11, 66, 125, 0.26),
                0 0 8px rgba(105, 210, 255, 0.65),
                inset 0 2px 4px rgba(255, 255, 255, 0.72),
                inset 0 -4px 7px rgba(0, 34, 105, 0.30);
            cursor: pointer;
            overflow: hidden;
            transition: transform 0.12s ease, filter 0.12s ease, opacity 0.2s ease;
        }

        .idiomquest-gt-boost-btn::before {
            content: "";
            position: absolute;
            inset: 3px;
            border-radius: 999px;
            border: 1px solid rgba(255, 255, 255, 0.45);
            pointer-events: none;
        }

        .idiomquest-gt-boost-btn:active:not(:disabled) {
            transform: scale(0.93);
            filter: brightness(0.96);
        }

        .idiomquest-gt-boost-btn:disabled {
            opacity: 0.74;
            cursor: default;
        }

        .idiomquest-gt-ad-icon {
            position: relative;
            z-index: 1;
            width: 28px;
            height: 28px;
            margin-left: -10px;
            margin-right: 2px;
            flex-shrink: 0;
            object-fit: contain;
            display: block;
        }

        .idiomquest-gt-btn-sep {
            position: relative;
            z-index: 1;
            width: 1.5px;
            height: 20px;
            background: rgba(255, 255, 255, 0.55);
            border-radius: 999px;
            flex-shrink: 0;
        }

        .idiomquest-gt-btn-label {
            position: relative;
            z-index: 1;
            white-space: nowrap;
            text-shadow: 0 1px 2px rgba(0, 35, 90, 0.25);
        }
    `;
    document.head.appendChild(styleEl);
}

function getCheckSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="5 13 10 18 19 7"/></svg>';
}

function buildGtElements() {
    const containerEl = document.getElementById('idiomQuestContainer') || document.body;

    if (!document.getElementById(TRIGGER_ID)) {
        const miniBtn = document.createElement('button');
        miniBtn.type = 'button';
        miniBtn.id = TRIGGER_ID;
        miniBtn.className = 'idiomquest-gt-mini-btn';
        miniBtn.setAttribute('aria-label', 'Open Gift Trail');
        miniBtn.innerHTML = `
            <img src="./assets/gift.webp" alt="" class="idiomquest-gt-mini-img" aria-hidden="true">
            <span class="idiomquest-gt-mini-label">GT</span>
        `;
        miniBtn.addEventListener('click', () => {
            showGt();
        });
        containerEl.appendChild(miniBtn);
    }

    if (!document.getElementById(LAYER_ID)) {
        const backdropEl = document.createElement('div');
        backdropEl.id = LAYER_ID;
        backdropEl.className = 'idiomquest-gt-backdrop';
        backdropEl.setAttribute('role', 'dialog');
        backdropEl.setAttribute('aria-modal', 'true');
        backdropEl.setAttribute('aria-hidden', 'true');
        backdropEl.innerHTML = `
            <div class="idiomquest-gt-card">
                <div class="idiomquest-gt-top-orb" aria-hidden="true">
                    <img src="./assets/gift.webp" alt="">
                </div>

                <button type="button" class="idiomquest-gt-close-btn" id="idiomQuestGtCloseBtn" aria-label="Close Gift Trail">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <line x1="6" y1="6" x2="18" y2="18"/>
                        <line x1="18" y1="6" x2="6" y2="18"/>
                    </svg>
                </button>

                <div class="idiomquest-gt-title">GIFT TRAIL</div>
                <div class="idiomquest-gt-divider" aria-hidden="true"></div>

                <div class="idiomquest-gt-track-wrap" aria-label="Gift Trail Progress">
                    <div class="idiomquest-gt-node is-checked" id="idiomQuestGtNode0" title="Start">
                        <img src="./assets/flag.webp" alt="Start">
                        <span class="idiomquest-gt-check">${getCheckSvg()}</span>
                    </div>

                    <div class="idiomquest-gt-pipe" aria-hidden="true">
                        <div class="idiomquest-gt-pipe-fill" id="idiomQuestGtPipeFill1"></div>
                    </div>

                    <div class="idiomquest-gt-node" id="idiomQuestGtNode1" title="Coins Reward">
                        <img src="./assets/small.webp" alt="Coins">
                        <span class="idiomquest-gt-check">${getCheckSvg()}</span>
                    </div>

                    <div class="idiomquest-gt-pipe" aria-hidden="true">
                        <div class="idiomquest-gt-pipe-fill" id="idiomQuestGtPipeFill2"></div>
                    </div>

                    <div class="idiomquest-gt-node" id="idiomQuestGtNode2" title="Reveal Reward">
                        <img src="./assets/reveals.webp" alt="Reveal">
                        <span class="idiomquest-gt-check">${getCheckSvg()}</span>
                    </div>

                    <div class="idiomquest-gt-pipe" aria-hidden="true">
                        <div class="idiomquest-gt-pipe-fill" id="idiomQuestGtPipeFill3"></div>
                    </div>

                    <div class="idiomquest-gt-node" id="idiomQuestGtNode3" title="Hint Reward">
                        <img src="./assets/hint.webp" alt="Hint">
                        <span class="idiomquest-gt-check">${getCheckSvg()}</span>
                    </div>
                </div>

                <p class="idiomquest-gt-desc" id="idiomQuestGtDesc">
                    Boost GT to earn gifts faster as you complete levels
                </p>

                <div class="idiomquest-gt-status" id="idiomQuestGtStatus"></div>

                <div class="idiomquest-gt-bottom-row">
                    <div class="idiomquest-gt-timer" id="idiomQuestGtTimer">End in | 24h 00m</div>
                    <button type="button" class="idiomquest-gt-boost-btn" id="idiomQuestGtBoostBtn">
                        <img src="./assets/ad.webp" alt="" class="idiomquest-gt-ad-icon" aria-hidden="true">
                        <span class="idiomquest-gt-btn-sep" aria-hidden="true"></span>
                        <span class="idiomquest-gt-btn-label" id="idiomQuestGtBoostLabel">Boost × 2</span>
                    </button>
                </div>
            </div>
        `;
        containerEl.appendChild(backdropEl);

        const closeBtn = backdropEl.querySelector('#idiomQuestGtCloseBtn');
        const boostBtn = backdropEl.querySelector('#idiomQuestGtBoostBtn');

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                hideGt();
                if (typeof gtCallbacks.onClose === 'function') {
                    gtCallbacks.onClose();
                }
            });
        }

        if (boostBtn) {
            boostBtn.addEventListener('click', () => {
                handleBoostButtonClick();
            });
        }

        backdropEl.addEventListener('click', (event) => {
            if (event.target === backdropEl) {
                hideGt();
                if (typeof gtCallbacks.onClose === 'function') {
                    gtCallbacks.onClose();
                }
            }
        });
    }
}

function refreshGtUi() {
    syncGtDailyState();

    const timerEl = document.getElementById('idiomQuestGtTimer');
    const statusEl = document.getElementById('idiomQuestGtStatus');
    const boostBtn = document.getElementById('idiomQuestGtBoostBtn');
    const boostLabel = document.getElementById('idiomQuestGtBoostLabel');

    for (let stop = 1; stop <= TOTAL_STOPS; stop += 1) {
        const segStart = (stop - 1) * LEVELS_PER_STOP;
        const segProgress = Math.max(0, Math.min(LEVELS_PER_STOP, gtDailyState.progress - segStart));
        const segPercent = (segProgress / LEVELS_PER_STOP) * 100;
        const pipeFillEl = document.getElementById(`idiomQuestGtPipeFill${stop}`);
        if (pipeFillEl) {
            pipeFillEl.style.width = `${segPercent}%`;
        }

        const nodeEl = document.getElementById(`idiomQuestGtNode${stop}`);
        if (nodeEl) {
            nodeEl.classList.toggle('is-checked', gtDailyState.claimedStops.includes(stop));
        }
    }

    if (timerEl) {
        timerEl.textContent = `End in | ${getTimeUntilLocalMidnightText()}`;
    }

    const isComplete = gtDailyState.progress >= MAX_PROGRESS && gtDailyState.claimedStops.length >= TOTAL_STOPS;

    if (statusEl) {
        if (lastRewardMessage) {
            statusEl.textContent = lastRewardMessage;
        } else if (isComplete) {
            statusEl.textContent = 'All daily gifts claimed!';
        } else if (gtDailyState.boostArmed) {
            statusEl.textContent = 'Boost ×2 ready!';
        } else {
            statusEl.textContent = '';
        }
    }

    if (boostBtn && boostLabel) {
        if (isComplete) {
            boostBtn.disabled = true;
            boostLabel.textContent = 'Completed';
        } else if (gtDailyState.boostArmed) {
            boostBtn.disabled = true;
            boostLabel.textContent = 'Boost ×2 Ready';
        } else {
            boostBtn.disabled = false;
            boostLabel.textContent = 'Boost × 2';
        }
    }
}

function startGtCountdownTimer() {
    stopGtCountdownTimer();
    countdownTimerId = setInterval(() => {
        const backdropEl = document.getElementById(LAYER_ID);
        if (!backdropEl || !backdropEl.classList.contains('is-active')) {
            stopGtCountdownTimer();
            return;
        }
        syncGtDailyState();
        refreshGtUi();
    }, 15000);
}

function stopGtCountdownTimer() {
    if (countdownTimerId) {
        clearInterval(countdownTimerId);
        countdownTimerId = null;
    }
}

async function handleBoostButtonClick() {
    ensureGtInitialized();
    syncGtDailyState();

    const isComplete = gtDailyState.progress >= MAX_PROGRESS && gtDailyState.claimedStops.length >= TOTAL_STOPS;
    if (isComplete || gtDailyState.boostArmed) return;

    if (typeof gtCallbacks.onWatchAd === 'function') {
        const watched = await gtCallbacks.onWatchAd();
        if (watched === false) {
            refreshGtUi();
            return;
        }
    }

    gtDailyState.boostArmed = true;
    lastRewardMessage = '';
    saveGtDailyState();
    refreshGtUi();
}

function ensureGtInitialized() {
    if (isInitialized) return;
    gtDailyState = loadGtDailyState();
    injectGtStyles();
    buildGtElements();
    isInitialized = true;
    refreshGtUi();
}

export function initGt(options = {}) {
    gtCallbacks = {
        getState: typeof options.getState === 'function' ? options.getState : null,
        onReward: typeof options.onReward === 'function' ? options.onReward : null,
        onWatchAd: typeof options.onWatchAd === 'function' ? options.onWatchAd : null,
        onClose: typeof options.onClose === 'function' ? options.onClose : null
    };
    ensureGtInitialized();
    syncGtVisibility();
}

export function recordLevelCompletionForGt(isFirstTimeWin = true) {
    ensureGtInitialized();
    syncGtDailyState();

    if (!isFirstTimeWin) return;
    if (gtDailyState.progress >= MAX_PROGRESS) return;

    const gain = gtDailyState.boostArmed ? 2 : 1;
    gtDailyState.boostArmed = false;
    gtDailyState.progress = Math.min(MAX_PROGRESS, gtDailyState.progress + gain);

    const wonMessages = [];

    // Stop 1: Coins (at 10)
    if (gtDailyState.progress >= 10 && !gtDailyState.claimedStops.includes(1)) {
        const amount = pickWeightedReward(COIN_REWARD_POOL);
        gtDailyState.claimedStops.push(1);
        wonMessages.push(`+${amount} Coins`);
        if (typeof gtCallbacks.onReward === 'function') {
            gtCallbacks.onReward({ type: 'coins', amount, stop: 1 });
        }
    }

    // Stop 2: Reveals (at 20)
    if (gtDailyState.progress >= 20 && !gtDailyState.claimedStops.includes(2)) {
        const amount = pickWeightedReward(REVEAL_REWARD_POOL);
        gtDailyState.claimedStops.push(2);
        wonMessages.push(`+${amount} Reveal${amount > 1 ? 's' : ''}`);
        if (typeof gtCallbacks.onReward === 'function') {
            gtCallbacks.onReward({ type: 'reveals', amount, stop: 2 });
        }
    }

    // Stop 3: Hints (at 30)
    if (gtDailyState.progress >= 30 && !gtDailyState.claimedStops.includes(3)) {
        const amount = pickWeightedReward(HINT_REWARD_POOL);
        gtDailyState.claimedStops.push(3);
        wonMessages.push(`+${amount} Hint${amount > 1 ? 's' : ''}`);
        if (typeof gtCallbacks.onReward === 'function') {
            gtCallbacks.onReward({ type: 'hints', amount, stop: 3 });
        }
    }

    if (wonMessages.length > 0) {
        lastRewardMessage = `Gift Trail won: ${wonMessages.join(', ')}!`;
    } else {
        lastRewardMessage = '';
    }

    saveGtDailyState();
    refreshGtUi();
}

export function syncGtVisibility() {
    ensureGtInitialized();
    const miniBtn = document.getElementById(TRIGGER_ID);
    const homeLayer = document.getElementById('idiomQuestHomeLayer');
    const gtLayer = document.getElementById(LAYER_ID);

    const isHomeActive = Boolean(homeLayer && homeLayer.classList.contains('is-active'));
    const isGtOpen = Boolean(gtLayer && gtLayer.classList.contains('is-active'));

    if (miniBtn) {
        miniBtn.classList.toggle('is-visible', isHomeActive && !isGtOpen);
    }
}

export function showGt() {
    ensureGtInitialized();
    const backdropEl = document.getElementById(LAYER_ID);
    if (!backdropEl) return;

    refreshGtUi();
    startGtCountdownTimer();

    backdropEl.setAttribute('aria-hidden', 'false');
    backdropEl.classList.add('is-active');
    syncGtVisibility();
}

export function hideGt() {
    const backdropEl = document.getElementById(LAYER_ID);
    stopGtCountdownTimer();
    if (backdropEl) {
        backdropEl.classList.remove('is-active');
        backdropEl.setAttribute('aria-hidden', 'true');
    }
    syncGtVisibility();
}

export function resetGtState() {
    lastRewardMessage = '';
    gtDailyState = createFreshGtDailyState();
    try {
        localStorage.removeItem(GT_STORAGE_KEY);
    } catch (error) {
        console.error('idiomQuest GT: Could not clear Gift Trail state.', error);
    }
    refreshGtUi();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensureGtInitialized);
} else {
    ensureGtInitialized();
}
