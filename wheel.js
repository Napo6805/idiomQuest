const STYLE_ID = 'idiomquest-wheel-styles';
const TRIGGER_ID = 'idiomQuestWheelMiniBtn';
const LAYER_ID = 'idiomQuestWheelLayer';
const WHEEL_STORAGE_KEY = 'idiomquest_wheel_v1';
const MAX_AD_SPINS_PER_DAY = 2;

const WHEEL_SLICES = [
    { id: 'coins-50', label: '50', color: '#ffd91a', type: 'coins', amount: 50, icon: 'coin' },
    { id: 'reveal-1', label: '1', color: '#1b96f3', type: 'reveals', amount: 1, icon: 'reveals' },
    { id: 'coins-10', label: '10', color: '#7ee028', type: 'coins', amount: 10, icon: 'coin' },
    { id: 'free-spin', label: 'Respin', color: '#9c4dff', type: 'free-spin', amount: 1, icon: 'refresh' },
    { id: 'coins-100', label: '100', color: '#00c4e8', type: 'coins', amount: 100, icon: 'coin' },
    { id: 'no-reward', label: 'Oops', color: '#ef3b3b', type: 'none', amount: 0, icon: 'cross' },
    { id: 'hint-1', label: '1', color: '#9982ff', type: 'hints', amount: 1, icon: 'hint' },
    { id: 'coins-200', label: '200', color: '#12b8b0', type: 'coins', amount: 200, icon: 'coin' }
];

let wheelCallbacks = {
    getState: null,
    onReward: null,
    onWatchAd: null,
    onClose: null
};

let isInitialized = false;
let isSpinning = false;
let currentRotationDeg = 0;
let countdownTimerId = null;
let wheelDailyState = createFreshWheelDailyState();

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

function createFreshWheelDailyState() {
    return {
        dateKey: getLocalCalendarDateKey(),
        freeSpinUsed: false,
        adSpinsUsed: 0
    };
}

function loadWheelDailyState() {
    const todayKey = getLocalCalendarDateKey();
    try {
        const raw = localStorage.getItem(WHEEL_STORAGE_KEY);
        if (!raw) return createFreshWheelDailyState();
        const parsed = JSON.parse(raw);
        if (!parsed || parsed.dateKey !== todayKey) {
            return createFreshWheelDailyState();
        }
        return {
            dateKey: todayKey,
            freeSpinUsed: Boolean(parsed.freeSpinUsed),
            adSpinsUsed: Math.max(0, Math.min(MAX_AD_SPINS_PER_DAY, Number(parsed.adSpinsUsed) || 0))
        };
    } catch (error) {
        console.error('idiomQuest wheel: Could not load wheel state.', error);
        return createFreshWheelDailyState();
    }
}

function saveWheelDailyState() {
    try {
        localStorage.setItem(WHEEL_STORAGE_KEY, JSON.stringify({
            dateKey: wheelDailyState.dateKey,
            freeSpinUsed: wheelDailyState.freeSpinUsed,
            adSpinsUsed: wheelDailyState.adSpinsUsed
        }));
    } catch (error) {
        console.error('idiomQuest wheel: Could not save wheel state.', error);
    }
}

function syncWheelDailyState() {
    const todayKey = getLocalCalendarDateKey();
    if (wheelDailyState.dateKey !== todayKey) {
        wheelDailyState = createFreshWheelDailyState();
        saveWheelDailyState();
    }
}

