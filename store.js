const STYLE_ID = 'idiomquest-store-styles';
const LAYER_ID = 'idiomQuestStoreLayer';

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

let callbacks = {
    getState: null,
    onCoinsChange: null,
    onSave: null,
    onClose: null
};

let isInitialized = false;

function injectStoreStyles() {
    if (document.getElementById(STYLE_ID)) return;

    const styleEl = document.createElement('style');
    styleEl.id = STYLE_ID;
    styleEl.textContent = `
        /* STORE SCREEN */
        .idiomquest-store-layer {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: max(18px, calc(env(safe-area-inset-top) + 12px)) 16px max(18px, calc(env(safe-area-inset-bottom) + 12px));
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.45s ease-in-out;
            z-index: 6;
        }

        .idiomquest-store-layer.is-active {
            opacity: 1;
            pointer-events: auto;
        }

        .idiomquest-store-top-row {
            width: 100%;
            max-width: 460px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-shrink: 0;
            z-index: 2;
        }

        .idiomquest-store-heading {
            color: #0751a4;
            font-size: clamp(1.6rem, 4.6vw, 2.2rem);
            font-weight: 900;
            letter-spacing: 0.08em;
            line-height: 1.1;
            margin-top: 22px;
            margin-bottom: 8px;
            flex-shrink: 0;
            text-shadow:
                0 2px 2px rgba(255, 255, 255, 0.78),
                0 4px 8px rgba(32, 91, 154, 0.14);
        }

        .idiomquest-store-scroll {
            width: 100%;
            max-width: 440px;
            flex: 1;
            min-height: 0;
            overflow-y: auto;
            overflow-x: hidden;
            touch-action: pan-y;
            -webkit-overflow-scrolling: touch;
            display: flex;
            flex-direction: column;
            gap: 12px;
            padding: 4px 2px 24px;
            scrollbar-width: none;
            -ms-overflow-style: none;
        }

        .idiomquest-store-scroll::-webkit-scrollbar {
            display: none;
        }

        .idiomquest-store-section-label {
            color: #0751a4;
            font-size: clamp(0.92rem, 2.5vw, 1.08rem);
            font-weight: 900;
            letter-spacing: 0.08em;
            padding: 4px 6px 0;
            text-shadow:
                0 1px 2px rgba(255, 255, 255, 0.85),
                0 2px 6px rgba(32, 91, 154, 0.14);
            flex-shrink: 0;
        }

        .idiomquest-store-card {
            position: relative;
            width: 100%;
            border-radius: 26px;
            border: 2px solid #78c9f5;
            background: linear-gradient(145deg, rgba(255, 255, 255, 0.93), rgba(225, 242, 255, 0.85));
            box-shadow:
                0 6px 14px rgba(14, 75, 132, 0.17),
                inset 0 2px 5px rgba(255, 255, 255, 0.95),
                inset 0 -2px 4px rgba(100, 174, 224, 0.18);
            padding: 12px 14px;
            display: flex;
            align-items: center;
            gap: 12px;
            flex-shrink: 0;
        }

        .idiomquest-store-card::after {
            content: "";
            position: absolute;
            inset: 4px;
            border: 1px solid rgba(255, 255, 255, 0.82);
            border-radius: 22px;
            pointer-events: none;
        }

        .idiomquest-store-card--pass {
            align-items: flex-start;
            gap: 10px;
            padding: 14px 12px;
        }

        .idiomquest-store-card--pass .idiomquest-store-icon-wrap {
            width: 48px;
            height: 48px;
            border-radius: 15px;
            margin-top: 2px;
            overflow: visible;
        }

        .idiomquest-pass-calendar {
            position: relative;
            width: 36px;
            height: 36px;
            background: #ffffff;
            border: 2px solid #0753a5;
            border-radius: 7px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: flex-end;
            box-shadow: 0 2px 4px rgba(7, 83, 165, 0.18);
        }

        .idiomquest-pass-calendar-header {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 9px;
            background: #168bea;
            border-radius: 5px 5px 0 0;
        }

        .idiomquest-pass-calendar-rings {
            position: absolute;
            top: -3px;
            left: 0;
            width: 100%;
            display: flex;
            justify-content: space-around;
            padding: 0 6px;
            z-index: 1;
        }

        .idiomquest-pass-calendar-ring {
            width: 3px;
            height: 5px;
            background: #ffffff;
            border: 1px solid #0753a5;
            border-radius: 2px;
        }

        .idiomquest-pass-calendar-body {
            color: #0750a0;
            font-size: 0.92rem;
            font-weight: 900;
            line-height: 1;
            margin-bottom: 4px;
        }

        .idiomquest-pass-calendar-body--30 {
            font-size: 0.84rem;
        }

        .idiomquest-pass-calendar-body--365 {
            font-size: 0.7rem;
        }

        .idiomquest-pass-infinity {
            color: #0750a0;
            font-size: 1.55rem;
            font-weight: 900;
            line-height: 1;
        }

        .idiomquest-store-card--pass .idiomquest-store-divider {
            height: 112px;
            margin-top: 2px;
        }

        .idiomquest-store-card--pass .idiomquest-store-meta {
            gap: 5px;
        }

        .idiomquest-store-card--pass .idiomquest-store-title {
            color: #0750a0;
            font-size: clamp(1rem, 2.75vw, 1.18rem);
            font-weight: 900;
            line-height: 1.15;
        }

        .idiomquest-pass-perks {
            list-style: none;
            display: flex;
            flex-direction: column;
            gap: 3px;
        }

        .idiomquest-pass-perks li {
            color: #168bea;
            font-size: clamp(0.76rem, 2vw, 0.88rem);
            font-weight: 800;
            line-height: 1.25;
            display: flex;
            align-items: flex-start;
            gap: 5px;
        }

        .idiomquest-pass-check {
            color: #168bea;
            font-weight: 900;
            flex-shrink: 0;
        }

        .idiomquest-pass-right {
            position: relative;
            z-index: 1;
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            justify-content: space-between;
            align-self: stretch;
            gap: 8px;
            flex-shrink: 0;
        }

        .idiomquest-pass-total-block {
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            gap: 1px;
            text-align: right;
        }

        .idiomquest-pass-total-title {
            color: #0750a0;
            font-size: clamp(0.95rem, 2.6vw, 1.12rem);
            font-weight: 900;
            letter-spacing: 0.03em;
            line-height: 1.15;
        }

        .idiomquest-pass-total-line {
            color: #168bea;
            font-size: clamp(0.72rem, 1.9vw, 0.84rem);
            font-weight: 800;
            line-height: 1.22;
        }

        .idiomquest-store-icon-wrap {
            position: relative;
            z-index: 1;
            width: 64px;
            height: 64px;
            border-radius: 16px;
            background: radial-gradient(circle at 35% 25%, rgba(255, 255, 255, 0.98), rgba(204, 232, 255, 0.88));
            border: 1.5px solid rgba(120, 201, 245, 0.85);
            box-shadow: inset 0 1px 3px rgba(255, 255, 255, 0.9);
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            overflow: hidden;
        }

        .idiomquest-store-icon-wrap img {
            width: 96%;
            height: 96%;
            object-fit: contain;
            display: block;
            filter: drop-shadow(0 2px 4px rgba(102, 65, 0, 0.24));
        }

        .idiomquest-store-card[data-store-id$="-pack"] .idiomquest-store-icon-wrap img[src$=".webp"] {
            width: 118%;
            height: 118%;
        }

        .idiomquest-store-icon-wrap svg {
            width: 30px;
            height: 30px;
            fill: #0753a5;
        }

        .idiomquest-store-divider {
            position: relative;
            z-index: 1;
            width: 2px;
            height: 48px;
            background: linear-gradient(180deg, rgba(7, 83, 165, 0.15) 0%, rgba(7, 83, 165, 0.65) 50%, rgba(7, 83, 165, 0.15) 100%);
            border-radius: 999px;
            flex-shrink: 0;
        }

        .idiomquest-store-meta {
            position: relative;
            z-index: 1;
            flex: 1;
            min-width: 0;
            display: flex;
            flex-direction: column;
            gap: 2px;
        }

        .idiomquest-store-title {
            color: #0750a0;
            font-size: clamp(0.98rem, 2.65vw, 1.15rem);
            font-weight: 900;
            line-height: 1.18;
            letter-spacing: 0.01em;
        }

        .idiomquest-store-sub {
            color: #168bea;
            font-size: clamp(0.84rem, 2.2vw, 0.95rem);
            font-weight: 800;
            line-height: 1.25;
        }

        .idiomquest-store-buy-btn {
            position: relative;
            z-index: 1;
            min-width: 82px;
            padding: 8px 12px;
            border-radius: 999px;
            border: 2px solid #9ce2ff;
            background: linear-gradient(160deg, #58c4ff 0%, #168bea 22%, #0870d4 55%, #0646a5 100%);
            color: #ffffff;
            display: inline-flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 1px;
            box-shadow:
                0 5px 11px rgba(11, 66, 125, 0.25),
                0 0 6px rgba(105, 210, 255, 0.65),
                inset 0 2px 4px rgba(255, 255, 255, 0.72),
                inset 0 -3px 6px rgba(0, 34, 105, 0.30);
            cursor: pointer;
            flex-shrink: 0;
            transition: transform 0.12s ease, filter 0.12s ease;
            overflow: hidden;
        }

        .idiomquest-store-buy-btn::before {
            content: "";
            position: absolute;
            inset: 3px;
            border-radius: 999px;
            border: 1px solid rgba(255, 255, 255, 0.42);
            pointer-events: none;
        }

        .idiomquest-store-buy-btn:active {
            transform: scale(0.93);
            filter: brightness(0.96);
        }

        .idiomquest-store-buy-label {
            position: relative;
            z-index: 1;
            font-size: 0.66rem;
            font-weight: 900;
            letter-spacing: 0.08em;
            line-height: 1;
            opacity: 0.92;
        }

        .idiomquest-store-buy-price {
            position: relative;
            z-index: 1;
            font-size: clamp(0.84rem, 2.25vw, 0.98rem);
            font-weight: 900;
            line-height: 1.15;
            text-shadow: 0 1px 2px rgba(0, 35, 90, 0.22);
        }

        @media (max-width: 360px) {
            .idiomquest-store-top-row {
                padding-left: 0;
                padding-right: 0;
            }
        }
    `;
    document.head.appendChild(styleEl);
}

