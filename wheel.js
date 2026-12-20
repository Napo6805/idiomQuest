/* IDIOM QUEST — PRIZE WHEEL: HYBRID WEIGHTED RNG, STOPPING ANGLE & ROTATIONAL PHYSICS */

const WHEEL_TEMPLATE_URL = './wheel.html';
const WHEEL_STORAGE_KEY = 'idiomquest_wheel_v1';
const WHEEL_GAME_STORAGE_KEY = 'idiomquest_save_v1';
const WHEEL_MAX_AD_SPINS_PER_DAY = 2;
const WHEEL_SLICE_COUNT = 8;
const WHEEL_SLICE_ARC_DEG = 360 / WHEEL_SLICE_COUNT; // 45 degrees per slice
const WHEEL_SPIN_DURATION_SEC = 4.6; // T: spin duration in seconds
const WHEEL_FULL_ROTATIONS = 7; // Guaranteed full turns before landing

/*
 * 8 equal 45° sections ordered clockwise starting from Top-Center (0° / 12 o'clock).
 * Probabilities sum to exactly 100.0%:
 * [0, 20)   -> 50 Coins  (20%)
 * [20, 35)  -> 1 Hint    (15%)
 * [35, 60)  -> 10 Coins  (25%)
 * [60, 65)  -> Free Spin (5%)
 * [65, 80)  -> 100 Coins (15%)
 * [80, 90)  -> No Reward (10%)
 * [90, 95)  -> 1 Reveal  (5%)
 * [95, 100) -> 200 Coins (5%)
 */
const WHEEL_PRIZES = [
    {
        id: 'coins-50',
        section: 1,
        centerAngleDeg: 0,
        label: '50',
        displayName: '50 Coins',
        type: 'coins',
        amount: 50,
        probability: 20,
        rangeMin: 0,
        rangeMax: 20,
        sliceFill: '#ffe619',
        sliceStroke: '#d4a600',
        iconKind: 'image',
        iconSrc: './assets/coin.webp',
        isTextLabel: false
    },
    {
        id: 'hint-1',
        section: 2,
        centerAngleDeg: 45,
        label: '1',
        displayName: '1 Hint',
        type: 'hints',
        amount: 1,
        probability: 15,
        rangeMin: 20,
        rangeMax: 35,
        sliceFill: '#1893f8',
        sliceStroke: '#0d63b8',
        iconKind: 'image',
        iconSrc: './assets/hint.webp',
        isTextLabel: false
    },
    {
        id: 'coins-10',
        section: 3,
        centerAngleDeg: 90,
        label: '10',
        displayName: '10 Coins',
        type: 'coins',
        amount: 10,
        probability: 25,
        rangeMin: 35,
        rangeMax: 60,
        sliceFill: '#68d615',
        sliceStroke: '#3d9908',
        iconKind: 'image',
        iconSrc: './assets/coin.webp',
        isTextLabel: false
    },
    {
        id: 'free-spin',
        section: 4,
        centerAngleDeg: 135,
        label: 'Free Spin',
        displayName: 'Free Spin',
        type: 'freespin',
        amount: 1,
        probability: 5,
        rangeMin: 60,
        rangeMax: 65,
        sliceFill: '#9b4dff',
        sliceStroke: '#6624c7',
        iconKind: 'svg-refresh',
        iconSrc: '',
        isTextLabel: true
    },
    {
        id: 'coins-100',
        section: 5,
        centerAngleDeg: 180,
        label: '100',
        displayName: '100 Coins',
        type: 'coins',
        amount: 100,
        probability: 15,
        rangeMin: 65,
        rangeMax: 80,
        sliceFill: '#17e2ff',
        sliceStroke: '#089ec2',
        iconKind: 'image',
        iconSrc: './assets/coin.webp',
        isTextLabel: false
    },
    {
        id: 'no-reward',
        section: 6,
        centerAngleDeg: 225,
        label: 'No Reward',
        displayName: 'No Reward',
        type: 'none',
        amount: 0,
        probability: 10,
        rangeMin: 80,
        rangeMax: 90,
        sliceFill: '#f23228',
        sliceStroke: '#b31710',
        iconKind: 'svg-cross',
        iconSrc: '',
        isTextLabel: true
    },
    {
        id: 'reveal-1',
        section: 7,
        centerAngleDeg: 270,
        label: '1',
        displayName: '1 Reveal',
        type: 'reveals',
        amount: 1,
        probability: 5,
        rangeMin: 90,
        rangeMax: 95,
        sliceFill: '#b07aff',
        sliceStroke: '#7842c9',
        iconKind: 'image',
        iconSrc: './assets/reveals.webp',
        isTextLabel: false
    },
    {
        id: 'coins-200',
        section: 8,
        centerAngleDeg: 315,
        label: '200',
        displayName: '200 Coins',
        type: 'coins',
        amount: 200,
        probability: 5,
        rangeMin: 95,
        rangeMax: 100,
        sliceFill: '#14cbb8',
        sliceStroke: '#098c7e',
        iconKind: 'image',
        iconSrc: './assets/coin.webp',
        isTextLabel: false
    }
];