function injectWheelStyles() {
    if (document.getElementById(STYLE_ID)) return;

    const styleEl = document.createElement('style');
    styleEl.id = STYLE_ID;
    styleEl.textContent = `
        .idiomquest-wheel-mini-btn {
            position: absolute;
            right: 16px;
            bottom: max(18px, calc(env(safe-area-inset-bottom) + 12px));
            width: clamp(68px, 18vw, 90px);
            height: clamp(68px, 18vw, 90px);
            padding: 0;
            border: none;
            background: transparent;
            display: none;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            z-index: 8;
            transition: transform 0.14s ease, filter 0.14s ease;
            filter: drop-shadow(0 6px 14px rgba(8, 42, 88, 0.36));
        }

        .idiomquest-wheel-mini-btn.is-visible {
            display: inline-flex;
        }

        .idiomquest-wheel-mini-btn:active {
            transform: scale(0.91);
            filter: drop-shadow(0 3px 8px rgba(8, 42, 88, 0.28));
        }

        .idiomquest-wheel-mini-img {
            position: relative;
            z-index: 2;
            width: 100%;
            height: 100%;
            object-fit: contain;
            display: block;
            pointer-events: none;
        }

        .idiomquest-wheel-mini-slices-svg {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            display: block;
            border-radius: 50%;
            pointer-events: none;
            z-index: 1;
        }

        .idiomquest-wheel-layer {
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
            transition: opacity 0.32s ease-in-out;
            z-index: 14;
        }

        .idiomquest-wheel-layer.is-active {
            opacity: 1;
            pointer-events: auto;
        }

        .idiomquest-wheel-top-bar {
            width: 100%;
            max-width: 460px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-shrink: 0;
            z-index: 2;
        }

        .idiomquest-wheel-center {
            width: 100%;
            max-width: 430px;
            flex: 1;
            min-height: 0;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: clamp(14px, 3vh, 26px);
        }

        .idiomquest-wheel-stage {
            position: relative;
            width: min(84vw, 356px);
            aspect-ratio: 1 / 1;
            display: flex;
            align-items: center;
            justify-content: center;
            filter: drop-shadow(0 12px 24px rgba(7, 45, 96, 0.35));
        }

        .idiomquest-wheel-rotor {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            border-radius: 50%;
            will-change: transform;
            transition: transform 4.2s cubic-bezier(0.14, 0.88, 0.22, 1);
            z-index: 1;
        }

        .idiomquest-wheel-slices-svg {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            display: block;
            border-radius: 50%;
        }

        .idiomquest-wheel-frame-img {
            position: relative;
            z-index: 2;
            width: 100%;
            height: 100%;
            object-fit: contain;
            display: block;
            pointer-events: none;
        }

        .idiomquest-wheel-status {
            min-height: 24px;
            color: #0751a4;
            font-size: clamp(0.95rem, 2.7vw, 1.18rem);
            font-weight: 900;
            letter-spacing: 0.03em;
            text-align: center;
            text-shadow: 0 2px 3px rgba(255, 255, 255, 0.9);
        }

        .idiomquest-wheel-spin-btn {
            position: relative;
            width: 82%;
            max-width: 340px;
            height: clamp(56px, 7.8vw, 70px);
            border-radius: 999px;
            border: 2.5px solid #d4f1ff;
            background: linear-gradient(160deg, #62c9ff 0%, #1592f2 28%, #0774de 62%, #0657b8 100%);
            color: #ffffff;
            font-family: inherit;
            font-size: clamp(1.1rem, 3.6vw, 1.55rem);
            font-weight: 900;
            letter-spacing: 0.04em;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow:
                0 8px 20px rgba(11, 66, 125, 0.30),
                0 0 14px rgba(105, 210, 255, 0.85),
                inset 0 3px 6px rgba(255, 255, 255, 0.78),
                inset 0 -5px 9px rgba(0, 34, 105, 0.28);
            cursor: pointer;
            overflow: hidden;
            transition: transform 0.12s ease, filter 0.12s ease, opacity 0.2s ease;
            flex-shrink: 0;
        }

        .idiomquest-wheel-spin-btn::before {
            content: "";
            position: absolute;
            inset: 4px;
            border-radius: 999px;
            border: 1px solid rgba(255, 255, 255, 0.48);
            pointer-events: none;
        }

        .idiomquest-wheel-spin-btn:active:not(:disabled) {
            transform: scale(0.94);
            filter: brightness(0.96);
        }

        .idiomquest-wheel-spin-btn:disabled {
            opacity: 0.72;
            cursor: default;
        }

        .idiomquest-wheel-spin-label {
            position: relative;
            z-index: 1;
            text-shadow: 0 2px 3px rgba(0, 35, 90, 0.24);
        }
    `;
    document.head.appendChild(styleEl);
}

function polarToCartesian(cx, cy, radius, angleDeg) {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return {
        x: cx + radius * Math.cos(rad),
        y: cy + radius * Math.sin(rad)
    };
}

