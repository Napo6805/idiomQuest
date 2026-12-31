const STYLE_ID = 'idiomquest-settings-styles';
const LAYER_ID = 'idiomQuestSettingsLayer';
const MODAL_ID = 'idiomQuestDeleteModal';

let callbacks = {
    getState: null,
    onToggleMusic: null,
    onToggleSound: null,
    onLanguage: null,
    onHelp: null,
    onConfirmDeleteAccount: null,
    onFooterLink: null,
    onClose: null
};

let isInitialized = false;

function injectSettingsStyles() {
    if (document.getElementById(STYLE_ID)) return;

    const styleEl = document.createElement('style');
    styleEl.id = STYLE_ID;
    styleEl.textContent = `
        /* SETTINGS SCREEN */
        .idiomquest-settings-layer {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: space-between;
            padding: max(18px, calc(env(safe-area-inset-top) + 12px)) 20px max(26px, calc(env(safe-area-inset-bottom) + 18px));
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.45s ease-in-out;
            z-index: 6;
        }

        .idiomquest-settings-layer.is-active {
            opacity: 1;
            pointer-events: auto;
        }

        .idiomquest-settings-top-row {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: flex-end;
            z-index: 2;
        }

        .idiomquest-settings-center {
            width: 100%;
            max-width: 420px;
            display: flex;
            flex-direction: column;
            align-items: center;
            margin-top: -12px;
        }

        .idiomquest-settings-heading {
            color: #0751a4;
            font-size: clamp(1.7rem, 4.8vw, 2.35rem);
            font-weight: 900;
            letter-spacing: 0.06em;
            line-height: 1.1;
            margin-bottom: clamp(20px, 3.6vh, 30px);
            text-shadow:
                0 2px 2px rgba(255, 255, 255, 0.75),
                0 4px 8px rgba(32, 91, 154, 0.14);
        }

        .idiomquest-audio-row {
            display: flex;
            align-items: flex-start;
            justify-content: center;
            gap: clamp(28px, 8vw, 44px);
            margin-bottom: clamp(22px, 4vh, 34px);
        }

        .idiomquest-audio-item {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 10px;
        }

        .idiomquest-audio-orb {
            position: relative;
            width: clamp(78px, 18vw, 96px);
            height: clamp(78px, 18vw, 96px);
            border-radius: 50%;
            border: 2px solid rgba(255, 255, 255, 0.98);
            background: radial-gradient(circle at 35% 25%, rgba(255, 255, 255, 0.98), rgba(224, 243, 255, 0.91) 65%, rgba(165, 216, 250, 0.84));
            box-shadow:
                0 6px 14px rgba(15, 70, 125, 0.20),
                inset 0 2px 5px rgba(255, 255, 255, 0.95),
                inset 0 -3px 5px rgba(65, 145, 210, 0.19);
            display: inline-flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: transform 0.12s ease, background 0.2s ease, box-shadow 0.2s ease;
        }

        .idiomquest-audio-orb::after {
            content: "";
            position: absolute;
            inset: 5px;
            border: 1px solid rgba(255, 255, 255, 0.78);
            border-radius: 50%;
            pointer-events: none;
        }

        .idiomquest-audio-orb:active {
            transform: scale(0.93);
        }

        .idiomquest-audio-orb.is-on {
            background: linear-gradient(160deg, #58c4ff 0%, #168bea 22%, #0870d4 55%, #0646a5 100%);
            border-color: #9ce2ff;
            box-shadow:
                0 7px 15px rgba(11, 66, 125, 0.28),
                0 0 8px rgba(105, 210, 255, 0.75),
                inset 0 3px 5px rgba(255, 255, 255, 0.72),
                inset 0 -5px 8px rgba(0, 34, 105, 0.30);
        }

        .idiomquest-audio-orb svg {
            position: relative;
            z-index: 1;
            width: 44%;
            height: 44%;
            fill: #0753a5;
            filter: drop-shadow(0 1px 1px rgba(255, 255, 255, 0.65));
            transition: fill 0.2s ease;
        }

        .idiomquest-audio-orb.is-on svg {
            fill: #ffffff;
            filter: drop-shadow(0 1px 2px rgba(0, 35, 90, 0.22));
        }

        .idiomquest-audio-slash {
            position: absolute;
            z-index: 2;
            width: 48%;
            height: 4.5px;
            border-radius: 999px;
            background: #0753a5;
            transform: rotate(40deg);
            pointer-events: none;
            opacity: 1;
            transition: opacity 0.18s ease;
        }

        .idiomquest-audio-orb.is-on .idiomquest-audio-slash {
            opacity: 0;
        }

        .idiomquest-audio-label {
            color: #0751a4;
            font-size: clamp(0.85rem, 2.2vw, 1.05rem);
            font-weight: 900;
            letter-spacing: 0.04em;
            text-shadow: 0 1px 2px rgba(255, 255, 255, 0.75);
        }

        .idiomquest-settings-stack {
            width: 100%;
            display: flex;
            flex-direction: column;
            gap: 14px;
        }

        .idiomquest-settings-card {
            position: relative;
            width: 100%;
            min-height: 70px;
            border-radius: 999px;
            border: 2px solid #78c9f5;
            background: linear-gradient(145deg, rgba(255, 255, 255, 0.92), rgba(225, 242, 255, 0.84));
            box-shadow:
                0 5px 12px rgba(14, 75, 132, 0.17),
                inset 0 2px 5px rgba(255, 255, 255, 0.95),
                inset 0 -2px 4px rgba(100, 174, 224, 0.18);
            padding: 12px 20px;
            display: flex;
            align-items: center;
            gap: 14px;
            cursor: pointer;
            transition: transform 0.12s ease;
        }

        .idiomquest-settings-card::after {
            content: "";
            position: absolute;
            inset: 4px;
            border: 1px solid rgba(255, 255, 255, 0.82);
            border-radius: 999px;
            pointer-events: none;
        }

        .idiomquest-settings-card:active {
            transform: scale(0.93);
        }

        .idiomquest-card-icon {
            position: relative;
            z-index: 1;
            width: 30px;
            height: 30px;
            fill: #0753a5;
            flex-shrink: 0;
            display: block;
            filter: drop-shadow(0 1px 1px rgba(255, 255, 255, 0.65));
        }

        .idiomquest-card-divider {
            position: relative;
            z-index: 1;
            width: 2px;
            height: 40px;
            background: linear-gradient(180deg, rgba(7, 83, 165, 0.15) 0%, rgba(7, 83, 165, 0.65) 50%, rgba(7, 83, 165, 0.15) 100%);
            border-radius: 999px;
            flex-shrink: 0;
        }

        .idiomquest-card-text {
            position: relative;
            z-index: 1;
            flex: 1;
            min-width: 0;
            text-align: left;
            display: flex;
            flex-direction: column;
            justify-content: center;
        }

        .idiomquest-card-title {
            color: #0750a0;
            font-size: clamp(1.05rem, 2.8vw, 1.25rem);
            font-weight: 900;
            letter-spacing: 0.02em;
            line-height: 1.2;
        }

        .idiomquest-card-sub {
            color: #168bea;
            font-size: clamp(0.88rem, 2.3vw, 1.02rem);
            font-weight: 800;
            line-height: 1.25;
            margin-top: 2px;
        }

        .idiomquest-card-chevron {
            position: relative;
            z-index: 1;
            width: 22px;
            height: 22px;
            stroke: #0750a0;
            stroke-width: 3;
            stroke-linecap: round;
            stroke-linejoin: round;
            fill: none;
            flex-shrink: 0;
        }

        .idiomquest-settings-footer {
            position: relative;
            z-index: 1;
            width: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
        }

        .idiomquest-footer-links {
            display: flex;
            align-items: center;
            justify-content: center;
            flex-wrap: wrap;
            gap: 8px;
        }

        .idiomquest-footer-btn {
            background: none;
            border: none;
            color: #0750a0;
            font-family: inherit;
            font-size: 0.92rem;
            font-weight: 800;
            cursor: pointer;
            padding: 2px 4px;
            text-shadow: 0 1px 2px rgba(255, 255, 255, 0.8);
            transition: opacity 0.14s ease, transform 0.12s ease;
        }

        .idiomquest-footer-btn:active {
            opacity: 0.65;
            transform: scale(0.93);
        }

        .idiomquest-footer-sep {
            color: #0750a0;
            font-size: 0.95rem;
            font-weight: 800;
            user-select: none;
        }

        /* DELETE ACCOUNT CONFIRMATION MODAL */
        .idiomquest-modal-backdrop {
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

        .idiomquest-modal-backdrop.is-active {
            opacity: 1;
            pointer-events: auto;
        }

        .idiomquest-modal-card {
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
            padding: 24px 22px 22px;
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 16px;
            transform: scale(0.92);
            transition: transform 0.25s cubic-bezier(0.22, 1.2, 0.36, 1);
        }

        .idiomquest-modal-backdrop.is-active .idiomquest-modal-card {
            transform: scale(1);
        }

        .idiomquest-modal-card::after {
            content: "";
            position: absolute;
            inset: 5px;
            border: 1px solid rgba(255, 255, 255, 0.86);
            border-radius: 23px;
            pointer-events: none;
        }

        .idiomquest-modal-close-btn {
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

        .idiomquest-modal-close-btn::after {
            content: "";
            position: absolute;
            inset: 3px;
            border: 1px solid rgba(255, 255, 255, 0.8);
            border-radius: 50%;
            pointer-events: none;
        }

        .idiomquest-modal-close-btn:active {
            transform: scale(0.92);
        }

        .idiomquest-modal-close-btn svg {
            position: relative;
            z-index: 1;
            width: 48%;
            height: 48%;
            stroke: #0753a5;
            stroke-width: 3.2;
            stroke-linecap: round;
        }

        .idiomquest-modal-icon-orb {
            position: relative;
            z-index: 1;
            width: 58px;
            height: 58px;
            border-radius: 50%;
            border: 2px solid #9ce2ff;
            background: radial-gradient(circle at 35% 25%, rgba(255, 255, 255, 0.98), rgba(204, 232, 255, 0.90));
            box-shadow:
                0 5px 12px rgba(14, 75, 132, 0.18),
                inset 0 2px 4px rgba(255, 255, 255, 0.95);
            display: inline-flex;
            align-items: center;
            justify-content: center;
            margin-top: 4px;
        }

        .idiomquest-modal-icon-orb svg {
            width: 28px;
            height: 28px;
            fill: #0753a5;
        }

        .idiomquest-modal-title {
            position: relative;
            z-index: 1;
            color: #0751a4;
            font-size: clamp(1.22rem, 3.6vw, 1.48rem);
            font-weight: 900;
            letter-spacing: 0.04em;
            line-height: 1.15;
            text-shadow: 0 1px 2px rgba(255, 255, 255, 0.85);
        }

        .idiomquest-modal-divider {
            position: relative;
            z-index: 1;
            width: 78%;
            height: 2px;
            border-radius: 999px;
            background: linear-gradient(90deg, rgba(7, 83, 165, 0.08) 0%, rgba(7, 83, 165, 0.55) 50%, rgba(7, 83, 165, 0.08) 100%);
        }

        .idiomquest-modal-message {
            position: relative;
            z-index: 1;
            color: #0750a0;
            font-size: clamp(0.95rem, 2.6vw, 1.08rem);
            font-weight: 800;
            line-height: 1.42;
            padding: 0 4px;
        }

        .idiomquest-modal-actions {
            position: relative;
            z-index: 1;
            width: 100%;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
            margin-top: 4px;
        }

        .idiomquest-modal-btn {
            position: relative;
            height: 48px;
            border-radius: 999px;
            font-family: inherit;
            font-size: clamp(0.95rem, 2.6vw, 1.08rem);
            font-weight: 900;
            letter-spacing: 0.05em;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: transform 0.12s ease, filter 0.12s ease;
            overflow: hidden;
        }

        .idiomquest-modal-btn::before {
            content: "";
            position: absolute;
            inset: 3px;
            border-radius: 999px;
            border: 1px solid rgba(255, 255, 255, 0.45);
            pointer-events: none;
        }

        .idiomquest-modal-btn:active {
            transform: scale(0.93);
            filter: brightness(0.96);
        }

        .idiomquest-modal-btn--yes {
            border: 2px solid #9ce2ff;
            background: linear-gradient(160deg, #58c4ff 0%, #168bea 22%, #0870d4 55%, #0646a5 100%);
            color: #ffffff;
            box-shadow:
                0 6px 13px rgba(11, 66, 125, 0.26),
                0 0 8px rgba(105, 210, 255, 0.65),
                inset 0 2px 4px rgba(255, 255, 255, 0.72),
                inset 0 -4px 7px rgba(0, 34, 105, 0.30);
            text-shadow: 0 1px 2px rgba(0, 35, 90, 0.25);
        }

        .idiomquest-modal-btn--no {
            border: 2px solid #78c9f5;
            background: linear-gradient(145deg, rgba(255, 255, 255, 0.96), rgba(214, 238, 255, 0.88));
            color: #0750a0;
            box-shadow:
                0 5px 12px rgba(14, 75, 132, 0.16),
                inset 0 2px 4px rgba(255, 255, 255, 0.95);
            text-shadow: 0 1px 1px rgba(255, 255, 255, 0.85);
        }

        @media (max-width: 360px) {
            .idiomquest-settings-top-row { padding-left: 0; padding-right: 0; }
        }

        @media (max-height: 650px) {
            .idiomquest-settings-heading { font-size: 1.65rem; margin-bottom: 16px; }
            .idiomquest-audio-orb { width: 76px; height: 76px; }
            .idiomquest-audio-row { gap: 28px; margin-bottom: 20px; }
            .idiomquest-settings-card { min-height: 60px; padding: 10px 16px; }
        }
    `;
    document.head.appendChild(styleEl);
}