let wheelExternalHooks = null;
let wheelCountdownTimerId = null;

const wheelRuntime = {
    isSpinning: false,
    currentRotationDeg: 0,
    activeSpinId: 0,
    deliveredSpinId: -1,
    selectedPrizeIndex: 0,
    rafId: null
};

function getWheelLocalDateKey(dateObj = new Date()) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

function getWheelMidnightCountdownText(now = new Date()) {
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
        dateKey: getWheelLocalDateKey(),
        freeSpinUsed: false,
        adSpinsUsed: 0,
        bonusFreeSpins: 0
    };
}

function loadWheelDailyState() {
    try {
        const raw = localStorage.getItem(WHEEL_STORAGE_KEY);
        if (!raw) {
            return createFreshWheelDailyState();
        }
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') {
            return createFreshWheelDailyState();
        }
        return {
            dateKey: typeof parsed.dateKey === 'string' ? parsed.dateKey : getWheelLocalDateKey(),
            freeSpinUsed: Boolean(parsed.freeSpinUsed),
            adSpinsUsed: Math.max(0, Math.min(WHEEL_MAX_AD_SPINS_PER_DAY, Number(parsed.adSpinsUsed) || 0)),
            bonusFreeSpins: Math.max(0, Number(parsed.bonusFreeSpins) || 0)
        };
    } catch (error) {
        console.error('idiomQuest Wheel: Failed to load wheel state.', error);
        return createFreshWheelDailyState();
    }
}

const wheelDailyState = loadWheelDailyState();

function saveWheelDailyState() {
    try {
        localStorage.setItem(WHEEL_STORAGE_KEY, JSON.stringify({
            dateKey: wheelDailyState.dateKey,
            freeSpinUsed: wheelDailyState.freeSpinUsed,
            adSpinsUsed: wheelDailyState.adSpinsUsed,
            bonusFreeSpins: wheelDailyState.bonusFreeSpins
        }));
    } catch (error) {
        console.error('idiomQuest Wheel: Failed to save wheel state.', error);
    }
}

function syncWheelDailyReset() {
    const todayKey = getWheelLocalDateKey();
    if (wheelDailyState.dateKey !== todayKey) {
        wheelDailyState.dateKey = todayKey;
        wheelDailyState.freeSpinUsed = false;
        wheelDailyState.adSpinsUsed = 0;
        wheelDailyState.bonusFreeSpins = 0;
        saveWheelDailyState();
    }
}

