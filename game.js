// =========================================================================
// HOT BULLET - MOTOR DEL JUEGO V4 (DOPAMINE & WELCOME AUTH EDITION)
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
      map_random_info: '🎲 ALEATORIO (13 ARENAS)',
      open_lobby_btn: '⚙️ CREAR SALA / LOBBY (PERSONALIZAR)',
      quick_start_btn: '⚡ PARTIDA RÁPIDA',
      start_game_btn: '▶ INICIAR PARTIDA',
      join_room_btn: '🚪 UNIRSE A SALA',
      create_room_btn: '➕ CREAR NUEVA SALA (MÁX 20)',
      room_code_label: 'CÓDIGO DE SALA:',
      server_url_label: 'URL SERVIDOR (RENDER):',
      online_desc: 'Partidas masivas de hasta 20 jugadores en salas online alojadas en Render.com.',
      lobby_title: '⚙️ SALA DE PARTIDA',
      match_rules_title: 'REGLAS & MODIFICADORES',
      player_speed_label: '🏃 VELOCIDAD DE JUGADORES:',
      bullet_speed_label: '⚡ VELOCIDAD DE LA BALA:',
      overheat_time_label: '🔥 TIEMPO DE OVERHEAT:',
      dash_cooldown_label: '💨 RECARGA DE DASH:',
      knockback_force_label: '💥 FUERZA DE CHOQUE (KNOCKBACK):',
      arena_map_label: '🗺️ SELECCIÓN DE MAPA:',
      round_time_label: '⏱️ DURACIÓN DE RONDA:',
      lobby_players_title: 'JUGADORES EN LA SALA',
      lobby_roster_tip: '💡 Puedes cambiar la cantidad de jugadores en cualquier momento antes de iniciar.',
      lobby_back_btn: '⬅ VOLVER AL MENÚ',
      copy_btn: 'COPIAR',
      fill_bots_label: '🤖 LLENAR CON BOTS:',
      fill_bots_desc: 'Actívalo para completar los espacios vacíos con bots.',
      lobby_start_btn: '🔥 ¡INICIAR COMBATE!',
      overheat_5: '5 Segundos (Pánico Total)',
      overheat_10: '10 Segundos (Clásico)',
      overheat_15: '15 Segundos (Estratégico)',
      overheat_none: 'Infinito (Sin Overheat)',
      kb_normal: '1.0x (Normal)',
      kb_heavy: '1.8x (Demolición / Choque Fuerte)',
      kb_pinball: '3.0x (Pinball Humano)',
      map_opt_random: '🎲 ALEATORIO (Cualquiera de los 13)',
      map_opt_0: '1. CYBER LABYRINTH (Pasillos & Esquinas)',
      map_opt_1: '2. THE 4 FORTRESSES (Búnkeres & Patio)',
      map_opt_2: '3. NEON PILLARS (Columnas de Snipeo)',
      map_opt_3: '4. THE VORTEX (Cruz & Órbita Central)',
      map_opt_4: '5. ACID MATRIX (Pasajes Zigzag Neón)',
      map_opt_5: '6. MAGMA CORE (Caldera & Fosas de Lava)',
      map_opt_6: '7. VOID OMEGA (Monolitos & Gravedad Cero)',
      map_opt_7: '8. HYPER CUBE (Anillos Concéntricos)',
      map_opt_8: '9. CHAOS PINBALL (Bumpers Frenéticos)',
      map_opt_9: '10. GLACIAL SANCTUARY (Búnker Diamante & Hielo)',
      map_opt_10: '11. TOXIC REACTOR (Núcleo Radiactivo & Contención)',
      map_opt_11: '12. SUPERNOVA CRUCIBLE (Órbitas Gemelas & Plasma)',
      map_opt_12: '13. ECLIPSE RUINS (Obeliscos & Patios Sagrados)',
      dur_30: '30 Segundos (Blitz Caótico)',
      medal_first_steal: '¡PRIMER ROBO!',
      medal_first_steal_desc: '¡Arrebataste la bala por primera vez!',
      medal_untouchable: '¡INTOCABLE!',
      medal_untouchable_desc: '¡Esquivaste 3 embestidas seguidas con la bala!',
      medal_clutch: '¡CLUTCH STEAL!',
      medal_clutch_desc: '¡Robo épico en los últimos 5 segundos!',
      medal_sniper_dash: '¡SNIPER DASH!',
      medal_sniper_dash_desc: '¡Robaste la bala con un Dash certero!',
      medal_magnet: '¡SUPER IMÁN!',
      medal_magnet_desc: '¡Atracción magnética exitosa en pleno Dash!',
      your_controls_title: '🎮 TUS CONTROLES',
      your_controls_sub: 'Configuración de combate para tu personaje',
      ctrl_move_title: 'MOVERSE',
      ctrl_keys_label: 'Teclas',
      or_label: 'o',
      ctrl_sprint_title: 'SPRINT (CORRER)',
      ctrl_sprint_desc: 'Mantén SHIFT o C (¡Sprint Ilimitado!)',
      ctrl_dash_title: 'DASH (EVASIÓN VELOZ)',
      ctrl_dash_desc: 'Presiona BARRA ESPACIADORA (Impulso rápido, cooldown 1.8s)',
      ctrl_action_title: 'DISPARAR / TACKLE',
      ctrl_action_desc: 'Presiona F o ENTER (Dispara si tienes la bala, embiste si no)',
      rule_instant_title: 'AGARRE INSTANTÁNEO:',
      rule_instant_body: '¡Toca la bala libre para conseguirla al instante!',
      rule_steal_title: 'ROBO POR EMPUJÓN:',
      rule_steal_body: 'Embiste al portador para que suelte la bala y salga disparada al azar.',
      rule_events_title: 'EVENTOS DE BALA:',
      rule_events_body: '¡Atento a los eventos sorpresa: Triple Bala, Railgun Láser, Agujero Negro y más!',
      understood_btn: 'ENTENDIDO',
      welcome_sub: 'IDENTIFÍCATE PARA ENTRAR A LA ARENA',
      auth_title: 'PERFIL DE JUGADOR',
      guest_tab: 'INVITADO',
      login_tab: 'INICIAR SESIÓN',
      register_tab: 'REGISTRO',
      guest_info: '¡Entra directo a jugar sin registro! Tu tiempo y estadísticas se guardan en este navegador.',
      guest_name_label: 'APODO DE JUGADOR:',
      placeholder_nickname: 'Tu Apodo',
      play_as_guest_btn: '⚡ JUGAR COMO INVITADO',
      password_label: 'CONTRASEÑA:',
      username_label: 'USUARIO:',
      login_btn: 'ENTRAR AL JUEGO',
      register_btn: 'CREAR CUENTA',
      placeholder_room_code: 'EJ: ARENA20',
      game_over_title: '¡TIEMPO AGOTADO!',
      play_again_btn: '🔄 JUGAR DE NUEVO',
      main_menu_btn: '🏠 MENÚ PRINCIPAL',
      pause_title: 'JUEGO EN PAUSA',
      resume_btn: 'CONTINUAR',
      restart_btn: 'REINICIAR',
      sudden_death_alert: '¡MUERTE SÚBITA! ¡EL PRIMERO QUE LA TOQUE GANA!',
      round_started: '¡ROUND 1... FIGHT!',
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
      event_railgun_title: '¡RAILGUN FANTASMA!',
      event_railgun_desc: '¡LA BALA ATRAVIESA MUROS Y ESTRUCTURAS!',
      event_blackhole_title: '¡VÓRTICE GRAVITATORIO!',
      event_blackhole_desc: '¡FUERZA DE ATRACCIÓN MASIVA HACIA EL CENTRO!',
      event_volcano_title: '¡VOLCÁN DE ENERGÍA!',
      event_volcano_desc: '¡REBOTES DOBLES Y ONDAS DE CHOQUE!',
      event_ring_fire_title: '¡CÚPULA DE FUEGO!',
      event_ring_fire_desc: '¡EL PERÍMETRO SE CIERRA! ¡COMBATE CERRADO!',
      event_hot_potato_title: '¡PAPA CALIENTE!',
      event_hot_potato_desc: '¡OVERHEAT EN 3.5s! ¡DISPARA O PÁSALO YA!',
      event_meteor_title: '¡LLUVIA DE METEOROS!',
      event_meteor_desc: '¡EVITA LAS ZONAS DE IMPACTO NEÓN!',
      next_event_countdown: 'PRÓXIMO EVENTO EN: {sec}s',
      minimap_title: 'RADAR',
      powerup_shield: '¡ESCUDO DEFENSIVO!',
      powerup_shield_desc: '¡Protección contra el próximo robo!',
      powerup_turbo: '¡SUPER NITRO!',
      powerup_turbo_desc: '¡Velocidad extrema durante 5 segundos!',
      powerup_shockwave: '¡ONDA EXPANSIVA!',
      powerup_shockwave_desc: '¡Empujón masivo a todos los rivales!',
      powerup_swap: '¡INTERCAMBIO QUÁNTICO!',
      powerup_swap_desc: '¡Posición intercambiada con el portador!',
      powerup_freeze: '¡ONDA CONGELANTE!',
      powerup_freeze_desc: '¡Rivales cercanos congelados!',
      powerup_decoy: '¡SEÑUELO HOLOGRÁFICO!',
      powerup_decoy_desc: '¡Un clon falso despista a la multitud!',
      powerup_magnet: '¡SUPER IMÁN!',
      medal_on_fire: '¡ON FIRE! 🔥',
      medal_on_fire_desc: '¡Retuviste la bala más de 7 segundos en llamas!',
      stat_champion: 'CAMPEÓN DE LA ARENA:',
      stat_retained: 'VECES QUE RETUVO LA BALA:',
      stat_tackles: 'EMPUJONES EXITOSOS:',
      stat_mode: 'MODO FINAL:',
      win_detail_normal: '¡Tenía el arma y la bala en su mano al expirar el tiempo!',
      win_detail_sudden: '¡Tocó la bala en plena Muerte Súbita!',
      leaderboard_title: 'TIEMPO CON LA BALA',
      ctrl_boomerang_title: 'TIRO BOOMERANG CARGADO',
      ctrl_boomerang_desc: 'Mantén F o ENTER 2s con la bala: ¡Mega empujón y regresa a ti! (1 vez por posesión)',
      offscreen_bullet: 'BALA',
      code_copied_toast: '¡CÓDIGO DE SALA COPIADO!',
      boomerang_ready: '¡BOOMERANG LISTO!',
      boomerang_hit: '¡MEGA EMPUJÓN BOOMERANG!',
      boomerang_catch: '¡BOOMERANG RECUPERADO!',
      joining_room: 'Conectando a sala {code}...',
      join_code_btn: '🚪 UNIRSE',
      copyright: '© 2026 icerix - Todos los derechos reservados',
      days_streak: 'DÍAS',
      nav_skins: 'SKINS',
      nav_quests: 'MISIONES',
      nav_xproad: 'CAMINO XP',
      skins_modal_title: '👗 ARMARIO DE SKINS',
      skins_modal_sub: 'Equipa apariencias exclusivas con auras y efectos en combate',
      equip_skin_btn: 'EQUIPAR SKIN',
      equipped_badge: '✓ EQUIPADA',
      all_skins_label: 'COLECCIÓN DE SKINS:',
      quests_modal_title: '📜 MISIONES DIARIAS & TIEMPO',
      quests_modal_sub: 'Completa desafíos que cambian diariamente y gana XP masivo',
      xproad_title: '🏆 CAMINO DE XP (NIVELES 1 A 1000)',
      xproad_sub: 'Sube de nivel jugando y roba la bala para desbloquear skins míticas y divinas',
      profile_modal_title: '👤 PERFIL DE COMBATIENTE',
      profile_modal_sub: 'Detalles, nivel de combate y racha de actividad en la arena',
      profile_level_label: 'NIVEL DE XP',
      profile_streak_label: 'RACHA DE DÍAS',
      profile_skin_label: 'SKIN EQUIPADA',
      profile_style_label: 'ESTILO DE COMBATE',
      close_btn: 'VOLVER A LA SALA',
      profile_role_human: '👑 HUMANO (TÚ)',
      profile_role_bot: '🤖 BOT DE COMBATE IA',
      days_suffix: 'Días'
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
      map_random_info: '🎲 RANDOM (13 ARENAS)',
      open_lobby_btn: '⚙️ CREATE ROOM / LOBBY (CUSTOMIZE)',
      quick_start_btn: '⚡ QUICK MATCH',
      start_game_btn: '▶ START MATCH',
      join_room_btn: '🚪 JOIN ROOM',
      create_room_btn: '➕ CREATE NEW ROOM (MAX 20)',
      room_code_label: 'ROOM CODE:',
      server_url_label: 'SERVER URL (RENDER):',
      online_desc: 'Massive matches up to 20 players in online rooms hosted on Render.com.',
      lobby_title: '⚙️ MATCH LOBBY',
      match_rules_title: 'RULES & MODIFIERS',
      player_speed_label: '🏃 PLAYER SPEED:',
      bullet_speed_label: '⚡ BULLET SPEED:',
      overheat_time_label: '🔥 OVERHEAT TIME:',
      dash_cooldown_label: '💨 DASH COOLDOWN:',
      knockback_force_label: '💥 KNOCKBACK FORCE:',
      arena_map_label: '🗺️ MAP SELECTION:',
      round_time_label: '⏱️ ROUND DURATION:',
      lobby_players_title: 'PLAYERS IN ROOM',
      lobby_roster_tip: '💡 You can change the player count anytime before launching.',
      lobby_back_btn: '⬅ BACK TO MENU',
      copy_btn: 'COPY',
      fill_bots_label: '🤖 FILL WITH BOTS:',
      fill_bots_desc: 'Turn on to fill the empty slots with bots.',
      lobby_start_btn: '🔥 START BATTLE!',
      overheat_5: '5 Seconds (Total Panic)',
      overheat_10: '10 Seconds (Classic)',
      overheat_15: '15 Seconds (Strategic)',
      overheat_none: 'Infinite (No Overheat)',
      kb_normal: '1.0x (Normal)',
      kb_heavy: '1.8x (Demolition / Heavy Shove)',
      kb_pinball: '3.0x (Human Pinball)',
      map_opt_random: '🎲 RANDOM (Any of the 13)',
      map_opt_0: '1. CYBER LABYRINTH (Halls & Corners)',
      map_opt_1: '2. THE 4 FORTRESSES (Bunkers & Yard)',
      map_opt_2: '3. NEON PILLARS (Snipe Columns)',
      map_opt_3: '4. THE VORTEX (Cross & Center Orbit)',
      map_opt_4: '5. ACID MATRIX (Neon Zigzag Passages)',
      map_opt_5: '6. MAGMA CORE (Caldera & Lava Pits)',
      map_opt_6: '7. VOID OMEGA (Monoliths & Zero Gravity)',
      map_opt_7: '8. HYPER CUBE (Concentric Rings)',
      map_opt_8: '9. CHAOS PINBALL (Frenetic Bumpers)',
      map_opt_9: '10. GLACIAL SANCTUARY (Diamond Bunker & Ice)',
      map_opt_10: '11. TOXIC REACTOR (Radioactive Core & Containment)',
      map_opt_11: '12. SUPERNOVA CRUCIBLE (Twin Orbits & Plasma)',
      map_opt_12: '13. ECLIPSE RUINS (Obelisks & Sacred Courtyards)',
      dur_30: '30 Seconds (Chaotic Blitz)',
      medal_first_steal: 'FIRST STEAL!',
      medal_first_steal_desc: 'Took the bullet for the first time!',
      medal_untouchable: 'UNTOUCHABLE!',
      medal_untouchable_desc: 'Dodged 3 tackles in a row holding bullet!',
      medal_clutch: 'CLUTCH STEAL!',
      medal_clutch_desc: 'Epic steal with less than 5 seconds left!',
      medal_sniper_dash: 'SNIPER DASH!',
      medal_sniper_dash_desc: 'Stole the bullet with a direct Dash!',
      medal_magnet: 'SUPER MAGNET!',
      medal_magnet_desc: 'Magnetic suction during a Dash!',
      your_controls_title: '🎮 YOUR CONTROLS',
      your_controls_sub: 'Combat layout for your character',
      ctrl_move_title: 'MOVEMENT',
      ctrl_keys_label: 'Keys',
      or_label: 'or',
      ctrl_sprint_title: 'SPRINT (RUN)',
      ctrl_sprint_desc: 'Hold SHIFT or C (Unlimited Sprint!)',
      ctrl_dash_title: 'DASH (QUICK DODGE)',
      ctrl_dash_desc: 'Press SPACEBAR (Instant burst, cooldown 1.8s)',
      ctrl_action_title: 'SHOOT / TACKLE',
      ctrl_action_desc: 'Press F or ENTER (Shoots if holding bullet, tackles otherwise)',
      rule_instant_title: 'INSTANT GRAB:',
      rule_instant_body: 'Touch the free bullet to grab it instantly!',
      rule_steal_title: 'SHOVE & STEAL:',
      rule_steal_body: 'Tackle the holder to make them drop the bullet randomly.',
      rule_events_title: 'BULLET EVENTS:',
      rule_events_body: 'Watch out for surprise events: Triple Bullet, Laser Railgun, Black Hole and more!',
      understood_btn: 'UNDERSTOOD',
      welcome_sub: 'LOG IN TO ENTER THE ARENA',
      auth_title: 'PLAYER PROFILE',
      guest_tab: 'GUEST',
      login_tab: 'LOG IN',
      register_tab: 'SIGN UP',
      guest_info: 'Play immediately without an account! Your stats are saved in this browser.',
      guest_name_label: 'PLAYER NICKNAME:',
      placeholder_nickname: 'Your Nickname',
      play_as_guest_btn: '⚡ PLAY AS GUEST',
      password_label: 'PASSWORD:',
      username_label: 'USERNAME:',
      login_btn: 'ENTER GAME',
      register_btn: 'CREATE ACCOUNT',
      placeholder_room_code: 'EG: ARENA20',
      game_over_title: 'TIME IS UP!',
      play_again_btn: '🔄 PLAY AGAIN',
      main_menu_btn: '🏠 MAIN MENU',
      pause_title: 'GAME PAUSED',
      resume_btn: 'RESUME',
      restart_btn: 'RESTART',
      sudden_death_alert: 'SUDDEN DEATH! FIRST TO TOUCH THE BULLET WINS!',
      round_started: 'ROUND 1... FIGHT!',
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
      event_railgun_title: 'PHANTOM RAILGUN!',
      event_railgun_desc: 'THE BULLET PIERCES THROUGH WALLS!',
      event_blackhole_title: 'GRAVITATIONAL VORTEX!',
      event_blackhole_desc: 'MASSIVE PULLING FORCE TOWARDS THE CENTER!',
      event_volcano_title: 'ENERGY VOLCANO!',
      event_volcano_desc: 'DOUBLE BOUNCES & SHOCKWAVE PULSES!',
      event_ring_fire_title: 'RING OF FIRE!',
      event_ring_fire_desc: 'THE ARENA IS SHRINKING! CLOSE COMBAT!',
      event_hot_potato_title: 'HOT POTATO!',
      event_hot_potato_desc: 'OVERHEAT IN 3.5s! SHOOT OR PASS NOW!',
      event_meteor_title: 'METEOR SHOWER!',
      event_meteor_desc: 'DODGE THE INCOMING NEON BLAST ZONES!',
      next_event_countdown: 'NEXT EVENT IN: {sec}s',
      minimap_title: 'RADAR',
      powerup_shield: 'DEFENSIVE SHIELD!',
      powerup_shield_desc: 'Protection against the next steal!',
      powerup_turbo: 'SUPER NITRO!',
      powerup_turbo_desc: 'Extreme speed for 5 seconds!',
      powerup_shockwave: 'SHOCKWAVE PULSE!',
      powerup_shockwave_desc: 'Massive knockback to all opponents!',
      powerup_swap: 'QUANTUM SWAP!',
      powerup_swap_desc: 'Position swapped with bullet holder!',
      powerup_freeze: 'FREEZING WAVE!',
      powerup_freeze_desc: 'Nearby opponents frozen solid!',
      powerup_decoy: 'HOLOGRAPHIC DECOY!',
      powerup_decoy_desc: 'A decoy clone confuses the mob!',
      powerup_magnet: 'SUPER MAGNET!',
      medal_on_fire: 'ON FIRE! 🔥',
      medal_on_fire_desc: 'Held the bullet for 7+ seconds while ablaze!',
      stat_champion: 'ARENA CHAMPION:',
      stat_retained: 'TIMES HELD THE BULLET:',
      stat_tackles: 'SUCCESSFUL TACKLES:',
      stat_mode: 'FINISH MODE:',
      win_detail_normal: 'Held the gun and bullet at round end!',
      win_detail_sudden: 'Touched the bullet in Sudden Death!',
      leaderboard_title: 'BULLET HOLD TIME',
      ctrl_boomerang_title: 'CHARGED BOOMERANG SHOT',
      ctrl_boomerang_desc: 'Hold F or ENTER 2s with the bullet: Mega knockback and returns to you! (Once per hold)',
      offscreen_bullet: 'BULLET',
      code_copied_toast: 'ROOM CODE COPIED!',
      boomerang_ready: 'BOOMERANG CHARGED!',
      boomerang_hit: 'BOOMERANG MEGA KNOCKBACK!',
      boomerang_catch: 'BOOMERANG CAUGHT!',
      joining_room: 'Connecting to room {code}...',
      join_code_btn: '🚪 JOIN',
      copyright: '© 2026 icerix - All rights reserved',
      days_streak: 'DAYS',
      nav_skins: 'SKINS',
      nav_quests: 'QUESTS',
      nav_xproad: 'XP ROAD',
      skins_modal_title: '👗 SKINS WARDROBE',
      skins_modal_sub: 'Equip exclusive skins with combat auras and effects',
      equip_skin_btn: 'EQUIP SKIN',
      equipped_badge: '✓ EQUIPPED',
      all_skins_label: 'SKINS COLLECTION:',
      quests_modal_title: '📜 DAILY QUESTS & TIME',
      quests_modal_sub: 'Complete daily challenges and earn massive XP',
      xproad_title: '🏆 XP ROAD (LEVELS 1 TO 1000)',
      xproad_sub: 'Level up by playing and stealing the bullet to unlock mythical and divine skins',
      profile_modal_title: '👤 FIGHTER PROFILE',
      profile_modal_sub: 'Combat details, level and activity streak in the arena',
      profile_level_label: 'XP LEVEL',
      profile_streak_label: 'DAY STREAK',
      profile_skin_label: 'EQUIPPED SKIN',
      profile_style_label: 'COMBAT STYLE',
      close_btn: 'BACK TO LOBBY',
      profile_role_human: '👑 HUMAN (YOU)',
      profile_role_bot: '🤖 AI COMBAT BOT',
      days_suffix: 'Days'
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

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[currentLang][key]) el.innerText = translations[currentLang][key];
    });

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

  // 9 Mapas Únicos con Obstáculos, Paredes y Paletas Neón Diferenciadas
  const MAP_DEFINITIONS = [
    {
      id: 0,
      name: 'CYBER LABYRINTH',
      color: '#00f0ff',
      bgColor: '#060d17',
      gridColor: 'rgba(0, 240, 255, 0.08)',
      bumpers: [
        { x: 0.5, y: 0.5, radius: 46, color: '#ff3300' },
        { x: 0.2, y: 0.2, radius: 34, color: '#ff0055' },
        { x: 0.8, y: 0.2, radius: 34, color: '#00e5ff' },
        { x: 0.2, y: 0.8, radius: 34, color: '#76ff03' },
        { x: 0.8, y: 0.8, radius: 34, color: '#ffea00' }
      ],
      walls: [
        { x: 0.32, y: 0.32, w: 0.36, h: 0.022 },
        { x: 0.32, y: 0.66, w: 0.36, h: 0.022 },
        { x: 0.32, y: 0.32, w: 0.022, h: 0.16 },
        { x: 0.66, y: 0.32, w: 0.022, h: 0.16 },
        { x: 0.32, y: 0.52, w: 0.022, h: 0.16 },
        { x: 0.66, y: 0.52, w: 0.022, h: 0.16 }
      ]
    },
    {
      id: 1,
      name: 'THE 4 FORTRESSES',
      color: '#ff0055',
      bgColor: '#14050b',
      gridColor: 'rgba(255, 0, 85, 0.08)',
      bumpers: [
        { x: 0.4, y: 0.5, radius: 40, color: '#ffea00' },
        { x: 0.6, y: 0.5, radius: 40, color: '#ffea00' },
        { x: 0.5, y: 0.4, radius: 40, color: '#00e5ff' },
        { x: 0.5, y: 0.6, radius: 40, color: '#00e5ff' }
      ],
      walls: [
        { x: 0.14, y: 0.26, w: 0.14, h: 0.022 },
        { x: 0.26, y: 0.14, w: 0.022, h: 0.14 },
        { x: 0.72, y: 0.26, w: 0.14, h: 0.022 },
        { x: 0.72, y: 0.14, w: 0.022, h: 0.14 },
        { x: 0.14, y: 0.72, w: 0.14, h: 0.022 },
        { x: 0.26, y: 0.72, w: 0.022, h: 0.14 },
        { x: 0.72, y: 0.72, w: 0.14, h: 0.022 },
        { x: 0.72, y: 0.72, w: 0.022, h: 0.14 }
      ]
    },
    {
      id: 2,
      name: 'NEON PILLARS',
      color: '#76ff03',
      bgColor: '#051404',
      gridColor: 'rgba(118, 255, 3, 0.08)',
      bumpers: [
        { x: 0.5, y: 0.5, radius: 58, color: '#76ff03' },
        { x: 0.5, y: 0.16, radius: 36, color: '#ff3300' },
        { x: 0.5, y: 0.84, radius: 36, color: '#ff3300' }
      ],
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
      id: 3,
      name: 'THE VORTEX',
      color: '#ffe600',
      bgColor: '#141203',
      gridColor: 'rgba(255, 230, 0, 0.08)',
      bumpers: [
        { x: 0.24, y: 0.5, radius: 44, color: '#ff0055' },
        { x: 0.76, y: 0.5, radius: 44, color: '#00e5ff' },
        { x: 0.5, y: 0.24, radius: 44, color: '#76ff03' },
        { x: 0.5, y: 0.76, radius: 44, color: '#ffea00' }
      ],
      walls: [
        { x: 0.485, y: 0.34, w: 0.03, h: 0.12 },
        { x: 0.485, y: 0.54, w: 0.03, h: 0.12 },
        { x: 0.34, y: 0.485, w: 0.12, h: 0.03 },
        { x: 0.54, y: 0.485, w: 0.12, h: 0.03 }
      ]
    },
    {
      id: 4,
      name: 'ACID MATRIX',
      color: '#00ff99',
      bgColor: '#02140d',
      gridColor: 'rgba(0, 255, 153, 0.08)',
      bumpers: [
        { x: 0.5, y: 0.2, radius: 36, color: '#00e5ff' },
        { x: 0.5, y: 0.8, radius: 36, color: '#00e5ff' },
        { x: 0.2, y: 0.5, radius: 36, color: '#00ff99' },
        { x: 0.8, y: 0.5, radius: 36, color: '#00ff99' },
        { x: 0.5, y: 0.5, radius: 32, color: '#ffe600' }
      ],
      walls: [
        { x: 0.28, y: 0.32, w: 0.16, h: 0.024 },
        { x: 0.56, y: 0.32, w: 0.16, h: 0.024 },
        { x: 0.28, y: 0.66, w: 0.16, h: 0.024 },
        { x: 0.56, y: 0.66, w: 0.16, h: 0.024 },
        { x: 0.36, y: 0.44, w: 0.024, h: 0.12 },
        { x: 0.62, y: 0.44, w: 0.024, h: 0.12 }
      ]
    },
    {
      id: 5,
      name: 'MAGMA CORE',
      color: '#ff5500',
      bgColor: '#170802',
      gridColor: 'rgba(255, 85, 0, 0.08)',
      bumpers: [
        { x: 0.5, y: 0.5, radius: 52, color: '#ff2200' },
        { x: 0.26, y: 0.26, radius: 36, color: '#ffaa00' },
        { x: 0.74, y: 0.26, radius: 36, color: '#ffaa00' },
        { x: 0.26, y: 0.74, radius: 36, color: '#ff5500' },
        { x: 0.74, y: 0.74, radius: 36, color: '#ff5500' }
      ],
      walls: [
        { x: 0.38, y: 0.2, w: 0.24, h: 0.028 },
        { x: 0.38, y: 0.77, w: 0.24, h: 0.028 },
        { x: 0.2, y: 0.38, w: 0.028, h: 0.24 },
        { x: 0.77, y: 0.38, w: 0.028, h: 0.24 }
      ]
    },
    {
      id: 6,
      name: 'VOID OMEGA',
      color: '#b537f2',
      bgColor: '#110419',
      gridColor: 'rgba(181, 55, 242, 0.08)',
      bumpers: [
        { x: 0.5, y: 0.34, radius: 38, color: '#00f0ff' },
        { x: 0.5, y: 0.66, radius: 38, color: '#00f0ff' },
        { x: 0.34, y: 0.5, radius: 38, color: '#b537f2' },
        { x: 0.66, y: 0.5, radius: 38, color: '#b537f2' }
      ],
      walls: [
        { x: 0.24, y: 0.24, w: 0.12, h: 0.03 },
        { x: 0.64, y: 0.24, w: 0.12, h: 0.03 },
        { x: 0.24, y: 0.73, w: 0.12, h: 0.03 },
        { x: 0.64, y: 0.73, w: 0.12, h: 0.03 },
        { x: 0.48, y: 0.48, w: 0.04, h: 0.04 }
      ]
    },
    {
      id: 7,
      name: 'HYPER CUBE',
      color: '#0099ff',
      bgColor: '#030c18',
      gridColor: 'rgba(0, 153, 255, 0.08)',
      bumpers: [
        { x: 0.5, y: 0.5, radius: 42, color: '#00f0ff' },
        { x: 0.18, y: 0.5, radius: 35, color: '#3d5afe' },
        { x: 0.82, y: 0.5, radius: 35, color: '#3d5afe' }
      ],
      walls: [
        { x: 0.22, y: 0.22, w: 0.22, h: 0.024 },
        { x: 0.56, y: 0.22, w: 0.22, h: 0.024 },
        { x: 0.22, y: 0.76, w: 0.22, h: 0.024 },
        { x: 0.56, y: 0.76, w: 0.22, h: 0.024 },
        { x: 0.22, y: 0.36, w: 0.024, h: 0.28 },
        { x: 0.76, y: 0.36, w: 0.024, h: 0.28 }
      ]
    },
    {
      id: 8,
      name: 'CHAOS PINBALL',
      color: '#ff007f',
      bgColor: '#18020d',
      gridColor: 'rgba(255, 0, 127, 0.08)',
      bumpers: [
        { x: 0.32, y: 0.32, radius: 46, color: '#ffe600' },
        { x: 0.68, y: 0.32, radius: 46, color: '#00f0ff' },
        { x: 0.32, y: 0.68, radius: 46, color: '#76ff03' },
        { x: 0.68, y: 0.68, radius: 46, color: '#ff0055' },
        { x: 0.5, y: 0.5, radius: 54, color: '#ffffff' }
      ],
      walls: [
        { x: 0.44, y: 0.16, w: 0.12, h: 0.028 },
        { x: 0.44, y: 0.81, w: 0.12, h: 0.028 },
        { x: 0.16, y: 0.44, w: 0.028, h: 0.12 },
        { x: 0.81, y: 0.44, w: 0.028, h: 0.12 }
      ]
    },
    {
      id: 9,
      name: 'GLACIAL SANCTUARY',
      color: '#38bdf8',
      bgColor: '#031322',
      gridColor: 'rgba(56, 189, 248, 0.09)',
      bumpers: [
        { x: 0.5, y: 0.28, radius: 42, color: '#e0f2fe' },
        { x: 0.5, y: 0.72, radius: 42, color: '#e0f2fe' },
        { x: 0.28, y: 0.5, radius: 42, color: '#38bdf8' },
        { x: 0.72, y: 0.5, radius: 42, color: '#38bdf8' },
        { x: 0.5, y: 0.5, radius: 50, color: '#00f0ff' }
      ],
      walls: [
        { x: 0.2, y: 0.35, w: 0.16, h: 0.026 },
        { x: 0.64, y: 0.35, w: 0.16, h: 0.026 },
        { x: 0.2, y: 0.65, w: 0.16, h: 0.026 },
        { x: 0.64, y: 0.65, w: 0.16, h: 0.026 },
        { x: 0.38, y: 0.42, w: 0.026, h: 0.16 },
        { x: 0.60, y: 0.42, w: 0.026, h: 0.16 }
      ]
    },
    {
      id: 10,
      name: 'TOXIC REACTOR',
      color: '#ccff00',
      bgColor: '#0a1303',
      gridColor: 'rgba(204, 255, 0, 0.09)',
      bumpers: [
        { x: 0.5, y: 0.5, radius: 60, color: '#ffdd00' },
        { x: 0.22, y: 0.22, radius: 40, color: '#ccff00' },
        { x: 0.78, y: 0.22, radius: 40, color: '#ccff00' },
        { x: 0.22, y: 0.78, radius: 40, color: '#00ff88' },
        { x: 0.78, y: 0.78, radius: 40, color: '#00ff88' }
      ],
      walls: [
        { x: 0.35, y: 0.35, w: 0.12, h: 0.028 },
        { x: 0.53, y: 0.35, w: 0.12, h: 0.028 },
        { x: 0.35, y: 0.62, w: 0.12, h: 0.028 },
        { x: 0.53, y: 0.62, w: 0.12, h: 0.028 },
        { x: 0.35, y: 0.47, w: 0.028, h: 0.06 },
        { x: 0.62, y: 0.47, w: 0.028, h: 0.06 }
      ]
    },
    {
      id: 11,
      name: 'SUPERNOVA CRUCIBLE',
      color: '#ff00a0',
      bgColor: '#140214',
      gridColor: 'rgba(255, 0, 160, 0.09)',
      bumpers: [
        { x: 0.36, y: 0.36, radius: 50, color: '#ffe600' },
        { x: 0.64, y: 0.64, radius: 50, color: '#00ffff' },
        { x: 0.2, y: 0.5, radius: 36, color: '#ff00a0' },
        { x: 0.8, y: 0.5, radius: 36, color: '#ff00a0' },
        { x: 0.5, y: 0.2, radius: 36, color: '#ffffff' },
        { x: 0.5, y: 0.8, radius: 36, color: '#ffffff' }
      ],
      walls: [
        { x: 0.26, y: 0.48, w: 0.16, h: 0.026 },
        { x: 0.58, y: 0.48, w: 0.16, h: 0.026 },
        { x: 0.48, y: 0.26, w: 0.026, h: 0.16 },
        { x: 0.48, y: 0.58, w: 0.026, h: 0.16 }
      ]
    },
    {
      id: 12,
      name: 'ECLIPSE RUINS',
      color: '#ff7700',
      bgColor: '#160800',
      gridColor: 'rgba(255, 119, 0, 0.09)',
      bumpers: [
        { x: 0.5, y: 0.5, radius: 54, color: '#ffaa00' },
        { x: 0.3, y: 0.2, radius: 35, color: '#ff3300' },
        { x: 0.7, y: 0.2, radius: 35, color: '#ff3300' },
        { x: 0.3, y: 0.8, radius: 35, color: '#ff3300' },
        { x: 0.7, y: 0.8, radius: 35, color: '#ff3300' }
      ],
      walls: [
        { x: 0.18, y: 0.22, w: 0.03, h: 0.20 },
        { x: 0.79, y: 0.22, w: 0.03, h: 0.20 },
        { x: 0.18, y: 0.58, w: 0.03, h: 0.20 },
        { x: 0.79, y: 0.58, w: 0.03, h: 0.20 },
        { x: 0.34, y: 0.34, w: 0.12, h: 0.025 },
        { x: 0.54, y: 0.34, w: 0.12, h: 0.025 },
        { x: 0.34, y: 0.63, w: 0.12, h: 0.025 },
        { x: 0.54, y: 0.63, w: 0.12, h: 0.025 }
      ]
    }
  ];

  let currentMap = MAP_DEFINITIONS[0];

  let ARENA_SIZE = 1000;
  const PLAYER_RADIUS = 24;
  const BULLET_RADIUS = 12;
  const BULLET_BASE_SPEED = 580;
  const MAX_HOLD_TIME = 10.0;

  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');

  const menuScreen = document.getElementById('menu-screen');
  const gameOverScreen = document.getElementById('game-over-screen');
  const pauseScreen = document.getElementById('pause-screen');
  const controlsModal = document.getElementById('controls-modal');
  const authModal = document.getElementById('auth-modal');
  const hitstopFlashEl = document.getElementById('hitstop-flash');
  const fightBannerEl = document.getElementById('fight-banner');
  const gameHud = document.getElementById('game-hud');
  const roundTimerEl = document.getElementById('round-timer');
  const bulletHolderNameEl = document.getElementById('bullet-holder-name');
  const playersAliveBadge = document.getElementById('players-alive-badge');
  const mapNameBadge = document.getElementById('map-name-badge');
  const screenAlertEl = document.getElementById('screen-alert');
  let alertTimer = null;
  function triggerAlert(text, color = '#ff0055') {
    if (!screenAlertEl) return;
    screenAlertEl.innerText = text;
    screenAlertEl.style.color = color;
    screenAlertEl.style.textShadow = `0 0 20px ${color}`;
    screenAlertEl.classList.remove('hidden');
    if (alertTimer) clearTimeout(alertTimer);
    alertTimer = setTimeout(() => {
      if (screenAlertEl) screenAlertEl.classList.add('hidden');
    }, 1200);
  }
  const eventAlertBox = document.getElementById('event-alert-box');
  const eventTitleEl = document.getElementById('event-title');
  const eventDescEl = document.getElementById('event-desc');
  const eventHudBanner = document.getElementById('event-hud-banner');
  const eventHudText = document.getElementById('event-hud-text');
  const winnerNameEl = document.getElementById('winner-name');
  const winnerDescEl = document.getElementById('winner-description');
  const postgameStatsEl = document.getElementById('postgame-stats');

  const btnStartGame = document.getElementById('btn-start-game');
  const btnOpenLobby = document.getElementById('btn-open-lobby');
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
  const selectDuration = document.getElementById('select-duration');

  // Elementos de la Sala / Lobby Personalizable
  const lobbyScreen = document.getElementById('lobby-screen');
  const btnLobbyBack = document.getElementById('btn-lobby-back');
  const btnLobbyStart = document.getElementById('btn-lobby-start');
  const lobbyHostBadge = document.getElementById('lobby-host-badge');
  const lobbyCodeTag = document.getElementById('lobby-code-tag');
  const lobbyRosterCount = document.getElementById('lobby-roster-count');
  const lobbyRosterGrid = document.getElementById('lobby-roster-grid');

  const sliderPlayerSpeed = document.getElementById('slider-player-speed');
  const valPlayerSpeed = document.getElementById('val-player-speed');
  const sliderBulletSpeed = document.getElementById('slider-bullet-speed');
  const valBulletSpeed = document.getElementById('val-bullet-speed');
  const selectOverheatTime = document.getElementById('select-overheat-time');
  const sliderDashCooldown = document.getElementById('slider-dash-cooldown');
  const valDashCooldown = document.getElementById('val-dash-cooldown');
  const selectKnockbackForce = document.getElementById('select-knockback-force');
  const selectLobbyMap = document.getElementById('select-lobby-map');
  const selectLobbyDuration = document.getElementById('select-lobby-duration');
  const medalToastContainer = document.getElementById('medal-toast-container');

  const inputQuickCode = document.getElementById('input-quick-code');
  const btnQuickJoin = document.getElementById('btn-quick-join');
  const btnCopyCode = document.getElementById('btn-copy-code');
  const copyFeedbackMsg = document.getElementById('copy-feedback-msg');
  const liveLeaderboardEl = document.getElementById('live-leaderboard');
  const leaderboardRowsEl = document.getElementById('leaderboard-rows');

  let currentRoomCode = 'HOT-' + Math.floor(1000 + Math.random() * 9000);

  const toggleEnableBots = document.getElementById('toggle-enable-bots');
  const userStreakBadge = document.getElementById('user-streak-badge');
  const userStreakCount = document.getElementById('user-streak-count');
  const userXpBadge = document.getElementById('user-xp-badge');
  const userLevelTag = document.getElementById('user-level-tag');
  const userXpBarFill = document.getElementById('user-xp-bar-fill');

  // Modales y botones
  const btnOpenSkins = document.getElementById('btn-open-skins');
  const btnCloseSkins = document.getElementById('btn-close-skins');
  const skinsModal = document.getElementById('skins-modal');
  const skinsGrid = document.getElementById('skins-grid');
  const btnEquipSkin = document.getElementById('btn-equip-skin');
  const skinEquippedTag = document.getElementById('skin-equipped-tag');
  const skinPreviewAvatar = document.getElementById('skin-preview-avatar');
  const skinPreviewIcon = document.getElementById('skin-preview-icon');
  const skinPreviewTitle = document.getElementById('skin-preview-title');
  const skinPreviewRarity = document.getElementById('skin-preview-rarity');
  const skinPreviewDesc = document.getElementById('skin-preview-desc');
  const skinsUnlockedCount = document.getElementById('skins-unlocked-count');

  const btnOpenQuests = document.getElementById('btn-open-quests');
  const btnCloseQuests = document.getElementById('btn-close-quests');
  const questsModal = document.getElementById('quests-modal');
  const dailyQuestsList = document.getElementById('daily-quests-list');
  const playtimeRewardsList = document.getElementById('playtime-rewards-list');
  const playtimeTotalDisplay = document.getElementById('playtime-total-display');

  const btnOpenXproad = document.getElementById('btn-open-xproad');
  const btnCloseXproad = document.getElementById('btn-close-xproad');
  const xproadModal = document.getElementById('xproad-modal');
  const xproadTrack = document.getElementById('xproad-track');
  const xproadSphereLvl = document.getElementById('xproad-sphere-lvl');
  const xproadStatusText = document.getElementById('xproad-status-text');
  const xproadXpCounter = document.getElementById('xproad-xp-counter');
  const xproadMainBar = document.getElementById('xproad-main-bar');

  // Modal de Perfil de Jugador (Inspección en Sala)
  const playerProfileModal = document.getElementById('player-profile-modal');
  const btnCloseProfile = document.getElementById('btn-close-profile');
  const btnProfileClose = document.getElementById('btn-profile-close');
  const profileAvatarIcon = document.getElementById('profile-avatar-icon');
  const profileAvatarOrb = document.getElementById('profile-avatar-orb');
  const profilePlayerName = document.getElementById('profile-player-name');
  const profileRoleBadge = document.getElementById('profile-role-badge');
  const profileRankTag = document.getElementById('profile-rank-tag');
  const profileLevelVal = document.getElementById('profile-level-val');
  const profileStreakVal = document.getElementById('profile-streak-val');
  const profileSkinVal = document.getElementById('profile-skin-val');
  const profileStyleVal = document.getElementById('profile-style-val');
  const profileBioDesc = document.getElementById('profile-bio-desc');

  const tabSolo = document.getElementById('tab-solo');
  const tabOnline = document.getElementById('tab-online');
  const panelSolo = document.getElementById('panel-solo');
  const panelOnline = document.getElementById('panel-online');
  const sliderBots = document.getElementById('slider-bots');
  const displayTotalPlayers = document.getElementById('display-total-players');

  let totalPlayersCount = 4;
  const botLevelsCache = {};

  // =========================================================================
  // SISTEMA DE PROGRESIÓN ARCADE: XP, NIVELES (1-1000), RACHA DIARIA & SKINS
  // =========================================================================
  const SKINS_CATALOG = [
    {
      id: 'classic_neon',
      name: 'CLASSIC NEON',
      rarity: 'COMÚN',
      rarityColor: '#76ff03',
      desc: 'El traje de combate estándar de los gladiadores de Hot Bullet.',
      unlockType: 'level',
      unlockReq: 1,
      icon: '👾',
      bodyColor: '#ffe600',
      coreColor: '#ffffff',
      ringColor: 'rgba(255, 230, 0, 0.7)'
    },
    {
      id: 'cyber_samurai',
      name: 'CYBER SAMURAI',
      rarity: 'RARA',
      rarityColor: '#00e5ff',
      desc: 'Armadura con filos cibernéticos templados en neón.',
      unlockType: 'level',
      unlockReq: 10,
      icon: '⚔️',
      bodyColor: '#ff0055',
      coreColor: '#ffe600',
      ringColor: 'rgba(255, 0, 85, 0.8)'
    },
    {
      id: 'retro_pixel',
      name: 'RETRO PIXEL',
      rarity: 'RARA',
      rarityColor: '#00e5ff',
      desc: 'Frecuencia synthwave de los arcades ochenteros.',
      unlockType: 'level',
      unlockReq: 25,
      icon: '🕹️',
      bodyColor: '#b537f2',
      coreColor: '#00f0ff',
      ringColor: 'rgba(181, 55, 242, 0.8)'
    },
    {
      id: 'golden_champion',
      name: 'GOLDEN CHAMPION',
      rarity: 'ÉPICA',
      rarityColor: '#ffe600',
      desc: 'Forjado en oro celestial para los reyes invictos de la arena.',
      unlockType: 'level',
      unlockReq: 50,
      icon: '👑',
      bodyColor: '#ffe600',
      coreColor: '#ffffff',
      ringColor: '#ffe600',
      hasHalo: true
    },
    {
      id: 'void_shadow',
      name: 'VOID SHADOW',
      rarity: 'ÉPICA',
      rarityColor: '#ffe600',
      desc: 'Silueta de antimateria que absorbe toda la luz a su paso.',
      unlockType: 'level',
      unlockReq: 100,
      icon: '👤',
      bodyColor: '#0d111d',
      coreColor: '#b537f2',
      ringColor: '#b537f2'
    },
    {
      id: 'plasma_overlord',
      name: 'PLASMA OVERLORD',
      rarity: 'LEGENDARIA',
      rarityColor: '#ff007f',
      desc: 'Generador de descargas de plasma y arcos voltaicos.',
      unlockType: 'level',
      unlockReq: 200,
      icon: '⚡',
      bodyColor: '#00f0ff',
      coreColor: '#ffffff',
      ringColor: '#00f0ff'
    },
    {
      id: 'mecha_titan',
      name: 'MECHA TITAN',
      rarity: 'LEGENDARIA',
      rarityColor: '#ff007f',
      desc: 'Chasis de aleación pesada de combate robótico.',
      unlockType: 'level',
      unlockReq: 350,
      icon: '🤖',
      bodyColor: '#8899aa',
      coreColor: '#ff0033',
      ringColor: '#ff0033'
    },
    {
      id: 'inferno_dragon',
      name: 'INFERNO DRAGON',
      rarity: 'MÍTICA',
      rarityColor: '#ff3300',
      desc: 'Núcleo volcánico envuelto en magma y fuego incandescente.',
      unlockType: 'level',
      unlockReq: 500,
      icon: '🐉',
      bodyColor: '#ff3300',
      coreColor: '#ffe600',
      ringColor: '#ff7700',
      hasFlames: true
    },
    {
      id: 'glitch_phantom',
      name: 'GLITCH PHANTOM',
      rarity: 'MÍTICA',
      rarityColor: '#ff3300',
      desc: 'Corrupción binaria viva en el código de la arena.',
      unlockType: 'level',
      unlockReq: 750,
      icon: '🧬',
      bodyColor: '#00ffaa',
      coreColor: '#ff00aa',
      ringColor: '#ffffff',
      hasGlitch: true
    },
    {
      id: 'hot_god',
      name: 'HOT GOD',
      rarity: 'DIVINA',
      rarityColor: '#ffe600',
      desc: '¡Recompensa suprema del Nivel 1000! El dios inmortal del Hot Bullet.',
      unlockType: 'level',
      unlockReq: 1000,
      icon: '✨',
      bodyColor: '#ffffff',
      coreColor: '#ffe600',
      ringColor: '#ff007f',
      hasRainbowAura: true
    },
    {
      id: 'chrono_runner',
      name: 'CHRONO RUNNER',
      rarity: 'ESPECIAL',
      rarityColor: '#00e5ff',
      desc: 'Desbloqueada al jugar 15 minutos en Hot Bullet.',
      unlockType: 'playtime',
      unlockReq: 900,
      icon: '⏱️',
      bodyColor: '#00e5ff',
      coreColor: '#76ff03',
      ringColor: '#00e5ff'
    },
    {
      id: 'cyber_clockwork',
      name: 'CYBER CLOCKWORK',
      rarity: 'ESPECIAL',
      rarityColor: '#00e5ff',
      desc: 'Desbloqueada al jugar 60 minutos (1 hora) en Hot Bullet.',
      unlockType: 'playtime',
      unlockReq: 3600,
      icon: '⚙️',
      bodyColor: '#e0a020',
      coreColor: '#ffffff',
      ringColor: '#ffe600'
    },
    {
      id: 'time_lord',
      name: 'TIME LORD',
      rarity: 'LEGENDARIA',
      rarityColor: '#ff007f',
      desc: 'Desbloqueada al jugar 120 minutos (2 horas) en Hot Bullet.',
      unlockType: 'playtime',
      unlockReq: 7200,
      icon: '⌛',
      bodyColor: '#7a00ff',
      coreColor: '#ffe600',
      ringColor: '#00f0ff',
      hasHalo: true
    }
  ];

  const XP_ROAD_MILESTONES = [
    { level: 5, reward: 'TÍTULO: VELOCISTA + 250 XP', type: 'xp', value: 250 },
    { level: 10, reward: 'SKIN: CYBER SAMURAI', type: 'skin', skinId: 'cyber_samurai' },
    { level: 25, reward: 'SKIN: RETRO PIXEL', type: 'skin', skinId: 'retro_pixel' },
    { level: 50, reward: 'SKIN: GOLDEN CHAMPION', type: 'skin', skinId: 'golden_champion' },
    { level: 75, reward: 'TÍTULO: KAMIKAZE NEÓN + 1000 XP', type: 'xp', value: 1000 },
    { level: 100, reward: 'SKIN: VOID SHADOW', type: 'skin', skinId: 'void_shadow' },
    { level: 150, reward: 'BONO DE XP: +2500 XP', type: 'xp', value: 2500 },
    { level: 200, reward: 'SKIN: PLASMA OVERLORD', type: 'skin', skinId: 'plasma_overlord' },
    { level: 250, reward: 'TÍTULO: SEÑOR DEL CHOQUE + 5000 XP', type: 'xp', value: 5000 },
    { level: 350, reward: 'SKIN: MECHA TITAN', type: 'skin', skinId: 'mecha_titan' },
    { level: 500, reward: 'SKIN: INFERNO DRAGON', type: 'skin', skinId: 'inferno_dragon' },
    { level: 600, reward: 'BONO DE XP: +10000 XP', type: 'xp', value: 10000 },
    { level: 750, reward: 'SKIN: GLITCH PHANTOM', type: 'skin', skinId: 'glitch_phantom' },
    { level: 900, reward: 'BONO DE XP: +25000 XP', type: 'xp', value: 25000 },
    { level: 1000, reward: 'SKIN DIVINA: HOT GOD', type: 'skin', skinId: 'hot_god' }
  ];

  const PLAYTIME_MILESTONES = [
    { id: 'pt_5m', seconds: 300, label: '⏱️ 5 MINUTOS', reward: '+200 XP', xp: 200, skinId: null },
    { id: 'pt_15m', seconds: 900, label: '⏱️ 15 MINUTOS', reward: 'SKIN CHRONO RUNNER + 500 XP', xp: 500, skinId: 'chrono_runner' },
    { id: 'pt_30m', seconds: 1800, label: '⏱️ 30 MINUTOS', reward: '+1000 XP', xp: 1000, skinId: null },
    { id: 'pt_60m', seconds: 3600, label: '⏱️ 60 MINUTOS (1H)', reward: 'SKIN CYBER CLOCKWORK + 2500 XP', xp: 2500, skinId: 'cyber_clockwork' },
    { id: 'pt_120m', seconds: 7200, label: '⏱️ 120 MINUTOS (2H)', reward: 'SKIN TIME LORD + 5000 XP', xp: 5000, skinId: 'time_lord' }
  ];

  const DAILY_QUEST_TEMPLATES = [
    { id: 'hold_time', target: 20, title: '🎯 RETENER LA BALA', desc: 'Acumula 20s con la bala caliente', xp: 350 },
    { id: 'tackles', target: 6, title: '💥 PLACAJES', desc: 'Realiza 6 placajes exitosos a rivales', xp: 400 },
    { id: 'boomerang', target: 2, title: '🪃 TIRO BOOMERANG', desc: 'Usa el Disparo Boomerang Cargado 2 veces', xp: 450 },
    { id: 'win_match', target: 1, title: '🏆 VICTORIA', desc: 'Gana 1 partida en la arena', xp: 500 },
    { id: 'dashes', target: 8, title: '💨 DASH VELOZ', desc: 'Ejecuta 8 impulsos dash', xp: 300 },
    { id: 'powerups', target: 3, title: '📦 POWER-UPS', desc: 'Recoge 3 power-ups en la arena', xp: 350 }
  ];

  // Estado del jugador en memoria y almacenamiento local
  const playerProgression = {
    xp: parseInt(localStorage.getItem('hb_player_xp') || '0', 10),
    level: 1,
    streak: parseInt(localStorage.getItem('hb_player_streak') || '1', 10),
    lastLoginDate: localStorage.getItem('hb_last_login_date') || '',
    equippedSkin: localStorage.getItem('hb_equipped_skin') || 'classic_neon',
    unlockedSkins: new Set(JSON.parse(localStorage.getItem('hb_unlocked_skins') || '["classic_neon"]')),
    claimedQuests: JSON.parse(localStorage.getItem('hb_claimed_quests') || '{}'),
    claimedPlaytime: JSON.parse(localStorage.getItem('hb_claimed_playtime') || '{}'),
    claimedXpRoad: JSON.parse(localStorage.getItem('hb_claimed_xproad') || '{}'),
    questProgress: JSON.parse(localStorage.getItem('hb_quest_progress') || '{}')
  };

  function xpRequiredForLevel(lvl) {
    return Math.floor(70 + (lvl - 1) * 25 + Math.pow(lvl, 1.2) * 5);
  }

  function calculatePlayerLevel(totalXp) {
    let remaining = Math.max(0, totalXp);
    let lvl = 1;
    while (lvl < 1000) {
      const needed = xpRequiredForLevel(lvl);
      if (remaining >= needed) {
        remaining -= needed;
        lvl++;
      } else {
        break;
      }
    }
    const neededCurrent = xpRequiredForLevel(lvl);
    return { level: lvl, currentXp: remaining, neededXp: neededCurrent };
  }

  function saveProgression() {
    localStorage.setItem('hb_player_xp', playerProgression.xp);
    localStorage.setItem('hb_player_streak', playerProgression.streak);
    localStorage.setItem('hb_last_login_date', playerProgression.lastLoginDate);
    localStorage.setItem('hb_equipped_skin', playerProgression.equippedSkin);
    localStorage.setItem('hb_unlocked_skins', JSON.stringify([...playerProgression.unlockedSkins]));
    localStorage.setItem('hb_claimed_quests', JSON.stringify(playerProgression.claimedQuests));
    localStorage.setItem('hb_claimed_playtime', JSON.stringify(playerProgression.claimedPlaytime));
    localStorage.setItem('hb_claimed_xproad', JSON.stringify(playerProgression.claimedXpRoad));
    localStorage.setItem('hb_quest_progress', JSON.stringify(playerProgression.questProgress));
  }

  function addPlayerXP(amount, reason = '') {
    const oldCalc = calculatePlayerLevel(playerProgression.xp);
    playerProgression.xp += amount;
    const newCalc = calculatePlayerLevel(playerProgression.xp);
    playerProgression.level = newCalc.level;

    if (newCalc.level > oldCalc.level) {
      window.audioEngine.playVictory();
      triggerAlert(`⭐ ¡SUBISTE AL NIVEL ${newCalc.level}! ⭐`, '#ffe600');
      addFloatingText(500, 450, `⭐ ¡NIVEL UP! Nv. ${newCalc.level}`, '#ffe600', 20);
      autoUnlockEligibleSkins();
    }

    saveProgression();
    updateProgressionUI();
  }

  function autoUnlockEligibleSkins() {
    let newUnlocked = false;
    SKINS_CATALOG.forEach(skin => {
      if (skin.unlockType === 'level' && playerProgression.level >= skin.unlockReq) {
        if (!playerProgression.unlockedSkins.has(skin.id)) {
          playerProgression.unlockedSkins.add(skin.id);
          newUnlocked = true;
          triggerAlert(`👗 ¡NUEVA SKIN DESBLOQUEADA: ${skin.name}!`, '#00e5ff');
        }
      }
    });
    if (newUnlocked) {
      saveProgression();
      renderSkinsWardrobe();
    }
  }

  function checkDailyStreak() {
    const today = new Date().toISOString().split('T')[0];
    if (playerProgression.lastLoginDate === today) {
      updateProgressionUI();
      return;
    }

    if (playerProgression.lastLoginDate) {
      const lastDate = new Date(playerProgression.lastLoginDate);
      const currentDate = new Date(today);
      const diffDays = Math.round((currentDate - lastDate) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        playerProgression.streak += 1;
      } else if (diffDays > 1) {
        playerProgression.streak = 1;
      }
    } else {
      playerProgression.streak = 1;
    }

    playerProgression.lastLoginDate = today;
    const streakBonus = Math.min(10, playerProgression.streak) * 100;
    addPlayerXP(streakBonus, 'Bono de Racha Diaria');
    triggerAlert(`🔥 ¡RACHA DE ${playerProgression.streak} DÍAS! (+${streakBonus} XP)`, '#ff007f');
    saveProgression();
    updateProgressionUI();
  }

  function getEquippedSkin() {
    return SKINS_CATALOG.find(s => s.id === playerProgression.equippedSkin) || SKINS_CATALOG[0];
  }

  let previewedSkinId = playerProgression.equippedSkin;

  function renderSkinsWardrobe() {
    if (!skinsGrid) return;
    skinsGrid.innerHTML = '';
    let unlockedTotal = 0;

    SKINS_CATALOG.forEach(skin => {
      const isUnlocked = playerProgression.unlockedSkins.has(skin.id);
      if (isUnlocked) unlockedTotal++;
      const isEquipped = playerProgression.equippedSkin === skin.id;
      const isSelected = previewedSkinId === skin.id;

      const card = document.createElement('div');
      card.className = `skin-card ${isUnlocked ? '' : 'locked'} ${isSelected ? 'selected' : ''}`;
      card.innerHTML = `
        <span class="skin-card-icon">${skin.icon}</span>
        <span class="skin-card-name" style="color:${skin.rarityColor}">${skin.name}</span>
        <span class="skin-card-req">${isEquipped ? '✓ EQUIPADA' : (isUnlocked ? 'DESBLOQUEADA' : (skin.unlockType === 'level' ? `Nv. ${skin.unlockReq}` : 'TIEMPO'))}</span>
      `;
      card.addEventListener('click', () => {
        previewedSkinId = skin.id;
        renderSkinsWardrobe();
        updateSkinPreview(skin);
      });
      skinsGrid.appendChild(card);
    });

    if (skinsUnlockedCount) skinsUnlockedCount.innerText = `${unlockedTotal} / ${SKINS_CATALOG.length}`;
    const curSkin = SKINS_CATALOG.find(s => s.id === previewedSkinId) || SKINS_CATALOG[0];
    updateSkinPreview(curSkin);
  }

  function updateSkinPreview(skin) {
    if (!skinPreviewTitle) return;
    skinPreviewIcon.innerText = skin.icon;
    skinPreviewTitle.innerText = skin.name;
    skinPreviewTitle.style.color = skin.rarityColor;
    skinPreviewRarity.innerText = skin.rarity;
    skinPreviewRarity.style.backgroundColor = skin.rarityColor + '22';
    skinPreviewRarity.style.color = skin.rarityColor;
    skinPreviewRarity.style.border = `1px solid ${skin.rarityColor}`;
    skinPreviewDesc.innerText = skin.desc;

    const isUnlocked = playerProgression.unlockedSkins.has(skin.id);
    const isEquipped = playerProgression.equippedSkin === skin.id;

    if (isEquipped) {
      btnEquipSkin.classList.add('hidden');
      skinEquippedTag.classList.remove('hidden');
    } else if (isUnlocked) {
      btnEquipSkin.classList.remove('hidden');
      btnEquipSkin.innerText = currentLang === 'es' ? 'EQUIPAR SKIN' : 'EQUIP SKIN';
      btnEquipSkin.disabled = false;
      skinEquippedTag.classList.add('hidden');
    } else {
      btnEquipSkin.classList.remove('hidden');
      btnEquipSkin.innerText = skin.unlockType === 'level' ? `BLOQUEADA (Nv. ${skin.unlockReq})` : 'BLOQUEADA (TIEMPO)';
      btnEquipSkin.disabled = true;
      skinEquippedTag.classList.add('hidden');
    }
  }

  if (btnEquipSkin) {
    btnEquipSkin.addEventListener('click', () => {
      const skin = SKINS_CATALOG.find(s => s.id === previewedSkinId);
      if (skin && playerProgression.unlockedSkins.has(skin.id)) {
        playerProgression.equippedSkin = skin.id;
        saveProgression();
        renderSkinsWardrobe();
        triggerAlert(`✨ ¡EQUIPASTE: ${skin.name}!`, skin.rarityColor);
      }
    });
  }

  function getTodayDailyQuests() {
    const today = new Date().toISOString().split('T')[0];
    let seed = 0;
    for (let i = 0; i < today.length; i++) seed += today.charCodeAt(i);

    // Rotación determinista por día (el sort anterior no mezclaba: siempre daba las mismas 3)
    const n = DAILY_QUEST_TEMPLATES.length;
    const start = seed % n;
    const picked = [];
    for (let i = 0; i < Math.min(3, n); i++) picked.push(DAILY_QUEST_TEMPLATES[(start + i) % n]);
    return picked;
  }

  function addQuestProgress(questId, amount) {
    const today = new Date().toISOString().split('T')[0];
    const key = `${today}_${questId}`;
    playerProgression.questProgress[key] = (playerProgression.questProgress[key] || 0) + amount;
    saveProgression();
  }

  function renderQuestsModal() {
    if (!dailyQuestsList) return;
    const today = new Date().toISOString().split('T')[0];
    dailyQuestsList.innerHTML = '';
    const activeQuests = getTodayDailyQuests();

    activeQuests.forEach(q => {
      const key = `${today}_${q.id}`;
      const current = Math.min(q.target, Math.floor(playerProgression.questProgress[key] || 0));
      const isCompleted = current >= q.target;
      const isClaimed = !!playerProgression.claimedQuests[key];
      const percent = Math.min(100, Math.round((current / q.target) * 100));

      const card = document.createElement('div');
      card.className = 'quest-item-card';
      card.innerHTML = `
        <div class="quest-item-header">
          <span class="quest-item-title">${q.title}</span>
          <span class="quest-item-xp">+${q.xp} XP</span>
        </div>
        <div class="quest-item-desc" style="color:#8899aa; font-family:'VT323',monospace;">${q.desc}</div>
        <div class="quest-item-progress-row">
          <div class="quest-prog-bar-bg">
            <div class="quest-prog-bar-fill" style="width: ${percent}%;"></div>
          </div>
          <span class="quest-prog-num">${current} / ${q.target}</span>
          ${isClaimed ? '<span style="font-size:8px; color:#76ff03;">✓ RECLAMADA</span>' :
            `<button class="btn-claim-reward" ${isCompleted ? '' : 'disabled'}>RECLAMAR</button>`}
        </div>
      `;

      const btnClaim = card.querySelector('.btn-claim-reward');
      if (btnClaim && isCompleted && !isClaimed) {
        btnClaim.addEventListener('click', () => {
          playerProgression.claimedQuests[key] = true;
          addPlayerXP(q.xp, `Misión diaria: ${q.title}`);
          saveProgression();
          renderQuestsModal();
        });
      }
      dailyQuestsList.appendChild(card);
    });

    // Recompensas de tiempo jugado
    if (playtimeRewardsList) {
      playtimeRewardsList.innerHTML = '';
      const totalSecs = window.authManager ? (window.authManager.totalSecondsPlayed || 0) : 0;
      if (playtimeTotalDisplay) {
        const m = Math.floor(totalSecs / 60);
        playtimeTotalDisplay.innerText = `${m} min`;
      }

      PLAYTIME_MILESTONES.forEach(m => {
        const isCompleted = totalSecs >= m.seconds;
        const isClaimed = !!playerProgression.claimedPlaytime[m.id];
        const percent = Math.min(100, Math.round((totalSecs / m.seconds) * 100));

        const card = document.createElement('div');
        card.className = 'quest-item-card';
        card.innerHTML = `
          <div class="quest-item-header">
            <span class="quest-item-title">${m.label}</span>
            <span class="quest-item-xp">${m.reward}</span>
          </div>
          <div class="quest-item-progress-row">
            <div class="quest-prog-bar-bg">
              <div class="quest-prog-bar-fill" style="width: ${percent}%;"></div>
            </div>
            <span class="quest-prog-num">${Math.min(m.seconds, totalSecs)}s / ${m.seconds}s</span>
            ${isClaimed ? '<span style="font-size:8px; color:#76ff03;">✓ RECLAMADA</span>' :
              `<button class="btn-claim-reward" ${isCompleted ? '' : 'disabled'}>RECLAMAR</button>`}
          </div>
        `;

        const btnClaim = card.querySelector('.btn-claim-reward');
        if (btnClaim && isCompleted && !isClaimed) {
          btnClaim.addEventListener('click', () => {
            playerProgression.claimedPlaytime[m.id] = true;
            if (m.xp) addPlayerXP(m.xp, `Recompensa de tiempo ${m.label}`);
            if (m.skinId) {
              playerProgression.unlockedSkins.add(m.skinId);
              triggerAlert(`👗 ¡NUEVA SKIN DESBLOQUEADA: ${m.skinId}!`, '#00e5ff');
            }
            saveProgression();
            renderQuestsModal();
          });
        }
        playtimeRewardsList.appendChild(card);
      });
    }
  }

  function renderXpRoadModal() {
    if (!xproadTrack) return;
    xproadTrack.innerHTML = '';
    const calc = calculatePlayerLevel(playerProgression.xp);

    if (xproadSphereLvl) {
      xproadSphereLvl.innerHTML = `<span class="sphere-lvl-tag">NV.</span><span class="sphere-lvl-num">${calc.level}</span>`;
    }
    if (xproadStatusText) xproadStatusText.innerText = calc.level >= 1000 ? '👑 HOT GOD INMORTAL' : (calc.level >= 500 ? '🔥 MAESTRO ÍGNEO' : (calc.level >= 100 ? '⚡ CAMPEÓN ELITE' : 'GLADIADOR NOVATO'));
    if (xproadXpCounter) xproadXpCounter.innerText = `${calc.currentXp} / ${calc.neededXp} XP`;
    if (xproadMainBar) {
      const pct = Math.min(100, Math.round((calc.currentXp / calc.neededXp) * 100));
      xproadMainBar.style.width = `${pct}%`;
    }

    XP_ROAD_MILESTONES.forEach(m => {
      const isReached = calc.level >= m.level;
      const isClaimed = !!playerProgression.claimedXpRoad[m.level];

      const node = document.createElement('div');
      node.className = `xproad-node ${isReached ? (isClaimed ? 'claimed' : 'completed') : 'locked'}`;
      node.innerHTML = `
        <div class="xproad-node-left">
          <span class="xproad-node-lvl">NIVEL ${m.level}</span>
          <div>
            <div class="xproad-node-reward">${m.reward}</div>
            <div class="xproad-node-type">${m.type === 'skin' ? '👗 RECOMPENSA DE ASPECTO' : '🏆 RECOMPENSA DE PROGRESO'}</div>
          </div>
        </div>
        <div>
          ${isClaimed ? '<span style="font-size:8px; color:#76ff03; font-weight:bold;">✓ RECLAMADO</span>' :
            (isReached ? `<button class="btn-claim-reward pulse-anim">RECLAMAR</button>` :
              `<span style="font-size:8px; color:#667788;">🔒 BLOQUEADO</span>`)}
        </div>
      `;

      const btnClaim = node.querySelector('.btn-claim-reward');
      if (btnClaim && isReached && !isClaimed) {
        btnClaim.addEventListener('click', () => {
          playerProgression.claimedXpRoad[m.level] = true;
          if (m.type === 'skin' && m.skinId) {
            playerProgression.unlockedSkins.add(m.skinId);
            triggerAlert(`👗 ¡NUEVA SKIN DESBLOQUEADA: ${m.reward}!`, '#ffe600');
          } else if (m.type === 'xp' && m.value) {
            addPlayerXP(m.value, `Hito del Camino Nivel ${m.level}`);
          }
          saveProgression();
          renderXpRoadModal();
        });
      }
      xproadTrack.appendChild(node);
    });
  }

  function updateProgressionUI() {
    const calc = calculatePlayerLevel(playerProgression.xp);
    playerProgression.level = calc.level;

    if (userLevelTag) userLevelTag.innerText = `Nv. ${calc.level}`;
    if (userXpBarFill) {
      const pct = Math.min(100, Math.round((calc.currentXp / calc.neededXp) * 100));
      userXpBarFill.style.width = `${pct}%`;
    }
    if (userStreakCount) userStreakCount.innerText = playerProgression.streak;
  }

  // Objeto de Configuración de la Sala Personalizada
  const matchConfig = {
    playerSpeedMult: 1.0,
    bulletSpeedMult: 1.0,
    overheatDuration: 10.0,
    dashCooldown: 1.8,
    knockbackMult: 1.0,
    selectedMap: 'random',
    roundDuration: 60
  };

  const matchStats = {
    firstStealOccurred: false,
    bulletTimeTriggered: false,
    humanDodges: 0,
    humanHoldingTime: 0
  };

  const medalsAwarded = {
    firstSteal: false,
    untouchable: false,
    clutch: false,
    sniperDash: false,
    magnet: false
  };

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

  // Autoconexión URL
  const autoHost = window.location.host;
  const isSecure = window.location.protocol === 'https:';
  const detectedWsUrl = (autoHost && autoHost !== '') ? `${isSecure ? 'wss:' : 'ws:'}//${autoHost}` : 'ws://localhost:3000';
  if (inputRenderUrl) inputRenderUrl.value = detectedWsUrl;

  let gameState = 'AUTH'; // Empieza en AUTH obligatorio
  let roundDuration = 60;
  let timeRemaining = 60;
  let suddenDeath = false;
  let lastTime = 0;
  let screenShake = 0;
  let hitstopTimer = 0; // Micro-pausa de impacto visceral
  let matchPlaytimeAccumulator = 0;

  let currentEvent = null;
  let eventTimer = 0;
  let nextEventIn = 20;

  let fakeBullets = [];

  const activeKeys = new Set();
  window.addEventListener('keydown', (e) => {
    activeKeys.add(e.code);
    // En partida, Espacio/Enter/flechas son teclas de juego: no deben hacer scroll
    // ni volver a "clickear" un botón del HUD que haya quedado con foco.
    const inMatchNow = gameState === 'PLAYING' || gameState === 'PAUSED';
    if (['Space', 'Enter', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftLeft', 'ShiftRight'].includes(e.code) && inMatchNow) {
      const tag = e.target && e.target.tagName;
      if (gameState === 'PLAYING' || (tag !== 'BUTTON' && tag !== 'SELECT' && tag !== 'INPUT')) e.preventDefault();
    }
    if ((e.code === 'KeyP' || e.code === 'Escape') && !e.repeat) togglePause();
  });
  window.addEventListener('keyup', (e) => {
    activeKeys.delete(e.code);
    if ((e.code === 'Space' || e.code === 'Enter') && gameState === 'PLAYING') e.preventDefault();
  });
  // Al perder el foco (Alt-Tab, cambio de pestaña) se sueltan las teclas y se pausa:
  // antes el jugador seguía corriendo solo al volver.
  const releaseInputsAndPause = () => {
    activeKeys.clear();
    if (typeof resetTouchInput === 'function') resetTouchInput();
    if (gameState === 'PLAYING') togglePause();
  };
  window.addEventListener('blur', releaseInputsAndPause);
  document.addEventListener('visibilitychange', () => { if (document.hidden) releaseInputsAndPause(); });
  document.querySelectorAll('#game-hud button').forEach(b => b.addEventListener('click', () => b.blur()));

  // =========================================================================
  // CONTROLES TÁCTILES (CELULAR / TABLET): JOYSTICK FLOTANTE + DASH + ACCIÓN
  // Empujar el joystick a fondo activa el sprint.
  // =========================================================================
  const touchInput = { moveX: 0, moveY: 0, dash: false, action: false };
  const touchControlsEl = document.getElementById('touch-controls');
  const touchMoveZone = document.getElementById('touch-move-zone');
  const touchStickBase = document.getElementById('touch-stick-base');
  const touchStickKnob = document.getElementById('touch-stick-knob');
  const TOUCH_STICK_RADIUS = 58;
  let isTouchDevice = false;
  let touchControlsVisible = false;
  let stickPointerId = null;
  let stickOriginX = 0, stickOriginY = 0;

  function enableTouchDevice() {
    if (isTouchDevice) return;
    isTouchDevice = true;
    document.body.classList.add('touch-device');
  }
  if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) enableTouchDevice();
  window.addEventListener('touchstart', enableTouchDevice, { passive: true });

  function resetTouchStick() {
    stickPointerId = null;
    touchInput.moveX = 0; touchInput.moveY = 0;
    if (touchStickBase) { touchStickBase.style.left = ''; touchStickBase.style.top = ''; touchStickBase.style.bottom = ''; }
    if (touchStickKnob) touchStickKnob.style.transform = '';
  }

  function resetTouchInput() {
    resetTouchStick();
    touchInput.dash = false; touchInput.action = false;
    if (touchControlsEl) touchControlsEl.querySelectorAll('.touch-btn.pressed').forEach(b => b.classList.remove('pressed'));
  }

  function moveTouchStick(e) {
    let dx = e.clientX - stickOriginX, dy = e.clientY - stickOriginY;
    const dist = Math.hypot(dx, dy);
    if (dist > TOUCH_STICK_RADIUS) { dx = (dx / dist) * TOUCH_STICK_RADIUS; dy = (dy / dist) * TOUCH_STICK_RADIUS; }
    touchStickKnob.style.transform = `translate(${dx}px, ${dy}px)`;
    const mag = Math.min(dist, TOUCH_STICK_RADIUS) / TOUCH_STICK_RADIUS;
    if (mag < 0.18) { touchInput.moveX = 0; touchInput.moveY = 0; }
    else { touchInput.moveX = dx / TOUCH_STICK_RADIUS; touchInput.moveY = dy / TOUCH_STICK_RADIUS; }
  }

  if (touchControlsEl && touchMoveZone && touchStickBase && touchStickKnob) {
    touchMoveZone.addEventListener('pointerdown', (e) => {
      if (stickPointerId !== null) return;
      e.preventDefault();
      stickPointerId = e.pointerId;
      try { touchMoveZone.setPointerCapture(e.pointerId); } catch (err) {}
      // Joystick flotante: la base aparece donde apoyas el dedo
      const zoneRect = touchMoveZone.getBoundingClientRect();
      stickOriginX = e.clientX; stickOriginY = e.clientY;
      touchStickBase.style.bottom = 'auto';
      touchStickBase.style.left = `${e.clientX - zoneRect.left - touchStickBase.offsetWidth / 2}px`;
      touchStickBase.style.top = `${e.clientY - zoneRect.top - touchStickBase.offsetHeight / 2}px`;
      moveTouchStick(e);
    });
    touchMoveZone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== stickPointerId) return;
      e.preventDefault();
      moveTouchStick(e);
    });
    const endStick = (e) => { if (e.pointerId === stickPointerId) resetTouchStick(); };
    touchMoveZone.addEventListener('pointerup', endStick);
    touchMoveZone.addEventListener('pointercancel', endStick);
    touchMoveZone.addEventListener('lostpointercapture', endStick);

    const bindTouchButton = (id, key) => {
      const btn = document.getElementById(id);
      if (!btn) return;
      const set = (down) => (e) => {
        e.preventDefault();
        touchInput[key] = down;
        btn.classList.toggle('pressed', down);
        if (down) { try { btn.setPointerCapture(e.pointerId); } catch (err) {} }
      };
      btn.addEventListener('pointerdown', set(true));
      btn.addEventListener('pointerup', set(false));
      btn.addEventListener('pointercancel', set(false));
      btn.addEventListener('lostpointercapture', set(false));
    };
    bindTouchButton('touch-btn-dash', 'dash');
    bindTouchButton('touch-btn-action', 'action');
    touchControlsEl.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  // Los botones de habilidad se muestran siempre en partida: en táctil son pulsables,
  // en escritorio funcionan como indicadores de cooldown con la tecla asociada.
  let inMatchClassApplied = false;
  function syncTouchControls() {
    const inMatch = gameState === 'PLAYING' || gameState === 'PAUSED';
    if (inMatch !== inMatchClassApplied) {
      inMatchClassApplied = inMatch;
      document.body.classList.toggle('in-match', inMatch);
    }
    const shouldShow = gameState === 'PLAYING';
    if (shouldShow !== touchControlsVisible && touchControlsEl) {
      touchControlsVisible = shouldShow;
      touchControlsEl.classList.toggle('hidden', !shouldShow);
      if (!shouldShow) resetTouchInput();
    }
    if (shouldShow) updateAbilityButtons();
  }

  // =========================================================================
  // COOLDOWNS VISIBLES EN LOS BOTONES (DASH / TACKLE / CARGA BOOMERANG)
  // Solo toca el DOM cuando el valor mostrado cambia (cero reflows por frame).
  // =========================================================================
  const dashBtnEl = document.getElementById('touch-btn-dash');
  const actionBtnEl = document.getElementById('touch-btn-action');
  const dashLabelEl = document.getElementById('touch-dash-label');
  const actionLabelEl = document.getElementById('touch-action-label');
  const actionIconEl = document.getElementById('touch-action-icon');
  const abilityUiCache = { dashCd: -1, dashText: '', actCd: -1, actText: '', actIcon: '', actMode: '' };

  function setAbilityVar(el, cacheKey, name, frac) {
    const v = Math.round(Math.max(0, Math.min(1, frac)) * 50) / 50;
    if (abilityUiCache[cacheKey] === v) return;
    abilityUiCache[cacheKey] = v;
    el.style.setProperty(name, v);
    el.classList.toggle('on-cooldown', v > 0);
  }

  function updateAbilityButtons() {
    const me = players[0];
    if (!me || !dashBtnEl || !actionBtnEl) return;

    // DASH
    const dashTotal = matchConfig.dashCooldown || 1.5;
    const dashLeft = Math.max(0, me.dashCooldown);
    setAbilityVar(dashBtnEl, 'dashCd', '--cd', dashLeft / dashTotal);
    const dashText = dashLeft > 0.05 ? dashLeft.toFixed(1) : 'DASH';
    if (dashText !== abilityUiCache.dashText) { abilityUiCache.dashText = dashText; dashLabelEl.innerText = dashText; }

    // ACCIÓN: con bala dispara (o carga boomerang), sin bala embiste
    let mode, icon, text, frac = 0;
    if (me.hasBullet) {
      if (me.isChargingBoomerang && !me.hasUsedBoomerangThisHold) {
        const charge = Math.min(1, me.boomerangCharge / 2.0);
        mode = charge >= 1 ? 'ready' : 'charging';
        icon = '🪃';
        text = charge >= 1 ? (currentLang === 'es' ? '¡SOLTAR!' : 'RELEASE!') : `${Math.round(charge * 100)}%`;
        frac = 1 - charge;
      } else {
        mode = 'shoot'; icon = '🔥';
        text = currentLang === 'es' ? 'DISPARAR' : 'SHOOT';
      }
    } else {
      const tackleLeft = Math.max(0, me.tackleCooldown);
      mode = 'tackle'; icon = '💥';
      frac = tackleLeft / 1.1;
      text = tackleLeft > 0.05 ? tackleLeft.toFixed(1) : 'TACKLE';
    }
    setAbilityVar(actionBtnEl, 'actCd', '--cd', frac);
    if (text !== abilityUiCache.actText) { abilityUiCache.actText = text; actionLabelEl.innerText = text; }
    if (icon !== abilityUiCache.actIcon) { abilityUiCache.actIcon = icon; actionIconEl.innerText = icon; }
    if (mode !== abilityUiCache.actMode) {
      abilityUiCache.actMode = mode;
      actionBtnEl.classList.toggle('mode-shoot', mode === 'shoot');
      actionBtnEl.classList.toggle('mode-charging', mode === 'charging');
      actionBtnEl.classList.toggle('mode-ready', mode === 'ready');
    }
  }

  // =========================================================================
  // MEGA OPTIMIZACIÓN: POOLING DE PARTÍCULAS Y TEXTOS FLOTANTES
  // Cero allocations en tiempo de ejecución (0 garbage collector pauses para 20 jugadores)
  // =========================================================================
  const MAX_PARTICLES = 300;
  const particlePool = [];
  for (let i = 0; i < MAX_PARTICLES; i++) {
    particlePool.push({
      active: false,
      x: 0, y: 0, vx: 0, vy: 0,
      color: '#fff', size: 2, life: 0, maxLife: 1
    });
  }

  function spawnParticle(x, y, vx, vy, color, size, life) {
    for (let i = 0; i < MAX_PARTICLES; i++) {
      const p = particlePool[i];
      if (!p.active) {
        p.active = true;
        p.x = x; p.y = y; p.vx = vx; p.vy = vy;
        p.color = color; p.size = size; p.life = life; p.maxLife = life;
        return p;
      }
    }
  }

  function createExplosion(x, y, color, count = 14, speed = 200) {
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const spd = speed * (0.4 + Math.random() * 0.8);
      spawnParticle(x, y, Math.cos(a) * spd, Math.sin(a) * spd, color, Math.random() * 4 + 2, Math.random() * 0.3 + 0.15);
    }
  }

  const MAX_FLOATING_TEXTS = 40;
  const floatingTextPool = [];
  for (let i = 0; i < MAX_FLOATING_TEXTS; i++) {
    floatingTextPool.push({
      active: false,
      x: 0, y: 0, text: '', color: '#ffe600', size: 16, life: 0, maxLife: 0.9, vy: -65, isXP: false
    });
  }

  function addFloatingText(x, y, text, color = '#ffe600', size = 15) {
    for (let i = 0; i < MAX_FLOATING_TEXTS; i++) {
      const ft = floatingTextPool[i];
      if (!ft.active) {
        ft.active = true;
        ft.x = x; ft.y = y; ft.text = text; ft.color = color; ft.size = size;
        ft.life = 0.9; ft.maxLife = 0.9; ft.vy = -65; ft.isXP = false;
        return ft;
      }
    }
  }

  function addFloatingXPText(x, y, text) {
    for (let i = 0; i < MAX_FLOATING_TEXTS; i++) {
      const ft = floatingTextPool[i];
      if (!ft.active) {
        ft.active = true;
        ft.x = x + (Math.random() - 0.5) * 14;
        ft.y = y;
        ft.text = text;
        ft.color = '#ffe600';
        ft.size = 14;
        ft.life = 1.15;
        ft.maxLife = 1.15;
        ft.vy = -75;
        ft.isXP = true;
        return ft;
      }
    }
  }

  let lastXpAudioTime = 0;
  function addDopamineXP(amount, actionLabel = '') {
    addPlayerXP(amount, actionLabel);
    if (players[0] && players[0].active) {
      const tag = actionLabel ? `+${amount} XP ${actionLabel}` : `+${amount} XP ⭐`;
      addFloatingXPText(players[0].x, players[0].y - 34, tag);
    }
    const now = performance.now();
    if (now - lastXpAudioTime > 200 && window.audioEngine && window.audioEngine.playPickup) {
      lastXpAudioTime = now;
      window.audioEngine.playPickup();
    }
  }

  let activeToastSlot = 0;
  function hideAllMedalToasts() {
    for (let i = 0; i < 3; i++) {
      const toast = document.getElementById(`toast-slot-${i}`);
      if (!toast) continue;
      clearTimeout(toast._hideTimer);
      clearTimeout(toast._hideTimer2);
      toast.classList.add('hidden');
    }
  }

  function triggerMedalToast(icon, title, desc) {
    window.audioEngine.playMedalFanfare();
    window.audioEngine.speakArcade(title, currentLang);

    const slotId = `toast-slot-${activeToastSlot % 3}`;
    activeToastSlot++;
    const toast = document.getElementById(slotId);
    if (!toast) return;

    const iconEl = toast.querySelector('.toast-medal-icon');
    const titleEl = toast.querySelector('.toast-medal-title');
    const descEl = toast.querySelector('.toast-medal-desc');
    if (iconEl) iconEl.innerText = icon;
    if (titleEl) titleEl.innerText = title;
    if (descEl) descEl.innerText = desc;

    toast.classList.remove('hidden');
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0) scale(1)';

    // Cancelar el ocultado pendiente de un uso anterior de este mismo slot
    clearTimeout(toast._hideTimer);
    clearTimeout(toast._hideTimer2);
    toast._hideTimer = setTimeout(() => {
      toast.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(-15px) scale(0.85)';
      toast._hideTimer2 = setTimeout(() => toast.classList.add('hidden'), 350);
    }, 2400);
  }

  // =========================================================================
  // MEGA OPTIMIZACIÓN: OFFSCREEN CANVAS PARA LA ARENA ESTÁTICA
  // Se pre-renderiza 1 SOLA VEZ por round/mapa (90% menos llamadas de dibujo por frame)
  // =========================================================================
  const arenaOffscreenCanvas = document.createElement('canvas');
  const arenaOffscreenCtx = arenaOffscreenCanvas.getContext('2d');

  // Cámara Dinámica con Seguimiento Suave (Smooth Follow Camera)
  const camera = {
    x: 500,
    y: 500,
    targetX: 500,
    targetY: 500,
    zoom: 1.35
  };

  const nextEventCountdownTextEl = document.getElementById('next-event-countdown-text');
  const nextEventBadgeEl = document.getElementById('next-event-badge');
  const minimapCanvas = document.getElementById('minimapCanvas');
  const minimapCtx = minimapCanvas ? minimapCanvas.getContext('2d') : null;

  // Estado de los nuevos Eventos Especiales
  let ringOfFireRadius = 1000;
  let activeMeteors = [];
  let activeDecoys = [];

  function prebakeArena() {
    arenaOffscreenCanvas.width = ARENA_SIZE;
    arenaOffscreenCanvas.height = ARENA_SIZE;
    const ctx = arenaOffscreenCtx;

    // Fondo oscuro con tinte de la arena
    ctx.fillStyle = currentMap.bgColor || '#060d17';
    ctx.fillRect(0, 0, ARENA_SIZE, ARENA_SIZE);

    // Cuadrícula temática
    ctx.strokeStyle = currentMap.gridColor || 'rgba(0, 240, 255, 0.08)';
    ctx.lineWidth = 1;
    const step = 60;
    for (let x = 0; x <= ARENA_SIZE; x += step) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, ARENA_SIZE); ctx.stroke();
    }
    for (let y = 0; y <= ARENA_SIZE; y += step) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(ARENA_SIZE, y); ctx.stroke();
    }

    // Borde Neón exterior con doble línea (cero shadowBlur)
    ctx.save();
    ctx.strokeStyle = currentMap.color + '44';
    ctx.lineWidth = 12;
    ctx.strokeRect(16, 16, ARENA_SIZE - 32, ARENA_SIZE - 32);

    ctx.strokeStyle = currentMap.color;
    ctx.lineWidth = 5;
    ctx.strokeRect(10, 10, ARENA_SIZE - 20, ARENA_SIZE - 20);
    ctx.restore();

    // Bumpers Únicos
    currentMap.bumpers.forEach(obs => {
      const bx = obs.x * ARENA_SIZE;
      const by = obs.y * ARENA_SIZE;
      ctx.save();
      // Halo exterior sin desenfoque pesado
      ctx.strokeStyle = obs.color + '44';
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.arc(bx, by, obs.radius + 3, 0, Math.PI * 2);
      ctx.stroke();

      // Base del bumper
      ctx.fillStyle = 'rgba(15, 20, 38, 0.95)';
      ctx.beginPath();
      ctx.arc(bx, by, obs.radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = obs.color;
      ctx.lineWidth = 3.5;
      ctx.stroke();

      // Centro luminoso
      ctx.fillStyle = obs.color;
      ctx.beginPath();
      ctx.arc(bx, by, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Muros del Mapa
    currentMap.walls.forEach(w => {
      const wx = w.x * ARENA_SIZE;
      const wy = w.y * ARENA_SIZE;
      const ww = w.w * ARENA_SIZE;
      const wh = w.h * ARENA_SIZE;
      ctx.save();
      // Sombra proyectada
      ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
      ctx.fillRect(wx + 5, wy + 5, ww, wh);

      // Cuerpo del muro
      ctx.fillStyle = 'rgba(12, 16, 32, 0.98)';
      ctx.fillRect(wx, wy, ww, wh);

      // Borde del muro
      ctx.strokeStyle = currentMap.color;
      ctx.lineWidth = 3.5;
      ctx.strokeRect(wx, wy, ww, wh);

      // Núcleo central tenue
      ctx.fillStyle = currentMap.color + '22';
      ctx.fillRect(wx + 4, wy + 4, Math.max(0, ww - 8), Math.max(0, wh - 8));
      ctx.restore();
    });
  }

  // =========================================================================
  // CLASE POWER-UP EN LA ARENA (6 TIPOS / DOPAMINA TOTAL)
  // =========================================================================
  const POWERUP_TYPES = ['SHIELD', 'NITRO', 'SHOCKWAVE', 'SWAP', 'FREEZE', 'DECOY'];
  class PowerUp {
    constructor(x, y, type) {
      this.x = x;
      this.y = y;
      this.type = type;
      this.radius = 18;
      this.active = true;
      this.pulseTimer = 0;
    }
    update(dt) {
      this.pulseTimer += dt * 3.5;
    }
    draw(ctx) {
      if (!this.active) return;
      ctx.save();
      const pulse = Math.sin(this.pulseTimer) * 3;
      const r = this.radius + pulse;

      let mainColor = '#00e5ff';
      let icon = '🛡️';
      if (this.type === 'NITRO') { mainColor = '#ffe600'; icon = '⚡'; }
      else if (this.type === 'SHOCKWAVE') { mainColor = '#b537f2'; icon = '💥'; }
      else if (this.type === 'SWAP') { mainColor = '#ff007f'; icon = '🌀'; }
      else if (this.type === 'FREEZE') { mainColor = '#00ffff'; icon = '❄️'; }
      else if (this.type === 'DECOY') { mainColor = '#39ff14'; icon = '👥'; }

      // Halo concéntrico sin shadowBlur
      ctx.strokeStyle = mainColor + '55';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(this.x, this.y, r + 4, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = 'rgba(10, 15, 30, 0.9)';
      ctx.beginPath();
      ctx.arc(this.x, this.y, r, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = mainColor;
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.font = '14px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(icon, this.x, this.y + 1);
      ctx.restore();
    }
  }

  // Clase Señuelo Holográfico (Power-Up Decoy)
  class DecoyClone {
    constructor(x, y, vx, vy, color) {
      this.x = x; this.y = y; this.vx = vx; this.vy = vy;
      this.color = color;
      this.radius = PLAYER_RADIUS;
      this.life = 6.0;
    }
    update(dt) {
      this.life -= dt;
      this.x += this.vx * dt;
      this.y += this.vy * dt;
      const m = this.radius + 10;
      if (this.x < m) { this.x = m; this.vx = Math.abs(this.vx); }
      else if (this.x > ARENA_SIZE - m) { this.x = ARENA_SIZE - m; this.vx = -Math.abs(this.vx); }
      if (this.y < m) { this.y = m; this.vy = Math.abs(this.vy); }
      else if (this.y > ARENA_SIZE - m) { this.y = ARENA_SIZE - m; this.vy = -Math.abs(this.vy); }
    }
    draw(ctx) {
      ctx.save();
      ctx.globalAlpha = 0.55 + Math.sin(performance.now() * 0.02) * 0.25;
      ctx.strokeStyle = '#39ff14';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = this.color;
      ctx.fill();

      // Flecha señuelo falsa
      ctx.font = 'bold 10px "Press Start 2P", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#39ff14';
      ctx.fillText('👑 YO', this.x, this.y - this.radius - 12);
      ctx.restore();
    }
  }

  let activePowerUps = [];
  let powerUpSpawnTimer = 7.0;
  let gameFrameCount = 0;

  // Bala Falsa Señuelo
  class FakeBullet {
    constructor(x, y, vx, vy) {
      this.x = x; this.y = y; this.vx = vx; this.vy = vy;
      this.radius = BULLET_RADIUS;
      this.isFake = true;
    }
    update(dt) {
      this.x += this.vx * dt; this.y += this.vy * dt;
      const m = this.radius + 8;
      if (this.x < m) { this.x = m; this.vx = Math.abs(this.vx); }
      else if (this.x > ARENA_SIZE - m) { this.x = ARENA_SIZE - m; this.vx = -Math.abs(this.vx); }
      if (this.y < m) { this.y = m; this.vy = Math.abs(this.vy); }
      else if (this.y > ARENA_SIZE - m) { this.y = ARENA_SIZE - m; this.vy = -Math.abs(this.vy); }
    }
    draw(ctx) {
      ctx.save();
      ctx.globalAlpha = 0.85 + Math.sin(performance.now() * 0.02) * 0.15;
      // Halo exterior sin shadowBlur
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.4)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius + 3, 0, Math.PI * 2);
      ctx.stroke();

      const grad = ctx.createRadialGradient(this.x, this.y, 2, this.x, this.y, this.radius);
      grad.addColorStop(0, '#ffffff'); grad.addColorStop(0.5, '#ffea00'); grad.addColorStop(1, '#00f0ff');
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
      const spd = BULLET_BASE_SPEED * matchConfig.bulletSpeedMult;
      this.vx = Math.cos(a) * spd;
      this.vy = Math.sin(a) * spd;
      this.radius = BULLET_RADIUS;
      this.holder = null;
      this.holdTimer = matchConfig.overheatDuration;
      this.maxHoldTimer = matchConfig.overheatDuration;
      this.lastTickSec = Math.ceil(this.holdTimer);
      this.trailTimer = 0;
      this.immunityTimer = 0;
      this.immunePlayer = null;
      this.isBoomerang = false;
      this.boomerangOrigin = null;
      this.isReturning = false;
    }

    update(dt, players) {
      if (this.holder) {
        this.x = this.holder.x + Math.cos(this.holder.aimAngle) * 22;
        this.y = this.holder.y + Math.sin(this.holder.aimAngle) * 22;
        
        if (matchConfig.overheatDuration < 900) {
          this.holdTimer -= dt;
          const currentSec = Math.ceil(this.holdTimer);

          if (currentSec !== this.lastTickSec && currentSec > 0 && currentSec <= 5) {
            window.audioEngine.playCountdownTick(currentSec);
            this.lastTickSec = currentSec;
          }

          if (this.holdTimer <= 0) {
            this.triggerOverheat();
            return;
          }
        }

        // Aura de Furia / Hot Streak si retiene más de 5 segundos
        if (this.maxHoldTimer - this.holdTimer >= 5.0) {
          spawnParticle(
            this.x + (Math.random() - 0.5) * 14, this.y + (Math.random() - 0.5) * 14,
            (Math.random() - 0.5) * 40, -Math.random() * 50 - 20,
            '#00f0ff', Math.random() * 5 + 2, 0.25
          );
        }
        return;
      }

      if (this.immunityTimer > 0) {
        this.immunityTimer -= dt;
        if (this.immunityTimer <= 0) this.immunePlayer = null;
      }

      // Evento VÓRTICE GRAVITATORIO (BLACKHOLE): atracción hacia el centro
      if (currentEvent === 'BLACKHOLE') {
        const bhDx = ARENA_SIZE / 2 - this.x;
        const bhDy = ARENA_SIZE / 2 - this.y;
        const bhDist = Math.hypot(bhDx, bhDy) || 1;
        if (bhDist > 30) {
          this.vx += (bhDx / bhDist) * 380 * dt;
          this.vy += (bhDy / bhDist) * 380 * dt;
        }
      }

      const speedMult = currentEvent === 'HYPER' ? 2.2 : (currentEvent === 'RAILGUN' ? 1.7 : 1.0);
      this.x += this.vx * speedMult * dt;
      this.y += this.vy * speedMult * dt;

      this.trailTimer += dt;
      if (this.trailTimer > (currentEvent === 'HYPER' ? 0.007 : 0.015)) {
        this.trailTimer = 0;
        let trailColor = '#ffea00';
        if (currentEvent === 'HYPER') trailColor = '#00f0ff';
        else if (currentEvent === 'RAILGUN') trailColor = '#b537f2';
        else if (currentEvent === 'VOLCANO') trailColor = '#ff3300';

        spawnParticle(
          this.x, this.y,
          -this.vx * 0.08 + (Math.random() - 0.5) * 20, -this.vy * 0.08 + (Math.random() - 0.5) * 20,
          trailColor,
          Math.random() * 4 + 2, 0.22
        );
      }

      // Rebote paredes exteriores
      const m = this.radius + 8;
      let bounced = false;
      if (this.x < m) { this.x = m; this.vx = Math.abs(this.vx); bounced = true; }
      else if (this.x > ARENA_SIZE - m) { this.x = ARENA_SIZE - m; this.vx = -Math.abs(this.vx); bounced = true; }
      if (this.y < m) { this.y = m; this.vy = Math.abs(this.vy); bounced = true; }
      else if (this.y > ARENA_SIZE - m) { this.y = ARENA_SIZE - m; this.vy = -Math.abs(this.vy); bounced = true; }

      // Rebote bumpers
      const bounceBoost = currentEvent === 'VOLCANO' ? 1.3 : 1.04;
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
          this.vx = (this.vx - 2 * dot * nx) * bounceBoost;
          this.vy = (this.vy - 2 * dot * ny) * bounceBoost;
          createExplosion(this.x, this.y, currentEvent === 'VOLCANO' ? '#ff3300' : obs.color, 9, 170);
          bounced = true;
        }
      }

      // Evento RAILGUN: ATRAVIESA MUROS. Si NO es railgun, rebota en muros
      if (currentEvent !== 'RAILGUN') {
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

            if (minO === overlapL) { this.x = wx - this.radius; this.vx = -Math.abs(this.vx) * (currentEvent === 'VOLCANO' ? 1.15 : 1); }
            else if (minO === overlapR) { this.x = wx + ww + this.radius; this.vx = Math.abs(this.vx) * (currentEvent === 'VOLCANO' ? 1.15 : 1); }
            else if (minO === overlapT) { this.y = wy - this.radius; this.vy = -Math.abs(this.vy) * (currentEvent === 'VOLCANO' ? 1.15 : 1); }
            else { this.y = wy + wh + this.radius; this.vy = Math.abs(this.vy) * (currentEvent === 'VOLCANO' ? 1.15 : 1); }

            createExplosion(this.x, this.y, currentEvent === 'VOLCANO' ? '#ff5500' : currentMap.color, 8, 140);
            bounced = true;
          }
        }
      } else {
        // Efecto visual de penetración de blindaje
        if (Math.random() < 0.25) spawnParticle(this.x, this.y, 0, 0, '#b537f2', 4, 0.18);
      }

      if (bounced) {
        window.audioEngine.playBounce();
        screenShake = Math.max(screenShake, currentEvent === 'HYPER' ? 5 : (currentEvent === 'VOLCANO' ? 4 : 2));
      }

      // =========================================================================
      // TIRO BOOMERANG CARGADO: Vuelo, Mega Empujón al rival y Regreso automático
      // =========================================================================
      if (this.isBoomerang) {
        if (this.isReturning && this.boomerangOrigin && this.boomerangOrigin.active) {
          const bDx = this.boomerangOrigin.x - this.x;
          const bDy = this.boomerangOrigin.y - this.y;
          const bDist = Math.hypot(bDx, bDy) || 1;
          const returnSpeed = 1150 * matchConfig.bulletSpeedMult;
          this.vx = (bDx / bDist) * returnSpeed;
          this.vy = (bDy / bDist) * returnSpeed;

          // Si alcanza al lanzador, ¡lo atrapa de regreso automáticamente!
          if (bDist < this.radius + this.boomerangOrigin.radius + 12) {
            this.capturedBy(this.boomerangOrigin);
            window.audioEngine.playBoomerangCatch();
            addFloatingText(this.x, this.y - 30, '🪃 ¡BOOMERANG CATCH!', '#00f0ff', 16);
            createExplosion(this.x, this.y, '#00f0ff', 20, 240);
            return;
          }
        } else if (!this.isReturning) {
          // Volando hacia el objetivo: chequear impacto contra cualquier rival
          for (const p of players) {
            if (!p.active || p === this.boomerangOrigin) continue;
            const bDx = this.x - p.x, bDy = this.y - p.y;
            const rSum = this.radius + p.radius;
            if (bDx * bDx + bDy * bDy < rSum * rSum) {
              const pushAngle = Math.atan2(p.y - this.y, p.x - this.x);
              p.vx = Math.cos(pushAngle) * 1400 * matchConfig.knockbackMult;
              p.vy = Math.sin(pushAngle) * 1400 * matchConfig.knockbackMult;
              p.stunnedTimer = 0.6;
              triggerHitstop();
              screenShake = 16;
              window.audioEngine.playBoomerangHit();
              createExplosion(p.x, p.y, '#ff0055', 28, 360);
              addFloatingText(p.x, p.y - 30, '💥 ¡MEGA EMPUJÓN! 💥', '#ff0055', 18);
              if (this.boomerangOrigin && this.boomerangOrigin.role === 'human') {
                addDopamineXP(8, 'BOOMERANG');
              }
              triggerAlert(t('boomerang_hit'), '#ff0055');

              if (p.hasShield) p.hasShield = false;

              // Iniciar retorno de la bala hacia el lanzador
              this.isReturning = true;
              this.immunePlayer = p;
              this.immunityTimer = 0.6;
              break;
            }
          }
        }
      }

      // AGARRE INSTANTÁNEO AL TOCAR (Fast check)
      for (const p of players) {
        if (!p.active || p === this.immunePlayer) continue;
        const dx = this.x - p.x, dy = this.y - p.y;
        const rSum = this.radius + p.radius;
        if (dx * dx + dy * dy < rSum * rSum) {
          this.capturedBy(p);
          break;
        }
      }
    }

    capturedBy(player) {
      this.holder = player;
      this.isBoomerang = false;
      this.isReturning = false;
      this.boomerangOrigin = null;
      player.hasUsedBoomerangThisHold = false;
      player.isChargingBoomerang = false;
      player.boomerangCharge = 0;

      player.hasBullet = true;
      player.bulletsPossessedCount++;
      const overheatSecs = currentEvent === 'HOT_POTATO' ? Math.min(3.5, matchConfig.overheatDuration) : matchConfig.overheatDuration;
      this.holdTimer = overheatSecs;
      this.maxHoldTimer = overheatSecs;
      this.lastTickSec = Math.ceil(this.holdTimer);
      this.immunePlayer = null;
      fakeBullets = [];

      window.audioEngine.playPickup();
      createExplosion(player.x, player.y, '#00f0ff', 18, 200);
      addFloatingText(player.x, player.y - 30, '⚡ ¡GET!', '#00f0ff', 16);
      if (player.role === 'human') {
        addDopamineXP(5, '¡BALA!');
      }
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

      const shootSpeed = speed * matchConfig.bulletSpeedMult;
      this.x = shooter.x + Math.cos(directionAngle) * (shooter.radius + this.radius + 6);
      this.y = shooter.y + Math.sin(directionAngle) * (shooter.radius + this.radius + 6);
      this.vx = Math.cos(directionAngle) * shootSpeed;
      this.vy = Math.sin(directionAngle) * shootSpeed;

      shooter.vx -= Math.cos(directionAngle) * 240;
      shooter.vy -= Math.sin(directionAngle) * 240;

      window.audioEngine.playShoot();
      createExplosion(this.x, this.y, '#ffe600', 14, 200);
      addFloatingText(shooter.x, shooter.y - 30, '🎯 ¡SHOOT!', '#ffe600', 14);
      screenShake = Math.max(screenShake, 5);
      updateHudHolder(null);
    }

    shootBoomerang(directionAngle, shooter) {
      if (!this.holder) return;
      shooter.hasBullet = false;
      this.holder = null;
      this.isBoomerang = true;
      this.boomerangOrigin = shooter;
      this.isReturning = false;
      if (shooter.role === 'human') addQuestProgress('boomerang', 1);
      this.immunePlayer = shooter;
      this.immunityTimer = 0.3;

      const shootSpeed = 1050 * matchConfig.bulletSpeedMult;
      this.x = shooter.x + Math.cos(directionAngle) * (shooter.radius + this.radius + 8);
      this.y = shooter.y + Math.sin(directionAngle) * (shooter.radius + this.radius + 8);
      this.vx = Math.cos(directionAngle) * shootSpeed;
      this.vy = Math.sin(directionAngle) * shootSpeed;

      shooter.vx -= Math.cos(directionAngle) * 350;
      shooter.vy -= Math.sin(directionAngle) * 350;

      window.audioEngine.playBoomerangFire();
      createExplosion(this.x, this.y, '#00f0ff', 22, 260);
      addFloatingText(shooter.x, shooter.y - 30, '🪃 ¡BOOMERANG SHOT!', '#00f0ff', 15);
      screenShake = Math.max(screenShake, 8);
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

      const ejectSpeed = BULLET_BASE_SPEED * matchConfig.bulletSpeedMult * 1.25;
      this.x = exHolder.x + Math.cos(randomAngle) * (exHolder.radius + this.radius + 8);
      this.y = exHolder.y + Math.sin(randomAngle) * (exHolder.radius + this.radius + 8);
      this.vx = Math.cos(randomAngle) * ejectSpeed;
      this.vy = Math.sin(randomAngle) * ejectSpeed;

      exHolder.vx -= Math.cos(randomAngle) * 350;
      exHolder.vy -= Math.sin(randomAngle) * 350;

      window.audioEngine.playOverheat();
      createExplosion(this.x, this.y, '#ff0033', 24, 280);
      addFloatingText(exHolder.x, exHolder.y - 30, '💀 ¡OVERHEAT!', '#ff0033', 18);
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

      const ejectSpeed = BULLET_BASE_SPEED * matchConfig.bulletSpeedMult * 1.1;
      this.x = fromPlayer.x + Math.cos(randomAngle) * (fromPlayer.radius + this.radius + 10);
      this.y = fromPlayer.y + Math.sin(randomAngle) * (fromPlayer.radius + this.radius + 10);
      this.vx = Math.cos(randomAngle) * ejectSpeed;
      this.vy = Math.sin(randomAngle) * ejectSpeed;

      createExplosion(this.x, this.y, '#ffe600', 16, 240);
      screenShake = 9;
      updateHudHolder(null);
    }

    draw(ctx) {
      if (this.holder) return;
      ctx.save();
      if (currentEvent === 'PHANTOM') {
        ctx.globalAlpha = 0.35 + Math.sin(performance.now() * 0.015) * 0.25;
      }

      // Halo brillante limpio (CERO shadowBlur para 60-120 FPS fluidos con 20 jugadores)
      let glowColor = 'rgba(255, 230, 0, 0.45)';
      if (currentEvent === 'HYPER') glowColor = 'rgba(0, 240, 255, 0.55)';
      else if (currentEvent === 'RAILGUN') glowColor = 'rgba(181, 55, 242, 0.6)';
      else if (currentEvent === 'VOLCANO') glowColor = 'rgba(255, 85, 0, 0.6)';

      ctx.strokeStyle = glowColor;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius + 3, 0, Math.PI * 2);
      ctx.stroke();

      const grad = ctx.createRadialGradient(this.x, this.y, 2, this.x, this.y, this.radius);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.5, currentEvent === 'HYPER' ? '#00f0ff' : (currentEvent === 'RAILGUN' ? '#b537f2' : '#ffea00'));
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
      this.maxDashCooldown = matchConfig.dashCooldown;
      this.isDashing = false;
      this.dashTimer = 0;

      this.tackleCooldown = 0;
      this.isTackling = false;
      this.tackleTimer = 0;
      this.stunnedTimer = 0;

      this.hasShield = false;
      this.turboTimer = 0;
      this.bulletsPossessedCount = 0;
      this.tacklesLanded = 0;
      this.dodgesCount = 0;
      this.magnetTriggered = false;
      this.cachedAi = { moveX: 0, moveY: 0, action: false, sprint: false, dash: false };
      this.cachedBotLvlTag = '';
      this.cachedHumanTag = '';
      this.isOnFire = false;
      this.onFireTimer = 0;
      this.totalHoldTime = 0;
      this.boomerangCharge = 0;
      this.isChargingBoomerang = false;
      this.hasUsedBoomerangThisHold = false;
      this.boomerangReadyAlerted = false;
      this.comboCount = 0;
      this.comboTimer = 0;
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
      this.maxDashCooldown = matchConfig.dashCooldown;
      this.isDashing = false;
      this.tackleCooldown = 0;
      this.isTackling = false;
      this.stunnedTimer = 0;
      this.hasShield = false;
      if (!this.cachedAi) {
        this.cachedAi = { moveX: 0, moveY: 0, action: false, sprint: false, dash: false };
      } else {
        this.cachedAi.moveX = 0;
        this.cachedAi.moveY = 0;
        this.cachedAi.action = false;
        this.cachedAi.sprint = false;
        this.cachedAi.dash = false;
      }
      this.cachedBotLvlTag = '[Nv.' + (this.level || 1) + ']';
      this.cachedHumanTag = '👑 [Nv.' + playerProgression.level + '] ' + (currentLang === 'es' ? 'YO' : 'YOU');
      this.isOnFire = false;
      this.onFireTimer = 0;
      this.totalHoldTime = 0;
      this.boomerangCharge = 0;
      this.isChargingBoomerang = false;
      this.hasUsedBoomerangThisHold = false;
      this.boomerangReadyAlerted = false;
      this.comboCount = 0;
      this.comboTimer = 0;
    }

    executeDash() {
      if (this.dashCooldown > 0 || this.stunnedTimer > 0) return;
      this.isDashing = true;
      this.dashTimer = 0.18;
      this.dashCooldown = matchConfig.dashCooldown;
      this.vx = Math.cos(this.aimAngle) * 820 * matchConfig.playerSpeedMult;
      this.vy = Math.sin(this.aimAngle) * 820 * matchConfig.playerSpeedMult;
      window.audioEngine.playDash();
      addFloatingText(this.x, this.y - 25, '💨 ¡DASH!', '#00f0ff', 12);
      createExplosion(this.x, this.y, '#00f0ff', 8, 130);

      if (this.role === 'human') {
        addQuestProgress('dashes', 1);
        let nearThreat = false;
        for (let i = 0; i < players.length; i++) {
          const o = players[i];
          if (o !== this && o.active) {
            const odx = o.x - this.x, ody = o.y - this.y;
            if (odx * odx + ody * ody < 220 * 220) {
              nearThreat = true;
              break;
            }
          }
        }
        if (nearThreat) {
          addDopamineXP(1, 'DASH');
        }
      }
    }

    update(dt, bullet, allPlayers) {
      if (!this.active) return;

      if (this.dashCooldown > 0) this.dashCooldown -= dt;
      if (this.tackleCooldown > 0) this.tackleCooldown -= dt;
      if (this.turboTimer > 0) this.turboTimer -= dt;

      // Estado ON FIRE (Dopamina extrema al retener la bala > 7s)
      if (this.hasBullet) {
        this.onFireTimer += dt;
        if (this.onFireTimer >= 7.0 && !this.isOnFire) {
          this.isOnFire = true;
          window.audioEngine.playOnFireFanfare();
          window.audioEngine.speakArcade('ON FIRE!', currentLang);
          triggerAlert(t('medal_on_fire'), '#ff3300');
          screenShake = Math.max(screenShake, 10);
          if (this.role === 'human' && !medalsAwarded.onFire) {
            medalsAwarded.onFire = true;
            triggerMedalToast('🔥', t('medal_on_fire'), t('medal_on_fire_desc'));
          }
        }
        if (this.isOnFire) {
          if (Math.random() < 0.45) {
            spawnParticle(
              this.x + (Math.random() - 0.5) * 16, this.y + (Math.random() - 0.5) * 16,
              (Math.random() - 0.5) * 40, -Math.random() * 80 - 20,
              Math.random() < 0.5 ? '#ff3300' : '#ffe600',
              Math.random() * 6 + 3, 0.3
            );
          }
        }
      } else {
        this.onFireTimer = 0;
        this.isOnFire = false;
      }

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

      // Evento VÓRTICE GRAVITATORIO: atracción hacia el centro
      if (currentEvent === 'BLACKHOLE') {
        const bhDx = ARENA_SIZE / 2 - this.x;
        const bhDy = ARENA_SIZE / 2 - this.y;
        const bhDist = Math.hypot(bhDx, bhDy) || 1;
        this.vx += (bhDx / bhDist) * 140 * dt;
        this.vy += (bhDy / bhDist) * 140 * dt;
      }

      // Evento CÚPULA DE FUEGO (RING OF FIRE): barrera que se cierra hacia el centro
      if (currentEvent === 'RING_OF_FIRE') {
        const distFromCenter = Math.hypot(this.x - ARENA_SIZE / 2, this.y - ARENA_SIZE / 2);
        if (distFromCenter > ringOfFireRadius) {
          const rfDx = ARENA_SIZE / 2 - this.x;
          const rfDy = ARENA_SIZE / 2 - this.y;
          const rfDist = Math.hypot(rfDx, rfDy) || 1;
          this.vx += (rfDx / rfDist) * 900 * dt;
          this.vy += (rfDy / rfDist) * 900 * dt;
          spawnParticle(this.x, this.y, (Math.random() - 0.5) * 60, (Math.random() - 0.5) * 60, '#ff3300', 5, 0.2);
        }
      }

      // Interacción con POWER-UPS en la arena (6 tipos)
      for (let i = activePowerUps.length - 1; i >= 0; i--) {
        const pu = activePowerUps[i];
        if (!pu.active) continue;
        const pDx = this.x - pu.x, pDy = this.y - pu.y;
        if (pDx * pDx + pDy * pDy < (this.radius + pu.radius) * (this.radius + pu.radius)) {
          pu.active = false;
          activePowerUps.splice(i, 1);
          if (this.role === 'human') {
            addQuestProgress('powerups', 1);
            addDopamineXP(4, 'POWER-UP');
          }
          createExplosion(pu.x, pu.y, pu.type === 'SHIELD' ? '#00e5ff' : (pu.type === 'NITRO' ? '#ffe600' : (pu.type === 'SWAP' ? '#ff007f' : (pu.type === 'FREEZE' ? '#00ffff' : '#b537f2'))), 16, 200);

          if (pu.type === 'SHIELD') {
            this.hasShield = true;
            window.audioEngine.playShieldBlock();
            addFloatingText(this.x, this.y - 25, '🛡️ ¡ESCUDO!', '#00e5ff', 15);
            triggerAlert(t('powerup_shield'), '#00e5ff');
          } else if (pu.type === 'NITRO') {
            this.turboTimer = 5.0;
            window.audioEngine.playTurbo();
            addFloatingText(this.x, this.y - 25, '⚡ ¡NITRO!', '#ffe600', 15);
            triggerAlert(t('powerup_turbo'), '#ffe600');
          } else if (pu.type === 'SHOCKWAVE') {
            window.audioEngine.playShockwave();
            screenShake = 12;
            addFloatingText(this.x, this.y - 25, '💥 ¡SHOCKWAVE!', '#b537f2', 17);
            triggerAlert(t('powerup_shockwave'), '#b537f2');
            createExplosion(this.x, this.y, '#b537f2', 28, 350);

            for (const other of allPlayers) {
              if (other === this || !other.active) continue;
              const owDx = other.x - this.x, owDy = other.y - this.y;
              const owDist = Math.hypot(owDx, owDy) || 1;
              if (owDist < 320) {
                const pushF = (1 - owDist / 320) * 700;
                other.vx += (owDx / owDist) * pushF;
                other.vy += (owDy / owDist) * pushF;
              }
            }
          } else if (pu.type === 'SWAP') {
            window.audioEngine.playSwapWhoosh();
            screenShake = 8;
            addFloatingText(this.x, this.y - 25, '🌀 ¡SWAP!', '#ff007f', 16);
            triggerAlert(t('powerup_swap'), '#ff007f');
            createExplosion(this.x, this.y, '#ff007f', 18, 220);

            const targetPlayer = (bullet.holder && bullet.holder !== this) ? bullet.holder : allPlayers.find(p => p !== this && p.active);
            if (targetPlayer) {
              const tempX = this.x, tempY = this.y;
              this.x = targetPlayer.x; this.y = targetPlayer.y;
              targetPlayer.x = tempX; targetPlayer.y = tempY;
              createExplosion(this.x, this.y, '#ff007f', 18, 220);
              createExplosion(targetPlayer.x, targetPlayer.y, '#ff007f', 18, 220);
            }
          } else if (pu.type === 'FREEZE') {
            window.audioEngine.playFreeze();
            screenShake = 6;
            addFloatingText(this.x, this.y - 25, '❄️ ¡FREEZE!', '#00ffff', 16);
            triggerAlert(t('powerup_freeze'), '#00ffff');
            createExplosion(this.x, this.y, '#00ffff', 24, 280);

            for (const other of allPlayers) {
              if (other === this || !other.active) continue;
              const dist = Math.hypot(other.x - this.x, other.y - this.y);
              if (dist < 280) {
                other.stunnedTimer = 1.8;
                other.vx = 0; other.vy = 0;
                addFloatingText(other.x, other.y - 20, '❄️', '#00ffff', 14);
              }
            }
          } else if (pu.type === 'DECOY') {
            window.audioEngine.playShoot();
            addFloatingText(this.x, this.y - 25, '👥 ¡DECOY!', '#39ff14', 16);
            triggerAlert(t('powerup_decoy'), '#39ff14');
            createExplosion(this.x, this.y, '#39ff14', 14, 180);

            const decoyAngle = this.aimAngle + Math.PI;
            activeDecoys.push(new DecoyClone(this.x, this.y, Math.cos(decoyAngle) * 450, Math.sin(decoyAngle) * 450, this.color));
          }
        }
      }

      // SUPER IMÁN EN DASH: Absorbe la bala hacia el jugador si dashea cerca
      if (this.isDashing && !this.hasBullet && !bullet.holder && bullet.immunityTimer <= 0) {
        const magDx = bullet.x - this.x;
        const magDy = bullet.y - this.y;
        const magDistSq = magDx * magDx + magDy * magDy;
        if (magDistSq < 90 * 90) {
          const magDist = Math.sqrt(magDistSq) || 1;
          bullet.vx -= (magDx / magDist) * 380;
          bullet.vy -= (magDy / magDist) * 380;
          spawnParticle(bullet.x, bullet.y, (Math.random() - 0.5) * 40, (Math.random() - 0.5) * 40, '#00e5ff', 3, 0.2);
          if (!this.magnetTriggered) {
            this.magnetTriggered = true;
            window.audioEngine.playMagnetWhoosh();
            addFloatingText(this.x, this.y - 25, '🧲 ¡IMÁN!', '#00e5ff', 13);
            if (this.role === 'human' && !medalsAwarded.magnet) {
              medalsAwarded.magnet = true;
              triggerMedalToast('🧲', t('medal_magnet'), t('medal_magnet_desc'));
            }
          }
        }
      } else {
        this.magnetTriggered = false;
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

        // Entrada táctil (joystick a fondo = sprint)
        if (touchInput.moveX !== 0 || touchInput.moveY !== 0) {
          moveX += touchInput.moveX; moveY += touchInput.moveY;
          if (Math.hypot(touchInput.moveX, touchInput.moveY) > 0.85) sprintPressed = true;
        }
        if (touchInput.dash) dashPressed = true;
        if (touchInput.action) actionPressed = true;
      } else if (this.role === 'bot') {
        // MEGA OPTIMIZACIÓN: IA escalonada (evalúa cada 3 frames por bot, dividiendo el coste de IA por 3)
        if ((gameFrameCount + this.id) % 3 === 0 || !this.cachedAi) {
          this.cachedAi = this.computeBotBehavior(dt, bullet, allPlayers);
        }
        const bi = this.cachedAi;
        moveX = bi.moveX; moveY = bi.moveY;
        actionPressed = bi.action; sprintPressed = bi.sprint; dashPressed = bi.dash;
      }

      if (currentEvent === 'INVERT' && this.role === 'human') { moveX = -moveX; moveY = -moveY; }

      if (dashPressed) this.executeDash();

      // SPRINT ILIMITADO (Dopamina pura sin restricción de estamina)
      this.stamina = this.maxStamina;
      if (sprintPressed && (Math.abs(moveX) > 0.1 || Math.abs(moveY) > 0.1)) {
        this.isSprinting = true;
      } else {
        this.isSprinting = false;
      }

      if (this.comboTimer > 0) this.comboTimer -= dt;

      let baseSpeed = (this.isSprinting ? 450 : 240) * matchConfig.playerSpeedMult;
      if (this.hasBullet) baseSpeed *= 0.88;
      if (this.turboTimer > 0) baseSpeed *= 1.25;

      const accel = this.isDashing ? 1400 : (this.isTackling ? 1100 : (this.isSprinting ? 950 : 750));
      const maxSpeed = this.isDashing ? 820 * matchConfig.playerSpeedMult : (this.isTackling ? 680 * matchConfig.playerSpeedMult : baseSpeed);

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

      // =========================================================================
      // TIRO NORMAL VS TIRO BOOMERANG CARGADO (MANTENER 2s CON LA BALA)
      // =========================================================================
      if (this.hasBullet) {
        if (actionPressed && this.role === 'bot') {
          // Los bots disparan al instante (antes "cargaban" hasta sobrecalentarse)
          bullet.shoot(this.aimAngle);
        } else if (actionPressed) {
          if (!this.hasUsedBoomerangThisHold) {
            this.isChargingBoomerang = true;
            this.boomerangCharge += dt;
            if (this.boomerangCharge >= 2.0 && !this.boomerangReadyAlerted) {
              this.boomerangReadyAlerted = true;
              window.audioEngine.playBoomerangCharge();
              addFloatingText(this.x, this.y - 40, '⚡ ¡BOOMERANG LISTO! ⚡', '#00f0ff', 16);
              triggerAlert(t('boomerang_ready'), '#00f0ff');
            }
          } else {
            // Ya usó el Boomerang en esta posesión: disparo rápido normal
            bullet.shoot(this.aimAngle);
          }
        } else {
          if (this.isChargingBoomerang) {
            if (this.boomerangCharge >= 2.0) {
              // ¡DISPARO BOOMERANG CARGADO!
              this.hasUsedBoomerangThisHold = true;
              this.isChargingBoomerang = false;
              this.boomerangCharge = 0;
              this.boomerangReadyAlerted = false;
              bullet.shootBoomerang(this.aimAngle, this);
            } else {
              // Disparo normal al soltar antes de 2.0s
              this.isChargingBoomerang = false;
              this.boomerangCharge = 0;
              this.boomerangReadyAlerted = false;
              bullet.shoot(this.aimAngle);
            }
          }
        }
      } else {
        this.isChargingBoomerang = false;
        this.boomerangCharge = 0;
        this.boomerangReadyAlerted = false;
        if (actionPressed && this.tackleCooldown <= 0 && !this.isTackling) {
          this.executeTackle();
        }
      }

      this.x += this.vx * dt; this.y += this.vy * dt;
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
          this.vx += nx * 180 * matchConfig.knockbackMult;
          this.vy += ny * 180 * matchConfig.knockbackMult;
        }
      }

      // Colisión y rebote contra Muros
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

          const hitSpeed = Math.hypot(this.vx, this.vy);
          if (hitSpeed > 280) {
            window.audioEngine.playWallBounce();
            createExplosion(this.x, this.y, '#ffe600', 8, 160);
            screenShake = Math.max(screenShake, 4);
          }

          if (minO === overlapL) { this.x = wx - this.radius; this.vx = -this.vx * 0.5; }
          else if (minO === overlapR) { this.x = wx + ww + this.radius; this.vx = -this.vx * 0.5; }
          else if (minO === overlapT) { this.y = wy - this.radius; this.vy = -this.vy * 0.5; }
          else { this.y = wy + wh + this.radius; this.vy = -this.vy * 0.5; }
        }
      }
    }

    executeTackle() {
      this.isTackling = true;
      this.tackleTimer = 0.22;
      this.tackleCooldown = 1.1;
      this.vx = Math.cos(this.aimAngle) * 650 * matchConfig.playerSpeedMult;
      this.vy = Math.sin(this.aimAngle) * 650 * matchConfig.playerSpeedMult;
      window.audioEngine.playTackle();
      createExplosion(this.x, this.y, this.color, 8, 130);
    }

    constrainArena() {
      const m = this.radius + 10;
      let bounced = false;
      if (this.x < m) { this.x = m; if (Math.abs(this.vx) > 280) bounced = true; this.vx = -this.vx * 0.6; }
      else if (this.x > ARENA_SIZE - m) { this.x = ARENA_SIZE - m; if (Math.abs(this.vx) > 280) bounced = true; this.vx = -this.vx * 0.6; }
      if (this.y < m) { this.y = m; if (Math.abs(this.vy) > 280) bounced = true; this.vy = -this.vy * 0.6; }
      else if (this.y > ARENA_SIZE - m) { this.y = ARENA_SIZE - m; if (Math.abs(this.vy) > 280) bounced = true; this.vy = -this.vy * 0.6; }

      if (bounced) {
        window.audioEngine.playWallBounce();
        createExplosion(this.x, this.y, '#ffe600', 8, 180);
        screenShake = Math.max(screenShake, 4);
      }
    }

    computeBotBehavior(dt, bullet, allPlayers) {
      let targetX = ARENA_SIZE / 2, targetY = ARENA_SIZE / 2;
      let doAction = false, doSprint = false, doDash = false;

      // Si hay un PowerUp cerca, el bot puede tener interés en recogerlo
      if (!this.hasBullet && activePowerUps.length > 0 && Math.random() < 0.25) {
        targetX = activePowerUps[0].x;
        targetY = activePowerUps[0].y;
      } else if (!bullet.holder) {
        targetX = bullet.x; targetY = bullet.y;
        const bDx = bullet.x - this.x, bDy = bullet.y - this.y;
        const dSq = bDx * bDx + bDy * bDy;
        if (dSq > 160 * 160 && this.stamina > 40) doSprint = true;
        if (dSq < 180 * 180 && dSq > 70 * 70 && this.dashCooldown <= 0) doDash = true;
      } else if (bullet.holder === this) {
        let escX = 0, escY = 0, nearestDistSq = 99999999;
        for (let i = 0; i < allPlayers.length; i++) {
          const o = allPlayers[i];
          if (o === this || !o.active) continue;
          const odx = this.x - o.x, ody = this.y - o.y;
          const distSq = odx * odx + ody * ody;
          if (distSq < nearestDistSq) nearestDistSq = distSq;
          if (distSq < 320 * 320) {
            const dist = Math.sqrt(distSq) || 1;
            escX += odx / dist;
            escY += ody / dist;
          }
        }
        if (nearestDistSq < 180 * 180) doSprint = true;
        if (nearestDistSq < 100 * 100 && this.dashCooldown <= 0) doDash = true;
        if (bullet.holdTimer <= 1.8 || nearestDistSq < 80 * 80) {
          this.aimAngle = Math.atan2(escY || (Math.random() - 0.5), escX || (Math.random() - 0.5));
          doAction = true;
        }
        targetX = this.x + escX * 100; targetY = this.y + escY * 100;
      } else {
        const h = bullet.holder;
        targetX = h.x + h.vx * 0.1; targetY = h.y + h.vy * 0.1;
        const hDx = h.x - this.x, hDy = h.y - this.y;
        const dSq = hDx * hDx + hDy * hDy;
        if (dSq > 180 * 180 && this.stamina > 30) doSprint = true;
        if (dSq < 160 * 160 && this.tackleCooldown <= 0) {
          this.aimAngle = Math.atan2(hDy, hDx);
          doAction = true;
        }
      }

      const dx = targetX - this.x, dy = targetY - this.y;
      const dist = Math.hypot(dx, dy);

      if (!this.cachedAi) {
        this.cachedAi = { moveX: 0, moveY: 0, action: false, sprint: false, dash: false };
      }
      this.cachedAi.moveX = dist > 15 ? dx / dist : 0;
      this.cachedAi.moveY = dist > 15 ? dy / dist : 0;
      this.cachedAi.action = doAction;
      this.cachedAi.sprint = doSprint;
      this.cachedAi.dash = doDash;
      return this.cachedAi;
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

      // Escudo protector activo
      if (this.hasShield) {
        ctx.save();
        ctx.strokeStyle = '#00e5ff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, this.radius + 8, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(0, 229, 255, 0.35)';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(0, 0, this.radius + 11, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Aura de Furia / Hot Streak si retiene más de 5 segundos (vector limpio sin blur)
      if (this.hasBullet && (matchConfig.overheatDuration - bullet.holdTimer >= 5.0)) {
        ctx.save();
        ctx.strokeStyle = '#00f0ff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, this.radius + 10, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(0, 240, 255, 0.35)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(0, 0, this.radius + 13, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Aura ON FIRE (Llamas pulsantes si retiene > 7s)
      if (this.isOnFire) {
        ctx.save();
        const firePulse = Math.sin(performance.now() * 0.02) * 3;
        ctx.strokeStyle = '#ff3300';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, this.radius + 12 + firePulse, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#ffea00';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, this.radius + 8 + firePulse * 0.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Anillo de Carga del Tiro Boomerang
      if (this.isChargingBoomerang) {
        ctx.save();
        const chargeProgress = Math.min(1.0, this.boomerangCharge / 2.0);
        const chargeAngle = -Math.PI / 2 + chargeProgress * Math.PI * 2;
        
        ctx.strokeStyle = 'rgba(0, 240, 255, 0.3)';
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.arc(0, 0, this.radius + 15, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = chargeProgress >= 1.0 ? '#ffe600' : '#00f0ff';
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.arc(0, 0, this.radius + 15, -Math.PI / 2, chargeAngle);
        ctx.stroke();

        if (chargeProgress >= 1.0) {
          ctx.font = 'bold 7px "Press Start 2P", monospace';
          ctx.fillStyle = '#ffe600';
          ctx.textAlign = 'center';
          ctx.fillText('⚡ READY', 0, -this.radius - 20);
        }
        ctx.restore();
      }

      // Halo y cuerpo del jugador (personalizado con Skins para el jugador humano)
      let bodyCol = this.color;
      let coreCol = '#11131f';
      let ringCol = this.color + '44';

      if (this.role === 'human') {
        const activeSkin = getEquippedSkin();
        if (activeSkin) {
          bodyCol = activeSkin.bodyColor;
          coreCol = activeSkin.coreColor;
          ringCol = activeSkin.ringColor;

          if (activeSkin.hasRainbowAura) {
            const hue = (performance.now() * 0.12) % 360;
            ringCol = `hsl(${hue}, 100%, 55%)`;
            bodyCol = `hsl(${(hue + 60) % 360}, 100%, 65%)`;
          }
          if (activeSkin.hasHalo) {
            ctx.save();
            ctx.strokeStyle = '#ffe600';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.ellipse(0, -this.radius - 8, 14, 5, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }
          if (activeSkin.hasGlitch && Math.random() < 0.25) {
            ctx.save();
            ctx.fillStyle = '#ff00aa';
            ctx.fillRect(-this.radius + (Math.random() - 0.5) * 8, -this.radius + (Math.random() - 0.5) * 8, this.radius * 2, 4);
            ctx.restore();
          }
        }
      }

      ctx.strokeStyle = ringCol;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(0, 0, this.radius + 3, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = bodyCol;
      ctx.beginPath();
      ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = coreCol;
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
        ctx.fillStyle = '#ffea00';
        const bx = Math.cos(this.aimAngle) * 24;
        const by = Math.sin(this.aimAngle) * 24;

        ctx.strokeStyle = 'rgba(255, 230, 0, 0.45)';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(bx, by, BULLET_RADIUS + 2, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(bx, by, BULLET_RADIUS, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (matchConfig.overheatDuration < 900) {
          const timeLeft = Math.max(0, bullet.holdTimer);
          const ratio = timeLeft / matchConfig.overheatDuration;
          ctx.strokeStyle = timeLeft < 3.5 ? '#ff0033' : '#ffea00';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.arc(0, 0, this.radius + 8, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * ratio));
          ctx.stroke();

          ctx.font = '12px "Press Start 2P", monospace';
          ctx.textAlign = 'center';
          ctx.fillStyle = timeLeft < 3 ? '#ff0033' : '#ffffff';
          ctx.fillText(timeLeft.toFixed(1), 0, -this.radius - 20);
        }
      }

      const sr = this.stamina / this.maxStamina;
      ctx.fillStyle = 'rgba(0,0,0,0.7)';
      ctx.fillRect(-15, this.radius + 5, 30, 4);
      ctx.fillStyle = this.turboTimer > 0 ? '#00e5ff' : '#39ff14';
      ctx.fillRect(-15, this.radius + 5, 30 * sr, 4);

      // INDICADOR "YO / YOU" GIGANTE CON FLECHA NEÓN PULSANTE Y NIVEL DE XP
      if (this.role === 'human') {
        const bounce = Math.sin(performance.now() * 0.007) * 4;
        const arrowTipY = -this.radius - 22 + bounce;

        ctx.save();
        ctx.fillStyle = '#ffe600';
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, arrowTipY + 8);
        ctx.lineTo(-10, arrowTipY - 2);
        ctx.lineTo(-4, arrowTipY - 2);
        ctx.lineTo(-4, arrowTipY - 12);
        ctx.lineTo(4, arrowTipY - 12);
        ctx.lineTo(4, arrowTipY - 2);
        ctx.lineTo(10, arrowTipY - 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.font = 'bold 13px "Press Start 2P", monospace';
        ctx.textAlign = 'center';
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#000000';
        const label = this.cachedHumanTag || `👑 [Nv.${playerProgression.level}] ${currentLang === 'es' ? 'YO' : 'YOU'}`;
        ctx.strokeText(label, 0, arrowTipY - 16);
        ctx.fillStyle = '#ffe600';
        ctx.fillText(label, 0, arrowTipY - 16);

        ctx.strokeStyle = 'rgba(255, 230, 0, 0.7)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, this.radius + 7, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      } else {
        // Nivel de XP para bots visible sobre la cabeza (Caché sin interpolación de strings)
        ctx.save();
        ctx.font = 'bold 7px "Press Start 2P", monospace';
        ctx.textAlign = 'center';
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 3;
        const botLvlTag = this.cachedBotLvlTag || `[Nv.${this.level || 1}]`;
        ctx.strokeText(botLvlTag, 0, -this.radius - 8);
        ctx.fillStyle = '#00e5ff';
        ctx.fillText(botLvlTag, 0, -this.radius - 8);
        ctx.restore();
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
    // Escalado de mapa según cantidad de jugadores:
    // 2-4 jugadores: 1000px | 5-8 jugadores: 1250px | 9-14 jugadores: 1600px | 15-20 jugadores: 2000px
    ARENA_SIZE = totalPlayersCount <= 4 ? 1000 : (totalPlayersCount <= 8 ? 1250 : (totalPlayersCount <= 14 ? 1600 : 2000));
    canvas.width = 1000;
    canvas.height = 1000;

    // En pantallas chicas el canvas se ve muy reducido: acercar la cámara para que todo sea legible
    const canvasCssSize = canvas.getBoundingClientRect().width || 1000;
    camera.zoom = canvasCssSize < 560 ? 1.9 : 1.35;
    camera.x = ARENA_SIZE / 2;
    camera.y = ARENA_SIZE / 2;
    camera.targetX = camera.x;
    camera.targetY = camera.y;
    ringOfFireRadius = ARENA_SIZE * 0.7;
    activeMeteors = [];
    activeDecoys = [];

    if (matchConfig.selectedMap === 'random') {
      currentMap = MAP_DEFINITIONS[Math.floor(Math.random() * MAP_DEFINITIONS.length)];
    } else {
      const idx = parseInt(matchConfig.selectedMap, 10);
      currentMap = MAP_DEFINITIONS[idx] || MAP_DEFINITIONS[0];
    }

    // Pre-hornear la arena estática en el canvas offscreen (Mega-optimización 60-120 FPS)
    prebakeArena();
    activePowerUps = [];
    powerUpSpawnTimer = 6.0;

    mapNameBadge.innerText = `MAPA: ${currentMap.name}`;

    players = [];
    const myName = window.authManager.currentUser ? window.authManager.currentUser.username : (currentLang === 'es' ? 'YO' : 'YOU');
    const humanPlayer = new Player(0, myName, PLAYER_COLORS[0], 'human');
    humanPlayer.level = playerProgression.level;
    humanPlayer.cachedHumanTag = `👑 [Nv.${playerProgression.level}] ${currentLang === 'es' ? 'YO' : 'YOU'}`;
    players.push(humanPlayer);

    const enableBots = toggleEnableBots ? toggleEnableBots.checked : true;
    if (enableBots) {
      for (let i = 1; i < totalPlayersCount; i++) {
        const bot = new Player(i, `Bot-${i}`, PLAYER_COLORS[i % PLAYER_COLORS.length], 'bot');
        bot.level = botLevelsCache[i] || (botLevelsCache[i] = 1);
        bot.cachedBotLvlTag = `[Nv.${bot.level}]`;
        players.push(bot);
      }
    }

    playersAliveBadge.innerText = `${players.length} JUGADORES`;
    players.forEach((p, idx) => p.spawn(idx, players.length));
  }

  // =========================================================================
  // HITSTOP Y CHOQUES VISCERALES (SIN PARPADEO BLANCO NI FATIGA VISUAL)
  // =========================================================================
  function triggerHitstop() {
    // Parpadeo blanco desactivado para evitar molestias en la vista al agarrar la bala
  }

  function handlePlayerCollisions() {
    const kbMult = matchConfig.knockbackMult;
    for (let i = 0; i < players.length; i++) {
      const p1 = players[i];
      if (!p1.active) continue;
      for (let j = i + 1; j < players.length; j++) {
        const p2 = players[j];
        if (!p2.active) continue;

        const dx = p2.x - p1.x, dy = p2.y - p1.y;
        const minDist = p1.radius + p2.radius;

        // Mega Optimización: comprobación rápida de distancia al cuadrado
        if (dx * dx + dy * dy >= minDist * minDist) continue;

        const dist = Math.hypot(dx, dy) || 1;
        const nx = dx / dist, ny = dy / dist;
        const overlap = (minDist - dist) / 2;
        p1.x -= nx * overlap; p1.y -= ny * overlap;
        p2.x += nx * overlap; p2.y += ny * overlap;

        const p1Speed = Math.hypot(p1.vx, p1.vy);
        const p2Speed = Math.hypot(p2.vx, p2.vy);
        const totalForce = Math.max(p1Speed, p2Speed, 340) * kbMult;

        const isP1Dash = p1.isDashing;
        const isP2Dash = p2.isDashing;

        p1.vx = -nx * totalForce * (isP2Dash ? 1.25 : 0.85);
        p1.vy = -ny * totalForce * (isP2Dash ? 1.25 : 0.85);
        p2.vx = nx * totalForce * (isP1Dash ? 1.25 : 0.85);
        p2.vy = ny * totalForce * (isP1Dash ? 1.25 : 0.85);

        // REGLA CRUCIAL: EMPUJAR AL PORTADOR PARA ARREBATARLE LA BALA
        if (p1.hasBullet && !p2.hasBullet) {
          // Si p1 tiene ESCUDO activo, ¡se salva del robo y repele a p2!
          if (p1.hasShield) {
            p1.hasShield = false;
            window.audioEngine.playShieldBlock();
            createExplosion(p1.x, p1.y, '#00e5ff', 16, 220);
            addFloatingText(p1.x, p1.y - 30, '🛡️ ¡ESCUDO!', '#00e5ff', 16);
            if (p1.role === 'human' || p2.role === 'human') addDopamineXP(4, 'ESCUDO');
            p2.vx = nx * 680 * kbMult;
            p2.vy = ny * 680 * kbMult;
            screenShake = Math.max(screenShake, 5);
            continue;
          }

          bullet.forceEjectRandom(p1);
          p1.stunnedTimer = 0.35;
          p2.tacklesLanded++;
          if (p2.role === 'human') {
            addQuestProgress('tackles', 1);
            addDopamineXP(15, '¡ROBO!');
          }

          // Notificación de medallas en vivo
          if (!matchStats.firstStealOccurred) {
            matchStats.firstStealOccurred = true;
            if (p2.role === 'human') triggerMedalToast('🥇', t('medal_first_steal'), t('medal_first_steal_desc'));
          }
          if (p2.role === 'human' && timeRemaining <= 5.0 && !medalsAwarded.clutch) {
            medalsAwarded.clutch = true;
            triggerMedalToast('🔥', t('medal_clutch'), t('medal_clutch_desc'));
          }
          if (p2.role === 'human' && isP2Dash && !medalsAwarded.sniperDash) {
            medalsAwarded.sniperDash = true;
            triggerMedalToast('⚡', t('medal_sniper_dash'), t('medal_sniper_dash_desc'));
          }

          triggerHitstop();
          window.audioEngine.playStealImpact();
          p2.comboCount = (p2.comboTimer > 0 ? p2.comboCount + 1 : 1);
          p2.comboTimer = 6.0;
          if (p2.comboCount >= 2) {
            window.audioEngine.playComboFanfare(p2.comboCount);
            addFloatingText((p1.x + p2.x) / 2, (p1.y + p2.y) / 2 - 48, `🔥 X${p2.comboCount} COMBO! 🔥`, '#ff0055', 18);
          }
          addFloatingText((p1.x + p2.x) / 2, (p1.y + p2.y) / 2 - 25, '💥 ¡STEAL!', '#ff0055', 18);
          if (p1.role === 'human' || p2.role === 'human') {
            triggerAlert(t('stole_msg', { p1: p2.name, p2: p1.name }), p2.color);
          }
          createExplosion((p1.x + p2.x) / 2, (p1.y + p2.y) / 2, '#ffe600', 16, 240);

        } else if (p2.hasBullet && !p1.hasBullet) {
          // Si p2 tiene ESCUDO activo, ¡se salva del robo y repele a p1!
          if (p2.hasShield) {
            p2.hasShield = false;
            window.audioEngine.playShieldBlock();
            createExplosion(p2.x, p2.y, '#00e5ff', 16, 220);
            addFloatingText(p2.x, p2.y - 30, '🛡️ ¡ESCUDO!', '#00e5ff', 16);
            if (p1.role === 'human' || p2.role === 'human') addDopamineXP(4, 'ESCUDO');
            p1.vx = -nx * 680 * kbMult;
            p1.vy = -ny * 680 * kbMult;
            screenShake = Math.max(screenShake, 5);
            continue;
          }

          bullet.forceEjectRandom(p2);
          p2.stunnedTimer = 0.35;
          p1.tacklesLanded++;
          if (p1.role === 'human') {
            addQuestProgress('tackles', 1);
            addDopamineXP(15, '¡ROBO!');
          }

          if (!matchStats.firstStealOccurred) {
            matchStats.firstStealOccurred = true;
            if (p1.role === 'human') triggerMedalToast('🥇', t('medal_first_steal'), t('medal_first_steal_desc'));
          }
          if (p1.role === 'human' && timeRemaining <= 5.0 && !medalsAwarded.clutch) {
            medalsAwarded.clutch = true;
            triggerMedalToast('🔥', t('medal_clutch'), t('medal_clutch_desc'));
          }
          if (p1.role === 'human' && isP1Dash && !medalsAwarded.sniperDash) {
            medalsAwarded.sniperDash = true;
            triggerMedalToast('⚡', t('medal_sniper_dash'), t('medal_sniper_dash_desc'));
          }

          triggerHitstop();
          window.audioEngine.playStealImpact();
          p1.comboCount = (p1.comboTimer > 0 ? p1.comboCount + 1 : 1);
          p1.comboTimer = 6.0;
          if (p1.comboCount >= 2) {
            window.audioEngine.playComboFanfare(p1.comboCount);
            addFloatingText((p1.x + p2.x) / 2, (p1.y + p2.y) / 2 - 48, `🔥 X${p1.comboCount} COMBO! 🔥`, '#ff0055', 18);
          }
          addFloatingText((p1.x + p2.x) / 2, (p1.y + p2.y) / 2 - 25, '💥 ¡STEAL!', '#ff0055', 18);
          if (p1.role === 'human' || p2.role === 'human') {
            triggerAlert(t('stole_msg', { p1: p1.name, p2: p2.name }), p1.color);
          }
          createExplosion((p1.x + p2.x) / 2, (p1.y + p2.y) / 2, '#ffe600', 16, 240);

        } else {
          window.audioEngine.playTackle();
          if (p1.role === 'human' || p2.role === 'human') {
            addDopamineXP(2, 'TACKLE');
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
          createExplosion(fb.x, fb.y, '#00f0ff', 16, 220);
          window.audioEngine.playShieldBlock();
          addFloatingText(fb.x, fb.y - 20, '❌ ¡FAKED!', '#00f0ff', 14);
          triggerAlert(t('fake_bullet_popped'), '#00f0ff');
          fakeBullets.splice(i, 1);
          break;
        }
      }
    }
  }

  function checkGameEvents(dt) {
    if (suddenDeath && !currentEvent) return;

    if (currentEvent) {
      eventTimer -= dt;
      if (nextEventCountdownTextEl) {
        nextEventCountdownTextEl.innerText = `${currentEvent} (${Math.max(0, Math.ceil(eventTimer))}s)`;
        if (nextEventBadgeEl) nextEventBadgeEl.style.borderColor = '#ff0055';
      }
      if (eventTimer <= 0) {
        currentEvent = null;
        fakeBullets = [];
        activeMeteors = [];
        eventHudBanner.classList.add('hidden');
        eventAlertBox.classList.add('hidden');
      }
      return;
    }

    nextEventIn -= dt;
    if (nextEventCountdownTextEl) {
      const sec = Math.max(0, Math.ceil(nextEventIn));
      nextEventCountdownTextEl.innerText = t('next_event_countdown', { sec });
      if (nextEventBadgeEl) nextEventBadgeEl.style.borderColor = '#ffe600';
    }

    if (nextEventIn <= 0) {
      triggerRandomEvent();
      nextEventIn = 18 + Math.random() * 8;
    }
  }

  function triggerRandomEvent() {
    const eventPool = ['TRIPLE', 'HYPER', 'PHANTOM', 'INVERT', 'RAILGUN', 'BLACKHOLE', 'VOLCANO', 'RING_OF_FIRE', 'HOT_POTATO', 'METEOR_STORM'];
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
      case 'RAILGUN':
        title = t('event_railgun_title');
        desc = t('event_railgun_desc');
        break;
      case 'BLACKHOLE':
        title = t('event_blackhole_title');
        desc = t('event_blackhole_desc');
        break;
      case 'VOLCANO':
        title = t('event_volcano_title');
        desc = t('event_volcano_desc');
        break;
      case 'RING_OF_FIRE':
        title = t('event_ring_fire_title');
        desc = t('event_ring_fire_desc');
        ringOfFireRadius = ARENA_SIZE * 0.55;
        window.audioEngine.playRingOfFireWarning();
        break;
      case 'HOT_POTATO':
        title = t('event_hot_potato_title');
        desc = t('event_hot_potato_desc');
        if (bullet.holder) bullet.holdTimer = Math.min(bullet.holdTimer, 3.5);
        break;
      case 'METEOR_STORM':
        title = t('event_meteor_title');
        desc = t('event_meteor_desc');
        activeMeteors = [];
        break;
    }

    eventTitleEl.innerText = title;
    eventDescEl.innerText = desc;
    eventAlertBox.classList.remove('hidden');
    setTimeout(() => eventAlertBox.classList.add('hidden'), 2400);

    eventHudText.innerText = `⚠️ ${title}: ${desc}`;
    eventHudBanner.classList.remove('hidden');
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

  // MEGA OPTIMIZACIÓN: Dibuja la arena estática completa en 1 sola llamada drawImage
  function drawArena(ctx) {
    ctx.drawImage(arenaOffscreenCanvas, 0, 0);
  }

  let leaderboardUpdateTimer = 0;
  function updateLiveLeaderboard(dt) {
    leaderboardUpdateTimer += dt;
    if (leaderboardUpdateTimer < 0.25) return; // 4 veces por segundo para máximo rendimiento
    leaderboardUpdateTimer = 0;

    if (!leaderboardRowsEl || gameState !== 'PLAYING') return;

    // Ordenar jugadores por totalHoldTime descendente
    const sorted = [...players].sort((a, b) => b.totalHoldTime - a.totalHoldTime);
    const topFour = sorted.slice(0, 4);

    let html = '';
    for (let i = 0; i < topFour.length; i++) {
      const p = topFour[i];
      const isLeader = i === 0 && p.totalHoldTime > 0.5;
      const isCurrentHolder = bullet.holder === p;
      const icon = isLeader ? '👑' : (i === 1 ? '🥈' : (i === 2 ? '🥉' : '•'));
      const holderStyle = isCurrentHolder ? ' style="color:#ff0055; font-weight:bold;"' : '';
      const pLvl = p.role === 'human' ? playerProgression.level : (p.level || 1);
      html += `
        <div class="leaderboard-row ${isLeader ? 'rank-1' : ''}">
          <span class="leaderboard-name"${holderStyle}>${icon} [Nv.${pLvl}] ${p.name}</span>
          <span class="leaderboard-time">${p.totalHoldTime.toFixed(1)}s</span>
        </div>
      `;
    }
    leaderboardRowsEl.innerHTML = html;
  }

  function drawOffscreenBulletIndicator(ctx) {
    const halfW = (canvas.width / 2) / camera.zoom;
    const halfH = (canvas.height / 2) / camera.zoom;
    const minX = camera.x - halfW;
    const maxX = camera.x + halfW;
    const minY = camera.y - halfH;
    const maxY = camera.y + halfH;

    // Si la bala está visible en pantalla, no dibujar indicador
    if (bullet.x >= minX && bullet.x <= maxX && bullet.y >= minY && bullet.y <= maxY) {
      return;
    }

    const dx = bullet.x - camera.x;
    const dy = bullet.y - camera.y;
    const angle = Math.atan2(dy, dx);
    const dist = Math.round(Math.hypot(dx, dy));

    const screenCenterX = canvas.width / 2;
    const screenCenterY = canvas.height / 2;
    const maxOffsetW = (canvas.width / 2) - 48;
    const maxOffsetH = (canvas.height / 2) - 48;

    let edgeX = screenCenterX;
    let edgeY = screenCenterY;

    if (Math.abs(dx) * maxOffsetH > Math.abs(dy) * maxOffsetW) {
      edgeX = screenCenterX + (dx > 0 ? maxOffsetW : -maxOffsetW);
      edgeY = screenCenterY + (dx > 0 ? maxOffsetW : -maxOffsetW) * (dy / (dx || 0.0001));
    } else {
      edgeY = screenCenterY + (dy > 0 ? maxOffsetH : -maxOffsetH);
      edgeX = screenCenterX + (dy > 0 ? maxOffsetH : -maxOffsetH) * (dx / (dy || 0.0001));
    }

    ctx.save();
    ctx.translate(edgeX, edgeY);

    // Flecha neón grande y pulsante apuntando hacia la bala
    ctx.save();
    ctx.rotate(angle);
    const col = bullet.holder ? bullet.holder.color : '#ffe600';
    const pulse = 1 + Math.sin(Date.now() * 0.015) * 0.2;

    ctx.scale(pulse, pulse);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(22, 0);
    ctx.lineTo(-10, -13);
    ctx.lineTo(-4, 0);
    ctx.lineTo(-10, 13);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();

    // Etiqueta destacada en tamaño grande con cápsula de fondo
    ctx.font = 'bold 11px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    const tag = bullet.holder 
      ? `👑 ${bullet.holder.name} TIENE LA BALA [${dist}m]` 
      : (currentLang === 'es' ? `🔥 ¡LA BALA AQUÍ! [${dist}m] 🔥` : `🔥 HOT BULLET HERE! [${dist}m] 🔥`);

    const textMetrics = ctx.measureText(tag);
    const boxW = textMetrics.width + 16;
    const boxH = 22;
    const boxY = -24;

    // Fondo cápsula oscura neón
    ctx.fillStyle = 'rgba(6, 10, 24, 0.94)';
    ctx.fillRect(-boxW / 2, boxY - 14, boxW, boxH);
    ctx.strokeStyle = col;
    ctx.lineWidth = 2;
    ctx.strokeRect(-boxW / 2, boxY - 14, boxW, boxH);

    // Texto con doble pasada
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 3.5;
    ctx.strokeText(tag, 0, boxY + 2);
    ctx.fillStyle = col;
    ctx.fillText(tag, 0, boxY + 2);

    ctx.restore();
  }

  function drawSpeedLines(ctx) {
    if (!players[0] || !players[0].active) return;
    const isFast = players[0].isSprinting || players[0].isDashing || players[0].isChargingBoomerang;
    if (!isFast) return;

    ctx.save();
    ctx.strokeStyle = players[0].isChargingBoomerang ? 'rgba(0, 240, 255, 0.25)' : 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 2;
    const cw = canvas.width;
    const ch = canvas.height;
    const numLines = players[0].isDashing ? 12 : 6;

    for (let i = 0; i < numLines; i++) {
      const edge = i % 4;
      let x1, y1, x2, y2;
      if (edge === 0) {
        x1 = Math.random() * cw; y1 = 0;
        x2 = x1 + (x1 - cw / 2) * 0.12; y2 = 42;
      } else if (edge === 1) {
        x1 = Math.random() * cw; y1 = ch;
        x2 = x1 + (x1 - cw / 2) * 0.12; y2 = ch - 42;
      } else if (edge === 2) {
        x1 = 0; y1 = Math.random() * ch;
        x2 = 42; y2 = y1 + (y1 - ch / 2) * 0.12;
      } else {
        x1 = cw; y1 = Math.random() * ch;
        x2 = cw - 42; y2 = y1 + (y1 - ch / 2) * 0.12;
      }
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawRingOfFire(ctx) {
    const cx = ARENA_SIZE / 2;
    const cy = ARENA_SIZE / 2;
    ctx.save();
    // Perímetro llameante exterior
    ctx.strokeStyle = '#ff3300';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(cx, cy, ringOfFireRadius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#ffea00';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, ringOfFireRadius + (Math.sin(Date.now() * 0.015) * 4), 0, Math.PI * 2);
    ctx.stroke();

    // Área de peligro roja exterior
    ctx.strokeStyle = 'rgba(255, 30, 0, 0.2)';
    ctx.lineWidth = 30;
    ctx.beginPath();
    ctx.arc(cx, cy, ringOfFireRadius + 15, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function drawMeteors(ctx) {
    ctx.save();
    for (const m of activeMeteors) {
      const progress = Math.max(0, 1 - (m.timer / 1.2));
      // Círculo de impacto en el suelo
      ctx.strokeStyle = '#ff3300';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = `rgba(255, 60, 0, ${0.15 + progress * 0.4})`;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.radius * progress, 0, Math.PI * 2);
      ctx.fill();

      // Cruz de mira láser
      ctx.strokeStyle = '#ffe600';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(m.x - m.radius - 8, m.y); ctx.lineTo(m.x + m.radius + 8, m.y);
      ctx.moveTo(m.x, m.y - m.radius - 8); ctx.lineTo(m.x, m.y + m.radius + 8);
      ctx.stroke();

      // Sombra del meteoro cayendo desde arriba
      const fallDist = (1 - progress) * 220;
      ctx.fillStyle = '#ffe600';
      ctx.beginPath();
      ctx.arc(m.x, m.y - fallDist, 10 + progress * 6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function renderMinimap() {
    if (!minimapCtx || !minimapCanvas) return;
    // Mega Optimización para 20 jugadores: renderizar minimapa a 30 FPS alternando frames
    if (gameFrameCount % 2 !== 0) return;
    const mctx = minimapCtx;
    const mw = minimapCanvas.width;
    const mh = minimapCanvas.height;
    const scale = mw / ARENA_SIZE;

    mctx.clearRect(0, 0, mw, mh);
    mctx.fillStyle = 'rgba(6, 10, 24, 0.95)';
    mctx.fillRect(0, 0, mw, mh);

    // Borde de la arena en minimapa
    mctx.strokeStyle = currentMap ? currentMap.color : '#00f0ff';
    mctx.lineWidth = 1.5;
    mctx.strokeRect(1, 1, mw - 2, mh - 2);

    // Obstáculos (paredes y bumpers)
    if (currentMap) {
      if (currentMap.walls) {
        mctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
        for (let i = 0; i < currentMap.walls.length; i++) {
          const w = currentMap.walls[i];
          mctx.fillRect(w.x * mw, w.y * mh, Math.max(1, w.w * mw), Math.max(1, w.h * mh));
        }
      }
      if (currentMap.bumpers) {
        mctx.fillStyle = 'rgba(0, 240, 255, 0.55)';
        for (let i = 0; i < currentMap.bumpers.length; i++) {
          const b = currentMap.bumpers[i];
          mctx.beginPath();
          mctx.arc(b.x * mw, b.y * mh, Math.max(2, b.radius * scale), 0, Math.PI * 2);
          mctx.fill();
        }
      }
    }

    // Anillo de fuego si está activo
    if (currentEvent === 'RING_OF_FIRE') {
      const cx = (ARENA_SIZE / 2) * scale;
      const cy = (ARENA_SIZE / 2) * scale;
      const cr = ringOfFireRadius * scale;
      mctx.strokeStyle = '#ff3300';
      mctx.lineWidth = 1.5;
      mctx.beginPath();
      mctx.arc(cx, cy, Math.max(1, cr), 0, Math.PI * 2);
      mctx.stroke();
    }

    // Power-ups
    for (let i = 0; i < activePowerUps.length; i++) {
      const pu = activePowerUps[i];
      mctx.fillStyle = '#b537f2';
      mctx.beginPath();
      mctx.arc(pu.x * scale, pu.y * scale, 3, 0, Math.PI * 2);
      mctx.fill();
    }

    // Jugadores
    for (let i = 0; i < players.length; i++) {
      const p = players[i];
      if (!p.active) continue;
      const px = p.x * scale;
      const py = p.y * scale;

      if (p.role === 'human') {
        // Jugador Humano: Círculo amarillo neón pulsante con centro blanco
        mctx.fillStyle = '#ffe600';
        mctx.beginPath();
        mctx.arc(px, py, 4.5, 0, Math.PI * 2);
        mctx.fill();
        mctx.fillStyle = '#ffffff';
        mctx.beginPath();
        mctx.arc(px, py, 2, 0, Math.PI * 2);
        mctx.fill();
      } else {
        mctx.fillStyle = p.hasBullet ? '#ff0055' : p.color;
        mctx.beginPath();
        mctx.arc(px, py, 2.5, 0, Math.PI * 2);
        mctx.fill();
      }
    }

    // Bala
    const bx = bullet.x * scale;
    const by = bullet.y * scale;
    const flash = (Math.sin(Date.now() * 0.018) + 1) * 0.5;
    mctx.fillStyle = flash > 0.4 ? '#ffff00' : '#ff0055';
    mctx.beginPath();
    mctx.arc(bx, by, 3.5, 0, Math.PI * 2);
    mctx.fill();

    // Recuadro visor de la cámara en el minimapa
    const camX = (camera.x - (canvas.width / 2) / camera.zoom) * scale;
    const camY = (camera.y - (canvas.height / 2) / camera.zoom) * scale;
    const camW = (canvas.width / camera.zoom) * scale;
    const camH = (canvas.height / camera.zoom) * scale;
    mctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    mctx.lineWidth = 1;
    mctx.strokeRect(camX, camY, camW, camH);
  }

  function gameLoop(timestamp) {
    if (!lastTime) lastTime = timestamp;
    const dt = Math.min((timestamp - lastTime) / 1000, 0.05);
    lastTime = timestamp;

    if (gameState === 'PLAYING') {
      update(dt);
    }

    syncTouchControls();
    render();
    requestAnimationFrame(gameLoop);
  }

  function update(dt) {
    gameFrameCount++;

    // =========================================================================
    // CLIMAX BULLET-TIME (ÚLTIMOS 3 SEGUNDOS EN CÁMARA LENTA A 40% VELOCIDAD)
    // =========================================================================
    let effectiveDt = dt;
    if (timeRemaining <= 3.0 && timeRemaining > 0 && gameState === 'PLAYING') {
      effectiveDt = dt * 0.4;
      if (!matchStats.bulletTimeTriggered) {
        matchStats.bulletTimeTriggered = true;
        document.body.classList.add('bullet-time-active');
        window.audioEngine.playSlowMotionDrop();
        window.audioEngine.speakArcade(currentLang === 'es' ? '¡TIEMPO FINAL!' : 'FINAL SECONDS!', currentLang);
      }
    } else {
      if (matchStats.bulletTimeTriggered) {
        matchStats.bulletTimeTriggered = false;
        document.body.classList.remove('bullet-time-active');
      }
    }

    matchPlaytimeAccumulator += effectiveDt;
    checkGameEvents(effectiveDt);

    // Spawn de POWER-UPS en la arena (Dopamina & Ritmo táctico)
    powerUpSpawnTimer -= effectiveDt;
    if (powerUpSpawnTimer <= 0 && activePowerUps.length < 3) {
      powerUpSpawnTimer = 11.0 + Math.random() * 5;
      const ptype = POWERUP_TYPES[Math.floor(Math.random() * POWERUP_TYPES.length)];
      const margin = 120;
      const px = margin + Math.random() * (ARENA_SIZE - margin * 2);
      const py = margin + Math.random() * (ARENA_SIZE - margin * 2);
      activePowerUps.push(new PowerUp(px, py, ptype));
      createExplosion(px, py, ptype === 'SHIELD' ? '#00e5ff' : (ptype === 'NITRO' ? '#ffe600' : (ptype === 'SWAP' ? '#ff007f' : (ptype === 'FREEZE' ? '#00ffff' : '#b537f2'))), 14, 180);
    }
    activePowerUps.forEach(pu => pu.update(effectiveDt));

    // Decoys holográficos activos
    for (let i = activeDecoys.length - 1; i >= 0; i--) {
      const d = activeDecoys[i];
      d.update(effectiveDt);
      if (d.life <= 0) activeDecoys.splice(i, 1);
    }

    // Evento RING OF FIRE: reducción progresiva del radio
    if (currentEvent === 'RING_OF_FIRE') {
      ringOfFireRadius = Math.max(ARENA_SIZE * 0.22, ringOfFireRadius - effectiveDt * 45);
    }

    // Evento METEOR STORM: caída de meteoritos destructivos
    if (currentEvent === 'METEOR_STORM') {
      if (Math.random() < effectiveDt * 1.8 && activeMeteors.length < 6) {
        const margin = 100;
        activeMeteors.push({
          x: margin + Math.random() * (ARENA_SIZE - margin * 2),
          y: margin + Math.random() * (ARENA_SIZE - margin * 2),
          radius: 50,
          timer: 1.2,
          exploded: false
        });
      }
      for (let i = activeMeteors.length - 1; i >= 0; i--) {
        const m = activeMeteors[i];
        m.timer -= effectiveDt;
        if (m.timer <= 0) {
          if (!m.exploded) {
            m.exploded = true;
            createExplosion(m.x, m.y, '#ff5500', 25, 280);
            screenShake = Math.max(screenShake, 10);
            window.audioEngine.playMeteor();
            for (const p of players) {
              if (!p.active) continue;
              const dist = Math.hypot(p.x - m.x, p.y - m.y);
              if (dist < 75) {
                const angle = Math.atan2(p.y - m.y, p.x - m.x);
                p.vx += Math.cos(angle) * 750;
                p.vy += Math.sin(angle) * 750;
                p.stunnedTimer = 0.4;
                addFloatingText(p.x, p.y - 25, '☄️ IMPACT!', '#ff0055', 14);
                if (p.hasBullet) {
                  bullet.forceEjectRandom(p);
                  triggerAlert(t('bullet_free'), '#ff5500');
                }
              }
            }
          }
          activeMeteors.splice(i, 1);
        }
      }
    }

    // Seguimiento Dinámico de Cámara con Zoom (Smooth Follow Camera)
    if (players[0] && players[0].active) {
      camera.targetX = players[0].x;
      camera.targetY = players[0].y;
    } else if (bullet.holder) {
      camera.targetX = bullet.holder.x;
      camera.targetY = bullet.holder.y;
    } else {
      camera.targetX = bullet.x;
      camera.targetY = bullet.y;
    }

    const halfViewW = (canvas.width / 2) / camera.zoom;
    const halfViewH = (canvas.height / 2) / camera.zoom;
    if (ARENA_SIZE > canvas.width / camera.zoom) {
      camera.targetX = Math.max(halfViewW, Math.min(ARENA_SIZE - halfViewW, camera.targetX));
      camera.targetY = Math.max(halfViewH, Math.min(ARENA_SIZE - halfViewH, camera.targetY));
    } else {
      camera.targetX = ARENA_SIZE / 2;
      camera.targetY = ARENA_SIZE / 2;
    }

    const camLerp = Math.min(1.0, effectiveDt * 9);
    camera.x += (camera.targetX - camera.x) * camLerp;
    camera.y += (camera.targetY - camera.y) * camLerp;

    if (!suddenDeath) {
      timeRemaining -= effectiveDt;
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

    players.forEach(p => p.update(effectiveDt, bullet, players));
    handlePlayerCollisions();
    handleFakeBulletCollisions();
    bullet.update(effectiveDt, players);

    // Acumular tiempo de retención para la tabla clasificatoria y otorgar XP periódica por retención
    if (bullet.holder) {
      bullet.holder.totalHoldTime += effectiveDt;
      if (bullet.holder.role === 'human') {
        bullet.holder.xpHoldAccumulator = (bullet.holder.xpHoldAccumulator || 0) + effectiveDt;
        if (bullet.holder.xpHoldAccumulator >= 1.0) {
          bullet.holder.xpHoldAccumulator -= 1.0;
          addQuestProgress('hold_time', 1);
          addDopamineXP(2, 'RETENCIÓN');
        }
      }
    }
    updateLiveLeaderboard(effectiveDt);

    // Actualización veloz de partículas activas en el pool
    for (let i = 0; i < MAX_PARTICLES; i++) {
      const p = particlePool[i];
      if (!p.active) continue;
      p.x += p.vx * effectiveDt;
      p.y += p.vy * effectiveDt;
      p.life -= effectiveDt;
      p.size *= 0.96;
      if (p.life <= 0) p.active = false;
    }

    // Actualización de textos flotantes activos en el pool
    for (let i = 0; i < MAX_FLOATING_TEXTS; i++) {
      const ft = floatingTextPool[i];
      if (!ft.active) continue;
      ft.y += ft.vy * effectiveDt;
      ft.life -= effectiveDt;
      if (ft.life <= 0) ft.active = false;
    }

    if (screenShake > 0) screenShake = Math.max(0, screenShake - effectiveDt * 25);
  }

  function render() {
    ctx.save();
    if (screenShake > 0) {
      ctx.translate((Math.random() - 0.5) * screenShake, (Math.random() - 0.5) * screenShake);
    }

    // Fondo del canvas
    ctx.fillStyle = currentMap.bgColor || '#040711';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Transformada de Cámara Zoom y Seguimiento Suave
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.scale(camera.zoom, camera.zoom);
    ctx.translate(-camera.x, -camera.y);

    // 1 sola llamada para toda la arena estática pre-horneada
    ctx.drawImage(arenaOffscreenCanvas, 0, 0);

    // Eventos visuales de mundo
    if (currentEvent === 'RING_OF_FIRE') drawRingOfFire(ctx);
    if (currentEvent === 'METEOR_STORM') drawMeteors(ctx);

    // Power-ups en la arena
    activePowerUps.forEach(pu => pu.draw(ctx));

    // Decoys holográficos activos
    activeDecoys.forEach(d => d.draw(ctx));

    // Partículas (sin shadowBlur para 120 FPS limpios)
    ctx.save();
    for (let i = 0; i < MAX_PARTICLES; i++) {
      const p = particlePool[i];
      if (!p.active) continue;
      const alpha = Math.max(0, p.life / p.maxLife);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(1, p.size), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    fakeBullets.forEach(fb => fb.draw(ctx));
    bullet.draw(ctx);
    players.forEach(p => p.draw(ctx, bullet));

    // Render de textos flotantes activos
    ctx.save();
    for (let i = 0; i < MAX_FLOATING_TEXTS; i++) {
      const ft = floatingTextPool[i];
      if (!ft.active) continue;
      const alpha = Math.max(0, ft.life / ft.maxLife);
      ctx.globalAlpha = alpha;
      ctx.font = `bold ${ft.size}px "Press Start 2P", monospace`;
      ctx.textAlign = 'center';
      if (ft.isXP) {
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#000000';
        ctx.strokeText(ft.text, ft.x, ft.y);
      }
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
    }
    ctx.restore();

    ctx.restore(); // Cierra transformada de cámara

    // Líneas dinámicas de velocidad en sprint o boomerang charge
    drawSpeedLines(ctx);

    // Indicador neón de bala fuera de la pantalla
    drawOffscreenBulletIndicator(ctx);

    ctx.restore(); // Cierra screenShake

    // Renderizar Minimapa Radar Holográfico en la esquina inferior derecha
    renderMinimap();
  }

  function endGame(winner) {
    gameState = 'GAMEOVER';
    document.body.classList.remove('bullet-time-active');
    window.audioEngine.playVictory();
    window.audioEngine.speakArcade(currentLang === 'es' ? '¡VICTORIA!' : 'VICTORY!', currentLang);

    if (matchPlaytimeAccumulator > 0) {
      window.authManager.addPlaytime(matchPlaytimeAccumulator);
      matchPlaytimeAccumulator = 0;
      updateUserProfileUI();
    }

    winnerNameEl.innerText = `${winner.name} ${currentLang === 'es' ? 'GANA' : 'WINS'}!`;
    winnerNameEl.style.color = winner.color;
    winnerNameEl.style.textShadow = `0 0 20px ${winner.color}`;
    winnerDescEl.innerText = suddenDeath ? t('win_detail_sudden') : t('win_detail_normal');

    // Otorgar XP de partida al jugador humano y progresar misiones
    addPlayerXP(60, 'Partida completada');
    if (players[0] && players[0].totalHoldTime > 0) {
      const holdXp = Math.floor(players[0].totalHoldTime * 8);
      if (holdXp > 0) addPlayerXP(holdXp, 'Tiempo con la bala');
    }
    if (winner.role === 'human') {
      addPlayerXP(180, '¡Victoria en la arena!');
      addQuestProgress('win_match', 1);
    }

    // Títulos Honoríficos Arcade al terminar
    let maxTackler = players[0];
    let maxRetainer = players[0];
    for (const p of players) {
      if (p.tacklesLanded > maxTackler.tacklesLanded) maxTackler = p;
      if (p.bulletsPossessedCount > maxRetainer.bulletsPossessedCount) maxRetainer = p;
    }

    // Ranking completo post-partida ordenado por tiempo de retención
    const sortedHolders = [...players].sort((a, b) => b.totalHoldTime - a.totalHoldTime);
    let leaderboardHtml = `
      <div class="stat-row" style="margin-top: 10px; border-top: 1.5px solid var(--accent-cyan); padding-top: 8px;">
        <span style="color:var(--accent-cyan); font-weight:bold;">🏆 ${currentLang === 'es' ? 'RANKING TIEMPO CON LA BALA:' : 'BULLET HOLD TIME RANKING:'}</span>
      </div>
    `;
    sortedHolders.slice(0, 5).forEach((p, rank) => {
      const medal = rank === 0 ? '🥇' : (rank === 1 ? '🥈' : (rank === 2 ? '🥉' : `${rank + 1}.`));
      leaderboardHtml += `
        <div class="stat-row">
          <span>${medal} <strong style="color:${p.color}">${p.name}</strong></span>
          <strong>${p.totalHoldTime.toFixed(1)}s</strong>
        </div>
      `;
    });

    postgameStatsEl.innerHTML = `
      <div class="stat-row"><span>${t('stat_champion')}</span><strong style="color:${winner.color}">${winner.name}</strong></div>
      <div class="stat-row"><span>${t('stat_retained')}</span><strong>${winner.bulletsPossessedCount}</strong></div>
      <div class="stat-row"><span>${t('stat_tackles')}</span><strong>${winner.tacklesLanded}</strong></div>
      <div class="stat-row"><span>${t('stat_mode')}</span><strong>${suddenDeath ? 'Muerte Súbita' : 'Tiempo Cumplido'}</strong></div>
      <div class="stat-row" style="margin-top: 8px; border-top: 1px dashed #444; padding-top: 6px;">
        <span>🚀 ${currentLang === 'es' ? 'KAMIKAZE DEL CHOQUE:' : 'TOP TACKLER:'}</span>
        <strong style="color:${maxTackler.color}">${maxTackler.name} (${maxTackler.tacklesLanded})</strong>
      </div>
      <div class="stat-row">
        <span>👑 ${currentLang === 'es' ? 'REY DE LA BALA:' : 'BULLET MASTER:'}</span>
        <strong style="color:${maxRetainer.color}">${maxRetainer.name} (${maxRetainer.bulletsPossessedCount})</strong>
      </div>
      ${leaderboardHtml}
    `;

    if (liveLeaderboardEl) liveLeaderboardEl.classList.add('hidden');
    gameHud.classList.add('hidden');
    gameOverScreen.classList.remove('hidden');
  }

  function startGame() {
    roundDuration = matchConfig.roundDuration || parseInt(selectDuration.value, 10) || 60;
    timeRemaining = roundDuration;
    suddenDeath = false;
    currentEvent = null;
    fakeBullets = [];
    nextEventIn = 18;
    // Reiniciar a mitad de partida no debe perder el tiempo jugado acumulado
    if (matchPlaytimeAccumulator > 0) window.authManager.addPlaytime(matchPlaytimeAccumulator);
    matchPlaytimeAccumulator = 0;
    hideAllMedalToasts();
    roundTimerEl.innerText = roundDuration;

    matchStats.firstStealOccurred = false;
    matchStats.bulletTimeTriggered = false;
    medalsAwarded.firstSteal = false;
    medalsAwarded.onFire = false;
    medalsAwarded.untouchable = false;
    medalsAwarded.clutch = false;
    medalsAwarded.sniperDash = false;
    medalsAwarded.magnet = false;

    // Reset pools
    for (let i = 0; i < MAX_PARTICLES; i++) particlePool[i].active = false;
    for (let i = 0; i < MAX_FLOATING_TEXTS; i++) floatingTextPool[i].active = false;
    document.body.classList.remove('bullet-time-active');

    initGameArena();
    bullet.reset();
    screenShake = 0;
    hitstopTimer = 0;

    menuScreen.classList.add('hidden');
    lobbyScreen.classList.add('hidden');
    gameOverScreen.classList.add('hidden');
    pauseScreen.classList.add('hidden');
    controlsModal.classList.add('hidden');
    authModal.classList.add('hidden');
    eventHudBanner.classList.add('hidden');
    eventAlertBox.classList.add('hidden');
    gameHud.classList.remove('hidden');
    if (liveLeaderboardEl) liveLeaderboardEl.classList.remove('hidden');

    players.forEach(p => {
      p.totalHoldTime = 0;
      p.comboCount = 0;
      p.comboTimer = 0;
      p.hasUsedBoomerangThisHold = false;
      p.isChargingBoomerang = false;
      p.boomerangCharge = 0;
    });

    updateHudHolder(null);
    gameState = 'PLAYING';
    lastTime = performance.now();

    // Inicio épico con campana, voz arcade y letrero FIGHT
    window.audioEngine.startBGM();
    window.audioEngine.playRoundStartBell();
    window.audioEngine.speakArcade(currentLang === 'es' ? '¡ROUND UNO... A PELEAR!' : 'ROUND ONE... FIGHT!', currentLang);
    fightBannerEl.innerText = currentLang === 'es' ? '¡ROUND 1... FIGHT!' : 'ROUND 1... FIGHT!';
    fightBannerEl.classList.remove('hidden');
    setTimeout(() => fightBannerEl.classList.add('hidden'), 700);

    triggerAlert(t('round_started'), '#00f0ff');
  }

  // =========================================================================
  // SISTEMA DE SALA / LOBBY PERSONALIZABLE
  // =========================================================================
  function updateLobbyUI() {
    valPlayerSpeed.innerText = `${matchConfig.playerSpeedMult.toFixed(1)}x`;
    valBulletSpeed.innerText = `${matchConfig.bulletSpeedMult.toFixed(1)}x`;
    valDashCooldown.innerText = `${matchConfig.dashCooldown.toFixed(1)}s`;

    sliderPlayerSpeed.value = matchConfig.playerSpeedMult;
    sliderBulletSpeed.value = matchConfig.bulletSpeedMult;
    sliderDashCooldown.value = matchConfig.dashCooldown;
    selectOverheatTime.value = matchConfig.overheatDuration;
    selectKnockbackForce.value = matchConfig.knockbackMult;
    selectLobbyMap.value = matchConfig.selectedMap;
    selectLobbyDuration.value = matchConfig.roundDuration;

    renderLobbyRoster();
  }

  function getRankTitle(level) {
    if (level >= 950) return currentLang === 'es' ? '⚡ DEIDAD DEL CAOS' : '⚡ CHAOS DEITY';
    if (level >= 800) return currentLang === 'es' ? '👑 GRAN LEYENDA' : '👑 GRAND LEGEND';
    if (level >= 600) return currentLang === 'es' ? '🔮 MAESTRO CIBERNÉTICO' : '🔮 CYBER MASTER';
    if (level >= 400) return currentLang === 'es' ? '💎 COMBATIENTE DE ÉLITE' : '💎 ELITE FIGHTER';
    if (level >= 200) return currentLang === 'es' ? '🛡️ VETERANO DE GUERRA' : '🛡️ WAR VETERAN';
    if (level >= 75) return currentLang === 'es' ? '⚔️ GLADIADOR TÁCTICO' : '⚔️ TACTICAL GLADIATOR';
    if (level >= 25) return currentLang === 'es' ? '🎯 TIRADOR VELOZ' : '🎯 SWIFT SHOOTER';
    return currentLang === 'es' ? '🌱 NOVATO DE ARENA' : '🌱 ARENA ROOKIE';
  }

  function openPlayerProfile(playerData) {
    if (!playerProfileModal) return;
    if (window.audioEngine && window.audioEngine.playMenuClick) window.audioEngine.playMenuClick();

    const isHuman = playerData.isHuman;
    const name = playerData.name;
    const level = playerData.level || 1;
    const streak = playerData.streak || 1;
    const color = playerData.color || '#00f0ff';
    const rankTitle = getRankTitle(level);

    if (profilePlayerName) profilePlayerName.innerText = name;
    if (profileLevelVal) profileLevelVal.innerText = `Nv. ${level}`;
    if (profileStreakVal) profileStreakVal.innerText = `${streak} ${t('days_suffix')}`;
    if (profileRankTag) profileRankTag.innerText = rankTitle;

    if (profileAvatarOrb) {
      profileAvatarOrb.style.borderColor = color;
      profileAvatarOrb.style.boxShadow = `0 0 18px ${color}88`;
    }

    if (isHuman) {
      if (profileAvatarIcon) profileAvatarIcon.innerText = '👾';
      if (profileRoleBadge) {
        profileRoleBadge.innerText = t('profile_role_human');
        profileRoleBadge.style.color = 'var(--accent-yellow)';
        profileRoleBadge.style.borderColor = 'var(--accent-yellow)';
      }
      const activeSkin = getEquippedSkin();
      if (profileSkinVal) profileSkinVal.innerText = activeSkin ? activeSkin.name : 'Classic Neon';
      if (profileStyleVal) profileStyleVal.innerText = currentLang === 'es' ? 'Táctico Implacable' : 'Relentless Tactician';
      if (profileBioDesc) {
        profileBioDesc.innerText = currentLang === 'es' 
          ? '¡Este es tu perfil de combate en Hot Bullet! Retén la bala, aprovecha el sprint ilimitado y acumula rachas diarias de victoria.'
          : 'This is your combat profile in Hot Bullet! Hold the bullet, utilize unlimited sprint, and build daily victory streaks.';
      }
    } else {
      if (profileAvatarIcon) profileAvatarIcon.innerText = '🤖';
      if (profileRoleBadge) {
        profileRoleBadge.innerText = t('profile_role_bot');
        profileRoleBadge.style.color = 'var(--accent-cyan)';
        profileRoleBadge.style.borderColor = 'var(--accent-cyan)';
      }
      const botSkins = ['Cyber Phantom', 'Magma Beast', 'Neon Glitch', 'Shadow Void', 'Solar Flare', 'Matrix Prime', 'Arcade King'];
      const assignedSkin = botSkins[(playerData.id || 1) % botSkins.length];
      if (profileSkinVal) profileSkinVal.innerText = assignedSkin;

      const botStyles = [
        currentLang === 'es' ? 'Cazador de Balas' : 'Bullet Hunter',
        currentLang === 'es' ? 'Embestidor Agresivo' : 'Aggressive Tackler',
        currentLang === 'es' ? 'Evasivo & Veloz' : 'Elusive & Swift',
        currentLang === 'es' ? 'Sniper de Rebote' : 'Trickshot Sniper'
      ];
      if (profileStyleVal) profileStyleVal.innerText = botStyles[(playerData.id || 1) % botStyles.length];

      const botBios = [
        currentLang === 'es' ? 'Unidad de IA entrenada para interceptar portadores con embestidas precisas.' : 'AI combat unit trained to intercept bullet holders with pinpoint tackles.',
        currentLang === 'es' ? 'Especialista en supervivencia rápida y evasión de cañón en arenas de 20 jugadores.' : 'Specialist in rapid survival and dodging in 20-player arenas.',
        currentLang === 'es' ? 'Gladiador cibernético con reflejos milimétricos programados para arrebatar la bala.' : 'Cyber gladiator with millisecond reflexes programmed to snatch the hot bullet.',
        currentLang === 'es' ? 'Luchador incansable de la arena. Cuidado con sus ángulos y tiempos de reacción.' : 'Relentless arena combatant. Watch out for its angles and reaction timing.'
      ];
      if (profileBioDesc) profileBioDesc.innerText = botBios[(playerData.id || 1) % botBios.length];
    }

    playerProfileModal.classList.remove('hidden');
  }

  function closePlayerProfile() {
    if (!playerProfileModal) return;
    if (window.audioEngine && window.audioEngine.playMenuClick) window.audioEngine.playMenuClick();
    playerProfileModal.classList.add('hidden');
  }

  if (btnCloseProfile) btnCloseProfile.addEventListener('click', closePlayerProfile);
  if (btnProfileClose) btnProfileClose.addEventListener('click', closePlayerProfile);
  if (playerProfileModal) {
    playerProfileModal.addEventListener('click', (e) => {
      if (e.target === playerProfileModal) closePlayerProfile();
    });
  }

  function renderLobbyRoster() {
    lobbyRosterGrid.innerHTML = '';
    const myName = window.authManager.currentUser ? window.authManager.currentUser.username : (currentLang === 'es' ? 'YO' : 'YOU');

    // Chip del jugador humano con su Nivel de XP y click para ver perfil (Lvl y Racha)
    const myChip = document.createElement('div');
    myChip.className = 'roster-chip is-you';
    myChip.title = currentLang === 'es' ? 'Toca para ver perfil (Lvl & Racha)' : 'Tap to view profile (Lvl & Streak)';
    myChip.innerHTML = `
      <span class="roster-dot" style="background:${PLAYER_COLORS[0]}; color:${PLAYER_COLORS[0]};"></span>
      <span class="roster-name">👑 [Nv.${playerProgression.level}] ${myName}</span>
      <span class="roster-status">LISTO</span>
      <span class="roster-inspect-hint">🔍</span>
    `;
    myChip.addEventListener('click', () => {
      openPlayerProfile({
        isHuman: true,
        id: 0,
        name: myName,
        level: playerProgression.level,
        streak: playerProgression.streak,
        color: PLAYER_COLORS[0]
      });
    });
    lobbyRosterGrid.appendChild(myChip);

    // Chips de bots con niveles aleatorios, racha de días calculada y click para ver perfil
    const enableBots = toggleEnableBots ? toggleEnableBots.checked : true;
    let totalCount = 1;
    if (enableBots) {
      for (let i = 1; i < totalPlayersCount; i++) {
        const botChip = document.createElement('div');
        botChip.className = 'roster-chip';
        botChip.title = currentLang === 'es' ? 'Toca para ver perfil (Lvl & Racha)' : 'Tap to view profile (Lvl & Streak)';
        const col = PLAYER_COLORS[i % PLAYER_COLORS.length];
        const botLvl = botLevelsCache[i] || (botLevelsCache[i] = 1);
        const botStreak = 1;
        botChip.innerHTML = `
          <span class="roster-dot" style="background:${col}; color:${col};"></span>
          <span class="roster-name">🤖 [Nv.${botLvl}] Bot ${i}</span>
          <span class="roster-status">LISTO</span>
          <span class="roster-inspect-hint">🔍</span>
        `;
        const botIndex = i;
        botChip.addEventListener('click', () => {
          openPlayerProfile({
            isHuman: false,
            id: botIndex,
            name: `Bot ${botIndex}`,
            level: botLvl,
            streak: botStreak,
            color: col
          });
        });
        lobbyRosterGrid.appendChild(botChip);
        totalCount++;
      }
    }
    lobbyRosterCount.innerText = `${totalCount} / 20`;
  }

  function openLobby(customCode) {
    gameState = 'LOBBY';
    if (customCode && typeof customCode === 'string' && customCode.trim()) {
      currentRoomCode = customCode.trim().toUpperCase();
    } else {
      currentRoomCode = 'HOT-' + Math.floor(1000 + Math.random() * 9000);
    }
    if (lobbyCodeTag) lobbyCodeTag.innerText = currentRoomCode;
    menuScreen.classList.add('hidden');
    lobbyScreen.classList.remove('hidden');
    updateLobbyUI();
  }

  function closeLobby() {
    gameState = 'MENU';
    lobbyScreen.classList.add('hidden');
    menuScreen.classList.remove('hidden');
  }

  if (btnCopyCode) {
    btnCopyCode.addEventListener('click', () => {
      const codeToCopy = currentRoomCode || 'HOT-7777';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(codeToCopy).then(() => {
          showCopyFeedback();
        }).catch(() => {
          fallbackCopyTextToClipboard(codeToCopy);
        });
      } else {
        fallbackCopyTextToClipboard(codeToCopy);
      }
    });
  }

  function fallbackCopyTextToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.top = '-9999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
      showCopyFeedback();
    } catch (err) {
      console.error('Copy fallback failed', err);
    }
    document.body.removeChild(textArea);
  }

  function showCopyFeedback() {
    if (copyFeedbackMsg) {
      copyFeedbackMsg.classList.remove('hidden');
      setTimeout(() => {
        if (copyFeedbackMsg) copyFeedbackMsg.classList.add('hidden');
      }, 2000);
    }
  }

  if (btnQuickJoin && inputQuickCode) {
    btnQuickJoin.addEventListener('click', () => {
      const code = inputQuickCode.value.trim().toUpperCase();
      if (code.length >= 3) {
        openLobby(code);
        triggerAlert(currentLang === 'es' ? `¡UNIDO A SALA ${code}!` : `JOINED ROOM ${code}!`, '#00f0ff');
      } else {
        triggerAlert(currentLang === 'es' ? '¡INGRESA UN CÓDIGO VÁLIDO!' : 'ENTER A VALID CODE!', '#ff0055');
      }
    });

    inputQuickCode.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        btnQuickJoin.click();
      }
    });
  }

  btnOpenLobby.addEventListener('click', () => openLobby());
  btnLobbyBack.addEventListener('click', closeLobby);
  btnLobbyStart.addEventListener('click', () => {
    lobbyScreen.classList.add('hidden');
    startGame();
  });

  sliderPlayerSpeed.addEventListener('input', (e) => {
    matchConfig.playerSpeedMult = parseFloat(e.target.value);
    valPlayerSpeed.innerText = `${matchConfig.playerSpeedMult.toFixed(1)}x`;
  });

  sliderBulletSpeed.addEventListener('input', (e) => {
    matchConfig.bulletSpeedMult = parseFloat(e.target.value);
    valBulletSpeed.innerText = `${matchConfig.bulletSpeedMult.toFixed(1)}x`;
  });

  sliderDashCooldown.addEventListener('input', (e) => {
    matchConfig.dashCooldown = parseFloat(e.target.value);
    valDashCooldown.innerText = `${matchConfig.dashCooldown.toFixed(1)}s`;
  });

  selectOverheatTime.addEventListener('change', (e) => {
    matchConfig.overheatDuration = parseFloat(e.target.value);
  });

  selectKnockbackForce.addEventListener('change', (e) => {
    matchConfig.knockbackMult = parseFloat(e.target.value);
  });

  selectLobbyMap.addEventListener('change', (e) => {
    matchConfig.selectedMap = e.target.value;
  });

  if (selectDuration) {
    selectDuration.addEventListener('change', (e) => {
      matchConfig.roundDuration = parseInt(e.target.value, 10) || 60;
      if (selectLobbyDuration) selectLobbyDuration.value = matchConfig.roundDuration;
    });
  }

  selectLobbyDuration.addEventListener('change', (e) => {
    matchConfig.roundDuration = parseInt(e.target.value, 10);
    selectDuration.value = matchConfig.roundDuration;
  });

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
    document.body.classList.remove('bullet-time-active');
    if (liveLeaderboardEl) liveLeaderboardEl.classList.add('hidden');
    fightBannerEl.classList.add('hidden');
    const screenAlertEl = document.getElementById('screen-alert');
    if (screenAlertEl) screenAlertEl.classList.add('hidden');
    hideAllMedalToasts();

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

    if (lobbyRosterGrid) renderLobbyRoster();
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

  if (toggleEnableBots) {
    toggleEnableBots.addEventListener('change', renderLobbyRoster);
  }

  if (btnOpenSkins) {
    btnOpenSkins.addEventListener('click', () => {
      renderSkinsWardrobe();
      skinsModal.classList.remove('hidden');
    });
  }
  if (btnCloseSkins) {
    btnCloseSkins.addEventListener('click', () => skinsModal.classList.add('hidden'));
  }

  if (btnOpenQuests) {
    btnOpenQuests.addEventListener('click', () => {
      renderQuestsModal();
      questsModal.classList.remove('hidden');
    });
  }
  if (btnCloseQuests) {
    btnCloseQuests.addEventListener('click', () => questsModal.classList.add('hidden'));
  }

  if (btnOpenXproad) {
    btnOpenXproad.addEventListener('click', () => {
      renderXpRoadModal();
      xproadModal.classList.remove('hidden');
    });
  }
  if (btnCloseXproad) {
    btnCloseXproad.addEventListener('click', () => xproadModal.classList.add('hidden'));
  }

  if (tabSolo && tabOnline && panelSolo && panelOnline) {
    tabSolo.addEventListener('click', () => {
      tabSolo.classList.add('active'); tabOnline.classList.remove('active');
      panelSolo.classList.remove('hidden'); panelOnline.classList.add('hidden');
    });
    tabOnline.addEventListener('click', () => {
      tabOnline.classList.add('active'); tabSolo.classList.remove('active');
      panelOnline.classList.remove('hidden'); panelSolo.classList.add('hidden');
    });
  }

  // Conexión Render Online
  function connectOnline(create = false) {
    if (!inputRenderUrl) return;
    const url = inputRenderUrl.value.trim() || detectedWsUrl;
    const roomCode = inputRoomCode ? inputRoomCode.value.trim().toUpperCase() : '';
    const user = window.authManager.currentUser || window.authManager.playAsGuest();

    if (onlineStatusMsg) {
      onlineStatusMsg.innerText = 'Conectando con Render.com...';
      onlineStatusMsg.classList.remove('hidden');
    }

    try { wsClient = new WebSocket(url); }
    catch(e) { if (onlineStatusMsg) onlineStatusMsg.innerText = '❌ Error URL WebSocket'; return; }

    wsClient.onopen = () => {
      if (onlineStatusMsg) onlineStatusMsg.innerText = '✅ Conectado a Render. Entrando a sala...';
      wsClient.send(JSON.stringify({ type: 'JOIN_OR_CREATE', roomId: create ? null : roomCode, username: user.username }));
    };

    wsClient.onmessage = (e) => {
      try {
        const msg = JSON.parse(e.data);
        if (msg.type === 'ROOM_JOINED') {
          if (inputRoomCode) inputRoomCode.value = msg.roomId;
          if (onlineStatusMsg) onlineStatusMsg.innerText = `Sala: ${msg.roomId} (${msg.players.length}/20 jugadores)`;
        } else if (msg.type === 'GAME_START') {
          startGame();
        } else if (msg.type === 'ERROR') {
          if (onlineStatusMsg) onlineStatusMsg.innerText = `❌ ${msg.message}`;
        }
      } catch(err) {}
    };

    wsClient.onerror = () => {
      if (onlineStatusMsg) onlineStatusMsg.innerText = '⚠️ Servidor en Render despertando (30-40s) o usa Modo Solo mientras tanto.';
    };
  }

  if (btnCreateRoom) btnCreateRoom.addEventListener('click', () => connectOnline(true));
  if (btnJoinRoom) btnJoinRoom.addEventListener('click', () => connectOnline(false));

  btnOpenControls.addEventListener('click', () => controlsModal.classList.remove('hidden'));
  btnCloseControls.addEventListener('click', () => controlsModal.classList.add('hidden'));

  btnOpenAuth.addEventListener('click', () => {
    inputGuestName.value = window.authManager.currentUser ? window.authManager.currentUser.username : '';
    authModal.classList.remove('hidden');
  });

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

  // Acción: Jugar como Invitado
  btnSaveGuest.addEventListener('click', () => {
    const val = inputGuestName.value.trim() || null;
    window.authManager.playAsGuest(val);
    updateUserProfileUI();
    authModal.classList.add('hidden');
    menuScreen.classList.remove('hidden');
    gameState = 'MENU';
  });

  // Acción: Login con solo Usuario y Contraseña
  btnSubmitLogin.addEventListener('click', async () => {
    const user = document.getElementById('input-login-username').value.trim();
    const pass = document.getElementById('input-login-password').value.trim();
    if (!user || !pass) {
      authStatusMsg.innerText = 'Por favor completa usuario y contraseña';
      authStatusMsg.classList.remove('hidden');
      return;
    }

    authStatusMsg.innerText = 'Verificando...'; authStatusMsg.classList.remove('hidden');
    const res = await window.authManager.login(user, pass);
    if (res.error) {
      authStatusMsg.innerText = '❌ ' + res.error;
    } else {
      authStatusMsg.innerText = '✅ ¡Bienvenido ' + res.user.username + '!';
      updateUserProfileUI();
      setTimeout(() => {
        authModal.classList.add('hidden');
        menuScreen.classList.remove('hidden');
        gameState = 'MENU';
      }, 700);
    }
  });

  // Acción: Registro con solo Usuario y Contraseña
  btnSubmitRegister.addEventListener('click', async () => {
    const user = document.getElementById('input-reg-username').value.trim();
    const pass = document.getElementById('input-reg-password').value.trim();
    if (!user || !pass) {
      authStatusMsg.innerText = 'Por favor ingresa usuario y contraseña';
      authStatusMsg.classList.remove('hidden');
      return;
    }

    authStatusMsg.innerText = 'Creando cuenta...'; authStatusMsg.classList.remove('hidden');
    const res = await window.authManager.register(user, pass);
    if (res.error) {
      authStatusMsg.innerText = '❌ ' + res.error;
    } else {
      authStatusMsg.innerText = '✅ ¡Cuenta creada exitosamente!';
      updateUserProfileUI();
      setTimeout(() => {
        authModal.classList.add('hidden');
        menuScreen.classList.remove('hidden');
        gameState = 'MENU';
      }, 700);
    }
  });

  document.querySelectorAll('.btn-lang').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang')));
  });

  if (btnStartGame) btnStartGame.addEventListener('click', startGame);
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

  // =========================================================================
  // ENTRADA DIRECTA AL JUEGO: MOSTRAR AUTH INMEDIATAMENTE SI NO HAY SESIÓN
  // =========================================================================
  const savedUser = localStorage.getItem('hb_saved_user');
  if (savedUser) {
    try {
      window.authManager.currentUser = JSON.parse(savedUser);
      window.authManager.isGuest = false;
      updateUserProfileUI();
      authModal.classList.add('hidden');
      menuScreen.classList.remove('hidden');
      gameState = 'MENU';
    } catch(e) {
      authModal.classList.remove('hidden');
      menuScreen.classList.add('hidden');
    }
  } else {
    // Si no hay sesión previa, mostrar la pantalla de bienvenida obligatoria
    authModal.classList.remove('hidden');
    menuScreen.classList.add('hidden');
  }

  updatePlayerCountUI();
  setLanguage('es');

  autoUnlockEligibleSkins();
  checkDailyStreak();
  updateProgressionUI();

  requestAnimationFrame(gameLoop);

})();
