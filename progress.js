/* progress.js — Self-contained Progress screen module for idiomQuest */

const PROGRESS_STYLE_ID = 'idiomQuestProgressStyles';
const PROGRESS_LAYER_ID = 'idiomQuestProgressLayer';

export const idiomQuestCategories = [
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

let progressConfig = {
    getState: () => ({ completedLevels: [], currentLevelId: 1 }),
    getStrictCurrentLevelId: () => 1,
    getLevelById: () => null,
    onSelectLevel: () => {},
    onClose: () => {}
};

function injectProgressStyles() {
    if (document.getElementById(PROGRESS_STYLE_ID)) return;

    const styleEl = document.createElement('style');
    styleEl.id = PROGRESS_STYLE_ID;
    styleEl.textContent = `
        /* PROGRESS SCREEN */
        .idiomquest-progress-layer {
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

        .idiomquest-progress-layer.is-active {
            opacity: 1;
            pointer-events: auto;
        }

        .idiomquest-progress-top-row {
            width: 100%;
            max-width: 460px;
            display: flex;
            align-items: center;
            justify-content: flex-end;
            flex-shrink: 0;
            z-index: 2;
        }

        .idiomquest-progress-heading {
            color: #0751a4;
            font-size: clamp(1.6rem, 4.6vw, 2.2rem);
            font-weight: 900;
            letter-spacing: 0.08em;
            line-height: 1.1;
            margin-top: 2px;
            margin-bottom: 14px;
            flex-shrink: 0;
            text-shadow:
                0 2px 2px rgba(255, 255, 255, 0.78),
                0 4px 8px rgba(32, 91, 154, 0.14);
        }

        .idiomquest-progress-scroll {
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

        .idiomquest-progress-scroll::-webkit-scrollbar {
            display: none;
        }

        .idiomquest-category-card {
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
            flex-direction: column;
            gap: 12px;
            flex-shrink: 0;
        }

        .idiomquest-category-card::after {
            content: "";
            position: absolute;
            inset: 4px;
            border: 1px solid rgba(255, 255, 255, 0.82);
            border-radius: 22px;
            pointer-events: none;
        }

        .idiomquest-category-header {
            position: relative;
            z-index: 1;
            width: 100%;
            display: flex;
            align-items: center;
            gap: 12px;
            background: transparent;
            border: none;
            text-align: left;
            cursor: pointer;
            transition: transform 0.12s ease;
        }

        .idiomquest-category-header:active {
            transform: scale(0.985);
        }

        .idiomquest-category-icon-wrap {
            position: relative;
            width: 46px;
            height: 46px;
            border-radius: 14px;
            background: radial-gradient(circle at 35% 25%, rgba(255, 255, 255, 0.98), rgba(204, 232, 255, 0.88));
            border: 1.5px solid rgba(120, 201, 245, 0.85);
            box-shadow: inset 0 1px 3px rgba(255, 255, 255, 0.9);
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            overflow: hidden;
        }

        .idiomquest-category-icon-wrap img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
        }

        .idiomquest-category-icon-wrap svg {
            width: 24px;
            height: 24px;
            fill: #0753a5;
        }

        .idiomquest-category-divider {
            width: 2px;
            height: 38px;
            background: linear-gradient(180deg, rgba(7, 83, 165, 0.15) 0%, rgba(7, 83, 165, 0.65) 50%, rgba(7, 83, 165, 0.15) 100%);
            border-radius: 999px;
            flex-shrink: 0;
        }

        .idiomquest-category-meta {
            flex: 1;
            min-width: 0;
        }

        .idiomquest-category-title {
            color: #0750a0;
            font-size: clamp(1rem, 2.7vw, 1.18rem);
            font-weight: 900;
            line-height: 1.18;
            letter-spacing: 0.01em;
        }

        .idiomquest-category-levels {
            color: #168bea;
            font-size: clamp(0.84rem, 2.2vw, 0.96rem);
            font-weight: 800;
            line-height: 1.25;
            margin-top: 2px;
        }

        .idiomquest-category-status {
            width: 34px;
            height: 34px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.8);
            border: 1.5px solid rgba(120, 201, 245, 0.85);
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
        }

        .idiomquest-category-status.is-arrow-badge {
            background: #a9d6fa;
            border-color: #ffffff;
            box-shadow: 0 2px 6px rgba(14, 75, 132, 0.16);
        }

        .idiomquest-category-status svg {
            width: 17px;
            height: 17px;
            fill: #0753a5;
            stroke: #0753a5;
        }

        .idiomquest-category-status.is-arrow-badge svg {
            fill: none;
            stroke: #ffffff;
            stroke-width: 3.2;
            stroke-linecap: round;
            stroke-linejoin: round;
        }

        .idiomquest-category-slots {
            position: relative;
            z-index: 1;
            display: none;
            grid-auto-flow: column;
            grid-auto-columns: calc((100% - 32px) / 5);
            gap: 8px;
            overflow-x: auto;
            overflow-y: hidden;
            touch-action: pan-x;
            -webkit-overflow-scrolling: touch;
            padding-top: 2px;
            padding-bottom: 4px;
            scrollbar-width: none;
            -ms-overflow-style: none;
        }

        .idiomquest-category-slots::-webkit-scrollbar {
            display: none;
        }

        .idiomquest-category-card.is-expanded .idiomquest-category-slots {
            display: grid;
        }

        .idiomquest-level-slot {
            position: relative;
            aspect-ratio: 1 / 1.08;
            border-radius: 14px;
            border: 2px solid #8ad2fa;
            background: linear-gradient(160deg, #67c7ff 0%, #1c8ceb 55%, #0a63c4 100%);
            box-shadow:
                0 4px 9px rgba(11, 66, 125, 0.22),
                inset 0 2px 4px rgba(255, 255, 255, 0.65);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 3px;
            color: #ffffff;
            font-weight: 900;
            cursor: not-allowed;
            overflow: hidden;
            transition: transform 0.12s ease;
        }

        .idiomquest-level-slot.is-unlocked {
            background: linear-gradient(160deg, #ffe582 0%, #f5b418 65%, #c77600 100%);
            border-color: #fff7c7;
            color: #073b78;
            cursor: pointer;
        }

        .idiomquest-level-slot.is-unlocked:active {
            transform: scale(0.93);
        }

        .idiomquest-level-slot.is-completed {
            background: linear-gradient(160deg, #8ee59c 0%, #24a854 65%, #0d6e34 100%);
            border-color: #d9ffe0;
            color: #ffffff;
            cursor: default;
        }

        .idiomquest-level-slot.has-photo {
            color: #ffffff;
            text-shadow: 0 1px 3px rgba(0, 0, 0, 0.72);
        }

        .idiomquest-level-slot.has-photo.is-unlocked {
            color: #fff7c7;
        }

        .idiomquest-level-slot-img {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
            z-index: 0;
            transition: filter 0.2s ease, transform 0.2s ease;
        }

        .idiomquest-level-slot.is-locked .idiomquest-level-slot-img {
            filter: blur(4px) saturate(0.75);
            transform: scale(1.14);
        }

        .idiomquest-level-slot-scrim {
            position: absolute;
            inset: 0;
            background: linear-gradient(180deg, rgba(6, 36, 74, 0.22) 0%, rgba(6, 36, 74, 0.56) 100%);
            z-index: 1;
            pointer-events: none;
        }

        .idiomquest-level-slot.is-locked .idiomquest-level-slot-scrim {
            background: linear-gradient(180deg, rgba(12, 34, 62, 0.34) 0%, rgba(12, 34, 62, 0.64) 100%);
        }

        .idiomquest-level-slot svg,
        .idiomquest-level-slot span {
            position: relative;
            z-index: 2;
        }

        .idiomquest-level-slot svg {
            width: 17px;
            height: 17px;
            fill: currentColor;
            filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.55));
        }

        .idiomquest-level-slot span {
            font-size: 0.72rem;
            line-height: 1;
        }

        @media (max-width: 360px) {
            .idiomquest-progress-top-row {
                padding-left: 0;
                padding-right: 0;
            }
        }
    `;
    document.head.appendChild(styleEl);
}

function ensureProgressMarkup() {
    if (document.getElementById(PROGRESS_LAYER_ID)) return;

    const container = document.getElementById('idiomQuestContainer') || document.body;
    const layerEl = document.createElement('div');
    layerEl.className = 'idiomquest-progress-layer';
    layerEl.id = PROGRESS_LAYER_ID;
    layerEl.innerHTML = `
        <div class="idiomquest-progress-top-row">
            <button type="button" class="idiomquest-close-btn" id="idiomQuestCloseProgressBtn" aria-label="Close Progress">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <line x1="6" y1="6" x2="18" y2="18"/>
                    <line x1="18" y1="6" x2="6" y2="18"/>
                </svg>
            </button>
        </div>

        <div class="idiomquest-progress-heading">PROGRESS</div>

        <div class="idiomquest-progress-scroll" id="idiomQuestProgressList"></div>
    `;
    container.appendChild(layerEl);

    const closeBtn = layerEl.querySelector('#idiomQuestCloseProgressBtn');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            if (typeof progressConfig.onClose === 'function') {
                progressConfig.onClose();
            }
        });
    }
}