/* AUTOMATIC TEMPLATE MOUNTING FROM wheel.html */
async function mountWheelTemplateFromHtml() {
    if (document.getElementById('idiomQuestWheelLayer')) {
        return;
    }

    try {
        const response = await fetch(WHEEL_TEMPLATE_URL, { cache: 'no-store' });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const htmlText = await response.text();
        const parser = new DOMParser();
        const doc = parser.parseFromString(htmlText, 'text/html');

        const styleEl = doc.querySelector('style');
        if (styleEl && !document.getElementById('idiomQuestWheelStyles')) {
            const injectedStyle = document.createElement('style');
            injectedStyle.id = 'idiomQuestWheelStyles';
            injectedStyle.textContent = styleEl.textContent;
            document.head.appendChild(injectedStyle);
        }

        const homeLayer = document.getElementById('idiomQuestHomeLayer');
        const openBtn = doc.getElementById('idiomQuestOpenWheelBtn');
        if (homeLayer && openBtn) {
            homeLayer.appendChild(document.importNode(openBtn, true));
        }

        const container = document.getElementById('idiomQuestContainer');
        const wheelLayer = doc.getElementById('idiomQuestWheelLayer');
        if (container && wheelLayer) {
            container.appendChild(document.importNode(wheelLayer, true));
        }
    } catch (error) {
        console.error('idiomQuest Wheel: Failed to load wheel.html.', error);
    }
}

/* MODULE A: INDEPENDENT WEIGHTED RANDOM SELECTION */
function selectWinningPrizeIndex() {
    const randomValue = Math.random() * 100; // Fresh independent value in [0, 100)
    for (let i = 0; i < WHEEL_PRIZES.length; i += 1) {
        const prize = WHEEL_PRIZES[i];
        if (randomValue >= prize.rangeMin && randomValue < prize.rangeMax) {
            return i;
        }
    }
    return WHEEL_PRIZES.length - 1;
}

/* MODULE B: EXACT MATHEMATICAL STOPPING ANGLE CALCULATION */
function normalizeDegrees(deg) {
    return ((deg % 360) + 360) % 360;
}

function computeTargetRotationDegrees(currentAngleDeg, prizeIndex) {
    const pointerAngleDeg = 0; // Red pointer is fixed at 12 o'clock (0 deg)
    const sectionCenterDeg = WHEEL_PRIZES[prizeIndex].centerAngleDeg;
    const desiredNormalizedDeg = normalizeDegrees(pointerAngleDeg - sectionCenterDeg);
    const currentNormalizedDeg = normalizeDegrees(currentAngleDeg);

    let forwardDeltaDeg = normalizeDegrees(desiredNormalizedDeg - currentNormalizedDeg);
    if (forwardDeltaDeg < 1) {
        forwardDeltaDeg += 360;
    }

    const totalDisplacementDeg = (WHEEL_FULL_ROTATIONS * 360) + forwardDeltaDeg;
    return {
        displacementDeg: totalDisplacementDeg,
        finalAngleDeg: currentAngleDeg + totalDisplacementDeg
    };
}

/* MODULE C: CONSTANT-DECELERATION ROTATIONAL PHYSICS */
function degToRad(deg) {
    return (deg * Math.PI) / 180;
}

function radToDeg(rad) {
    return (rad * 180) / Math.PI;
}

function startWheelPhysicsAnimation(prizeIndex, onComplete) {
    const rotorEl = document.getElementById('idiomQuestWheelRotor');
    if (!rotorEl) return;

    const theta0Rad = degToRad(wheelRuntime.currentRotationDeg);
    const { displacementDeg, finalAngleDeg } = computeTargetRotationDegrees(
        wheelRuntime.currentRotationDeg,
        prizeIndex
    );
    const deltaThetaRad = degToRad(displacementDeg);
    const durationSec = WHEEL_SPIN_DURATION_SEC;

    // Constant deceleration kinematics:
    // omega_0 = 2 * deltaTheta / T
    // alpha   = 2 * deltaTheta / T^2
    // theta(t) = theta_0 + omega_0 * t - 0.5 * alpha * t^2
    const omega0 = (2 * deltaThetaRad) / durationSec;
    const alpha = (2 * deltaThetaRad) / (durationSec * durationSec);

    const startTimestamp = performance.now();

    function stepFrame(nowTimestamp) {
        const elapsedSec = Math.min((nowTimestamp - startTimestamp) / 1000, durationSec);
        const thetaRad = theta0Rad + (omega0 * elapsedSec) - (0.5 * alpha * elapsedSec * elapsedSec);
        const currentDeg = radToDeg(thetaRad);

        wheelRuntime.currentRotationDeg = currentDeg;
        rotorEl.style.transform = `rotate(${currentDeg}deg)`;

        if (elapsedSec < durationSec) {
            wheelRuntime.rafId = requestAnimationFrame(stepFrame);
        } else {
            wheelRuntime.rafId = null;
            const normalizedFinalDeg = normalizeDegrees(finalAngleDeg);
            wheelRuntime.currentRotationDeg = normalizedFinalDeg;
            rotorEl.style.transform = `rotate(${normalizedFinalDeg}deg)`;
            onComplete();
        }
    }

    wheelRuntime.rafId = requestAnimationFrame(stepFrame);
}