function buildSettingsElements() {
    const containerEl = document.getElementById('idiomQuestContainer') || document.body;

    let layerEl = document.getElementById(LAYER_ID);
    if (!layerEl) {
        layerEl = document.createElement('div');
        layerEl.id = LAYER_ID;
        layerEl.className = 'idiomquest-settings-layer';
        layerEl.innerHTML = `
            <div class="idiomquest-settings-top-row">
                <button type="button" class="idiomquest-close-btn" id="idiomQuestCloseSettingsBtn" aria-label="Close Settings">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <line x1="6" y1="6" x2="18" y2="18"/>
                        <line x1="18" y1="6" x2="6" y2="18"/>
                    </svg>
                </button>
            </div>

            <div class="idiomquest-settings-center">
                <div class="idiomquest-settings-heading">SETTINGS</div>

                <div class="idiomquest-audio-row">
                    <div class="idiomquest-audio-item">
                        <button type="button" class="idiomquest-audio-orb" id="idiomQuestMusicBtn" aria-label="Music" aria-pressed="false">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M5.6 17.5c0-1.93 1.7-3.45 3.8-3.45 1.15 0 2.18.45 2.85 1.16V4.2h1.6c.4 1.6 1.5 2.7 3.3 3.2.7.2 1.1.8 1.1 1.5v1.6c0 .6-.5 1-1.1.8-1.4-.4-2.5-1-3.3-1.8v7.15c0 1.93-1.7 3.45-3.8 3.45h-.9c-2.1 0-3.8-1.52-3.8-3.45Z"/>
                            </svg>
                            <span class="idiomquest-audio-slash" aria-hidden="true"></span>
                        </button>
                        <span class="idiomquest-audio-label">MUSIC</span>
                    </div>

                    <div class="idiomquest-audio-item">
                        <button type="button" class="idiomquest-audio-orb is-on" id="idiomQuestSoundBtn" aria-label="Sound" aria-pressed="true">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M4.5 9.6v4.8h3.4l4.6 4.2V5.4L7.9 9.6H4.5Zm11.7-1.4a1.1 1.1 0 0 1 1.55.1 5.6 5.6 0 0 1 0 7.4 1.1 1.1 0 1 1-1.65-1.45 3.4 3.4 0 0 0 0-4.5 1.1 1.1 0 0 1 .1-1.55Zm2.8-2.4a1.1 1.1 0 0 1 1.55.08 9 9 0 0 1 0 12.24 1.1 1.1 0 0 1-1.63-1.47 6.8 6.8 0 0 0 0-9.3 1.1 1.1 0 0 1 .08-1.55Z"/>
                            </svg>
                            <span class="idiomquest-audio-slash" aria-hidden="true"></span>
                        </button>
                        <span class="idiomquest-audio-label">SOUND</span>
                    </div>
                </div>

                <div class="idiomquest-settings-stack">
                    <div class="idiomquest-settings-card" id="idiomQuestLanguageCard" data-option="language">
                        <svg class="idiomquest-card-icon" viewBox="0 0 24 24" aria-hidden="true">
                            <circle cx="12" cy="12" r="9.2" fill="none" stroke="#0753a5" stroke-width="2.1"/>
                            <ellipse cx="12" cy="12" rx="4.4" ry="9.2" fill="none" stroke="#0753a5" stroke-width="2.1"/>
                            <line x1="3.1" y1="9.2" x2="20.9" y2="9.2" stroke="#0753a5" stroke-width="2.1"/>
                            <line x1="3.1" y1="14.8" x2="20.9" y2="14.8" stroke="#0753a5" stroke-width="2.1"/>
                        </svg>
                        <div class="idiomquest-card-divider"></div>
                        <div class="idiomquest-card-text">
                            <div class="idiomquest-card-title">Language</div>
                            <div class="idiomquest-card-sub" id="idiomQuestLanguageValue">English</div>
                        </div>
                        <svg class="idiomquest-card-chevron" viewBox="0 0 24 24" aria-hidden="true">
                            <polyline points="9 6 15 12 9 18"/>
                        </svg>
                    </div>

                    <div class="idiomquest-settings-card" id="idiomQuestHelpCard" data-option="help">
                        <svg class="idiomquest-card-icon" viewBox="0 0 24 24" aria-hidden="true">
                            <circle cx="12" cy="12" r="9.5"/>
                            <path d="M9.35 9.15a2.75 2.75 0 0 1 5.3.9c0 1.85-2.65 2.15-2.65 4.15" fill="none" stroke="#ffffff" stroke-width="2.35" stroke-linecap="round"/>
                            <circle cx="12" cy="17.2" r="1.3" fill="#ffffff"/>
                        </svg>
                        <div class="idiomquest-card-divider"></div>
                        <div class="idiomquest-card-text">
                            <div class="idiomquest-card-title">Help</div>
                        </div>
                        <svg class="idiomquest-card-chevron" viewBox="0 0 24 24" aria-hidden="true">
                            <polyline points="9 6 15 12 9 18"/>
                        </svg>
                    </div>
                </div>
            </div>

            <div class="idiomquest-settings-footer">
                <div class="idiomquest-footer-links">
                    <button type="button" class="idiomquest-footer-btn" data-footer="delete-account">Delete Account</button>
                    <span class="idiomquest-footer-sep" aria-hidden="true">|</span>
                    <button type="button" class="idiomquest-footer-btn" data-footer="privacy-data">Privacy &amp; Data</button>
                </div>
            </div>
        `;
        containerEl.appendChild(layerEl);
    }

    let modalEl = document.getElementById(MODAL_ID);
    if (!modalEl) {
        modalEl = document.createElement('div');
        modalEl.id = MODAL_ID;
        modalEl.className = 'idiomquest-modal-backdrop';
        modalEl.setAttribute('role', 'dialog');
        modalEl.setAttribute('aria-modal', 'true');
        modalEl.setAttribute('aria-labelledby', 'idiomQuestDeleteModalTitle');
        modalEl.setAttribute('aria-describedby', 'idiomQuestDeleteModalMessage');
        modalEl.innerHTML = `
            <div class="idiomquest-modal-card">
                <button type="button" class="idiomquest-modal-close-btn" id="idiomQuestDeleteCloseBtn" aria-label="Cancel and close">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <line x1="6" y1="6" x2="18" y2="18"/>
                        <line x1="18" y1="6" x2="6" y2="18"/>
                    </svg>
                </button>

                <div class="idiomquest-modal-icon-orb" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                        <path d="M9 3.5h6a1 1 0 0 1 1 1V6h3.5a1 1 0 1 1 0 2H18.4l-.85 11.1A2.5 2.5 0 0 1 15.06 21H8.94a2.5 2.5 0 0 1-2.49-2.4L5.6 8H4.5a1 1 0 1 1 0-2H8V4.5a1 1 0 0 1 1-1Zm1 2.5h4V5h-4v1Zm-.3 4.5a.9.9 0 0 0-.9.95l.35 6a.9.9 0 1 0 1.8-.1l-.35-6a.9.9 0 0 0-.9-.85Zm4.6 0a.9.9 0 0 0-.9.85l-.35 6a.9.9 0 1 0 1.8.1l.35-6a.9.9 0 0 0-.9-.95Z"/>
                    </svg>
                </div>

                <div class="idiomquest-modal-title" id="idiomQuestDeleteModalTitle">DELETE ACCOUNT</div>

                <div class="idiomquest-modal-divider" aria-hidden="true"></div>

                <p class="idiomquest-modal-message" id="idiomQuestDeleteModalMessage">
                    This action will format everything saved in your idiomQuest account, are you sure you want to delete?
                </p>

                <div class="idiomquest-modal-actions">
                    <button type="button" class="idiomquest-modal-btn idiomquest-modal-btn--no" id="idiomQuestDeleteNoBtn">NO</button>
                    <button type="button" class="idiomquest-modal-btn idiomquest-modal-btn--yes" id="idiomQuestDeleteYesBtn">YES</button>
                </div>
            </div>
        `;
        containerEl.appendChild(modalEl);
    }

    const closeSettingsBtn = layerEl.querySelector('#idiomQuestCloseSettingsBtn');
    const musicBtn = layerEl.querySelector('#idiomQuestMusicBtn');
    const soundBtn = layerEl.querySelector('#idiomQuestSoundBtn');
    const languageCard = layerEl.querySelector('#idiomQuestLanguageCard');
    const helpCard = layerEl.querySelector('#idiomQuestHelpCard');
    const deleteCloseBtn = modalEl.querySelector('#idiomQuestDeleteCloseBtn');
    const deleteNoBtn = modalEl.querySelector('#idiomQuestDeleteNoBtn');
    const deleteYesBtn = modalEl.querySelector('#idiomQuestDeleteYesBtn');

    if (closeSettingsBtn) {
        closeSettingsBtn.addEventListener('click', () => {
            closeDeleteModal();
            hideSettings();
            if (typeof callbacks.onClose === 'function') callbacks.onClose();
        });
    }

    if (musicBtn) {
        musicBtn.addEventListener('click', () => {
            if (typeof callbacks.onToggleMusic === 'function') callbacks.onToggleMusic();
            syncSettingsUi();
        });
    }

    if (soundBtn) {
        soundBtn.addEventListener('click', () => {
            if (typeof callbacks.onToggleSound === 'function') callbacks.onToggleSound();
            syncSettingsUi();
        });
    }

    if (languageCard) {
        languageCard.addEventListener('click', () => {
            if (typeof callbacks.onLanguage === 'function') callbacks.onLanguage();
        });
    }

    if (helpCard) {
        helpCard.addEventListener('click', () => {
            if (typeof callbacks.onHelp === 'function') callbacks.onHelp();
        });
    }

    layerEl.querySelectorAll('.idiomquest-footer-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const action = btn.dataset.footer;
            if (action === 'delete-account') {
                openDeleteModal();
                return;
            }
            if (typeof callbacks.onFooterLink === 'function') callbacks.onFooterLink(action);
        });
    });

    if (deleteCloseBtn) {
        deleteCloseBtn.addEventListener('click', closeDeleteModal);
    }

    if (deleteNoBtn) {
        deleteNoBtn.addEventListener('click', closeDeleteModal);
    }

    if (deleteYesBtn) {
        deleteYesBtn.addEventListener('click', () => {
            closeDeleteModal();
            if (typeof callbacks.onConfirmDeleteAccount === 'function') {
                callbacks.onConfirmDeleteAccount();
            }
        });
    }

    modalEl.addEventListener('click', (event) => {
        if (event.target === modalEl) {
            closeDeleteModal();
        }
    });
}