function createSlicePath(cx, cy, innerR, outerR, startAngle, endAngle) {
    const outerStart = polarToCartesian(cx, cy, outerR, startAngle);
    const outerEnd = polarToCartesian(cx, cy, outerR, endAngle);
    const innerEnd = polarToCartesian(cx, cy, innerR, endAngle);
    const innerStart = polarToCartesian(cx, cy, innerR, startAngle);
    const largeArc = endAngle - startAngle > 180 ? 1 : 0;

    return [
        `M ${outerStart.x.toFixed(2)} ${outerStart.y.toFixed(2)}`,
        `A ${outerR} ${outerR} 0 ${largeArc} 1 ${outerEnd.x.toFixed(2)} ${outerEnd.y.toFixed(2)}`,
        `L ${innerEnd.x.toFixed(2)} ${innerEnd.y.toFixed(2)}`,
        `A ${innerR} ${innerR} 0 ${largeArc} 0 ${innerStart.x.toFixed(2)} ${innerStart.y.toFixed(2)}`,
        'Z'
    ].join(' ');
}

function renderSliceIconMarkup(slice, cx, cy) {
    const iconSize = 48;
    const half = iconSize / 2;

    if (slice.icon === 'coin') {
        return `<image href="./assets/coin.webp" x="${cx - half}" y="${cy - half}" width="${iconSize}" height="${iconSize}" preserveAspectRatio="xMidYMid meet" />`;
    }
    if (slice.icon === 'hint') {
        return `<image href="./assets/hint.webp" x="${cx - half}" y="${cy - half}" width="${iconSize}" height="${iconSize}" preserveAspectRatio="xMidYMid meet" />`;
    }
    if (slice.icon === 'reveals') {
        return `<image href="./assets/reveals.webp" x="${cx - half}" y="${cy - half}" width="${iconSize}" height="${iconSize}" preserveAspectRatio="xMidYMid meet" />`;
    }
    if (slice.icon === 'refresh') {
        return `
            <g transform="translate(${cx}, ${cy})">
                <circle r="24" fill="rgba(255,255,255,0.22)" />
                <path d="M-12,-4 A13,13 0 0,1 10,-8" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round" />
                <polygon points="8,-15 17,-4 4,-3" fill="#ffffff" />
                <path d="M12,4 A13,13 0 0,1 -10,8" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round" />
                <polygon points="-8,15 -17,4 -4,3" fill="#ffffff" />
            </g>
        `;
    }
    return `
        <g transform="translate(${cx}, ${cy})">
            <circle r="24" fill="rgba(255,255,255,0.2)" />
            <line x1="-11" y1="-11" x2="11" y2="11" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round" />
            <line x1="11" y1="-11" x2="-11" y2="11" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round" />
        </g>
    `;
}

function buildMiniWheelSlicesSvgMarkup() {
    const size = 600;
    const cx = size / 2;
    const cy = size / 2;
    const innerR = 46;
    const outerR = 266;
    const step = 360 / WHEEL_SLICES.length;

    const parts = WHEEL_SLICES.map((slice, index) => {
        const startAngle = index * step - step / 2;
        const endAngle = startAngle + step;
        const pathD = createSlicePath(cx, cy, innerR, outerR, startAngle, endAngle);
        return `<path d="${pathD}" fill="${slice.color}" stroke="#fff4b8" stroke-width="3.5" />`;
    });

    // Centered at (cx, cy + 16) with scale 0.67 so all 8 wedges sit inside the
    // inner bulb ring without clipping the top red pointer or bottom rim.
    return `
        <svg class="idiomquest-wheel-mini-slices-svg" viewBox="0 0 ${size} ${size}" aria-hidden="true">
            <g transform="translate(${cx}, ${cy + 16}) scale(0.67) translate(${-cx}, ${-cy})">
                ${parts.join('')}
            </g>
        </svg>
    `;
}

function buildWheelSlicesSvgMarkup() {
    const size = 600;
    const cx = size / 2;
    const cy = size / 2;
    const innerR = 46;
    const outerR = 266;
    const step = 360 / WHEEL_SLICES.length;

    const parts = WHEEL_SLICES.map((slice, index) => {
        const startAngle = index * step - step / 2;
        const endAngle = startAngle + step;
        const midAngle = index * step;
        const pathD = createSlicePath(cx, cy, innerR, outerR, startAngle, endAngle);

        const iconPos = polarToCartesian(cx, cy, 182, midAngle);
        const labelPos = polarToCartesian(cx, cy, 122, midAngle);
        const labelFontSize = slice.label.length > 5 ? 21 : 27;

        return `
            <path d="${pathD}" fill="${slice.color}" stroke="#fff4b8" stroke-width="3.5" />
            <g transform="rotate(${midAngle} ${iconPos.x.toFixed(2)} ${iconPos.y.toFixed(2)})">
                ${renderSliceIconMarkup(slice, iconPos.x, iconPos.y)}
            </g>
            <text
                x="${labelPos.x.toFixed(2)}"
                y="${labelPos.y.toFixed(2)}"
                text-anchor="middle"
                dominant-baseline="central"
                transform="rotate(${midAngle} ${labelPos.x.toFixed(2)} ${labelPos.y.toFixed(2)})"
                fill="#ffffff"
                stroke="rgba(12, 34, 68, 0.72)"
                stroke-width="4.5"
                paint-order="stroke fill"
                font-family="Trebuchet MS, Nunito, sans-serif"
                font-weight="900"
                font-size="${labelFontSize}"
            >${slice.label}</text>
        `;
    });

    return `
        <svg class="idiomquest-wheel-slices-svg" viewBox="0 0 ${size} ${size}" aria-hidden="true">
            ${parts.join('')}
        </svg>
    `;
}