/* REWARD DELIVERY & STORAGE SYNC */
function creditWheelPrizeOnce(prize, spinId) {
    if (wheelRuntime.deliveredSpinId === spinId) {
        return;
    }
    wheelRuntime.deliveredSpinId = spinId;

    if (prize.type === 'freespin') {
        wheelDailyState.bonusFreeSpins += 1;
        saveWheelDailyState();
        return;
    }

    if (prize.type === 'none' || prize.amount <= 0) {
        return;
    }

    if (wheelExternalHooks && typeof wheelExternalHooks.grantPrize === 'function') {
        wheelExternalHooks.grantPrize(prize.type, prize.amount);
        return;
    }

    try {
        const raw = localStorage.getItem(WHEEL_GAME_STORAGE_KEY);
        const saved = raw ? JSON.parse(raw) : {};
        if (prize.type === 'coins') {
            saved.coins = (typeof saved.coins === 'number' ? saved.coins : 1200) + prize.amount;
        } else if (prize.type === 'hints') {
            saved.hints = (typeof saved.hints === 'number' ? saved.hints : 0) + prize.amount;
        } else if (prize.type === 'reveals') {
            saved.reveals = (typeof saved.reveals === 'number' ? saved.reveals : 0) + prize.amount;
        }
        localStorage.setItem(WHEEL_GAME_STORAGE_KEY, JSON.stringify(saved));

        if (typeof saved.coins === 'number') {
            document.querySelectorAll('.idiomquest-coin-value').forEach((el) => {
                el.textContent = String(saved.coins);
            });
        }
    } catch (error) {
        console.error('idiomQuest Wheel: Failed to credit prize to storage.', error);
    }
}

/* SVG WHEEL SLICE & ICON BUILDER (PURE DOM, ZERO HTML STRINGS) */
function createSvgElement(tagName, attributes) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tagName);
    Object.entries(attributes).forEach(([key, value]) => {
        el.setAttribute(key, String(value));
    });
    return el;
}

function createRefreshVectorIcon() {
    const svg = createSvgElement('svg', { viewBox: '0 0 36 36', 'aria-hidden': 'true' });
    const pathTop = createSvgElement('path', {
        d: 'M9 17a9 9 0 0 1 15.4-6.3L27 13.3V7.5h-2.8v2.2A11.5 11.5 0 0 0 6.5 17H9Z',
        fill: '#ffffff',
        stroke: '#102542',
        'stroke-width': '1.6',
        'stroke-linejoin': 'round'
    });
    const pathBottom = createSvgElement('path', {
        d: 'M27 19a9 9 0 0 1-15.4 6.3L9 22.7v5.8h2.8v-2.2A11.5 11.5 0 0 0 29.5 19H27Z',
        fill: '#d9f2ff',
        stroke: '#102542',
        'stroke-width': '1.6',
        'stroke-linejoin': 'round'
    });
    svg.appendChild(pathTop);
    svg.appendChild(pathBottom);
    return svg;
}