/* ICON & IMAGE HELPERS */
function getCategoryIconSvg(iconType) {
    switch (iconType) {
        case 'paw':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6.5" cy="8.5" r="2.1"/><circle cx="10.5" cy="6" r="2.2"/><circle cx="14.5" cy="6.5" r="2.1"/><circle cx="17.8" cy="9.5" r="2"/><path d="M12 11.2c-3.1 0-5.6 2.1-5.6 4.7 0 1.8 1.5 2.8 3.2 2.5.8-.2 1.6-.5 2.4-.5s1.6.3 2.4.5c1.7.3 3.2-.7 3.2-2.5 0-2.6-2.5-4.7-5.6-4.7Z"/></svg>';
        case 'food':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3v7h2V3h1.5v7H12V3h1.5v8.5c0 1.4-.9 2.5-2.2 2.8V21H8.7v-6.7c-1.3-.3-2.2-1.4-2.2-2.8V3H7Zm9.5 0c1.9 0 3.5 1.8 3.5 4.5v6.5h-2V21h-2.5V3h1Z"/></svg>';
        case 'heart':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5 4.6 13.2a4.8 4.8 0 0 1 6.8-6.8l.6.6.6-.6a4.8 4.8 0 0 1 6.8 6.8L12 20.5Z"/></svg>';
        case 'tree':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8a5.2 5.2 0 0 0-5.1 4.2A4.4 4.4 0 0 0 7.5 15.6H11v5.6h2v-5.6h3.5a4.4 4.4 0 0 0 .6-8.6A5.2 5.2 0 0 0 12 2.8Z"/></svg>';
        case 'coins':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="9" cy="7.5" rx="5" ry="2.5"/><path d="M4 7.5v3c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-3c0 1.4-2.2 2.5-5 2.5s-5-1.1-5-2.5Zm0 4.5v3c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-3c0 1.4-2.2 2.5-5 2.5s-5-1.1-5-2.5Zm10.5 1.5c2.5 0 5.5-.9 5.5-2.3v2.8c0 1.4-2.2 2.5-5 2.5h-.5v-3Zm0 4.2c2.5 0 5.5-.9 5.5-2.3v2.8c0 1.4-2.2 2.5-5 2.5h-.5v-3Z"/></svg>';
        case 'clock':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9Zm1 9.4 3.5 2.1-1 1.7L11 13.5V7h2v5.4Z"/></svg>';
        case 'trophy':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v4c0 2.8-1.9 5.1-4.6 5.8L14 17h3v2H7v-2h3l.6-3.2C7.9 13.1 6 10.8 6 8V4Zm-2 1h2v4c-1.4-.2-2.4-1.4-2.4-2.9V6A1 1 0 0 1 4 5Zm14 0h2a1 1 0 0 1 1 1v.1C21 7.6 20 8.8 18.6 9V5Z"/></svg>';
        case 'compass':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9Zm3.6 5.4-1.8 4.9-4.9 1.8 1.8-4.9 4.9-1.8Z"/></svg>';
        case 'smile':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9Zm-3.2 7a1.3 1.3 0 1 1 0 2.6A1.3 1.3 0 0 1 8.8 10Zm6.4 0a1.3 1.3 0 1 1 0 2.6A1.3 1.3 0 0 1 15.2 10ZM12 17.5a4.6 4.6 0 0 1-4-2.3h8a4.6 4.6 0 0 1-4 2.3Z"/></svg>';
        case 'chat':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-4 4v-4H6a2 2 0 0 1-2-2V5Z"/></svg>';
        case 'palette':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0 0 18h1.5a2 2 0 0 0 0-4H12a1.5 1.5 0 0 1 0-3h4.5a4.5 4.5 0 0 0 0-9H12Zm-3.5 7.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm3.5-2a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm4 1a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z"/></svg>';
        case 'puzzle':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 3a2.5 2.5 0 0 1 2.5 2.5V7h3.5A1.5 1.5 0 0 1 18 8.5V12h1.5a2.5 2.5 0 0 1 0 5H18v2.5a1.5 1.5 0 0 1-1.5 1.5H13v-1.5a2.5 2.5 0 0 0-5 0V21H5.5A1.5 1.5 0 0 1 4 19.5V16h1.5a2.5 2.5 0 0 0 0-5H4V8.5A1.5 1.5 0 0 1 5.5 7H9V5.5A2.5 2.5 0 0 1 10.5 3Z"/></svg>';
        case 'brain':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4a3.5 3.5 0 0 0-3.5 3.5c0 .4.1.8.2 1.1A3.5 3.5 0 0 0 4 12c0 1.2.6 2.3 1.5 2.9-.1.4-.2.8-.2 1.2A3.5 3.5 0 0 0 8.8 19.6c.4.3.9.4 1.4.4H11V4H9Zm4 0v16h.8c.5 0 1-.1 1.4-.4a3.5 3.5 0 0 0 3.5-3.5c0-.4-.1-.8-.2-1.2.9-.6 1.5-1.7 1.5-2.9 0-1.3-.7-2.5-1.7-3.4.1-.3.2-.7.2-1.1A3.5 3.5 0 0 0 15 4h-2Z"/></svg>';
        case 'home':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2 3.5 11H6v9h5v-5h2v5h5v-9h2.5L12 3.2Z"/></svg>';
        case 'shield':
        default:
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8 4.8 6v5.7c0 4.8 3.1 9.1 7.2 10.5 4.1-1.4 7.2-5.7 7.2-10.5V6L12 2.8Z"/></svg>';
    }
}

