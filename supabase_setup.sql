-- =========================================================================
-- HOT BULLET - SCRIPT DE BASE DE DATOS SUPABASE
-- Ejecuta este script en el SQL Editor de tu proyecto en Supabase (https://supabase.com)
-- =========================================================================

-- 1. Tabla de Perfiles de Jugador y Estadísticas
CREATE TABLE IF NOT EXISTS public.player_stats (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    username TEXT NOT NULL,
    total_seconds_played INTEGER DEFAULT 0,
    matches_played INTEGER DEFAULT 0,
    matches_won INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE(user_id)
);

-- 2. Habilitar RLS (Row Level Security)
ALTER TABLE public.player_stats ENABLE ROW LEVEL SECURITY;

-- 3. Políticas de Acceso
-- Cualquiera puede leer las estadísticas públicas
CREATE POLICY "Permitir lectura publica de stats"
    ON public.player_stats
    FOR SELECT
    USING (true);

-- Los usuarios autenticados pueden insertar su propio perfil
CREATE POLICY "Permitir insercion al propio usuario"
    ON public.player_stats
    FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- Los usuarios autenticados pueden actualizar su propio tiempo jugado
CREATE POLICY "Permitir actualizacion al propio usuario"
    ON public.player_stats
    FOR UPDATE
    USING (auth.uid() = user_id);

-- 4. Trigger automático al crear un nuevo usuario en Supabase Auth
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.player_stats (user_id, username, total_seconds_played, matches_played, matches_won)
    VALUES (
        new.id,
        COALESCE(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)),
        0,
        0,
        0
    )
    ON CONFLICT (user_id) DO NOTHING;
    RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
