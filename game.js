// =========================================================================
// HOT BULLET - MOTOR DEL JUEGO V4 (BARRIDO DE IDIOMAS & MAPAS CON PAREDES)
// © 2026 icerix - Todos los derechos reservados
// =========================================================================

(function() {
  'use strict';

  // =========================================================================
  // DICCIONARIO BILINGÜE EXHAUSTIVO (ES / EN)
  // =========================================================================
  let currentLang = 'es';
  const translations = {
    es: {
      time: 'TIEMPO',
      holder_label: 'PORTADOR DE LA BALA',
      bullet_free: '¡BALA LIBRE!',
      tagline: '1 ARMA. 1 BALA. 10 SEGUNDOS. QUIEN LA TENGA AL FINAL GANA.',
      mode_solo: 'MODO SOLO (VS BOTS)',
      mode_online: 'MULTIJUGADOR ONLINE (RENDER)',
      controls_btn: '🎮 TUS CONTROLES',
      total_players_label: 'JUGADORES EN LA ARENA:',
      btn_20_max: '🔥 20 MÁX',
      round_duration_label: 'DURACIÓN:',
      dur_45: '45 Segundos',
      dur_60: '60 Segundos',
      dur_90: '90 Segundos',
      dur_120: '120 Segundos',
      map_selection_label: 'MAPA DE ARENA:',
      map_random_info: '🎲 ALEATORIO (4 ARENAS)',
      start_game_btn: '▶ INICIAR PARTIDA',
      join_room_btn: '🚪 UNIRSE A SALA',
      create_room_btn: '➕ CREAR NUEVA SALA (MÁX 20)',
      room_code_label: 'CÓDIGO DE SALA:',
      server_url_label: 'URL SERVIDOR (RENDER):',
      online_desc: 'Partidas masivas de hasta 20 jugadores en salas online alojadas en Render.com.',
      your_controls_title: '🎮 TUS CONTROLES',
      your_controls_sub: 'Configuración de combate para tu personaje',
      ctrl_move_title: 'MOVERSE',
      ctrl_keys_label: 'Teclas',
      or_label: 'o',
      ctrl_sprint_title: 'SPRINT (CORRER)',
      ctrl_sprint_desc: 'Mantén SHIFT o C (consume barra de estamina)',
      ctrl_dash_title: 'DASH (EVASIÓN VELOZ)',
      ctrl_dash_desc: 'Presiona BARRA ESPACIADORA (Impulso rápido, cooldown 1.8s)',
      ctrl_action_title: 'DISPARAR / TACKLE',
      ctrl_action_desc: 'Presiona F o ENTER (Dispara si tienes la bala, embiste si no)',
      rule_instant_title: 'AGARRE INSTANTÁNEO:',
      rule_instant_body: '¡Toca la bala libre para conseguirla al instante!',
      rule_steal_title: 'ROBO POR EMPUJÓN:',
      rule_steal_body: 'Embiste al portador para que suelte la bala y salga disparada al azar.',
      rule_events_title: 'EVENTOS DE BALA:',
      rule_events_body: '¡Atento si la bala se multiplica x3 con señuelos falsos o acelera a hiper-velocidad!',
      understood_btn: 'ENTENDIDO',
      auth_title: 'PERFIL DE JUGADOR',
      guest_tab: 'INVITADO',
      login_tab: 'INICIAR SESIÓN',
      register_tab: 'REGISTRO',
      guest_info: 'Juega al instante sin cuenta. Tu tiempo jugado se almacenará en este navegador.',
      guest_name_label: 'APODO DE JUGADOR:',
      placeholder_nickname: 'Tu Apodo',
      play_as_guest_btn: 'JUGAR COMO INVITADO',
      email_label: 'EMAIL:',
      password_label: 'CONTRASEÑA:',
      username_label: 'NOMBRE DE USUARIO:',
      login_btn: 'ENTRAR',
      register_btn: 'CREAR CUENTA',
      placeholder_room_code: 'EJ: ARENA20',
      game_over_title: '¡TIEMPO AGOTADO!',
      play_again_btn: '🔄 JUGAR DE NUEVO',
      main_menu_btn: '🏠 MENÚ PRINCIPAL',
      pause_title: 'JUEGO EN PAUSA',
      resume_btn: 'CONTINUAR',
      restart_btn: 'REINICIAR',
      sudden_death_alert: '¡MUERTE SÚBITA! ¡EL PRIMERO QUE LA TOQUE GANA!',
      round_started: '¡RONDA INICIADA! ¡CONSIGUE LA BALA!',
      overheat_msg: '¡OVERHEAT! {player} PERDIÓ LA BALA',
      stole_msg: '¡{p1} LE QUITÓ LA BALA A {p2}!',
      captured_msg: '¡{player} AGARRÓ LA BALA!',
      event_triple_title: '¡TRIPLE BALA! (CLONES)',
      event_triple_desc: '¡2 SON SEÑUELOS FALSOS! ¡ENCUENTRA LA REAL!',
      fake_bullet_popped: '¡ERA UN SEÑUELO FALSO!',
      event_hyper_title: '¡BALA SUPERSÓNICA!',
      event_hyper_desc: '¡VELOCIDAD 220% Y REBOTES ELÉCTRICOS!',
      event_phantom_title: '¡BALA FANTASMA!',
      event_phantom_desc: '¡CAMUFLADA Y SEMI-INVISIBLE!',
      event_invert_title: '¡GLITCH DEL SISTEMA!',
      event_invert_desc: '¡CONTROLES INVERTIDOS POR 7s!',
      powerup_shield: '¡ESCUDO ACTIVADO!',
      powerup_turbo: '¡SUPER TURBO!',
      powerup_magnet: '¡IMÁN DE BALA!',
      powerup_shockwave: '¡ONDA EXPANSIVA!',
      stat_champion: 'CAMPEÓN DE LA ARENA:',
      stat_retained: 'VECES QUE RETUVO LA BALA:',
      stat_tackles: 'EMPUJONES EXITOSOS:',
      stat_mode: 'MODO FINAL:',
      win_detail_normal: '¡Tenía el arma y la bala en su mano al expirar el tiempo!',
      win_detail_sudden: '¡Tocó la bala en plena Muerte Súbita!',
      copyright: '© 2026 icerix - Todos los derechos reservados'
    },
    en: {
      time: 'TIME',
      holder_label: 'BULLET HOLDER',
      bullet_free: 'BULLET FREE!',
      tagline: '1 GUN. 1 BULLET. 10 SECONDS. HOLD IT AT THE END TO WIN.',
      mode_solo: 'SOLO MODE (VS BOTS)',
      mode_online: 'ONLINE MULTIPLAYER (RENDER)',
      controls_btn: '🎮 YOUR CONTROLS',
      total_players_label: 'PLAYERS IN ARENA:',
      btn_20_max: '🔥 20 MAX',
      round_duration_label: 'DURATION:',
      dur_45: '45 Seconds',
      dur_60: '60 Seconds',
      dur_90: '90 Seconds',
      dur_120: '120 Seconds',
      map_selection_label: 'ARENA MAP:',
      map_random_info: '🎲 RANDOM (4 ARENAS)',
      start_game_btn: '▶ START MATCH',
      join_room_btn: '🚪 JOIN ROOM',
      create_room_btn: '➕ CREATE NEW ROOM (MAX 20)',
      room_code_label: 'ROOM CODE:',
      server_url_label: 'SERVER URL (RENDER):',
      online_desc: 'Massive matches up to 20 players in online rooms hosted on Render.com.',
      your_controls_title: '🎮 YOUR CONTROLS',
      your_controls_sub: 'Combat layout for your character',
      ctrl_move_title: 'MOVEMENT',
      ctrl_keys_label: 'Keys',
      or_label: 'or',
      ctrl_sprint_title: 'SPRINT (RUN)',
      ctrl_sprint_desc: 'Hold SHIFT or C (consumes stamina bar)',
      ctrl_dash_title: 'DASH (QUICK DODGE)',
      ctrl_dash_desc: 'Press SPACEBAR (Instant burst, cooldown 1.8s)',
      ctrl_action_title: 'SHOOT / TACKLE',
      ctrl_action_desc: 'Press F or ENTER (Shoots if holding bullet, tackles otherwise)',
      rule_instant_title: 'INSTANT GRAB:',
      rule_instant_body: 'Touch the free bullet to grab it instantly!',
      rule_steal_title: 'SHOVE & STEAL:',
      rule_steal_body: 'Tackle the holder to make them drop the bullet randomly.',
      rule_events_title: 'BULLET EVENTS:',
      rule_events_body: 'Watch out if the bullet splits x3 with decoys or reaches hyper-speed!',
      understood_btn: 'UNDERSTOOD',
      auth_title: 'PLAYER PROFILE',
      guest_tab: 'GUEST',
      login_tab: 'LOG IN',
      register_tab: 'SIGN UP',
      guest_info: 'Play immediately without an account. Your playtime will be stored in this browser.',
      guest_name_label: 'PLAYER NICKNAME:',
      placeholder_nickname: 'Your Nickname',
      play_as_guest_btn: 'PLAY AS GUEST',
      email_label: 'EMAIL:',
      password_label: 'PASSWORD:',
      username_label: 'USERNAME:',
      login_btn: 'SIGN IN',
      register_btn: 'CREATE ACCOUNT',
      placeholder_room_code: 'EG: ARENA20',
      game_over_title: 'TIME IS UP!',
      play_again_btn: '🔄 PLAY AGAIN',
      main_menu_btn: '🏠 MAIN MENU',
      pause_title: 'GAME PAUSED',
      resume_btn: 'RESUME',
      restart_btn: 'RESTART',
      sudden_death_alert: 'SUDDEN DEATH! FIRST TO TOUCH THE BULLET WINS!',
      round_started: 'ROUND STARTED! GET THE BULLET!',
      overheat_msg: 'OVERHEAT! {player} LOST THE BULLET',
      stole_msg: '{p1} STOLE THE BULLET FROM {p2}!',
      captured_msg: '{player} GRABBED THE BULLET!',
      event_triple_title: 'TRIPLE BULLET! (CLONES)',
      event_triple_desc: '2 ARE FAKE DECOYS! FIND THE REAL ONE!',
      fake_bullet_popped: 'IT WAS A FAKE DECOY!',
      event_hyper_title: 'SUPERSONIC BULLET!',
      event_hyper_desc: '220% SPEED & ELECTRIC BOUNCES!',
      event_phantom_title: 'PHANTOM BULLET!',
      event_phantom_desc: 'CLOAKED & SEMI-INVISIBLE!',
      event_invert_title: 'SYSTEM GLITCH!',
      event_invert_desc: 'INVERTED CONTROLS FOR 7s!',
      powerup_shield: 'SHIELD ACTIVATED!',
      powerup_turbo: 'SUPER TURBO!',
      powerup_magnet: 'BULLET MAGNET!',
      powerup_shockwave: 'SHOCKWAVE PULSE!',
      stat_champion: 'ARENA CHAMPION:',
      stat_retained: 'TIMES HELD THE BULLET:',
      stat_tackles: 'SUCCESSFUL TACKLES:',
      stat_mode: 'FINISH MODE:',
      win_detail_normal: 'Held the gun and bullet at round end!',
      win_detail_sudden: 'Touched the bullet in Sudden Death!',
      copyright: '© 2026 icerix - All rights reserved'
    }
  };

  function t(key, params = {}) {
    let str = (translations[currentLang] && translations[currentLang][key]) || key;
    for (const [k, v] of Object.entries(params)) {
      str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), v);
    }
    return str;
  }

  function setLanguage(lang) {
    currentLang = lang;
    document.querySelectorAll('.btn-lang').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    // Traducir todos los elementos con data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[currentLang][key]) el.innerText = translations[currentLang][key];
    });

    // Traducir todos los placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (translations[currentLang][key]) el.placeholder = translations[currentLang][key];
    });

    const cp = document.getElementById('copyright-text');
    if (cp) cp.innerText = t('copyright');
    updatePlayerCountUI();
  }

  // 20 Colores Neón Únicos
  const PLAYER_COLORS = [
    '#ff3366', '#00e5ff', '#ffea00', '#76ff03',
    '#ff00bb', '#00ffcc', '#ff9900', '#aa00ff',
    '#00b0ff', '#ff1744', '#1de9b6', '#f50057',
    '#651fff', '#3d5afe', '#00e676', '#ffc400',
    '#ff6d00', '#00b8d4', '#e040fb', '#c6ff00'
  ];

  // =========================================================================
  // MAPAS RADICALMENTE DIFERENTES CON PAREDES Y PASILLOS
  // =========================================================================
  const MAP_DEFINITIONS = [
    {
      name: 'CYBER LABYRINTH',
      color: '#00f0ff',
      description: 'Pasillos estrechos con muros en T y L para rebotes angulares continuos.',
      bumpers: [
        { x: 0.5, y: 0.5, radius: 48, color: '#ff3300' },
        { x: 0.2, y: 0.2, radius: 36, color: '#ff0055' },
        { x: 0.8, y: 0.2, radius: 36, color: '#00e5ff' },
        { x: 0.2, y: 0.8, radius: 36, color: '#76ff03' },
        { x: 0.8, y: 0.8, radius: 36, color: '#ffea00' }
      ],
      // Muros en L y T formando pasillos
      walls: [
        { x: 0.32, y: 0.32, w: 0.36, h: 0.022 }, // Muro superior central
        { x: 0.32, y: 0.66, w: 0.36, h: 0.022 }, // Muro inferior central
        { x: 0.32, y: 0.32, w: 0.022, h: 0.16 }, // Brazo izq sup
        { x: 0.66, y: 0.32, w: 0.022, h: 0.16 }, // Brazo der sup
        { x: 0.32, y: 0.52, w: 0.022, h: 0.16 }, // Brazo izq inf
        { x: 0.66, y: 0.52, w: 0.022, h: 0.16 }  // Brazo der inf
      ]
    },
    {
      name: 'THE 4 FORTRESSES',
      color: '#ff0055',
      description: 'Cuatro búnkeres esquineros con aberturas y un patio central abierto.',
      bumpers: [
        { x: 0.4, y: 0.5, radius: 42, color: '#ffea00' },
        { x: 0.6, y: 0.5, radius: 42, color: '#ffea00' },
        { x: 0.5, y: 0.4, radius: 42, color: '#00e5ff' },
        { x: 0.5, y: 0.6, radius: 42, color: '#00e5ff' }
      ],
      // Muros formando 4 búnkeres en las esquinas con puertas
      walls: [
        // Fortaleza Sup-Izq
        { x: 0.14, y: 0.26, w: 0.14, h: 0.022 },
        { x: 0.26, y: 0.14, w: 0.022, h: 0.14 },
        // Fortaleza Sup-Der
        { x: 0.72, y: 0.26, w: 0.14, h: 0.022 },
        { x: 0.72, y: 0.14, w: 0.022, h: 0.14 },
        // Fortaleza Inf-Izq
        { x: 0.14, y: 0.72, w: 0.14, h: 0.022 },
        { x: 0.26, y: 0.72, w: 0.022, h: 0.14 },
        // Fortaleza Inf-Der
        { x: 0.72, y: 0.72, w: 0.14, h: 0.022 },
        { x: 0.72, y: 0.72, w: 0.022, h: 0.14 }
      ]
    },
    {
      name: 'NEON PILLARS',
      color: '#76ff03',
      description: 'Ocho pilares y columnas que forman túneles longitudinales y transversales.',
      bumpers: [
        { x: 0.5, y: 0.5, radius: 60, color: '#76ff03' },
        { x: 0.5, y: 0.18, radius: 35, color: '#ff3300' },
        { x: 0.5, y: 0.82, radius: 35, color: '#ff3300' }
      ],
      // 8 Pilares rectangulares gruesos
      walls: [
        { x: 0.28, y: 0.25, w: 0.05, h: 0.14 },
        { x: 0.67, y: 0.25, w: 0.05, h: 0.14 },
        { x: 0.28, y: 0.61, w: 0.05, h: 0.14 },
        { x: 0.67, y: 0.61, w: 0.05, h: 0.14 },
        { x: 0.16, y: 0.46, w: 0.12, h: 0.04 },
        { x: 0.72, y: 0.46, w: 0.12, h: 0.04 }
      ]
    },
    {
      name: 'THE VORTEX',
      color: '#ffe600',
      description: 'Barreras en cruz y túneles concéntricos que aceleran la trayectoria de la bala.',
      bumpers: [
        { x: 0.24, y: 0.5, radius: 46, color: '#ff0055' },
        { x: 0.76, y: 0.5, radius: 46, color: '#00e5ff' },
        { x: 0.5, y: 0.24, radius: 46, color: '#76ff03' },
        { x: 0.5, y: 0.76, radius: 46, color: '#ffea00' }
      ],
      walls: [
        // Cruz central con pasaje abierto
        { x: 0.485, y: 0.34, w: 0.03, h: 0.12 },
        { x: 0.485, y: 0.54, w: 0.03, h: 0.12 },
        { x: 0.34, y: 0.485, w: 0.12, h: 0.03 },
        { x: 0.54, y: 0.485, w: 0.12, h: 0.03 }
      ]
    }
  ];

  let currentMap = MAP_DEFINITIONS[0];

  // Configuración de Arena
  let ARENA_SIZE = 1000;
  const PLAYER_RADIUS = 24;
  const BULLET_RADIUS = 12;
  const BULLET_BASE_SPEED = 580;
  const MAX_HOLD_TIME = 10.0;

  // Canvas y Contexto
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');

  // Elementos DOM
  const menuScreen = document.getElementById('menu-screen');
  const gameOverScreen = document.getElementById('game-over-screen');
  const pauseScreen = document.getElementById('pause-screen');
  const controlsModal = document.getElementById('controls-modal');
  const authModal = document.getElementById('auth-modal');
  const gameHud = document.getElementById('game-hud');
  const roundTimerEl = document.getElementById('round-timer');
  const bulletHolderNameEl = document.getElementById('bullet-holder-name');
  const playersAliveBadge = document.getElementById('players-alive-badge');
  const mapNameBadge = document.getElementById('map-name-badge');
  const screenAlertEl = document.getElementById('screen-alert');
  const eventAlertBox = document.getElementById('event-alert-box');
  const eventTitleEl = document.getElementById('event-title');
  const eventDescEl = document.getElementById('event-desc');
  const eventHudBanner = document.getElementById('event-hud-banner');
  const eventHudText = document.getElementById('event-hud-text');
  const winnerNameEl = document.getElementById('winner-name');
  const winnerDescEl = document.getElementById('winner-description');
  const postgameStatsEl = document.getElementById('postgame-stats');

  const btnStartGame = document.getElementById('btn-start-game');
  const btnPlayAgain = document.getElementById('btn-play-again');
  const btnMainMenu = document.getElementById('btn-main-menu');
  const btnToggleSound = document.getElementById('btn-toggle-sound');
  const btnPause = document.getElementById('btn-pause');
  const btnResume = document.getElementById('btn-resume');
  const btnRestart = document.getElementById('btn-restart');
  const btnPauseRestart = document.getElementById('btn-pause-restart');
  const btnPauseMenu = document.getElementById('btn-pause-menu');
  const btnOpenControls = document.getElementById('btn-open-controls');
  const btnCloseControls = document.getElementById('btn-close-controls');
  const btnOpenAuth = document.getElementById('btn-open-auth');
  const btnCloseAuth = document.getElementById('btn-close-auth');
  const selectDuration = document.getElementById('select-duration');

  const tabSolo = document.getElementById('tab-solo');
  const tabOnline = document.getElementById('tab-online');
  const panelSolo = document.getElementById('panel-solo');
  const panelOnline = document.getElementById('panel-online');
  const sliderBots = document.getElementById('slider-bots');
  const displayTotalPlayers = document.getElementById('display-total-players');

  let totalPlayersCount = 4;

  const userDisplayNameEl = document.getElementById('user-display-name');
  const userTimePlayedEl = document.getElementById('user-time-played');
  const tabGuest = document.getElementById('tab-guest');
  const tabLogin = document.getElementById('tab-login');
  const tabRegister = document.getElementById('tab-register');
  const panelGuestAuth = document.getElementById('panel-guest-auth');
  const panelLoginAuth = document.getElementById('panel-login-auth');
  const panelRegisterAuth = document.getElementById('panel-register-auth');
  const inputGuestName = document.getElementById('input-guest-name');
  const btnSaveGuest = document.getElementById('btn-save-guest');
  const btnSubmitLogin = document.getElementById('btn-submit-login');
  const btnSubmitRegister = document.getElementById('btn-submit-register');
  const authStatusMsg = document.getElementById('auth-status-msg');

  const btnJoinRoom = document.getElementById('btn-join-room');
  const btnCreateRoom = document.getElementById('btn-create-room');
  const inputRoomCode = document.getElementById('input-room-code');
  const inputRenderUrl = document.getElementById('input-render-url');
  const onlineStatusMsg = document.getElementById('online-status-msg');
  let wsClient = null;

  // =========================================================================
  // AUTOCONEXIÓN INTELIGENTE DE URL
  // Si está alojado en Render u otro host, deduce automáticamente wss://host
  // =========================================================================
  const autoHost = window.location.host;
  const isSecure = window.location.protocol === 'https:';
  const detectedWsUrl = (autoHost && autoHost !== '') ? `${isSecure ? 'wss:' : 'ws:'}//${autoHost}` : 'ws://localhost:3000';
  inputRenderUrl.value = detectedWsUrl;

  let gameState = 'MENU';
  let roundDuration = 60;
  let timeRemaining = 60;
  let suddenDeath = false;
  let lastTime = 0;
  let screenShake = 0;
  let matchPlaytimeAccumulator = 0;

  let currentEvent = null;
  let eventTimer = 0;
  let nextEventIn = 20;

  let fakeBullets = [];

  const activeKeys = new Set();
  window.addEventListener('keydown', (e) => {
    activeKeys.add(e.code);
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftLeft', 'ShiftRight'].includes(e.code) && gameState === 'PLAYING') {
      e.preventDefault();
    }
    if (e.code === 'KeyP' || e.code === 'Escape') togglePause();
  });
  window.addEventListener('keyup', (e) => activeKeys.delete(e.code));

  // Partículas
  class Particle {
    constructor(x, y, vx, vy, color, size, life) {
      this.x = x; this.y = y; this.vx = vx; this.vy = vy;
      this.color = color; this.size = size; this.life = life; this.maxLife = life;
    }
    update(dt) { this.x += this.vx * dt; this.y += this.vy * dt; this.life -= dt; this.size *= 0.95; }
    draw(ctx) {
      const alpha = Math.max(0, this.life / this.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = this.color;
      ctx.shadowColor = this.color;
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.arc(this.x, this.y, Math.max(1, this.size), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  let particles = [];
  function createExplosion(x, y, color, count = 16, speed = 220) {
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const spd = speed * (0.4 + Math.random() * 0.8);
      particles.push(new Particle(x, y, Math.cos(a) * spd, Math.sin(a) * spd, color, Math.random() * 5 + 2, Math.random() * 0.35 + 0.15));
    }
  }

  // Bala Falsa Señuelo (Triple Bala)
  class FakeBullet {
    constructor(x, y, vx, vy) {
      this.x = x; this.y = y; this.vx = vx; this.vy = vy;
      this.radius = BULLET_RADIUS;
      this.isFake = true;
    }
    update(dt) {
      this.x += this.vx * dt;
      this.y += this.vy * dt;
      const m = this.radius + 8;
      if (this.x < m) { this.x = m; this.vx = Math.abs(this.vx); }
      else if (this.x > ARENA_SIZE - m) { this.x = ARENA_SIZE - m; this.vx = -Math.abs(this.vx); }
      if (this.y < m) { this.y = m; this.vy = Math.abs(this.vy); }
      else if (this.y > ARENA_SIZE - m) { this.y = ARENA_SIZE - m; this.vy = -Math.abs(this.vy); }
    }
    draw(ctx) {
      ctx.save();
      ctx.shadowColor = '#00f0ff';
      ctx.shadowBlur = 15;
      ctx.globalAlpha = 0.85 + Math.sin(performance.now() * 0.02) * 0.15;
      const grad = ctx.createRadialGradient(this.x, this.y, 2, this.x, this.y, this.radius);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.5, '#ffea00');
      grad.addColorStop(1, '#00f0ff');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#00f0ff';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }
  }

  // Clase Bala "Hot Bullet"
  class HotBullet {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = ARENA_SIZE / 2;
      this.y = ARENA_SIZE / 2;
      const a = Math.random() * Math.PI * 2;
      this.vx = Math.cos(a) * BULLET_BASE_SPEED;
      this.vy = Math.sin(a) * BULLET_BASE_SPEED;
      this.radius = BULLET_RADIUS;
      this.holder = null;
      this.holdTimer = MAX_HOLD_TIME;
      this.lastTickSec = 10;
      this.trailTimer = 0;
      this.immunityTimer = 0;
      this.immunePlayer = null;
    }

    update(dt, players) {
      if (this.holder) {
        this.x = this.holder.x + Math.cos(this.holder.aimAngle) * 22;
        this.y = this.holder.y + Math.sin(this.holder.aimAngle) * 22;
        this.holdTimer -= dt;
        const currentSec = Math.ceil(this.holdTimer);

        if (currentSec !== this.lastTickSec && currentSec > 0 && currentSec <= 5) {
          window.audioEngine.playCountdownTick(currentSec);
          this.lastTickSec = currentSec;
        }

        if (this.holdTimer < 4.0) {
          this.trailTimer += dt;
          if (this.trailTimer > 0.08) {
            this.trailTimer = 0;
            particles.push(new Particle(
              this.x + (Math.random() - 0.5) * 8, this.y + (Math.random() - 0.5) * 8,
              (Math.random() - 0.5) * 30, -Math.random() * 40 - 15,
              '#ff3300', Math.random() * 4 + 2, 0.35
            ));
          }
        }

        if (this.holdTimer <= 0) this.triggerOverheat();
        return;
      }

      if (this.immunityTimer > 0) {
        this.immunityTimer -= dt;
        if (this.immunityTimer <= 0) this.immunePlayer = null;
      }

      const speedMult = currentEvent === 'HYPER' ? 2.2 : 1.0;
      this.x += this.vx * speedMult * dt;
      this.y += this.vy * speedMult * dt;

      this.trailTimer += dt;
      if (this.trailTimer > (currentEvent === 'HYPER' ? 0.007 : 0.015)) {
        this.trailTimer = 0;
        particles.push(new Particle(
          this.x, this.y,
          -this.vx * 0.08 + (Math.random() - 0.5) * 20, -this.vy * 0.08 + (Math.random() - 0.5) * 20,
          currentEvent === 'HYPER' ? '#00f0ff' : '#ffea00',
          Math.random() * 5 + 3, 0.25
        ));
      }

      // Rebote paredes exteriores
      const m = this.radius + 8;
      let bounced = false;
      if (this.x < m) { this.x = m; this.vx = Math.abs(this.vx); bounced = true; }
      else if (this.x > ARENA_SIZE - m) { this.x = ARENA_SIZE - m; this.vx = -Math.abs(this.vx); bounced = true; }
      if (this.y < m) { this.y = m; this.vy = Math.abs(this.vy); bounced = true; }
      else if (this.y > ARENA_SIZE - m) { this.y = ARENA_SIZE - m; this.vy = -Math.abs(this.vy); bounced = true; }

      // Rebote en Bumpers
      for (const obs of currentMap.bumpers) {
        const bx = obs.x * ARENA_SIZE;
        const by = obs.y * ARENA_SIZE;
        const dx = this.x - bx;
        const dy = this.y - by;
        const dist = Math.hypot(dx, dy);
        const minDist = this.radius + obs.radius;
        if (dist < minDist) {
          const nx = dx / (dist || 1);
          const ny = dy / (dist || 1);
          this.x = bx + nx * minDist;
          this.y = by + ny * minDist;
          const dot = this.vx * nx + this.vy * ny;
          this.vx = (this.vx - 2 * dot * nx) * 1.04;
          this.vy = (this.vy - 2 * dot * ny) * 1.04;
          createExplosion(this.x, this.y, obs.color, 10, 160);
          bounced = true;
        }
      }

      // =========================================================================
      // REBOTE PRECISO EN MUROS Y PAREDES DEL MAPA
      // =========================================================================
      for (const w of currentMap.walls) {
        const wx = w.x * ARENA_SIZE;
        const wy = w.y * ARENA_SIZE;
        const ww = w.w * ARENA_SIZE;
        const wh = w.h * ARENA_SIZE;

        if (this.x + this.radius > wx && this.x - this.radius < wx + ww &&
            this.y + this.radius > wy && this.y - this.radius < wy + wh) {
          const overlapL = (this.x + this.radius) - wx;
          const overlapR = (wx + ww) - (this.x - this.radius);
          const overlapT = (this.y + this.radius) - wy;
          const overlapB = (wy + wh) - (this.y - this.radius);
          const minO = Math.min(overlapL, overlapR, overlapT, overlapB);

          if (minO === overlapL) { this.x = wx - this.radius; this.vx = -Math.abs(this.vx); }
          else if (minO === overlapR) { this.x = wx + ww + this.radius; this.vx = Math.abs(this.vx); }
          else if (minO === overlapT) { this.y = wy - this.radius; this.vy = -Math.abs(this.vy); }
          else { this.y = wy + wh + this.radius; this.vy = Math.abs(this.vy); }

          createExplosion(this.x, this.y, currentMap.color, 8, 140);
          bounced = true;
        }
      }

      if (bounced) {
        window.audioEngine.playBounce();
        screenShake = Math.max(screenShake, currentEvent === 'HYPER' ? 5 : 2);
      }

      // AGARRE INSTANTÁNEO
      for (const p of players) {
        if (!p.active || p === this.immunePlayer) continue;
        const dist = Math.hypot(this.x - p.x, this.y - p.y);
        if (dist < this.radius + p.radius) {
          this.capturedBy(p);
          break;
        }
      }
    }

    capturedBy(player) {
      this.holder = player;
      player.hasBullet = true;
      player.bulletsPossessedCount++;
      this.holdTimer = MAX_HOLD_TIME;
      this.lastTickSec = 10;
      this.immunePlayer = null;
      fakeBullets = [];

      window.audioEngine.playPickup();
      createExplosion(player.x, player.y, '#00f0ff', 20, 200);
      triggerAlert(t('captured_msg', { player: player.name }), player.color);
      updateHudHolder(player);
    }

    shoot(directionAngle, speed = 860) {
      if (!this.holder) return;
      const shooter = this.holder;
      shooter.hasBullet = false;
      this.holder = null;
      this.immunePlayer = shooter;
      this.immunityTimer = 0.4;

      this.x = shooter.x + Math.cos(directionAngle) * (shooter.radius + this.radius + 6);
      this.y = shooter.y + Math.sin(directionAngle) * (shooter.radius + this.radius + 6);
      this.vx = Math.cos(directionAngle) * speed;
      this.vy = Math.sin(directionAngle) * speed;

      shooter.vx -= Math.cos(directionAngle) * 240;
      shooter.vy -= Math.sin(directionAngle) * 240;

      window.audioEngine.playShoot();
      createExplosion(this.x, this.y, '#ffe600', 16, 200);
      screenShake = Math.max(screenShake, 5);
      updateHudHolder(null);
    }

    triggerOverheat() {
      if (!this.holder) return;
      const exHolder = this.holder;
      exHolder.hasBullet = false;
      exHolder.stunnedTimer = 0.6;
      this.holder = null;

      const randomAngle = Math.random() * Math.PI * 2;
      this.immunePlayer = exHolder;
      this.immunityTimer = 0.5;

      this.x = exHolder.x + Math.cos(randomAngle) * (exHolder.radius + this.radius + 8);
      this.y = exHolder.y + Math.sin(randomAngle) * (exHolder.radius + this.radius + 8);
      this.vx = Math.cos(randomAngle) * (BULLET_BASE_SPEED * 1.25);
      this.vy = Math.sin(randomAngle) * (BULLET_BASE_SPEED * 1.25);

      exHolder.vx -= Math.cos(randomAngle) * 350;
      exHolder.vy -= Math.sin(randomAngle) * 350;

      window.audioEngine.playOverheat();
      createExplosion(this.x, this.y, '#ff0033', 30, 280);
      screenShake = 12;
      triggerAlert(t('overheat_msg', { player: exHolder.name }), '#ff0033');
      updateHudHolder(null);
    }

    forceEjectRandom(fromPlayer) {
      if (this.holder !== fromPlayer) return;
      fromPlayer.hasBullet = false;
      this.holder = null;

      const randomAngle = Math.random() * Math.PI * 2;
      this.immunePlayer = fromPlayer;
      this.immunityTimer = 0.45;

      this.x = fromPlayer.x + Math.cos(randomAngle) * (fromPlayer.radius + this.radius + 10);
      this.y = fromPlayer.y + Math.sin(randomAngle) * (fromPlayer.radius + this.radius + 10);
      this.vx = Math.cos(randomAngle) * (BULLET_BASE_SPEED * 1.1);
      this.vy = Math.sin(randomAngle) * (BULLET_BASE_SPEED * 1.1);

      createExplosion(this.x, this.y, '#ffe600', 20, 240);
      screenShake = 9;
      updateHudHolder(null);
    }

    draw(ctx) {
      if (this.holder) return;

      ctx.save();
      if (currentEvent === 'PHANTOM') {
        ctx.globalAlpha = 0.35 + Math.sin(performance.now() * 0.015) * 0.25;
      }

      ctx.shadowColor = currentEvent === 'HYPER' ? '#00f0ff' : '#ffe600';
      ctx.shadowBlur = 18;

      const grad = ctx.createRadialGradient(this.x, this.y, 2, this.x, this.y, this.radius);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.5, currentEvent === 'HYPER' ? '#00f0ff' : '#ffea00');
      grad.addColorStop(1, '#ff3300');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }
  }

  // Clase Jugador
  class Player {
    constructor(id, name, color, role) {
      this.id = id;
      this.name = name;
      this.color = color;
      this.role = role;
      this.radius = PLAYER_RADIUS;
      this.active = true;
      this.hasBullet = false;
      this.aimAngle = 0;
      this.vx = 0;
      this.vy = 0;
      this.stamina = 100;
      this.maxStamina = 100;
      this.isSprinting = false;

      this.dashCooldown = 0;
      this.maxDashCooldown = 1.8;
      this.isDashing = false;
      this.dashTimer = 0;

      this.tackleCooldown = 0;
      this.isTackling = false;
      this.tackleTimer = 0;
      this.stunnedTimer = 0;

      this.hasShield = false;
      this.turboTimer = 0;
      this.magnetTimer = 0;
      this.bulletsPossessedCount = 0;
      this.tacklesLanded = 0;
    }

    spawn(index, total) {
      const angle = (Math.PI * 2 * index) / total;
      const spawnRadius = (ARENA_SIZE / 2) * 0.72;
      this.x = ARENA_SIZE / 2 + Math.cos(angle) * spawnRadius;
      this.y = ARENA_SIZE / 2 + Math.sin(angle) * spawnRadius;
      this.aimAngle = angle + Math.PI;
      this.vx = 0;
      this.vy = 0;
      this.stamina = 100;
      this.hasBullet = false;
      this.dashCooldown = 0;
      this.isDashing = false;
      this.tackleCooldown = 0;
      this.isTackling = false;
      this.stunnedTimer = 0;
      this.hasShield = false;
    }

    executeDash() {
      if (this.dashCooldown > 0 || this.stunnedTimer > 0) return;
      this.isDashing = true;
      this.dashTimer = 0.18;
      this.dashCooldown = this.maxDashCooldown;
      this.vx = Math.cos(this.aimAngle) * 820;
      this.vy = Math.sin(this.aimAngle) * 820;
      window.audioEngine.playDash();
      createExplosion(this.x, this.y, '#00f0ff', 10, 130);
    }

    update(dt, bullet, allPlayers) {
      if (!this.active) return;

      if (this.dashCooldown > 0) this.dashCooldown -= dt;
      if (this.tackleCooldown > 0) this.tackleCooldown -= dt;
      if (this.turboTimer > 0) this.turboTimer -= dt;

      if (this.stunnedTimer > 0) {
        this.stunnedTimer -= dt;
        this.vx *= 0.85; this.vy *= 0.85;
        this.x += this.vx * dt; this.y += this.vy * dt;
        this.constrainArena();
        return;
      }

      if (this.isDashing) {
        this.dashTimer -= dt;
        if (this.dashTimer <= 0) this.isDashing = false;
      }

      if (this.isTackling) {
        this.tackleTimer -= dt;
        if (this.tackleTimer <= 0) this.isTackling = false;
      }

      let moveX = 0, moveY = 0;
      let actionPressed = false, sprintPressed = false, dashPressed = false;

      if (this.role === 'human') {
        if (activeKeys.has('KeyW') || activeKeys.has('ArrowUp')) moveY -= 1;
        if (activeKeys.has('KeyS') || activeKeys.has('ArrowDown')) moveY += 1;
        if (activeKeys.has('KeyA') || activeKeys.has('ArrowLeft')) moveX -= 1;
        if (activeKeys.has('KeyD') || activeKeys.has('ArrowRight')) moveX += 1;

        sprintPressed = activeKeys.has('ShiftLeft') || activeKeys.has('ShiftRight') || activeKeys.has('KeyC');
        dashPressed = activeKeys.has('Space');
        actionPressed = activeKeys.has('KeyF') || activeKeys.has('Enter');
      } else if (this.role === 'bot') {
        const bi = this.computeBotBehavior(dt, bullet, allPlayers);
        moveX = bi.moveX; moveY = bi.moveY;
        actionPressed = bi.action; sprintPressed = bi.sprint; dashPressed = bi.dash;
      }

      if (currentEvent === 'INVERT') { moveX = -moveX; moveY = -moveY; }

      if (dashPressed) this.executeDash();

      const wantsSprint = sprintPressed && (this.turboTimer > 0 || this.stamina > 10);
      if (wantsSprint && (Math.abs(moveX) > 0.1 || Math.abs(moveY) > 0.1)) {
        this.isSprinting = true;
        if (this.turboTimer <= 0) this.stamina = Math.max(0, this.stamina - 38 * dt);
      } else {
        this.isSprinting = false;
        this.stamina = Math.min(this.maxStamina, this.stamina + 26 * dt);
      }

      let baseSpeed = this.isSprinting ? 450 : 240;
      if (this.hasBullet) baseSpeed *= 0.88;
      if (this.turboTimer > 0) baseSpeed *= 1.2;

      const accel = this.isDashing ? 1400 : (this.isTackling ? 1100 : (this.isSprinting ? 950 : 750));
      const maxSpeed = this.isDashing ? 820 : (this.isTackling ? 680 : baseSpeed);

      const moveMag = Math.hypot(moveX, moveY);
      if (moveMag > 0.1) {
        const nx = moveX / moveMag, ny = moveY / moveMag;
        this.vx += nx * accel * dt; this.vy += ny * accel * dt;
        this.aimAngle = Math.atan2(ny, nx);
      } else {
        this.vx *= 0.86; this.vy *= 0.86;
      }

      const spd = Math.hypot(this.vx, this.vy);
      if (spd > maxSpeed) { this.vx = (this.vx / spd) * maxSpeed; this.vy = (this.vy / spd) * maxSpeed; }

      if (actionPressed) {
        if (this.hasBullet) bullet.shoot(this.aimAngle);
        else if (this.tackleCooldown <= 0 && !this.isTackling) this.executeTackle();
      }

      this.x += this.vx * dt;
      this.y += this.vy * dt;
      this.constrainArena();

      // Colisión bumpers
      for (const obs of currentMap.bumpers) {
        const bx = obs.x * ARENA_SIZE;
        const by = obs.y * ARENA_SIZE;
        const dx = this.x - bx, dy = this.y - by;
        const dist = Math.hypot(dx, dy);
        const minDist = this.radius + obs.radius;
        if (dist < minDist) {
          const nx = dx / (dist || 1), ny = dy / (dist || 1);
          this.x = bx + nx * minDist; this.y = by + ny * minDist;
          this.vx += nx * 180; this.vy += ny * 180;
        }
      }

      // =========================================================================
      // COLISIÓN DE JUGADORES CON MUROS (AABB Deslizante)
      // =========================================================================
      for (const w of currentMap.walls) {
        const wx = w.x * ARENA_SIZE;
        const wy = w.y * ARENA_SIZE;
        const ww = w.w * ARENA_SIZE;
        const wh = w.h * ARENA_SIZE;

        if (this.x + this.radius > wx && this.x - this.radius < wx + ww &&
            this.y + this.radius > wy && this.y - this.radius < wy + wh) {
          const overlapL = (this.x + this.radius) - wx;
          const overlapR = (wx + ww) - (this.x - this.radius);
          const overlapT = (this.y + this.radius) - wy;
          const overlapB = (wy + wh) - (this.y - this.radius);
          const minO = Math.min(overlapL, overlapR, overlapT, overlapB);

          if (minO === overlapL) { this.x = wx - this.radius; this.vx = 0; }
          else if (minO === overlapR) { this.x = wx + ww + this.radius; this.vx = 0; }
          else if (minO === overlapT) { this.y = wy - this.radius; this.vy = 0; }
          else { this.y = wy + wh + this.radius; this.vy = 0; }
        }
      }
    }

    executeTackle() {
      this.isTackling = true;
      this.tackleTimer = 0.22;
      this.tackleCooldown = 1.1;
      this.vx = Math.cos(this.aimAngle) * 650;
      this.vy = Math.sin(this.aimAngle) * 650;
      window.audioEngine.playTackle();
      createExplosion(this.x, this.y, this.color, 10, 130);
    }

    constrainArena() {
      const m = this.radius + 10;
      if (this.x < m) { this.x = m; this.vx = 0; }
      if (this.x > ARENA_SIZE - m) { this.x = ARENA_SIZE - m; this.vx = 0; }
      if (this.y < m) { this.y = m; this.vy = 0; }
      if (this.y > ARENA_SIZE - m) { this.y = ARENA_SIZE - m; this.vy = 0; }
    }

    computeBotBehavior(dt, bullet, allPlayers) {
      let targetX = ARENA_SIZE / 2, targetY = ARENA_SIZE / 2;
      let doAction = false, doSprint = false, doDash = false;

      if (!bullet.holder) {
        targetX = bullet.x; targetY = bullet.y;
        const d = Math.hypot(bullet.x - this.x, bullet.y - this.y);
        if (d > 160 && this.stamina > 40) doSprint = true;
        if (d < 180 && d > 70 && this.dashCooldown <= 0) doDash = true;
      } else if (bullet.holder === this) {
        let escX = 0, escY = 0, nearestDist = 9999;
        for (const o of allPlayers) {
          if (o === this || !o.active) continue;
          const dist = Math.hypot(this.x - o.x, this.y - o.y);
          if (dist < nearestDist) nearestDist = dist;
          if (dist < 320) { escX += (this.x - o.x) / (dist || 1); escY += (this.y - o.y) / (dist || 1); }
        }
        if (nearestDist < 180) doSprint = true;
        if (nearestDist < 100 && this.dashCooldown <= 0) doDash = true;
        if (bullet.holdTimer <= 1.8 || nearestDist < 80) {
          this.aimAngle = Math.atan2(escY || Math.random() - 0.5, escX || Math.random() - 0.5);
          doAction = true;
        }
        targetX = this.x + escX * 100; targetY = this.y + escY * 100;
      } else {
        const h = bullet.holder;
        targetX = h.x + h.vx * 0.1; targetY = h.y + h.vy * 0.1;
        const d = Math.hypot(h.x - this.x, h.y - this.y);
        if (d > 180 && this.stamina > 30) doSprint = true;
        if (d < 160 && this.tackleCooldown <= 0) {
          this.aimAngle = Math.atan2(h.y - this.y, h.x - this.x);
          doAction = true;
        }
      }

      const dx = targetX - this.x, dy = targetY - this.y;
      const dist = Math.hypot(dx, dy);
      return { moveX: dist > 15 ? dx / dist : 0, moveY: dist > 15 ? dy / dist : 0, action: doAction, sprint: doSprint, dash: doDash };
    }

    draw(ctx, bullet) {
      if (!this.active) return;
      ctx.save();
      ctx.translate(this.x, this.y);

      if (this.isDashing) {
        ctx.fillStyle = '#00f0ff';
        ctx.globalAlpha = 0.4;
        ctx.beginPath();
        ctx.arc(-this.vx * 0.05, -this.vy * 0.05, this.radius * 1.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1.0;
      }

      ctx.fillStyle = this.color;
      ctx.shadowColor = this.color;
      ctx.shadowBlur = this.hasBullet ? 22 : 10;
      ctx.beginPath();
      ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = '#11131f';
      ctx.beginPath();
      ctx.arc(0, 0, this.radius - 7, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.rotate(this.aimAngle);
      ctx.fillStyle = this.hasBullet ? '#ffe600' : '#8899aa';
      ctx.fillRect(7, -4, 18, 8);
      ctx.restore();

      if (this.hasBullet) {
        ctx.save();
        ctx.shadowColor = '#ffe600';
        ctx.shadowBlur = 18;
        ctx.fillStyle = '#ffea00';
        const bx = Math.cos(this.aimAngle) * 24;
        const by = Math.sin(this.aimAngle) * 24;
        ctx.beginPath();
        ctx.arc(bx, by, BULLET_RADIUS, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        const timeLeft = Math.max(0, bullet.holdTimer);
        const ratio = timeLeft / MAX_HOLD_TIME;
        ctx.strokeStyle = timeLeft < 3.5 ? '#ff0033' : '#ffea00';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(0, 0, this.radius + 8, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * ratio));
        ctx.stroke();

        ctx.font = '12px "Press Start 2P", monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = timeLeft < 3 ? '#ff0033' : '#ffffff';
        ctx.fillText(timeLeft.toFixed(1), 0, -this.radius - 18);
      }

      const sr = this.stamina / this.maxStamina;
      ctx.fillStyle = 'rgba(0,0,0,0.7)';
      ctx.fillRect(-15, this.radius + 5, 30, 4);
      ctx.fillStyle = '#39ff14';
      ctx.fillRect(-15, this.radius + 5, 30 * sr, 4);

      if (this.role === 'human') {
        ctx.font = '8px "Press Start 2P", monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#00f0ff';
        ctx.fillText(currentLang === 'es' ? '★ YO' : '★ ME', 0, -this.radius - 10);
      }

      ctx.font = '8px "Press Start 2P", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(this.name, 0, 3);

      ctx.restore();
    }
  }

  let players = [];
  let bullet = new HotBullet();

  function initGameArena() {
    ARENA_SIZE = totalPlayersCount > 8 ? 1400 : 1000;
    canvas.width = ARENA_SIZE;
    canvas.height = ARENA_SIZE;

    currentMap = MAP_DEFINITIONS[Math.floor(Math.random() * MAP_DEFINITIONS.length)];
    mapNameBadge.innerText = `MAPA: ${currentMap.name}`;
    playersAliveBadge.innerText = `${totalPlayersCount} JUGADORES`;

    players = [];
    const myName = window.authManager.currentUser ? window.authManager.currentUser.username : 'YO';
    players.push(new Player(0, myName, PLAYER_COLORS[0], 'human'));

    for (let i = 1; i < totalPlayersCount; i++) {
      players.push(new Player(i, `B-${i}`, PLAYER_COLORS[i % PLAYER_COLORS.length], 'bot'));
    }

    players.forEach((p, idx) => p.spawn(idx, totalPlayersCount));
  }

  function handlePlayerCollisions() {
    for (let i = 0; i < players.length; i++) {
      for (let j = i + 1; j < players.length; j++) {
        const p1 = players[i], p2 = players[j];
        if (!p1.active || !p2.active) continue;
        const dx = p2.x - p1.x, dy = p2.y - p1.y;
        const dist = Math.hypot(dx, dy);
        const minDist = p1.radius + p2.radius;

        if (dist < minDist) {
          const nx = dx / (dist || 1), ny = dy / (dist || 1);
          const overlap = (minDist - dist) / 2;
          p1.x -= nx * overlap; p1.y -= ny * overlap;
          p2.x += nx * overlap; p2.y += ny * overlap;

          const totalForce = Math.max(Math.hypot(p1.vx, p1.vy), Math.hypot(p2.vx, p2.vy), 320);
          p1.vx = -nx * totalForce * 0.85; p1.vy = -ny * totalForce * 0.85;
          p2.vx = nx * totalForce * 0.85; p2.vy = ny * totalForce * 0.85;

          if (p1.hasBullet && !p2.hasBullet) {
            bullet.forceEjectRandom(p1);
            p1.stunnedTimer = 0.35;
            p2.tacklesLanded++;
            window.audioEngine.playTackle();
            triggerAlert(t('stole_msg', { p1: p2.name, p2: p1.name }), p2.color);
            createExplosion((p1.x + p2.x) / 2, (p1.y + p2.y) / 2, '#ffe600', 18, 220);
          } else if (p2.hasBullet && !p1.hasBullet) {
            bullet.forceEjectRandom(p2);
            p2.stunnedTimer = 0.35;
            p1.tacklesLanded++;
            window.audioEngine.playTackle();
            triggerAlert(t('stole_msg', { p1: p1.name, p2: p2.name }), p1.color);
            createExplosion((p1.x + p2.x) / 2, (p1.y + p2.y) / 2, '#ffe600', 18, 220);
          } else {
            window.audioEngine.playTackle();
          }
        }
      }
    }
  }

  function handleFakeBulletCollisions() {
    for (let i = fakeBullets.length - 1; i >= 0; i--) {
      const fb = fakeBullets[i];
      fb.update(0.016);

      for (const p of players) {
        if (!p.active) continue;
        if (Math.hypot(fb.x - p.x, fb.y - p.y) < fb.radius + p.radius) {
          createExplosion(fb.x, fb.y, '#00f0ff', 24, 250);
          window.audioEngine.playShieldBlock();
          triggerAlert(t('fake_bullet_popped'), '#00f0ff');
          fakeBullets.splice(i, 1);
          break;
        }
      }
    }
  }

  function checkGameEvents(dt) {
    if (suddenDeath) return;

    if (currentEvent) {
      eventTimer -= dt;
      if (eventTimer <= 0) {
        currentEvent = null;
        fakeBullets = [];
        eventHudBanner.classList.add('hidden');
        eventAlertBox.classList.add('hidden');
      }
      return;
    }

    nextEventIn -= dt;
    if (nextEventIn <= 0) {
      triggerRandomEvent();
      nextEventIn = 18 + Math.random() * 8;
    }
  }

  function triggerRandomEvent() {
    const eventPool = ['TRIPLE', 'HYPER', 'PHANTOM', 'INVERT'];
    const chosen = eventPool[Math.floor(Math.random() * eventPool.length)];
    currentEvent = chosen;
    eventTimer = 8.0;

    window.audioEngine.playEventSiren();
    screenShake = 8;

    let title = '', desc = '';
    switch(chosen) {
      case 'TRIPLE':
        title = t('event_triple_title');
        desc = t('event_triple_desc');
        if (!bullet.holder) {
          fakeBullets = [
            new FakeBullet(bullet.x, bullet.y, -bullet.vy, bullet.vx),
            new FakeBullet(bullet.x, bullet.y, bullet.vy, -bullet.vx)
          ];
        }
        break;
      case 'HYPER':
        title = t('event_hyper_title');
        desc = t('event_hyper_desc');
        break;
      case 'PHANTOM':
        title = t('event_phantom_title');
        desc = t('event_phantom_desc');
        break;
      case 'INVERT':
        title = t('event_invert_title');
        desc = t('event_invert_desc');
        break;
    }

    eventTitleEl.innerText = title;
    eventDescEl.innerText = desc;
    eventAlertBox.classList.remove('hidden');
    setTimeout(() => eventAlertBox.classList.add('hidden'), 2400);

    eventHudText.innerText = `⚠️ ${title}: ${desc}`;
    eventHudBanner.classList.remove('hidden');
  }

  let alertTimer = null;
  function triggerAlert(text, color = '#ff0055') {
    screenAlertEl.innerText = text;
    screenAlertEl.style.color = color;
    screenAlertEl.style.textShadow = `0 0 20px ${color}`;
    screenAlertEl.classList.remove('hidden');
    if (alertTimer) clearTimeout(alertTimer);
    alertTimer = setTimeout(() => screenAlertEl.classList.add('hidden'), 1200);
  }

  function updateHudHolder(player) {
    if (player) {
      bulletHolderNameEl.innerText = player.name;
      bulletHolderNameEl.style.color = player.color;
      bulletHolderNameEl.style.textShadow = `0 0 10px ${player.color}`;
    } else {
      bulletHolderNameEl.innerText = t('bullet_free');
      bulletHolderNameEl.style.color = '#ffe600';
      bulletHolderNameEl.style.textShadow = '0 0 10px #ffe600';
    }
  }

  function drawArena(ctx) {
    ctx.fillStyle = '#0a0a14';
    ctx.fillRect(0, 0, ARENA_SIZE, ARENA_SIZE);

    // Rejilla
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.06)';
    ctx.lineWidth = 1;
    const step = 60;
    for (let x = 0; x <= ARENA_SIZE; x += step) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, ARENA_SIZE); ctx.stroke();
    }
    for (let y = 0; y <= ARENA_SIZE; y += step) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(ARENA_SIZE, y); ctx.stroke();
    }

    // Borde exterior
    ctx.save();
    ctx.strokeStyle = currentMap.color;
    ctx.shadowColor = ctx.strokeStyle;
    ctx.shadowBlur = 18;
    ctx.lineWidth = 6;
    ctx.strokeRect(10, 10, ARENA_SIZE - 20, ARENA_SIZE - 20);
    ctx.restore();

    // Bumpers
    currentMap.bumpers.forEach(obs => {
      const bx = obs.x * ARENA_SIZE;
      const by = obs.y * ARENA_SIZE;
      ctx.save();
      ctx.shadowColor = obs.color;
      ctx.shadowBlur = 18;
      ctx.fillStyle = 'rgba(20, 25, 45, 0.9)';
      ctx.beginPath();
      ctx.arc(bx, by, obs.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = obs.color;
      ctx.lineWidth = 3.5;
      ctx.stroke();
      ctx.restore();
    });

    // =========================================================================
    // DIBUJO DE MUROS Y PAREDES DEL MAPA
    // =========================================================================
    currentMap.walls.forEach(w => {
      const wx = w.x * ARENA_SIZE;
      const wy = w.y * ARENA_SIZE;
      const ww = w.w * ARENA_SIZE;
      const wh = w.h * ARENA_SIZE;

      ctx.save();
      ctx.shadowColor = currentMap.color;
      ctx.shadowBlur = 12;
      ctx.fillStyle = 'rgba(15, 20, 38, 0.95)';
      ctx.fillRect(wx, wy, ww, wh);
      ctx.strokeStyle = currentMap.color;
      ctx.lineWidth = 3;
      ctx.strokeRect(wx, wy, ww, wh);
      ctx.restore();
    });
  }

  function gameLoop(timestamp) {
    if (!lastTime) lastTime = timestamp;
    const dt = Math.min((timestamp - lastTime) / 1000, 0.05);
    lastTime = timestamp;

    if (gameState === 'PLAYING') update(dt);
    render();
    requestAnimationFrame(gameLoop);
  }

  function update(dt) {
    matchPlaytimeAccumulator += dt;
    checkGameEvents(dt);

    if (!suddenDeath) {
      timeRemaining -= dt;
      roundTimerEl.innerText = Math.max(0, Math.ceil(timeRemaining));
      if (timeRemaining <= 0) {
        timeRemaining = 0;
        if (bullet.holder) { endGame(bullet.holder); return; }
        else {
          suddenDeath = true;
          roundTimerEl.innerText = 'EXTRA!';
          triggerAlert(t('sudden_death_alert'), '#ffea00');
        }
      }
    } else if (bullet.holder) {
      endGame(bullet.holder);
      return;
    }

    players.forEach(p => p.update(dt, bullet, players));
    handlePlayerCollisions();
    handleFakeBulletCollisions();
    bullet.update(dt, players);

    for (let i = particles.length - 1; i >= 0; i--) {
      particles[i].update(dt);
      if (particles[i].life <= 0) particles.splice(i, 1);
    }

    if (screenShake > 0) screenShake = Math.max(0, screenShake - dt * 25);
  }

  function render() {
    ctx.save();
    if (screenShake > 0) {
      ctx.translate((Math.random() - 0.5) * screenShake, (Math.random() - 0.5) * screenShake);
    }
    drawArena(ctx);
    particles.forEach(p => p.draw(ctx));
    fakeBullets.forEach(fb => fb.draw(ctx));
    bullet.draw(ctx);
    players.forEach(p => p.draw(ctx, bullet));
    ctx.restore();
  }

  function endGame(winner) {
    gameState = 'GAMEOVER';
    window.audioEngine.playVictory();

    if (matchPlaytimeAccumulator > 0) {
      window.authManager.addPlaytime(matchPlaytimeAccumulator);
      matchPlaytimeAccumulator = 0;
      updateUserProfileUI();
    }

    winnerNameEl.innerText = `${winner.name} ${currentLang === 'es' ? 'GANA' : 'WINS'}!`;
    winnerNameEl.style.color = winner.color;
    winnerNameEl.style.textShadow = `0 0 20px ${winner.color}`;
    winnerDescEl.innerText = suddenDeath ? t('win_detail_sudden') : t('win_detail_normal');

    postgameStatsEl.innerHTML = `
      <div class="stat-row"><span>${t('stat_champion')}</span><strong style="color:${winner.color}">${winner.name}</strong></div>
      <div class="stat-row"><span>${t('stat_retained')}</span><strong>${winner.bulletsPossessedCount}</strong></div>
      <div class="stat-row"><span>${t('stat_tackles')}</span><strong>${winner.tacklesLanded}</strong></div>
      <div class="stat-row"><span>${t('stat_mode')}</span><strong>${suddenDeath ? 'Muerte Súbita' : 'Tiempo Cumplido'}</strong></div>
    `;

    gameHud.classList.add('hidden');
    gameOverScreen.classList.remove('hidden');
  }

  function startGame() {
    roundDuration = parseInt(selectDuration.value, 10) || 60;
    timeRemaining = roundDuration;
    suddenDeath = false;
    currentEvent = null;
    fakeBullets = [];
    nextEventIn = 18;
    matchPlaytimeAccumulator = 0;
    roundTimerEl.innerText = roundDuration;

    initGameArena();
    bullet.reset();
    particles = [];
    screenShake = 0;

    menuScreen.classList.add('hidden');
    gameOverScreen.classList.add('hidden');
    pauseScreen.classList.add('hidden');
    controlsModal.classList.add('hidden');
    authModal.classList.add('hidden');
    eventHudBanner.classList.add('hidden');
    eventAlertBox.classList.add('hidden');
    gameHud.classList.remove('hidden');

    updateHudHolder(null);
    gameState = 'PLAYING';
    lastTime = performance.now();

    window.audioEngine.startBGM();
    triggerAlert(t('round_started'), '#00f0ff');
  }

  function togglePause() {
    if (gameState === 'PLAYING') {
      gameState = 'PAUSED';
      pauseScreen.classList.remove('hidden');
    } else if (gameState === 'PAUSED') {
      gameState = 'PLAYING';
      pauseScreen.classList.add('hidden');
      lastTime = performance.now();
    }
  }

  function returnToMenu() {
    gameState = 'MENU';
    pauseScreen.classList.add('hidden');
    gameOverScreen.classList.add('hidden');
    controlsModal.classList.add('hidden');
    authModal.classList.add('hidden');
    gameHud.classList.add('hidden');
    eventHudBanner.classList.add('hidden');
    eventAlertBox.classList.add('hidden');
    menuScreen.classList.remove('hidden');
    window.audioEngine.stopBGM();

    if (matchPlaytimeAccumulator > 0) {
      window.authManager.addPlaytime(matchPlaytimeAccumulator);
      matchPlaytimeAccumulator = 0;
    }
    updateUserProfileUI();
  }

  function updateUserProfileUI() {
    const user = window.authManager.currentUser || window.authManager.playAsGuest();
    userDisplayNameEl.innerText = user.username;
    userTimePlayedEl.innerText = window.authManager.getFormattedPlaytime();
  }

  function updatePlayerCountUI() {
    const label = currentLang === 'es' ? 'JUGADORES' : 'PLAYERS';
    displayTotalPlayers.innerText = `${totalPlayersCount} ${label}`;
    sliderBots.value = totalPlayersCount - 1;

    document.querySelectorAll('.btn-preset-count').forEach(btn => {
      btn.classList.toggle('active', parseInt(btn.getAttribute('data-count'), 10) === totalPlayersCount);
    });
  }

  sliderBots.addEventListener('input', (e) => {
    totalPlayersCount = parseInt(e.target.value, 10) + 1;
    updatePlayerCountUI();
  });

  document.querySelectorAll('.btn-preset-count').forEach(btn => {
    btn.addEventListener('click', () => {
      totalPlayersCount = parseInt(btn.getAttribute('data-count'), 10);
      updatePlayerCountUI();
    });
  });

  tabSolo.addEventListener('click', () => {
    tabSolo.classList.add('active'); tabOnline.classList.remove('active');
    panelSolo.classList.remove('hidden'); panelOnline.classList.add('hidden');
  });
  tabOnline.addEventListener('click', () => {
    tabOnline.classList.add('active'); tabSolo.classList.remove('active');
    panelOnline.classList.remove('hidden'); panelSolo.classList.add('hidden');
  });

  // Multijugador Online (Render.com)
  function connectOnline(create = false) {
    const url = inputRenderUrl.value.trim() || detectedWsUrl;
    const roomCode = inputRoomCode.value.trim().toUpperCase();
    const user = window.authManager.currentUser || window.authManager.playAsGuest();

    onlineStatusMsg.innerText = 'Conectando con Render.com...';
    onlineStatusMsg.classList.remove('hidden');

    try { wsClient = new WebSocket(url); }
    catch(e) { onlineStatusMsg.innerText = '❌ Error URL WebSocket'; return; }

    wsClient.onopen = () => {
      onlineStatusMsg.innerText = '✅ Conectado a Render. Entrando a sala...';
      wsClient.send(JSON.stringify({ type: 'JOIN_OR_CREATE', roomId: create ? null : roomCode, username: user.username }));
    };

    wsClient.onmessage = (e) => {
      try {
        const msg = JSON.parse(e.data);
        if (msg.type === 'ROOM_JOINED') {
          inputRoomCode.value = msg.roomId;
          onlineStatusMsg.innerText = `Sala: ${msg.roomId} (${msg.players.length}/20 jugadores)`;
        } else if (msg.type === 'GAME_START') {
          startGame();
        } else if (msg.type === 'ERROR') {
          onlineStatusMsg.innerText = `❌ ${msg.message}`;
        }
      } catch(err) {}
    };

    wsClient.onerror = () => {
      onlineStatusMsg.innerText = '⚠️ Servidor en Render despertando (30-40s) o usa Modo Solo mientras tanto.';
    };
  }

  btnCreateRoom.addEventListener('click', () => connectOnline(true));
  btnJoinRoom.addEventListener('click', () => connectOnline(false));

  btnOpenControls.addEventListener('click', () => controlsModal.classList.remove('hidden'));
  btnCloseControls.addEventListener('click', () => controlsModal.classList.add('hidden'));

  btnOpenAuth.addEventListener('click', () => {
    inputGuestName.value = window.authManager.currentUser ? window.authManager.currentUser.username : '';
    authModal.classList.remove('hidden');
  });
  btnCloseAuth.addEventListener('click', () => authModal.classList.add('hidden'));

  tabGuest.addEventListener('click', () => {
    tabGuest.classList.add('active'); tabLogin.classList.remove('active'); tabRegister.classList.remove('active');
    panelGuestAuth.classList.remove('hidden'); panelLoginAuth.classList.add('hidden'); panelRegisterAuth.classList.add('hidden');
  });
  tabLogin.addEventListener('click', () => {
    tabLogin.classList.add('active'); tabGuest.classList.remove('active'); tabRegister.classList.remove('active');
    panelLoginAuth.classList.remove('hidden'); panelGuestAuth.classList.add('hidden'); panelRegisterAuth.classList.add('hidden');
  });
  tabRegister.addEventListener('click', () => {
    tabRegister.classList.add('active'); tabGuest.classList.remove('active'); tabLogin.classList.remove('active');
    panelRegisterAuth.classList.remove('hidden'); panelGuestAuth.classList.add('hidden'); panelLoginAuth.classList.add('hidden');
  });

  btnSaveGuest.addEventListener('click', () => {
    const val = inputGuestName.value.trim();
    if (val) {
      window.authManager.playAsGuest(val);
      updateUserProfileUI();
      authModal.classList.add('hidden');
    }
  });

  btnSubmitLogin.addEventListener('click', async () => {
    const email = document.getElementById('input-login-email').value.trim();
    const pass = document.getElementById('input-login-password').value.trim();
    authStatusMsg.innerText = 'Verificando...'; authStatusMsg.classList.remove('hidden');
    const res = await window.authManager.login(email, pass);
    if (res.error) authStatusMsg.innerText = '❌ ' + res.error;
    else {
      authStatusMsg.innerText = '✅ ¡Bienvenido ' + res.user.username + '!';
      updateUserProfileUI();
      setTimeout(() => authModal.classList.add('hidden'), 1000);
    }
  });

  btnSubmitRegister.addEventListener('click', async () => {
    const user = document.getElementById('input-reg-username').value.trim();
    const email = document.getElementById('input-reg-email').value.trim();
    const pass = document.getElementById('input-reg-password').value.trim();
    authStatusMsg.innerText = 'Registrando...'; authStatusMsg.classList.remove('hidden');
    const res = await window.authManager.register(email, pass, user);
    if (res.error) authStatusMsg.innerText = '❌ ' + res.error;
    else {
      authStatusMsg.innerText = '✅ ¡Cuenta creada!';
      updateUserProfileUI();
      setTimeout(() => authModal.classList.add('hidden'), 1000);
    }
  });

  document.querySelectorAll('.btn-lang').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang')));
  });

  btnStartGame.addEventListener('click', startGame);
  btnPlayAgain.addEventListener('click', startGame);
  btnMainMenu.addEventListener('click', returnToMenu);
  btnPause.addEventListener('click', togglePause);
  btnResume.addEventListener('click', togglePause);
  btnRestart.addEventListener('click', startGame);
  btnPauseRestart.addEventListener('click', startGame);
  btnPauseMenu.addEventListener('click', returnToMenu);

  btnToggleSound.addEventListener('click', () => {
    const isEnabled = window.audioEngine.toggleSound();
    btnToggleSound.innerText = isEnabled ? '🔊' : '🔇';
  });

  window.authManager.playAsGuest();
  updateUserProfileUI();
  updatePlayerCountUI();
  setLanguage('es');

  requestAnimationFrame(gameLoop);

})();