function renderCategoryIconContent(category) {
    const fallbackSvg = getCategoryIconSvg(category.iconType);
    if (!category.imageSrc) {
        return fallbackSvg;
    }
    return `<img src="${category.imageSrc}" alt="${category.title}" loading="lazy">`;
}

function attachCategoryImageFallbacks(container, category) {
    if (!category.imageSrc) return;
    const imgEl = container.querySelector('.idiomquest-category-icon-wrap img');
    if (!imgEl) return;

    imgEl.addEventListener('error', () => {
        const wrapEl = imgEl.parentElement;
        if (wrapEl) {
            wrapEl.innerHTML = getCategoryIconSvg(category.iconType);
        }
    }, { once: true });
}

function getLockIconSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 10h-1V7a4 4 0 0 0-8 0v3H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2Zm-6.8-3a1.8 1.8 0 0 1 3.6 0v3h-3.6V7Zm2.7 9.4v1.8h-1.8v-1.8a1.4 1.4 0 1 1 1.8 0Z"/></svg>';
}

function getArrowChevronSvg(expanded) {
    const points = expanded ? '6 14 12 9 18 14' : '6 10 12 15 18 10';
    return `<svg viewBox="0 0 24 24" fill="none" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="${points}"/></svg>`;
}

function getLevelImageSrc(levelNum) {
    const fromJson = progressConfig.getLevelById(levelNum);
    if (fromJson && fromJson.image) {
        return fromJson.image;
    }
    if (levelNum >= 1 && levelNum <= 50) {
        return `./assets/level-${levelNum}.webp`;
    }
    return null;
}