function ensureInitialized() {
    if (isInitialized) return;
    injectSettingsStyles();
    buildSettingsElements();
    isInitialized = true;
}

export function initSettings(options = {}) {
    callbacks = { ...callbacks, ...options };
    ensureInitialized();
    syncSettingsUi();
}

export function syncSettingsUi() {
    ensureInitialized();
    const state = typeof callbacks.getState === 'function' ? callbacks.getState() : null;
    if (!state) return;

    const musicBtn = document.getElementById('idiomQuestMusicBtn');
    const soundBtn = document.getElementById('idiomQuestSoundBtn');
    const langValueEl = document.getElementById('idiomQuestLanguageValue');

    if (musicBtn) {
        musicBtn.classList.toggle('is-on', Boolean(state.musicEnabled));
        musicBtn.setAttribute('aria-pressed', String(Boolean(state.musicEnabled)));
    }

    if (soundBtn) {
        soundBtn.classList.toggle('is-on', Boolean(state.soundEnabled));
        soundBtn.setAttribute('aria-pressed', String(Boolean(state.soundEnabled)));
    }

    if (langValueEl) {
        langValueEl.textContent = state.language || 'English';
    }
}

export function showSettings() {
    ensureInitialized();
    syncSettingsUi();
    const layerEl = document.getElementById(LAYER_ID);
    if (layerEl) layerEl.classList.add('is-active');
}

export function hideSettings() {
    const layerEl = document.getElementById(LAYER_ID);
    if (layerEl) layerEl.classList.remove('is-active');
    closeDeleteModal();
}

export function openDeleteModal() {
    ensureInitialized();
    const modalEl = document.getElementById(MODAL_ID);
    if (modalEl) modalEl.classList.add('is-active');
}

export function closeDeleteModal() {
    const modalEl = document.getElementById(MODAL_ID);
    if (modalEl) modalEl.classList.remove('is-active');
}

export function isDeleteModalOpen() {
    const modalEl = document.getElementById(MODAL_ID);
    return Boolean(modalEl && modalEl.classList.contains('is-active'));
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensureInitialized);
} else {
    ensureInitialized();
}