function buildWheelElements() {
    const containerEl = document.getElementById('idiomQuestContainer') || document.body;

    if (!document.getElementById(TRIGGER_ID)) {
        const miniBtn = document.createElement('button');
        miniBtn.type = 'button';
        miniBtn.id = TRIGGER_ID;
        miniBtn.className = 'idiomquest-wheel-mini-btn';
        miniBtn.setAttribute('aria-label', 'Open Spin Wheel');
        miniBtn.innerHTML = `
            ${buildMiniWheelSlicesSvgMarkup()}
            <img src="./assets/wheel.webp" alt="" class="idiomquest-wheel-mini-img" aria-hidden="true">
        `;
        miniBtn.addEventListener('click', () => {
            showWheel();
        });
        containerEl.appendChild(miniBtn);
    }

    if (!document.getElementById(LAYER_ID)) {
        const layerEl = document.createElement('div');
        layerEl.id = LAYER_ID;
        layerEl.className = 'idiomquest-wheel-layer';
        layerEl.setAttribute('aria-hidden', 'true');
        layerEl.innerHTML = `
            <div class="idiomquest-wheel-top-bar">
                <div class="idiomquest-coin-pill" aria-label="Coins">
                    <img src="./assets/coin.webp" alt="" class="idiomquest-coin-img" aria-hidden="true">
                    <span class="idiomquest-coin-value" id="idiomQuestWheelCoinCount">0</span>
                </div>

                <button type="button" class="idiomquest-close-btn" id="idiomQuestWheelCloseBtn" aria-label="Close Spin Wheel">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <line x1="6" y1="6" x2="18" y2="18"/>
                        <line x1="18" y1="6" x2="6" y2="18"/>
                    </svg>
                </button>
            </div>

            <div class="idiomquest-wheel-center">
                <div class="idiomquest-wheel-stage">
                    <div class="idiomquest-wheel-rotor" id="idiomQuestWheelRotor">
                        ${buildWheelSlicesSvgMarkup()}
                    </div>
                    <img src="./assets/wheel.webp" alt="Spin Wheel" class="idiomquest-wheel-frame-img">
                </div>

                <div class="idiomquest-wheel-status" id="idiomQuestWheelStatus"></div>

                <button type="button" class="idiomquest-wheel-spin-btn" id="idiomQuestWheelSpinBtn">
                    <span class="idiomquest-wheel-spin-label" id="idiomQuestWheelSpinLabel">SPIN (FREE)</span>
                </button>
            </div>
        `;
        containerEl.appendChild(layerEl);

        const closeBtn = layerEl.querySelector('#idiomQuestWheelCloseBtn');
        const spinBtn = layerEl.querySelector('#idiomQuestWheelSpinBtn');

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                if (isSpinning) return;
                hideWheel();
                if (typeof wheelCallbacks.onClose === 'function') {
                    wheelCallbacks.onClose();
                }
            });
        }

        if (spinBtn) {
            spinBtn.addEventListener('click', () => {
                handleSpinButtonClick();
            });
        }
    }
}

function ensureWheelInitialized() {
    if (isInitialized) return;
    wheelDailyState = loadWheelDailyState();
    injectWheelStyles();
    buildWheelElements();
    isInitialized = true;
    refreshWheelButtonUi();
}

function syncWheelCoinDisplay() {
    const wheelCoinEl = document.getElementById('idiomQuestWheelCoinCount');
    if (!wheelCoinEl) return;
    const state = typeof wheelCallbacks.getState === 'function' ? wheelCallbacks.getState() : null;
    if (state && typeof state.coins === 'number') {
        wheelCoinEl.textContent = String(state.coins);
    }
}