function isCategoryUnlocked(category, completedLevels) {
    if (category.startLevel === 1) return true;
    const prevCategoryStart = category.startLevel - 25;
    if (prevCategoryStart < 1) return true;
    for (let lvl = prevCategoryStart; lvl < category.startLevel; lvl += 1) {
        if (!completedLevels.includes(lvl)) {
            return false;
        }
    }
    return true;
}

function isLevelPlayableNow(category, levelNum, completedLevels, strictCurrentLevelId) {
    if (!isCategoryUnlocked(category, completedLevels)) return false;
    if (completedLevels.includes(levelNum)) return false;
    return levelNum === strictCurrentLevelId;
}

/* PUBLIC API */
export function getCategoryIdForLevelId(levelId) {
    const numId = Math.max(1, Number(levelId) || 1);
    for (let i = idiomQuestCategories.length - 1; i >= 0; i -= 1) {
        if (numId >= idiomQuestCategories[i].startLevel) {
            return idiomQuestCategories[i].id;
        }
    }
    return idiomQuestCategories[0].id;
}

export function getCategoryMeta(categoryId) {
    const normalized = String(categoryId || '').toLowerCase();
    return idiomQuestCategories.find((c) => c.id === normalized) || null;
}

export function renderProgressList() {
    const listEl = document.getElementById('idiomQuestProgressList');
    if (!listEl) return;

    const state = progressConfig.getState() || {};
    const completedLevels = Array.isArray(state.completedLevels) ? state.completedLevels : [];
    const strictCurrentLevelId = progressConfig.getStrictCurrentLevelId();

    listEl.innerHTML = '';

    idiomQuestCategories.forEach((category) => {
        const unlocked = isCategoryUnlocked(category, completedLevels);
        category.unlocked = unlocked;

        const card = document.createElement('div');
        card.className = 'idiomquest-category-card' + (category.expanded ? ' is-expanded' : '');
        card.dataset.categoryId = category.id;

        const headerBtn = document.createElement('button');
        headerBtn.type = 'button';
        headerBtn.className = 'idiomquest-category-header';
        headerBtn.setAttribute('aria-expanded', String(category.expanded));

        const statusBadgeHtml = unlocked
            ? getArrowChevronSvg(category.expanded)
            : getLockIconSvg();

        headerBtn.innerHTML = `
            <span class="idiomquest-category-icon-wrap">${renderCategoryIconContent(category)}</span>
            <span class="idiomquest-category-divider" aria-hidden="true"></span>
            <span class="idiomquest-category-meta">
                <div class="idiomquest-category-title">${category.title}</div>
                <div class="idiomquest-category-levels">${category.levelsLabel}</div>
            </span>
            <span class="idiomquest-category-status${unlocked ? ' is-arrow-badge' : ''}" aria-hidden="true">${statusBadgeHtml}</span>
        `;

        attachCategoryImageFallbacks(headerBtn, category);

        headerBtn.addEventListener('click', () => {
            category.expanded = !category.expanded;
            renderProgressList();
        });

        const slotsGrid = document.createElement('div');
        slotsGrid.className = 'idiomquest-category-slots';

        for (let i = 0; i < 25; i += 1) {
            const levelNum = category.startLevel + i;
            const slotBtn = document.createElement('button');
            slotBtn.type = 'button';
            const isCompleted = completedLevels.includes(levelNum);
            const isCurrentPlayable = !isCompleted && isLevelPlayableNow(category, levelNum, completedLevels, strictCurrentLevelId);
            const levelImgSrc = getLevelImageSrc(levelNum);

            slotBtn.disabled = !isCurrentPlayable;
            slotBtn.setAttribute('aria-disabled', String(!isCurrentPlayable));

            slotBtn.className = 'idiomquest-level-slot'
                + (isCompleted ? ' is-completed' : (isCurrentPlayable ? ' is-unlocked' : ' is-locked'))
                + (levelImgSrc ? ' has-photo' : '');

            const labelText = isCompleted
                ? String(levelNum)
                : (isCurrentPlayable && levelNum === 1 ? 'START' : String(levelNum));

            const lockOverlay = (isCompleted || isCurrentPlayable) ? '' : getLockIconSvg();
            const photoMarkup = levelImgSrc
                ? `<img src="${levelImgSrc}" alt="Level ${levelNum}" class="idiomquest-level-slot-img" loading="lazy"><span class="idiomquest-level-slot-scrim" aria-hidden="true"></span>`
                : '';

            slotBtn.innerHTML = `${photoMarkup}${lockOverlay}<span>${labelText}</span>`;

            if (levelImgSrc) {
                const imgEl = slotBtn.querySelector('.idiomquest-level-slot-img');
                if (imgEl) {
                    imgEl.addEventListener('error', () => {
                        slotBtn.classList.remove('has-photo');
                        imgEl.remove();
                        const scrimEl = slotBtn.querySelector('.idiomquest-level-slot-scrim');
                        if (scrimEl) scrimEl.remove();
                    }, { once: true });
                }
            }

            if (isCurrentPlayable) {
                slotBtn.addEventListener('click', () => {
                    if (typeof progressConfig.onSelectLevel === 'function') {
                        progressConfig.onSelectLevel(levelNum);
                    }
                });
            }

            slotsGrid.appendChild(slotBtn);
        }

        card.appendChild(headerBtn);
        card.appendChild(slotsGrid);
        listEl.appendChild(card);
    });
}

export function initProgress(options = {}) {
    progressConfig = {
        ...progressConfig,
        ...options
    };
    injectProgressStyles();
    ensureProgressMarkup();
}

export function showProgress() {
    injectProgressStyles();
    ensureProgressMarkup();

    renderProgressList();

    const listEl = document.getElementById('idiomQuestProgressList');
    if (listEl) listEl.scrollTop = 0;

    const layerEl = document.getElementById(PROGRESS_LAYER_ID);
    if (layerEl) layerEl.classList.add('is-active');
}

export function hideProgress() {
    const layerEl = document.getElementById(PROGRESS_LAYER_ID);
    if (layerEl) layerEl.classList.remove('is-active');
}

export function resetProgressState() {
    idiomQuestCategories.forEach((category, idx) => {
        category.unlocked = idx === 0;
        category.expanded = idx === 0;
    });
    renderProgressList();
}
