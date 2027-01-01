// Mantiene activo el proyecto de Supabase "Cursos Dr. Cotonieto".
// Cada día hace la misma consulta trivial que hacía el flujo de GitHub:
// pide un id de la tabla cursos con la clave publishable (solo lectura).

async function consultarSupabase(env) {
  if (!env.SUPABASE_URL || !env.SUPABASE_ANON_KEY) {
    throw new Error('Faltan SUPABASE_URL o el secreto SUPABASE_ANON_KEY en el Worker.')
  }
  const respuesta = await fetch(`${env.SUPABASE_URL}/rest/v1/cursos?select=id&limit=1`, {
    headers: { apikey: env.SUPABASE_ANON_KEY },
  })
  console.log(`Respuesta de Supabase: ${respuesta.status}`)
  if (!respuesta.ok) {
    // Lanzar el error hace que la ejecución salga como fallida en el panel de Cloudflare.
    throw new Error(`Supabase respondió ${respuesta.status}. Revisa el proyecto o la clave.`)
  }
  return respuesta.status
}

export default {
  // Lo llama Cloudflare según el horario de wrangler.jsonc.
  async scheduled(_evento, env, ctx) {
    ctx.waitUntil(consultarSupabase(env))
  },

  // Visitar la dirección del Worker hace una consulta de prueba a mano.
  async fetch(_peticion, env) {
    try {
      const codigo = await consultarSupabase(env)
      return new Response(`Supabase activo (${codigo}).`)
    } catch (error) {
      return new Response(String(error.message), { status: 502 })
    }
  },
}
