// =========================================================================
// HOT BULLET - CLIENTE SUPABASE (SOLO USUARIO Y CONTRASEÑA)
// © 2026 icerix - Todos los derechos reservados
// =========================================================================

class SupabaseAuthManager {
  constructor() {
    this.supabaseUrl = localStorage.getItem('hb_supabase_url') || 'https://cflylkmjthktydfjuuvh.supabase.co';
    this.supabaseKey = localStorage.getItem('hb_supabase_anon_key') || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNmbHlsa21qdGhrdHlkZmp1dXZoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk1MDg3MTEsImV4cCI6MjEwNTA4NDcxMX0.c3K9DlUmW6j1uxkZurTde14m0odij5h8S9vkYFRKVSY';

    this.client = null;
    this.currentUser = null;
    this.isGuest = true;
    this.guestId = 'Invitado_' + Math.floor(1000 + Math.random() * 9000);
    this.totalSecondsPlayed = parseInt(localStorage.getItem('hb_time_played') || '0', 10);

    this.initClient();
  }

  initClient() {
    if (window.supabase && this.supabaseUrl !== 'https://tu-proyecto.supabase.co') {
      try {
        this.client = window.supabase.createClient(this.supabaseUrl, this.supabaseKey);
      } catch (e) {
        console.warn('Supabase no configurado, operando en modo local:', e);
      }
    }
  }

  // Genera un email sintético transparente a partir del nombre de usuario
  _synthesizeEmail(username) {
    const cleanUser = username.toLowerCase().replace(/[^a-z0-9]/g, '');
    return `${cleanUser || 'user'}@hotbullet.game`;
  }

  // Jugar como Invitado directo
  playAsGuest(username = null) {
    this.isGuest = true;
    const name = username || localStorage.getItem('hb_guest_name') || this.guestId;
    localStorage.setItem('hb_guest_name', name);
    this.currentUser = {
      id: 'guest_' + name,
      username: name,
      isGuest: true
    };
    return this.currentUser;
  }

  // Iniciar Sesión con solo Usuario y Contraseña
  async login(username, password) {
    const syntheticEmail = this._synthesizeEmail(username);

    if (!this.client) {
      // Fallback local instantáneo
      this.isGuest = false;
      this.currentUser = { id: 'local_' + username, username, isGuest: false };
      localStorage.setItem('hb_saved_user', JSON.stringify(this.currentUser));
      return { user: this.currentUser, error: null };
    }

    const { data, error } = await this.client.auth.signInWithPassword({
      email: syntheticEmail,
      password: password
    });

    if (error) return { user: null, error: 'Usuario o contraseña incorrectos' };

    this.isGuest = false;
    this.currentUser = {
      id: data.user.id,
      username: data.user.user_metadata?.username || username,
      isGuest: false
    };

    localStorage.setItem('hb_saved_user', JSON.stringify(this.currentUser));
    await this.fetchUserStats();
    return { user: this.currentUser, error: null };
  }

  // Registrarse con solo Usuario y Contraseña
  async register(username, password) {
    const syntheticEmail = this._synthesizeEmail(username);

    if (!this.client) {
      this.isGuest = false;
      this.currentUser = { id: 'local_' + username, username, isGuest: false };
      localStorage.setItem('hb_saved_user', JSON.stringify(this.currentUser));
      return { user: this.currentUser, error: null };
    }

    const { data, error } = await this.client.auth.signUp({
      email: syntheticEmail,
      password: password,
      options: {
        data: { username: username }
      }
    });

    if (error) return { user: null, error: error.message };

    this.isGuest = false;
    this.currentUser = {
      id: data.user?.id || 'registered',
      username: username,
      isGuest: false
    };

    localStorage.setItem('hb_saved_user', JSON.stringify(this.currentUser));
    return { user: this.currentUser, error: null };
  }

  // Cerrar Sesión
  async logout() {
    if (this.client) {
      await this.client.auth.signOut();
    }
    localStorage.removeItem('hb_saved_user');
    this.playAsGuest();
  }

  async fetchUserStats() {
    if (this.client && this.currentUser && !this.isGuest) {
      try {
        const { data, error } = await this.client
          .from('player_stats')
          .select('*')
          .eq('user_id', this.currentUser.id)
          .single();

        if (data && !error) {
          this.totalSecondsPlayed = data.total_seconds_played || 0;
        }
      } catch (e) {
        console.warn('Error leyendo stats de Supabase:', e);
      }
    }
    return this.totalSecondsPlayed;
  }

  async addPlaytime(seconds) {
    this.totalSecondsPlayed += Math.round(seconds);
    localStorage.setItem('hb_time_played', this.totalSecondsPlayed.toString());

    if (this.client && this.currentUser && !this.isGuest) {
      try {
        await this.client
          .from('player_stats')
          .update({
            total_seconds_played: this.totalSecondsPlayed,
            updated_at: new Date().toISOString()
          })
          .eq('user_id', this.currentUser.id);
      } catch (e) {
        console.warn('Error sincronizando tiempo con Supabase:', e);
      }
    }
  }

  getFormattedPlaytime() {
    const totalMin = Math.floor(this.totalSecondsPlayed / 60);
    const secs = this.totalSecondsPlayed % 60;
    if (totalMin >= 60) {
      const hours = Math.floor(totalMin / 60);
      const mins = totalMin % 60;
      return `${hours}h ${mins}m`;
    }
    return `${totalMin}m ${secs}s`;
  }
}

window.authManager = new SupabaseAuthManager();