function refreshWheelButtonUi() {
    syncWheelDailyState();

    const spinBtn = document.getElementById('idiomQuestWheelSpinBtn');
    const spinLabel = document.getElementById('idiomQuestWheelSpinLabel');
    if (!spinBtn || !spinLabel) return;

    if (isSpinning) {
        spinBtn.disabled = true;
        spinLabel.textContent = 'SPINNING...';
        return;
    }

    if (!wheelDailyState.freeSpinUsed) {
        spinBtn.disabled = false;
        spinLabel.textContent = 'SPIN (FREE)';
        return;
    }

    const adsRemaining = Math.max(0, MAX_AD_SPINS_PER_DAY - wheelDailyState.adSpinsUsed);
    if (adsRemaining > 0) {
        spinBtn.disabled = false;
        spinLabel.textContent = `WATCH AD TO SPIN (${adsRemaining} left)`;
        return;
    }

    spinBtn.disabled = true;
    spinLabel.textContent = `Next: ${getTimeUntilLocalMidnightText()}`;
}

function startWheelCountdownTimer() {
    stopWheelCountdownTimer();
    countdownTimerId = setInterval(() => {
        const layerEl = document.getElementById(LAYER_ID);
        if (!layerEl || !layerEl.classList.contains('is-active')) {
            stopWheelCountdownTimer();
            return;
        }
        const prevDateKey = wheelDailyState.dateKey;
        syncWheelDailyState();
        if (prevDateKey !== wheelDailyState.dateKey) {
            const statusEl = document.getElementById('idiomQuestWheelStatus');
            if (statusEl) statusEl.textContent = '';
        }
        refreshWheelButtonUi();
    }, 15000);
}

function stopWheelCountdownTimer() {
    if (countdownTimerId) {
        clearInterval(countdownTimerId);
        countdownTimerId = null;
    }
}

function getSliceIndexUnderPointer(rotationDeg) {
    const step = 360 / WHEEL_SLICES.length;
    const normalizedRotation = ((rotationDeg % 360) + 360) % 360;
    const pointerAngleInRotor = (360 - normalizedRotation) % 360;
    return Math.round(pointerAngleInRotor / step) % WHEEL_SLICES.length;
}

function spinWheelToSlice(sliceIndex, isBonusFreeSpin) {
    const rotorEl = document.getElementById('idiomQuestWheelRotor');
    const statusEl = document.getElementById('idiomQuestWheelStatus');
    if (!rotorEl) return;

    isSpinning = true;
    refreshWheelButtonUi();

    const step = 360 / WHEEL_SLICES.length;
    const targetSliceCenter = sliceIndex * step;
    const desiredMod = (360 - targetSliceCenter) % 360;
    const currentMod = ((currentRotationDeg % 360) + 360) % 360;
    const deltaToTarget = (desiredMod - currentMod + 360) % 360;
    const fullSpins = 6 * 360;

    currentRotationDeg += fullSpins + deltaToTarget;
    rotorEl.style.transform = `rotate(${currentRotationDeg}deg)`;

    setTimeout(() => {
        const landedIndex = getSliceIndexUnderPointer(currentRotationDeg);
        const slice = WHEEL_SLICES[landedIndex];
        isSpinning = false;

        if (slice.type === 'free-spin') {
            if (statusEl) statusEl.textContent = 'Bonus Respin! Spin again!';
            refreshWheelButtonUi();
            const spinBtn = document.getElementById('idiomQuestWheelSpinBtn');
            if (spinBtn) {
                spinBtn.disabled = false;
                const labelEl = document.getElementById('idiomQuestWheelSpinLabel');
                if (labelEl) labelEl.textContent = 'SPIN (FREE BONUS)';
            }
            return;
        }

        if (slice.type === 'none') {
            if (statusEl) statusEl.textContent = 'Oops! No reward this time.';
        } else if (slice.type === 'coins') {
            if (statusEl) statusEl.textContent = `You won ${slice.amount} coins!`;
        } else if (slice.type === 'hints') {
            if (statusEl) statusEl.textContent = `You won ${slice.amount} Hint!`;
        } else if (slice.type === 'reveals') {
            if (statusEl) statusEl.textContent = `You won ${slice.amount} Reveal!`;
        }

        if (!isBonusFreeSpin && typeof wheelCallbacks.onReward === 'function') {
            wheelCallbacks.onReward(slice);
        } else if (isBonusFreeSpin && slice.type !== 'free-spin' && typeof wheelCallbacks.onReward === 'function') {
            wheelCallbacks.onReward(slice);
        }

        syncWheelCoinDisplay();
        refreshWheelButtonUi();
    }, 4250);
}

