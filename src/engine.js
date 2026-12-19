/**
 * Visual Novel Engine for "Dư Âm Lúc 17:42" / "Echoes at 17:42"
 * DDLC / Bishoujo VN layout with bilingual Vietnamese / English support,
 * smooth transitions, safe rich-text typewriter, pose + expression changes,
 * save/load, backlog, and endings collection.
 */
(function (global) {
  const STORAGE_KEY_SAVES = 'vn1742_saves_v2';
  const STORAGE_KEY_ENDINGS = 'vn1742_endings_v2';
  const STORAGE_KEY_SETTINGS = 'vn1742_settings_v2';

  class VNEngine {
    constructor() {
      this.story = global.VNStory;
      this.i18n = global.VNI18n;
      this.art = global.VNArt;
      this.audio = global.VNAudio;
      this.atmosphere = global.VNAtmosphere;

      this.state = this._createInitialState();
      this.settings = this._loadSettings();
      this.activeBgLayer = 'a';
      this.currentBgKey = null;
      this.currentSpriteKey = null;
      this.currentEndingId = null;

      this.isTyping = false;
      this.typeTimer = null;
      this.autoTimer = null;
      this.autoMode = false;
      this.skipMode = false;
      this.currentTokens = [];
      this.tokenIndex = 0;
      this.saveModalMode = 'game';

      this._cacheElements();
      this._bindEvents();
      this._initTitleScreen();
      this.applyLanguage(this.settings.language, false);
    }

    _t() {
      const lang = this.settings.language === 'en' ? 'en' : 'vi';
      return this.i18n.ui[lang];
    }

    _createInitialState() {
      return {
        nodeId: 'prologue_1',
        stepIndex: 0,
        vars: {
          affection: 0,
          awareness: 0,
          teaChoice: 'trà đào',
          clueNotebook: false,
          askedFriends: false
        },
        history: [],
        bg: 'clubroom_day',
        clock: '17:15',
        location: 'Phòng Câu Lạc Bộ Văn Học',
        mood: 'warm',
        weather: 'sakura',
        charVisible: false,
        charExpr: 'smile',
        charPose: 'relaxed',
        charPos: 'center',
        charEffect: ''
      };
    }

    _loadSettings() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY_SETTINGS);
        if (raw) {
          return Object.assign(
            { textSpeed: 28, bgmVolume: 0.45, sfxVolume: 0.65, language: 'vi' },
            JSON.parse(raw)
          );
        }
      } catch (_) {}
      return { textSpeed: 28, bgmVolume: 0.45, sfxVolume: 0.65, language: 'vi' };
    }

    _saveSettings() {
      try {
        localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(this.settings));
      } catch (_) {}
    }

    _cacheElements() {
      this.el = {
        app: document.getElementById('app'),
        titleScreen: document.getElementById('title-screen'),
        titleBg: document.getElementById('title-bg-container'),
        titleCharPreview: document.getElementById('title-char-preview'),
        titleBadge: document.getElementById('title-badge'),
        gameTitle: document.getElementById('game-title'),
        gameSubtitle: document.getElementById('game-subtitle'),
        titleFooter: document.getElementById('title-footer'),

        lblNewGame: document.getElementById('lbl-new-game'),
        hintNewGame: document.getElementById('hint-new-game'),
        lblContinue: document.getElementById('lbl-continue'),
        hintContinue: document.getElementById('hint-continue'),
        lblTitleLoad: document.getElementById('lbl-title-load'),
        hintTitleLoad: document.getElementById('hint-title-load'),
        lblTitleEndings: document.getElementById('lbl-title-endings'),
        lblTitleSettings: document.getElementById('lbl-title-settings'),
        hintTitleSettings: document.getElementById('hint-title-settings'),

        btnLangVi: document.getElementById('btn-lang-vi'),
        btnLangEn: document.getElementById('btn-lang-en'),
        btnSettingLangVi: document.getElementById('btn-setting-lang-vi'),
        btnSettingLangEn: document.getElementById('btn-setting-lang-en'),

        gameScreen: document.getElementById('game-screen'),
        endingScreen: document.getElementById('ending-screen'),

        bgStage: document.getElementById('bg-stage'),
        bgA: document.getElementById('bg-layer-a'),
        bgB: document.getElementById('bg-layer-b'),
        vignette: document.getElementById('vignette-layer'),

        linhSlot: document.getElementById('linh-slot'),
        linhLayer: document.getElementById('char-linh-layer'),

        sceneBadge: document.getElementById('scene-badge'),
        hudClock: document.getElementById('hud-clock'),
        hudLocation: document.getElementById('hud-location'),

        dialogueBox: document.getElementById('dialogue-box'),
        speakerTag: document.getElementById('speaker-tag'),
        dialogueText: document.getElementById('dialogue-text'),
        nextArrow: document.getElementById('next-arrow'),

        choicesOverlay: document.getElementById('choices-overlay'),
        choicePrompt: document.getElementById('choice-prompt'),
        choicesList: document.getElementById('choices-list'),

        btnNewGame: document.getElementById('btn-new-game'),
        btnContinue: document.getElementById('btn-continue'),
        btnTitleLoad: document.getElementById('btn-title-load'),
        btnTitleEndings: document.getElementById('btn-title-endings'),
        btnTitleSettings: document.getElementById('btn-title-settings'),
        endingsCountHint: document.getElementById('endings-count-hint'),

        btnLog: document.getElementById('btn-log'),
        btnAuto: document.getElementById('btn-auto'),
        btnSkip: document.getElementById('btn-skip'),
        btnSave: document.getElementById('btn-save'),
        btnMute: document.getElementById('btn-mute'),
        btnSettings: document.getElementById('btn-settings'),
        btnMenu: document.getElementById('btn-menu'),

        endingTypePill: document.getElementById('ending-type-pill'),
        endingTitle: document.getElementById('ending-title'),
        endingSummary: document.getElementById('ending-summary'),
        endingStats: document.getElementById('ending-stats'),
        btnEndingReplay: document.getElementById('btn-ending-replay'),
        btnEndingGallery: document.getElementById('btn-ending-gallery'),
        btnEndingMenu: document.getElementById('btn-ending-menu'),

        saveModal: document.getElementById('save-modal'),
        saveModalTitle: document.getElementById('save-modal-title'),
        slotsGrid: document.getElementById('slots-grid'),
        btnCloseSave: document.getElementById('btn-close-save'),

        historyModal: document.getElementById('history-modal'),
        historyModalTitle: document.getElementById('history-modal-title'),
        historyList: document.getElementById('history-list'),
        btnCloseHistory: document.getElementById('btn-close-history'),

        endingsModal: document.getElementById('endings-modal'),
        endingsModalTitle: document.getElementById('endings-modal-title'),
        endingsList: document.getElementById('endings-list'),
        btnCloseEndings: document.getElementById('btn-close-endings'),

        settingsModal: document.getElementById('settings-modal'),
        settingsModalTitle: document.getElementById('settings-modal-title'),
        lblSettingLang: document.getElementById('lbl-setting-lang'),
        descSettingLang: document.getElementById('desc-setting-lang'),
        lblSettingSpeed: document.getElementById('lbl-setting-speed'),
        descSettingSpeed: document.getElementById('desc-setting-speed'),
        lblSettingBgm: document.getElementById('lbl-setting-bgm'),
        descSettingBgm: document.getElementById('desc-setting-bgm'),
        lblSettingSfx: document.getElementById('lbl-setting-sfx'),
        descSettingSfx: document.getElementById('desc-setting-sfx'),
        lblSettingReset: document.getElementById('lbl-setting-reset'),
        descSettingReset: document.getElementById('desc-setting-reset'),
        rangeSpeed: document.getElementById('range-speed'),
        rangeBgm: document.getElementById('range-bgm'),
        rangeSfx: document.getElementById('range-sfx'),
        btnCloseSettings: document.getElementById('btn-close-settings'),
        btnResetData: document.getElementById('btn-reset-data'),

        toast: document.getElementById('toast')
      };
    }

    _bindEvents() {
      this.el.btnNewGame.addEventListener('click', () => {
        this.audio.playClick();
        this.startNewGame();
      });

      this.el.btnContinue.addEventListener('click', () => {
        this.audio.playClick();
        this.loadFromSlot('auto');
      });

      this.el.btnTitleLoad.addEventListener('click', () => {
        this.audio.playClick();
        this.openSaveModal('title');
      });

      this.el.btnTitleEndings.addEventListener('click', () => {
        this.audio.playClick();
        this.openEndingsModal();
      });

      this.el.btnTitleSettings.addEventListener('click', () => {
        this.audio.playClick();
        this.openSettingsModal();
      });

      [this.el.btnLangVi, this.el.btnSettingLangVi].forEach((btn) => {
        btn.addEventListener('click', () => {
          this.audio.playClick();
          this.applyLanguage('vi', true);
        });
      });

      [this.el.btnLangEn, this.el.btnSettingLangEn].forEach((btn) => {
        btn.addEventListener('click', () => {
          this.audio.playClick();
          this.applyLanguage('en', true);
        });
      });

      this.el.gameScreen.addEventListener('click', (e) => {
        if (e.target.closest('.box-quick-menu') || e.target.closest('#choices-overlay')) return;
        if (document.body.classList.contains('ui-hidden')) {
          document.body.classList.remove('ui-hidden');
          return;
        }
        this.advance();
      });

      this.el.btnLog.addEventListener('click', (e) => {
        e.stopPropagation();
        this.audio.playClick();
        this.openHistoryModal();
      });

      this.el.btnAuto.addEventListener('click', (e) => {
        e.stopPropagation();
        this.audio.playClick();
        this.toggleAuto();
      });

      this.el.btnSkip.addEventListener('click', (e) => {
        e.stopPropagation();
        this.audio.playClick();
        this.toggleSkip();
      });

      this.el.btnSave.addEventListener('click', (e) => {
        e.stopPropagation();
        this.audio.playClick();
        this.openSaveModal('game');
      });

      this.el.btnMute.addEventListener('click', (e) => {
        e.stopPropagation();
        const muted = this.audio.toggleMute();
        const t = this._t();
        this.el.btnMute.textContent = muted ? t.btnMuteOff : t.btnMuteOn;
      });

      this.el.btnSettings.addEventListener('click', (e) => {
        e.stopPropagation();
        this.audio.playClick();
        this.openSettingsModal();
      });

      this.el.btnMenu.addEventListener('click', (e) => {
        e.stopPropagation();
        this.audio.playClick();
        this.returnToTitle();
      });

      this.el.btnEndingReplay.addEventListener('click', () => {
        this.audio.playClick();
        this.el.endingScreen.classList.add('hidden');
        this.startNewGame();
      });

      this.el.btnEndingGallery.addEventListener('click', () => {
        this.audio.playClick();
        this.openEndingsModal();
      });

      this.el.btnEndingMenu.addEventListener('click', () => {
        this.audio.playClick();
        this.el.endingScreen.classList.add('hidden');
        this.returnToTitle();
      });

      this.el.btnCloseSave.addEventListener('click', () => this.el.saveModal.classList.add('hidden'));
      this.el.btnCloseHistory.addEventListener('click', () => this.el.historyModal.classList.add('hidden'));
      this.el.btnCloseEndings.addEventListener('click', () => this.el.endingsModal.classList.add('hidden'));
      this.el.btnCloseSettings.addEventListener('click', () => this.el.settingsModal.classList.add('hidden'));

      [this.el.saveModal, this.el.historyModal, this.el.endingsModal, this.el.settingsModal].forEach((modal) => {
        modal.addEventListener('click', (e) => {
          if (e.target === modal) modal.classList.add('hidden');
        });
      });

      this.el.rangeSpeed.value = String(65 - this.settings.textSpeed);
      this.el.rangeBgm.value = String(Math.round(this.settings.bgmVolume * 100));
      this.el.rangeSfx.value = String(Math.round(this.settings.sfxVolume * 100));

      this.el.rangeSpeed.addEventListener('input', (e) => {
        this.settings.textSpeed = 65 - Number(e.target.value);
        this._saveSettings();
      });

      this.el.rangeBgm.addEventListener('input', (e) => {
        this.settings.bgmVolume = Number(e.target.value) / 100;
        this.audio.setVolumes(this.settings.bgmVolume, this.settings.sfxVolume);
        this._saveSettings();
      });

      this.el.rangeSfx.addEventListener('input', (e) => {
        this.settings.sfxVolume = Number(e.target.value) / 100;
        this.audio.setVolumes(this.settings.bgmVolume, this.settings.sfxVolume);
        this._saveSettings();
      });

      this.el.btnResetData.addEventListener('click', () => {
        localStorage.removeItem(STORAGE_KEY_SAVES);
        localStorage.removeItem(STORAGE_KEY_ENDINGS);
        this._refreshTitleMeta();
        this.showToast(this._t().toastReset);
      });

      document.addEventListener('keydown', (e) => {
        const modalOpen = !this.el.saveModal.classList.contains('hidden') ||
          !this.el.historyModal.classList.contains('hidden') ||
          !this.el.endingsModal.classList.contains('hidden') ||
          !this.el.settingsModal.classList.contains('hidden');

        if (e.key === 'Escape') {
          if (modalOpen) {
            this.el.saveModal.classList.add('hidden');
            this.el.historyModal.classList.add('hidden');
            this.el.endingsModal.classList.add('hidden');
            this.el.settingsModal.classList.add('hidden');
          } else if (document.body.classList.contains('ui-hidden')) {
            document.body.classList.remove('ui-hidden');
          }
          return;
        }

        if (modalOpen || !this.el.titleScreen.classList.contains('hidden')) return;
        if (!this.el.endingScreen.classList.contains('hidden')) return;

        if (e.key === 'h' || e.key === 'H') {
          document.body.classList.toggle('ui-hidden');
          return;
        }

        if (e.key === 'l' || e.key === 'L') {
          this.openHistoryModal();
          return;
        }

        if (!this.el.choicesOverlay.classList.contains('hidden')) {
          const idx = Number(e.key) - 1;
          const buttons = this.el.choicesList.querySelectorAll('.choice-btn');
          if (idx >= 0 && idx < buttons.length) {
            buttons[idx].click();
          }
          return;
        }

        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          if (document.body.classList.contains('ui-hidden')) {
            document.body.classList.remove('ui-hidden');
            return;
          }
          this.advance();
        }
      });
    }

    applyLanguage(lang, rerenderScene = true) {
      const normalized = lang === 'en' ? 'en' : 'vi';
      this.settings.language = normalized;
      this._saveSettings();

      const t = this._t();
      document.documentElement.lang = normalized;
      document.title = t.pageTitle;

      // Active language toggle pills
      this.el.btnLangVi.classList.toggle('active', normalized === 'vi');
      this.el.btnLangEn.classList.toggle('active', normalized === 'en');
      this.el.btnSettingLangVi.classList.toggle('active', normalized === 'vi');
      this.el.btnSettingLangEn.classList.toggle('active', normalized === 'en');

      // Title screen strings
      this.el.titleBadge.textContent = t.titleBadge;
      this.el.gameTitle.innerHTML = '';
      this.el.gameTitle.appendChild(document.createTextNode(t.titleLine1));
      this.el.gameTitle.appendChild(document.createElement('br'));
      const span = document.createElement('span');
      span.textContent = t.titleLine2;
      this.el.gameTitle.appendChild(span);
      this.el.gameSubtitle.textContent = t.titleSubtitle;
      this.el.titleFooter.textContent = t.titleFooter;

      this.el.lblNewGame.textContent = t.btnNewGame;
      this.el.hintNewGame.textContent = t.btnNewGameHint;
      this.el.lblContinue.textContent = t.btnContinue;
      this.el.hintContinue.textContent = t.btnContinueHint;
      this.el.lblTitleLoad.textContent = t.btnLoad;
      this.el.hintTitleLoad.textContent = t.btnLoadHint;
      this.el.lblTitleEndings.textContent = t.btnEndings;
      this.el.lblTitleSettings.textContent = t.btnSettings;
      this.el.hintTitleSettings.textContent = t.btnSettingsHint;

      // Quick box buttons
      this.el.btnLog.textContent = t.btnLog;
      this.el.btnSkip.textContent = t.btnSkip;
      this.el.btnAuto.textContent = t.btnAuto;
      this.el.btnSave.textContent = t.btnSaveLoad;
      this.el.btnMute.textContent = this.audio.isMuted ? t.btnMuteOff : t.btnMuteOn;
      this.el.btnSettings.textContent = t.btnConfig;
      this.el.btnMenu.textContent = t.btnMenu;

      // Ending buttons
      this.el.btnEndingReplay.textContent = t.btnReplay;
      this.el.btnEndingGallery.textContent = t.btnViewGallery;
      this.el.btnEndingMenu.textContent = t.btnBackMenu;

      // Modals
      this.el.saveModalTitle.textContent =
        this.saveModalMode === 'title' ? t.saveModalTitleLoad : t.saveModalTitleGame;
      this.el.historyModalTitle.textContent = t.historyModalTitle;
      this.el.endingsModalTitle.textContent = t.endingsModalTitle;
      this.el.settingsModalTitle.textContent = t.settingsModalTitle;
      this.el.lblSettingLang.textContent = t.settingLangLabel;
      this.el.descSettingLang.textContent = t.settingLangDesc;
      this.el.lblSettingSpeed.textContent = t.settingSpeedLabel;
      this.el.descSettingSpeed.textContent = t.settingSpeedDesc;
      this.el.lblSettingBgm.textContent = t.settingBgmLabel;
      this.el.descSettingBgm.textContent = t.settingBgmDesc;
      this.el.lblSettingSfx.textContent = t.settingSfxLabel;
      this.el.descSettingSfx.textContent = t.settingSfxDesc;
      this.el.lblSettingReset.textContent = t.settingResetLabel;
      this.el.descSettingReset.textContent = t.settingResetDesc;
      this.el.btnResetData.textContent = t.btnResetData;

      // Update Title Screen chalkboard text
      this.el.titleBg.innerHTML = this.art.renderBackgroundSVG('clubroom_day', {
        clockTime: '17:15',
        mood: 'day',
        lang: normalized
      });

      if (!rerenderScene) return;

      // Re-render current in-game view or ending screen cleanly
      this.currentBgKey = null;
      if (!this.el.endingScreen.classList.contains('hidden') && this.currentEndingId) {
        this._renderEndingText(this.currentEndingId);
      } else if (!this.el.gameScreen.classList.contains('hidden')) {
        const wasChoicesOpen = !this.el.choicesOverlay.classList.contains('hidden');
        this._renderCurrentStep(true);
        if (wasChoicesOpen) {
          const node = this.story.nodes[this.state.nodeId];
          if (node && node.choices) this._renderChoices(node);
        }
      }

      if (!this.el.saveModal.classList.contains('hidden')) this._renderSaveSlots();
      if (!this.el.endingsModal.classList.contains('hidden')) this.openEndingsModal();
    }

    _localizeSpeaker(speaker) {
      if (!speaker) return '';
      return this._t().speakers[speaker] || speaker;
    }

    _localizeLocation(loc) {
      if (!loc) return '';
      return this._t().locations[loc] || loc;
    }

    _localizeEnding(ending) {
      if (this.settings.language === 'en') {
        const tr = this.i18n.endings.en[ending.id];
        if (tr) return Object.assign({}, ending, tr);
      }
      return ending;
    }

    _getLocalizedStepText(nodeId, stepIndex, fallbackText) {
      if (this.settings.language === 'en') {
        const trNode = this.i18n.nodes.en[nodeId];
        if (trNode && trNode.steps && trNode.steps[stepIndex] !== undefined) {
          return trNode.steps[stepIndex];
        }
      }
      return fallbackText;
    }

    _getLocalizedChoicePrompt(nodeId, fallbackPrompt) {
      if (this.settings.language === 'en') {
        const trNode = this.i18n.nodes.en[nodeId];
        if (trNode && trNode.choicePrompt) return trNode.choicePrompt;
      }
      return fallbackPrompt || this._t().defaultChoicePrompt;
    }

    _getLocalizedChoiceLabel(nodeId, choiceIndex, fallbackLabel) {
      if (this.settings.language === 'en') {
        const trNode = this.i18n.nodes.en[nodeId];
        if (trNode && trNode.choices && trNode.choices[choiceIndex] !== undefined) {
          return trNode.choices[choiceIndex];
        }
      }
      return fallbackLabel;
    }

    _initTitleScreen() {
      this.el.titleBg.innerHTML = this.art.renderBackgroundSVG('clubroom_day', {
        clockTime: '17:15',
        mood: 'day',
        lang: this.settings.language
      });
      this.el.titleCharPreview.innerHTML = this.art.renderLinhSVG('smile', 'hand_chest');
      this.atmosphere.setMode('sakura');
      this._refreshTitleMeta();
    }

    _refreshTitleMeta() {
      const saves = this._readSaves();
      this.el.btnContinue.disabled = !saves.auto;
      const unlocked = this._readUnlockedEndings();
      this.el.endingsCountHint.textContent = `${unlocked.length} / ${this.story.endings.length}`;
    }

    startNewGame() {
      this.audio.init();
      this.audio.setVolumes(this.settings.bgmVolume, this.settings.sfxVolume);
      this.state = this._createInitialState();
      this.currentBgKey = null;
      this.currentSpriteKey = null;
      this.currentEndingId = null;

      this.el.titleScreen.classList.add('hidden');
      this.el.endingScreen.classList.add('hidden');
      this.el.gameScreen.classList.remove('hidden');
      this.el.choicesOverlay.classList.add('hidden');

      this._renderCurrentStep();
    }

    returnToTitle() {
      this._stopTimers();
      this.autoMode = false;
      this.skipMode = false;
      this.el.btnAuto.classList.remove('active');
      this.el.btnSkip.classList.remove('active');
      this.el.gameScreen.classList.add('hidden');
      this.el.titleScreen.classList.remove('hidden');
      this.el.bgStage.className = 'bg-stage';
      this.el.vignette.className = '';
      this.atmosphere.setMode('sakura');
      this.audio.setMood('none');
      this._refreshTitleMeta();
    }

    _stopTimers() {
      if (this.typeTimer) {
        clearTimeout(this.typeTimer);
        this.typeTimer = null;
      }
      if (this.autoTimer) {
        clearTimeout(this.autoTimer);
        this.autoTimer = null;
      }
    }

    _applyTemplate(str) {
      if (!str) return '';
      const t = this._t();
      return str.replace(/\{\{(\w+)\}\}/g, (_, key) => {
        const val = this.state.vars[key];
        if (val === undefined) return '';
        if (key === 'teaChoice' && t.teaMap && t.teaMap[val]) {
          return t.teaMap[val];
        }
        return String(val);
      });
    }

    _parseRichTokens(text) {
      const tokens = [];
      let i = 0;
      while (i < text.length) {
        if (text.startsWith('[[emphasis:', i)) {
          const end = text.indexOf(']]', i);
          if (end !== -1) {
            const inner = text.slice(i + 11, end);
            for (const ch of inner) tokens.push({ char: ch, cls: 'quiet-emphasis' });
            i = end + 2;
            continue;
          }
        }
        if (text.startsWith('[[pause:', i)) {
          const end = text.indexOf(']]', i);
          if (end !== -1) {
            const inner = text.slice(i + 8, end);
            for (const ch of inner) tokens.push({ char: ch, cls: 'soft-pause' });
            i = end + 2;
            continue;
          }
        }
        if (text[i] === '*') {
          const end = text.indexOf('*', i + 1);
          if (end !== -1) {
            const inner = text.slice(i + 1, end);
            for (const ch of inner) tokens.push({ char: ch, cls: 'thought' });
            i = end + 1;
            continue;
          }
        }
        tokens.push({ char: text[i], cls: null });
        i++;
      }
      return tokens;
    }

    _renderTokensTo(container, tokens, count) {
      container.innerHTML = '';
      let currentSpan = null;
      let currentCls = undefined;

      for (let i = 0; i < count; i++) {
        const t = tokens[i];
        if (t.cls !== currentCls) {
          currentCls = t.cls;
          if (currentCls) {
            currentSpan = document.createElement('span');
            currentSpan.className = currentCls;
            container.appendChild(currentSpan);
          } else {
            currentSpan = null;
          }
        }
        if (currentSpan) {
          currentSpan.textContent += t.char;
        } else {
          container.appendChild(document.createTextNode(t.char));
        }
      }
    }

    _updateBackground(bgId, mood, clockTime) {
      const lang = this.settings.language;
      const key = `${bgId}|${mood}|${clockTime}|${lang}`;
      if (this.currentBgKey === key) return;
      this.currentBgKey = key;

      const nextLayer = this.activeBgLayer === 'a' ? this.el.bgB : this.el.bgA;
      const prevLayer = this.activeBgLayer === 'a' ? this.el.bgA : this.el.bgB;

      nextLayer.innerHTML = this.art.renderBackgroundSVG(bgId, {
        mood,
        clockTime: clockTime || '17:15',
        lang
      });
      nextLayer.classList.add('active');
      prevLayer.classList.remove('active');
      this.activeBgLayer = this.activeBgLayer === 'a' ? 'b' : 'a';
    }

    _updateCharacter(visible, expr, pose, pos, effect) {
      const slot = this.el.linhSlot;
      if (!visible) {
        slot.classList.add('hidden-char');
        return;
      }

      slot.classList.remove(
        'hidden-char',
        'pos-left',
        'pos-center',
        'pos-right',
        'step-closer',
        'gentle-bounce',
        'subtle-lean'
      );
      slot.classList.add(`pos-${pos || 'center'}`);

      if (effect === 'closer') slot.classList.add('step-closer');
      if (effect === 'lean') slot.classList.add('subtle-lean');
      if (effect === 'bounce') {
        void slot.offsetWidth;
        slot.classList.add('gentle-bounce');
      }

      const targetKey = `${expr || 'smile'}|${pose || 'relaxed'}`;
      if (this.currentSpriteKey !== targetKey) {
        this.currentSpriteKey = targetKey;
        this.el.linhLayer.innerHTML = this.art.renderLinhSVG(expr || 'smile', pose || 'relaxed');
      }
    }

    _triggerSFX(sfx) {
      if (!sfx) return;
      if (sfx === 'chime') this.audio.playChime();
      else if (sfx === 'page') this.audio.playPageTurn();
      else if (sfx === 'tick') this.audio.playClockTick();
      else if (sfx === 'buzz') this.audio.playPhoneBuzz();
    }

    _renderCurrentStep(instant = false) {
      this._stopTimers();
      this.el.choicesOverlay.classList.add('hidden');

      const node = this.story.nodes[this.state.nodeId];
      if (!node) return;

      const steps = node.steps || [];
      const step = steps[this.state.stepIndex];
      if (!step) {
        if (node.choices) {
          this._renderChoices(node);
        } else if (node.ending) {
          this._showEnding(node.ending);
        } else if (typeof node.next === 'function') {
          this._goToNode(node.next(this.state.vars));
        } else if (node.next) {
          this._goToNode(node.next);
        }
        return;
      }

      if (!instant) {
        if (step.vars) Object.assign(this.state.vars, step.vars);
        if (step.bg) this.state.bg = step.bg;
        if (step.clock) this.state.clock = step.clock;
        if (step.location) this.state.location = step.location;
        if (step.mood) this.state.mood = step.mood;
        if (step.weather) this.state.weather = step.weather;
        if (step.charVisible !== undefined) this.state.charVisible = step.charVisible;
        if (step.charExpr) this.state.charExpr = step.charExpr;
        if (step.charPose) this.state.charPose = step.charPose;
        if (step.charPos) this.state.charPos = step.charPos;
        this.state.charEffect = step.charEffect || '';
      }

      const isPsych = this.state.mood === 'pale';
      const isSunset = this.state.mood === 'sunset';

      this._updateBackground(this.state.bg, this.state.mood, this.state.clock);
      this._updateCharacter(
        this.state.charVisible,
        this.state.charExpr,
        this.state.charPose,
        this.state.charPos,
        this.state.charEffect
      );
      this.atmosphere.setMode(this.state.weather);
      this.audio.setMood(this.state.mood);

      this.el.hudClock.textContent = this.state.clock;
      this.el.hudLocation.textContent = this._localizeLocation(this.state.location);
      this.el.sceneBadge.classList.toggle('psych', isPsych);
      this.el.dialogueBox.classList.toggle('psych-mode', isPsych);
      this.el.vignette.classList.toggle('psych-tight', isPsych);

      this.el.bgStage.classList.remove('zoom-in', 'psych-muted', 'psych-cold');
      if (isSunset) this.el.bgStage.classList.add('psych-muted');
      if (isPsych) this.el.bgStage.classList.add('psych-cold');
      if (this.state.charEffect === 'closer') this.el.bgStage.classList.add('zoom-in');

      if (!instant && step.sfx) this._triggerSFX(step.sfx);

      const rawSpeaker = step.speaker || '';
      const speaker = this._localizeSpeaker(rawSpeaker);
      this.el.speakerTag.className = 'speaker-tag';
      if (!speaker) {
        this.el.speakerTag.classList.add('narrator');
        this.el.speakerTag.textContent = '';
      } else {
        this.el.speakerTag.textContent = speaker;
        if (rawSpeaker === 'Minh') this.el.speakerTag.classList.add('protagonist');
        else if (step.eerieSpeaker) this.el.speakerTag.classList.add('psych-speaker');
      }

      const rawText = this._getLocalizedStepText(this.state.nodeId, this.state.stepIndex, step.text);
      const resolvedText = this._applyTemplate(rawText);
      this.currentTokens = this._parseRichTokens(resolvedText);
      this.tokenIndex = 0;
      this.el.dialogueText.innerHTML = '';
      this.el.nextArrow.classList.remove('visible');

      if (!instant) {
        const plainText = this.currentTokens.map((t) => t.char).join('');
        const lastEntry = this.state.history[this.state.history.length - 1];
        if (!lastEntry || lastEntry.text !== plainText || lastEntry.speaker !== speaker) {
          this.state.history.push({
            speaker: speaker || this._t().narratorLabel,
            text: plainText,
            isChoice: false
          });
          if (this.state.history.length > 140) this.state.history.shift();
        }
        if (this.state.stepIndex === 0) {
          this._writeSave('auto', true);
        }
      }

      if (instant) {
        this.tokenIndex = this.currentTokens.length;
        this._renderTokensTo(this.el.dialogueText, this.currentTokens, this.tokenIndex);
        this.el.nextArrow.classList.add('visible');
        this.isTyping = false;
      } else {
        this._startTypewriter(speaker, this.settings.textSpeed);
      }
    }

    _startTypewriter(speaker, speedMs) {
      if (this.skipMode) {
        this.tokenIndex = this.currentTokens.length;
        this._renderTokensTo(this.el.dialogueText, this.currentTokens, this.tokenIndex);
        this._onLineComplete();
        return;
      }

      this.isTyping = true;
      const tick = () => {
        if (!this.isTyping) return;
        this.tokenIndex++;
        this._renderTokensTo(this.el.dialogueText, this.currentTokens, this.tokenIndex);

        const ch = this.currentTokens[this.tokenIndex - 1]?.char;
        if (this.tokenIndex % 3 === 1 && ch && ch !== ' ') {
          this.audio.playTextBlip(speaker);
        }

        if (this.tokenIndex >= this.currentTokens.length) {
          this._onLineComplete();
        } else {
          const pause = (ch === '.' || ch === '…' || ch === '!' || ch === '?') ? speedMs * 4.2 : speedMs;
          this.typeTimer = setTimeout(tick, pause);
        }
      };

      this.typeTimer = setTimeout(tick, speedMs);
    }

    _onLineComplete() {
      this.isTyping = false;
      this.el.nextArrow.classList.add('visible');

      if (this.skipMode) {
        this.autoTimer = setTimeout(() => this.advance(), 110);
      } else if (this.autoMode) {
        const readDelay = Math.max(1500, Math.min(4800, this.currentTokens.length * 42));
        this.autoTimer = setTimeout(() => this.advance(), readDelay);
      }
    }

    advance() {
      this.audio.init();
      if (!this.el.choicesOverlay.classList.contains('hidden')) return;

      if (this.isTyping) {
        clearTimeout(this.typeTimer);
        this.isTyping = false;
        this.tokenIndex = this.currentTokens.length;
        this._renderTokensTo(this.el.dialogueText, this.currentTokens, this.tokenIndex);
        this._onLineComplete();
        return;
      }

      clearTimeout(this.autoTimer);
      const node = this.story.nodes[this.state.nodeId];
      if (!node) return;

      if (this.state.stepIndex + 1 < (node.steps ? node.steps.length : 0)) {
        this.state.stepIndex++;
        this._renderCurrentStep();
      } else if (node.choices) {
        this._renderChoices(node);
      } else if (node.ending) {
        this._showEnding(node.ending);
      } else if (typeof node.next === 'function') {
        this._goToNode(node.next(this.state.vars));
      } else if (node.next) {
        this._goToNode(node.next);
      }
    }

    _goToNode(nodeId) {
      this.state.nodeId = nodeId;
      this.state.stepIndex = 0;
      this._renderCurrentStep();
    }

    _renderChoices(node) {
      this.autoMode = false;
      this.skipMode = false;
      this.el.btnAuto.classList.remove('active');
      this.el.btnSkip.classList.remove('active');

      const indexedChoices = node.choices.map((c, origIndex) => ({ choice: c, origIndex }));
      const available = indexedChoices.filter(
        ({ choice }) => !choice.condition || choice.condition(this.state.vars)
      );

      this.el.choicePrompt.textContent = this._getLocalizedChoicePrompt(this.state.nodeId, node.choicePrompt);
      this.el.choicesList.innerHTML = '';

      available.forEach(({ choice, origIndex }, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-btn' + (choice.ominous ? ' subtle-ominous' : '');

        const num = document.createElement('span');
        num.className = 'choice-num';
        num.textContent = String(idx + 1);

        const label = document.createElement('span');
        const rawLabel = this._getLocalizedChoiceLabel(this.state.nodeId, origIndex, choice.label);
        label.textContent = this._applyTemplate(rawLabel);

        btn.appendChild(num);
        btn.appendChild(label);

        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.audio.playClick();
          if (choice.effects) choice.effects(this.state.vars);
          this.state.history.push({
            speaker: this._t().choiceLogLabel,
            text: label.textContent,
            isChoice: true
          });
          this.el.choicesOverlay.classList.add('hidden');
          const nextId = typeof choice.next === 'function' ? choice.next(this.state.vars) : choice.next;
          this._goToNode(nextId);
        });

        this.el.choicesList.appendChild(btn);
      });

      this.el.choicesOverlay.classList.remove('hidden');
    }

    _renderEndingText(endingId) {
      const baseEnding = this.story.endings.find((e) => e.id === endingId);
      if (!baseEnding) return;
      const ending = this._localizeEnding(baseEnding);

      this.el.endingTypePill.textContent = ending.badge;
      this.el.endingTitle.textContent = ending.title;
      this.el.endingSummary.textContent = this._applyTemplate(ending.summary);
      this.el.endingStats.textContent = this._t().statsLabel(
        this.state.vars.affection,
        this.state.vars.awareness
      );
    }

    _showEnding(endingId) {
      this._stopTimers();
      this.autoMode = false;
      this.skipMode = false;
      this.el.btnAuto.classList.remove('active');
      this.el.btnSkip.classList.remove('active');

      const ending = this.story.endings.find((e) => e.id === endingId);
      if (!ending) return;

      this.currentEndingId = endingId;
      this._unlockEnding(endingId);
      this._renderEndingText(endingId);
      this.el.endingScreen.classList.remove('hidden');
    }

    toggleAuto() {
      this.autoMode = !this.autoMode;
      if (this.autoMode) {
        this.skipMode = false;
        this.el.btnSkip.classList.remove('active');
      }
      this.el.btnAuto.classList.toggle('active', this.autoMode);
      if (this.autoMode && !this.isTyping) {
        this.advance();
      }
    }

    toggleSkip() {
      this.skipMode = !this.skipMode;
      if (this.skipMode) {
        this.autoMode = false;
        this.el.btnAuto.classList.remove('active');
      }
      this.el.btnSkip.classList.toggle('active', this.skipMode);
      if (this.skipMode) {
        this.advance();
      }
    }

    _readSaves() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY_SAVES);
        return raw ? JSON.parse(raw) : {};
      } catch (_) {
        return {};
      }
    }

    _writeSave(slotKey, silent = false) {
      const t = this._t();
      const saves = this._readSaves();
      const lastLine = this.state.history[this.state.history.length - 1]?.text || this.state.location;
      saves[slotKey] = {
        savedAt: new Date().toLocaleString(this.settings.language === 'en' ? 'en-US' : 'vi-VN'),
        location: this.state.location,
        clock: this.state.clock,
        preview: lastLine,
        state: JSON.parse(JSON.stringify(this.state))
      };
      try {
        localStorage.setItem(STORAGE_KEY_SAVES, JSON.stringify(saves));
        if (!silent) {
          this.showToast(slotKey === 'auto' ? t.toastSavedAuto : t.toastSavedSlot(slotKey));
        }
      } catch (_) {
        if (!silent) this.showToast(t.toastSaveFail);
      }
    }

    loadFromSlot(slotKey) {
      const saves = this._readSaves();
      const entry = saves[slotKey];
      if (!entry || !entry.state) return;

      this.audio.init();
      this.audio.setVolumes(this.settings.bgmVolume, this.settings.sfxVolume);
      this.state = JSON.parse(JSON.stringify(entry.state));
      this.currentBgKey = null;
      this.currentSpriteKey = null;
      this.currentEndingId = null;

      this.el.saveModal.classList.add('hidden');
      this.el.titleScreen.classList.add('hidden');
      this.el.endingScreen.classList.add('hidden');
      this.el.gameScreen.classList.remove('hidden');

      this._renderCurrentStep();
      this.showToast(this._t().toastLoaded);
    }

    openSaveModal(mode) {
      if (this.autoMode) this.toggleAuto();
      this.saveModalMode = mode;
      const t = this._t();
      this.el.saveModalTitle.textContent = mode === 'title' ? t.saveModalTitleLoad : t.saveModalTitleGame;
      this._renderSaveSlots();
      this.el.saveModal.classList.remove('hidden');
    }

    _renderSaveSlots() {
      const t = this._t();
      const saves = this._readSaves();
      const keys = ['auto', '1', '2', '3', '4', '5', '6'];
      this.el.slotsGrid.innerHTML = '';

      keys.forEach((key) => {
        const data = saves[key];
        const card = document.createElement('div');
        card.className = 'save-slot';

        const top = document.createElement('div');
        top.className = 'save-slot-top';
        const nameSpan = document.createElement('span');
        nameSpan.textContent = key === 'auto' ? t.autoSaveLabel : `${t.slotLabel} #${key}`;
        const timeSpan = document.createElement('span');
        timeSpan.textContent = data ? data.savedAt : t.slotEmpty;
        top.appendChild(nameSpan);
        top.appendChild(timeSpan);

        const preview = document.createElement('div');
        preview.className = 'save-slot-preview';
        preview.textContent = data ? `[${data.clock}] ${data.preview}` : t.slotEmptyPreview;

        const actions = document.createElement('div');
        actions.className = 'save-slot-actions';

        if (this.saveModalMode === 'game' && key !== 'auto') {
          const saveBtn = document.createElement('button');
          saveBtn.type = 'button';
          saveBtn.className = 'slot-btn';
          saveBtn.textContent = t.btnSaveHere;
          saveBtn.addEventListener('click', () => {
            this.audio.playClick();
            this._writeSave(key);
            this._renderSaveSlots();
          });
          actions.appendChild(saveBtn);
        }

        const loadBtn = document.createElement('button');
        loadBtn.type = 'button';
        loadBtn.className = 'slot-btn';
        loadBtn.textContent = t.btnLoadSlot;
        loadBtn.disabled = !data;
        loadBtn.addEventListener('click', () => {
          this.audio.playClick();
          this.loadFromSlot(key);
        });
        actions.appendChild(loadBtn);

        card.appendChild(top);
        card.appendChild(preview);
        card.appendChild(actions);
        this.el.slotsGrid.appendChild(card);
      });
    }

    openHistoryModal() {
      if (this.autoMode) this.toggleAuto();
      this.el.historyList.innerHTML = '';
      if (this.state.history.length === 0) {
        const empty = document.createElement('div');
        empty.style.color = '#8a6978';
        empty.textContent = this._t().historyEmpty;
        this.el.historyList.appendChild(empty);
      } else {
        this.state.history.forEach((entry) => {
          const item = document.createElement('div');
          item.className = 'log-entry' + (entry.isChoice ? ' choice-log' : '');
          const sp = document.createElement('div');
          sp.className = 'log-speaker';
          sp.textContent = entry.speaker;
          const tx = document.createElement('div');
          tx.className = 'log-text';
          tx.textContent = entry.text;
          item.appendChild(sp);
          item.appendChild(tx);
          this.el.historyList.appendChild(item);
        });
      }
      this.el.historyModal.classList.remove('hidden');
      this.el.historyList.scrollTop = this.el.historyList.scrollHeight;
    }

    _readUnlockedEndings() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY_ENDINGS);
        return raw ? JSON.parse(raw) : [];
      } catch (_) {
        return [];
      }
    }

    _unlockEnding(endingId) {
      const list = this._readUnlockedEndings();
      if (!list.includes(endingId)) {
        list.push(endingId);
        try {
          localStorage.setItem(STORAGE_KEY_ENDINGS, JSON.stringify(list));
        } catch (_) {}
      }
    }

    openEndingsModal() {
      if (this.autoMode) this.toggleAuto();
      const t = this._t();
      const unlocked = this._readUnlockedEndings();
      this.el.endingsList.innerHTML = '';

      this.story.endings.forEach((baseEnding) => {
        const ending = this._localizeEnding(baseEnding);
        const isOpen = unlocked.includes(ending.id);
        const card = document.createElement('div');
        card.className = 'ending-card' + (isOpen ? ' unlocked' : '');

        const head = document.createElement('div');
        head.className = 'ending-card-head';

        const title = document.createElement('strong');
        title.textContent = isOpen ? ending.title : t.endingLockedTitle;

        const badge = document.createElement('span');
        badge.className = 'ending-badge';
        badge.textContent = isOpen ? ending.badge : t.endingLockedBadge;

        head.appendChild(title);
        head.appendChild(badge);

        const desc = document.createElement('div');
        desc.style.fontSize = '0.9rem';
        desc.style.color = isOpen ? '#4f313f' : '#8a6b78';
        desc.textContent = isOpen ? ending.galleryText : `${t.endingHintPrefix}${ending.hint}`;

        card.appendChild(head);
        card.appendChild(desc);
        this.el.endingsList.appendChild(card);
      });

      this.el.endingsModal.classList.remove('hidden');
    }

    openSettingsModal() {
      if (this.autoMode) this.toggleAuto();
      this.el.settingsModal.classList.remove('hidden');
    }

    showToast(msg) {
      this.el.toast.textContent = msg;
      this.el.toast.classList.add('visible');
      clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => {
        this.el.toast.classList.remove('visible');
      }, 2200);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    global.VNApp = new VNEngine();
  });
})(window);