function createCrossVectorIcon() {
    const svg = createSvgElement('svg', { viewBox: '0 0 36 36', 'aria-hidden': 'true' });
    const crossPath = createSvgElement('path', {
        d: 'M10.5 7.5 18 15l7.5-7.5 3 3L21 18l7.5 7.5-3 3L18 21l-7.5 7.5-3-3L15 18 7.5 10.5l3-3Z',
        fill: '#ffffff',
        stroke: '#102542',
        'stroke-width': '1.8',
        'stroke-linejoin': 'round'
    });
    svg.appendChild(crossPath);
    return svg;
}

function renderWheelSlicesAndPrizes() {
    const svgEl = document.getElementById('idiomQuestWheelSvg');
    const slicesLayerEl = document.getElementById('idiomQuestWheelSlicesLayer');
    if (!svgEl || !slicesLayerEl) return;

    while (svgEl.firstChild) {
        svgEl.removeChild(svgEl.firstChild);
    }
    while (slicesLayerEl.firstChild) {
        slicesLayerEl.removeChild(slicesLayerEl.firstChild);
    }

    const cx = 200;
    const cy = 200;
    const radius = 198;

    WHEEL_PRIZES.forEach((prize) => {
        const startDeg = prize.centerAngleDeg - (WHEEL_SLICE_ARC_DEG / 2);
        const endDeg = prize.centerAngleDeg + (WHEEL_SLICE_ARC_DEG / 2);
        const startRad = degToRad(startDeg - 90);
        const endRad = degToRad(endDeg - 90);

        const x1 = cx + (radius * Math.cos(startRad));
        const y1 = cy + (radius * Math.sin(startRad));
        const x2 = cx + (radius * Math.cos(endRad));
        const y2 = cy + (radius * Math.sin(endRad));

        const pathData = `M ${cx} ${cy} L ${x1.toFixed(3)} ${y1.toFixed(3)} A ${radius} ${radius} 0 0 1 ${x2.toFixed(3)} ${y2.toFixed(3)} Z`;

        const wedge = createSvgElement('path', {
            d: pathData,
            fill: prize.sliceFill,
            stroke: '#132a4a',
            'stroke-width': '3',
            'stroke-linejoin': 'round'
        });
        svgEl.appendChild(wedge);

        const itemWrap = document.createElement('div');
        itemWrap.className = 'idiomquest-wheel-slice-item';
        itemWrap.style.transform = `rotate(${prize.centerAngleDeg}deg)`;

        const iconWrap = document.createElement('div');
        iconWrap.className = 'idiomquest-wheel-slice-icon';

        if (prize.iconKind === 'image') {
            const img = document.createElement('img');
            img.src = prize.iconSrc;
            img.alt = prize.displayName;
            iconWrap.appendChild(img);
        } else if (prize.iconKind === 'svg-refresh') {
            iconWrap.appendChild(createRefreshVectorIcon());
        } else {
            iconWrap.appendChild(createCrossVectorIcon());
        }

        const labelEl = document.createElement('div');
        labelEl.className = prize.isTextLabel
            ? 'idiomquest-wheel-slice-label idiomquest-wheel-slice-label--text'
            : 'idiomquest-wheel-slice-label';
        labelEl.textContent = prize.label;

        itemWrap.appendChild(iconWrap);
        itemWrap.appendChild(labelEl);
        slicesLayerEl.appendChild(itemWrap);
    });
}

/* DAILY LOOP UI STATE & BUTTON CONTROLS */
function getWheelAvailabilityInfo() {
    syncWheelDailyReset();

    const adSpinsRemaining = Math.max(0, WHEEL_MAX_AD_SPINS_PER_DAY - wheelDailyState.adSpinsUsed);
    const hasBonusSpin = wheelDailyState.bonusFreeSpins > 0;
    const hasDailyFreeSpin = !wheelDailyState.freeSpinUsed;
    const totalSpinsLeft = (hasDailyFreeSpin ? 1 : 0) + adSpinsRemaining + wheelDailyState.bonusFreeSpins;

    return {
        hasBonusSpin,
        hasDailyFreeSpin,
        adSpinsRemaining,
        totalSpinsLeft
    };
}

