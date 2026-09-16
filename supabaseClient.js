// =========================================================================
// HOT BULLET - CLIENTE DE AUTENTICACIÓN Y ESTADÍSTICAS SUPABASE
// =========================================================================

class SupabaseAuthManager {
  constructor() {
    // Configuración por defecto o placeholders editables por el usuario
    this.supabaseUrl = localStorage.getItem('hb_supabase_url') || 'https://tu-proyecto.supabase.co';
    this.supabaseKey = localStorage.getItem('hb_supabase_anon_key') || 'tu-anon-key';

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
        console.warn('Supabase no configurado, usando almacenamiento local:', e);
      }
    }
  }

  // Jugar como Invitado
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

  // Iniciar Sesión con Supabase
  async login(email, password) {
    if (!this.client) {
      // Fallback local
      this.isGuest = false;
      this.currentUser = { id: 'local_user', email, username: email.split('@')[0], isGuest: false };
      return { user: this.currentUser, error: null };
    }

    const { data, error } = await this.client.auth.signInWithPassword({
      email,
      password
    });

    if (error) return { user: null, error: error.message };

    this.isGuest = false;
    this.currentUser = {
      id: data.user.id,
      email: data.user.email,
      username: data.user.user_metadata?.username || data.user.email.split('@')[0],
      isGuest: false
    };

    await this.fetchUserStats();
    return { user: this.currentUser, error: null };
  }

  // Registrarse en Supabase
  async register(email, password, username) {
    if (!this.client) {
      this.isGuest = false;
      this.currentUser = { id: 'local_' + username, email, username, isGuest: false };
      return { user: this.currentUser, error: null };
    }

    const { data, error } = await this.client.auth.signUp({
      email,
      password,
      options: {
        data: { username: username || email.split('@')[0] }
      }
    });

    if (error) return { user: null, error: error.message };

    this.isGuest = false;
    this.currentUser = {
      id: data.user?.id || 'registered',
      email,
      username: username || email.split('@')[0],
      isGuest: false
    };

    return { user: this.currentUser, error: null };
  }

  // Cerrar Sesión
  async logout() {
    if (this.client) {
      await this.client.auth.signOut();
    }
    this.playAsGuest();
  }

  // Obtener estadísticas del usuario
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

  // Sumar tiempo jugado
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

  // Formato legible del tiempo jugado (ej: "12m 45s" o "2h 15m")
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
