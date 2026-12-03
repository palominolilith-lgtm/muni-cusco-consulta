-- Ejecutar una sola vez en la consola SQL de Neon antes de desplegar.
ALTER TABLE registros
ADD COLUMN IF NOT EXISTS foto_url TEXT;