function updateWheelUiControls() {
    const info = getWheelAvailabilityInfo();

    const badgeEl = document.getElementById('idiomQuestWheelBadge');
    if (badgeEl) {
        if (info.totalSpinsLeft > 0) {
            badgeEl.textContent = String(info.totalSpinsLeft);
            badgeEl.classList.remove('is-hidden');
        } else {
            badgeEl.classList.add('is-hidden');
        }
    }

    const spinBtn = document.getElementById('idiomQuestWheelSpinBtn');
    const spinMainEl = document.getElementById('idiomQuestWheelSpinMain');
    const spinSubEl = document.getElementById('idiomQuestWheelSpinSub');
    if (!spinBtn || !spinMainEl || !spinSubEl) return;

    if (wheelRuntime.isSpinning) {
        spinBtn.disabled = true;
        spinMainEl.textContent = 'SPINNING...';
        spinSubEl.classList.add('is-hidden');
        return;
    }

    if (info.hasBonusSpin) {
        spinBtn.disabled = false;
        spinMainEl.textContent = 'SPIN (FREE)';
        spinSubEl.textContent = 'Bonus Free Spin!';
        spinSubEl.classList.remove('is-hidden');
    } else if (info.hasDailyFreeSpin) {
        spinBtn.disabled = false;
        spinMainEl.textContent = 'SPIN (FREE)';
        spinSubEl.classList.add('is-hidden');
    } else if (info.adSpinsRemaining > 0) {
        spinBtn.disabled = false;
        spinMainEl.textContent = 'WATCH AD TO SPIN';
        spinSubEl.textContent = `${info.adSpinsRemaining} left today`;
        spinSubEl.classList.remove('is-hidden');
    } else {
        spinBtn.disabled = true;
        spinMainEl.textContent = `Next: ${getWheelMidnightCountdownText()}`;
        spinSubEl.textContent = 'Resets at midnight';
        spinSubEl.classList.remove('is-hidden');
    }
}

function handleSpinButtonClick() {
    if (wheelRuntime.isSpinning) return;

    const info = getWheelAvailabilityInfo();
    const resultPill = document.getElementById('idiomQuestWheelResultPill');

    if (info.hasBonusSpin) {
        wheelDailyState.bonusFreeSpins = Math.max(0, wheelDailyState.bonusFreeSpins - 1);
        saveWheelDailyState();
    } else if (info.hasDailyFreeSpin) {
        wheelDailyState.freeSpinUsed = true;
        saveWheelDailyState();
    } else if (info.adSpinsRemaining > 0) {
        wheelDailyState.adSpinsUsed += 1;
        saveWheelDailyState();
    } else {
        updateWheelUiControls();
        return;
    }

    // 1. Select winning prize BEFORE spinning animation starts
    const winningIndex = selectWinningPrizeIndex();
    const winningPrize = WHEEL_PRIZES[winningIndex];
    const currentSpinId = wheelRuntime.activeSpinId + 1;

    wheelRuntime.activeSpinId = currentSpinId;
    wheelRuntime.selectedPrizeIndex = winningIndex;
    wheelRuntime.isSpinning = true;

    if (resultPill) {
        resultPill.textContent = 'Good luck...';
    }
    updateWheelUiControls();

    // 2. Run rotational physics to stop at exact winning section
    startWheelPhysicsAnimation(winningIndex, () => {
        wheelRuntime.isSpinning = false;
        creditWheelPrizeOnce(winningPrize, currentSpinId);

        if (resultPill) {
            if (winningPrize.type === 'none') {
                resultPill.textContent = 'No Reward — Try again!';
            } else if (winningPrize.type === 'freespin') {
                resultPill.textContent = 'Bonus Free Spin Won!';
            } else {
                resultPill.textContent = `You won ${winningPrize.displayName}!`;
            }
        }

        updateWheelUiControls();
    });
}