function buildStoreLayer() {
    let layerEl = document.getElementById(LAYER_ID);
    if (layerEl) return layerEl;

    const containerEl = document.getElementById('idiomQuestContainer') || document.body;

    layerEl = document.createElement('div');
    layerEl.id = LAYER_ID;
    layerEl.className = 'idiomquest-store-layer';
    layerEl.innerHTML = `
        <div class="idiomquest-store-top-row">
            <div class="idiomquest-coin-pill" id="idiomQuestStoreCoinPill" aria-label="Coins">
                <img src="./assets/coin.webp" alt="" class="idiomquest-coin-img" aria-hidden="true">
                <span class="idiomquest-coin-value" id="idiomQuestStoreCoinCount">1200</span>
            </div>

            <button type="button" class="idiomquest-close-btn" id="idiomQuestCloseStoreBtn" aria-label="Close Store">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <line x1="6" y1="6" x2="18" y2="18"/>
                    <line x1="18" y1="6" x2="6" y2="18"/>
                </svg>
            </button>
        </div>

        <div class="idiomquest-store-heading">STORE</div>

        <div class="idiomquest-store-scroll" id="idiomQuestStoreList"></div>
    `;

    const gameplayLayer = document.getElementById('idiomQuestGameplayLayer');
    if (gameplayLayer) {
        containerEl.insertBefore(layerEl, gameplayLayer);
    } else {
        containerEl.appendChild(layerEl);
    }

    const closeStoreBtn = layerEl.querySelector('#idiomQuestCloseStoreBtn');
    if (closeStoreBtn) {
        closeStoreBtn.addEventListener('click', () => {
            if (typeof callbacks.onClose === 'function') {
                callbacks.onClose();
            } else {
                hideStore();
            }
        });
    }

    return layerEl;
}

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
        handleStorePurchase(item);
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

