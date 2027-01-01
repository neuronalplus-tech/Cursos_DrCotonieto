# Keep-alive de Supabase con Cloudflare

Worker pequeño y separado del portal. Cada día consulta la base para que
Supabase no pause el proyecto por inactividad. No depende de que haya
commits en GitHub (a diferencia del flujo `keep-alive.yml`, que GitHub
apaga tras 60 días sin actividad en el repositorio).

## Puesta en marcha (una sola vez)

1. Reactiva el proyecto en el panel de Supabase.
2. Haz merge de este cambio a `main`. El flujo de deploy publica el portal
   y, en un paso aparte, este Worker.
3. Guarda la clave publishable como secreto del Worker. Cualquiera de dos:
   - Panel de Cloudflare → Workers → `cursos-drcotonieto-keepalive` →
     Settings → Variables and Secrets → Add → tipo Secret,
     nombre `SUPABASE_ANON_KEY`, valor: tu clave publishable (la del `.env`).
   - O en Codespaces, dentro de la carpeta `keepalive`:
     `npx wrangler secret put SUPABASE_ANON_KEY`
4. Prueba: abre la dirección del Worker (termina en `.workers.dev`).
   Debe decir "Supabase activo (200)".

## Cómo saber si funciona

Panel de Cloudflare → el Worker → pestaña de logs o de Cron Triggers:
cada ejecución muestra "Respuesta de Supabase: 200".