async function handleSpinButtonClick() {
    ensureWheelInitialized();
    syncWheelDailyState();
    if (isSpinning) return;

    const spinLabelEl = document.getElementById('idiomQuestWheelSpinLabel');
    const isBonusSpin = spinLabelEl && spinLabelEl.textContent === 'SPIN (FREE BONUS)';

    if (!isBonusSpin) {
        if (!wheelDailyState.freeSpinUsed) {
            wheelDailyState.freeSpinUsed = true;
            saveWheelDailyState();
        } else if (wheelDailyState.adSpinsUsed < MAX_AD_SPINS_PER_DAY) {
            if (typeof wheelCallbacks.onWatchAd === 'function') {
                const watched = await wheelCallbacks.onWatchAd();
                if (watched === false) {
                    refreshWheelButtonUi();
                    return;
                }
            }
            wheelDailyState.adSpinsUsed += 1;
            saveWheelDailyState();
        } else {
            refreshWheelButtonUi();
            return;
        }
    }

    const statusEl = document.getElementById('idiomQuestWheelStatus');
    if (statusEl) statusEl.textContent = '';

    const chosenIndex = Math.floor(Math.random() * WHEEL_SLICES.length);
    spinWheelToSlice(chosenIndex, Boolean(isBonusSpin));
}

export function initWheel(options = {}) {
    wheelCallbacks = {
        getState: typeof options.getState === 'function' ? options.getState : null,
        onReward: typeof options.onReward === 'function' ? options.onReward : null,
        onWatchAd: typeof options.onWatchAd === 'function' ? options.onWatchAd : null,
        onClose: typeof options.onClose === 'function' ? options.onClose : null
    };
    ensureWheelInitialized();
    syncWheelVisibility();
}

export function syncWheelVisibility() {
    ensureWheelInitialized();
    const miniBtn = document.getElementById(TRIGGER_ID);
    const homeLayer = document.getElementById('idiomQuestHomeLayer');
    const wheelLayer = document.getElementById(LAYER_ID);

    const isHomeActive = Boolean(homeLayer && homeLayer.classList.contains('is-active'));
    const isWheelOpen = Boolean(wheelLayer && wheelLayer.classList.contains('is-active'));

    if (miniBtn) {
        miniBtn.classList.toggle('is-visible', isHomeActive && !isWheelOpen);
    }
    syncWheelCoinDisplay();
}

export function showWheel() {
    ensureWheelInitialized();
    const layerEl = document.getElementById(LAYER_ID);
    const statusEl = document.getElementById('idiomQuestWheelStatus');
    if (!layerEl) return;

    if (statusEl) statusEl.textContent = '';
    syncWheelCoinDisplay();
    refreshWheelButtonUi();
    startWheelCountdownTimer();

    layerEl.setAttribute('aria-hidden', 'false');
    layerEl.classList.add('is-active');
    syncWheelVisibility();
}

export function hideWheel() {
    const layerEl = document.getElementById(LAYER_ID);
    stopWheelCountdownTimer();
    if (layerEl) {
        layerEl.classList.remove('is-active');
        layerEl.setAttribute('aria-hidden', 'true');
    }
    syncWheelVisibility();
}

export function resetWheelState() {
    isSpinning = false;
    currentRotationDeg = 0;
    wheelDailyState = createFreshWheelDailyState();
    try {
        localStorage.removeItem(WHEEL_STORAGE_KEY);
    } catch (error) {
        console.error('idiomQuest wheel: Could not clear wheel state.', error);
    }
    const rotorEl = document.getElementById('idiomQuestWheelRotor');
    if (rotorEl) {
        rotorEl.style.transition = 'none';
        rotorEl.style.transform = 'rotate(0deg)';
        void rotorEl.offsetWidth;
        rotorEl.style.transition = 'transform 4.2s cubic-bezier(0.14, 0.88, 0.22, 1)';
    }
    const statusEl = document.getElementById('idiomQuestWheelStatus');
    if (statusEl) statusEl.textContent = '';
    refreshWheelButtonUi();
    syncWheelCoinDisplay();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensureWheelInitialized);
} else {
    ensureWheelInitialized();
}