function handleStorePurchase(item) {
    if (!item) return;

    const state = typeof callbacks.getState === 'function' ? callbacks.getState() : null;
    if (state && item.type === 'coin' && typeof item.coins === 'number') {
        state.coins += item.coins;
        if (typeof callbacks.onCoinsChange === 'function') {
            callbacks.onCoinsChange();
        }
        if (typeof callbacks.onSave === 'function') {
            callbacks.onSave();
        }
    }

    console.log('idiomQuest: Store item selected:', item.id, item.price);
}

function ensureInitialized() {
    if (isInitialized) return;
    injectStoreStyles();
    buildStoreLayer();
    isInitialized = true;
}

export function initStore({
    getState = null,
    onCoinsChange = null,
    onSave = null,
    onClose = null
} = {}) {
    callbacks.getState = getState;
    callbacks.onCoinsChange = onCoinsChange;
    callbacks.onSave = onSave;
    callbacks.onClose = onClose;
    ensureInitialized();
}

export function renderStoreList() {
    ensureInitialized();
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

export function showStore() {
    ensureInitialized();
    const storeLayer = document.getElementById(LAYER_ID);
    const storeList = document.getElementById('idiomQuestStoreList');

    renderStoreList();
    if (storeList) storeList.scrollTop = 0;

    if (storeLayer) {
        storeLayer.classList.add('is-active');
    }
}

export function hideStore() {
    const storeLayer = document.getElementById(LAYER_ID);
    if (storeLayer) {
        storeLayer.classList.remove('is-active');
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensureInitialized);
} else {
    ensureInitialized();
}