/* SCREEN NAVIGATION & TIMERS */
function startWheelCountdownTimer() {
    stopWheelCountdownTimer();
    wheelCountdownTimerId = setInterval(() => {
        const wheelLayer = document.getElementById('idiomQuestWheelLayer');
        if (!wheelLayer || !wheelLayer.classList.contains('is-active')) {
            stopWheelCountdownTimer();
            return;
        }
        updateWheelUiControls();
    }, 15000);
}

function stopWheelCountdownTimer() {
    if (wheelCountdownTimerId) {
        clearInterval(wheelCountdownTimerId);
        wheelCountdownTimerId = null;
    }
}

export function openIdiomQuestWheelScreen() {
    if (wheelExternalHooks && typeof wheelExternalHooks.prepareOpen === 'function') {
        wheelExternalHooks.prepareOpen();
    }

    const wheelLayer = document.getElementById('idiomQuestWheelLayer');
    const resultPill = document.getElementById('idiomQuestWheelResultPill');

    syncWheelDailyReset();
    if (resultPill && !wheelRuntime.isSpinning) {
        resultPill.textContent = 'Tap SPIN for your daily prize!';
    }
    updateWheelUiControls();

    if (wheelLayer) {
        wheelLayer.classList.add('is-active');
        wheelLayer.setAttribute('aria-hidden', 'false');
    }
    startWheelCountdownTimer();
}

export function closeIdiomQuestWheelScreen() {
    if (wheelRuntime.isSpinning) return;

    stopWheelCountdownTimer();
    const wheelLayer = document.getElementById('idiomQuestWheelLayer');
    if (wheelLayer) {
        wheelLayer.classList.remove('is-active');
        wheelLayer.setAttribute('aria-hidden', 'true');
    }

    if (wheelExternalHooks && typeof wheelExternalHooks.onClose === 'function') {
        wheelExternalHooks.onClose();
    }
}

export function resetIdiomQuestWheelState() {
    if (wheelRuntime.rafId) {
        cancelAnimationFrame(wheelRuntime.rafId);
        wheelRuntime.rafId = null;
    }
    stopWheelCountdownTimer();

    wheelRuntime.isSpinning = false;
    wheelRuntime.currentRotationDeg = 0;
    wheelRuntime.activeSpinId = 0;
    wheelRuntime.deliveredSpinId = -1;

    try {
        localStorage.removeItem(WHEEL_STORAGE_KEY);
    } catch (error) {
        console.error('idiomQuest Wheel: Failed to clear wheel storage.', error);
    }

    const fresh = createFreshWheelDailyState();
    wheelDailyState.dateKey = fresh.dateKey;
    wheelDailyState.freeSpinUsed = fresh.freeSpinUsed;
    wheelDailyState.adSpinsUsed = fresh.adSpinsUsed;
    wheelDailyState.bonusFreeSpins = fresh.bonusFreeSpins;

    const rotorEl = document.getElementById('idiomQuestWheelRotor');
    if (rotorEl) {
        rotorEl.style.transform = 'rotate(0deg)';
    }

    updateWheelUiControls();
}

export async function initIdiomQuestWheel(hooks = null) {
    wheelExternalHooks = hooks;

    await mountWheelTemplateFromHtml();

    renderWheelSlicesAndPrizes();
    syncWheelDailyReset();
    updateWheelUiControls();

    const openBtn = document.getElementById('idiomQuestOpenWheelBtn');
    const closeBtn = document.getElementById('idiomQuestCloseWheelBtn');
    const spinBtn = document.getElementById('idiomQuestWheelSpinBtn');

    if (openBtn) {
        openBtn.addEventListener('click', openIdiomQuestWheelScreen);
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', closeIdiomQuestWheelScreen);
    }

    if (spinBtn) {
        spinBtn.addEventListener('click', handleSpinButtonClick);
    }
}
