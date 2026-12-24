export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Método no permitido." });
  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
  if (!message) return res.status(400).json({ error: "Escribe un mensaje." });
  if (message.length > 8000) return res.status(413).json({ error: "El mensaje es demasiado largo." });
  const key = process.env.OPENAI_API_KEY;
  if (!key) return res.status(200).json({ reply: "La interfaz ya está lista, pero falta conectar el motor de inteligencia artificial. El administrador debe añadir OPENAI_API_KEY en las variables privadas del proyecto de Vercel. No compartas esa clave en GitHub ni en el chat." });
  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": `Bearer ${key}` },
      body: JSON.stringify({ model: process.env.OPENAI_MODEL || "gpt-4.1-mini", instructions: "Eres NOVA JARVIS, un asistente personal útil, preciso y cordial. Responde siempre en español salvo que el usuario pida otro idioma. No afirmes poder controlar el dispositivo ni ejecutar acciones que no estén disponibles.", input: message })
    });
    const data = await response.json();
    if (!response.ok) return res.status(502).json({ error: "El servicio de IA devolvió un error. Revisa la configuración de la clave en Vercel." });
    const output = (data.output || []).flatMap(item => item.content || []).filter(part => part.type === "output_text").map(part => part.text).join("\n");
    return res.status(200).json({ reply: output || "No recibí una respuesta de texto." });
  } catch {
    return res.status(502).json({ error: "No fue posible conectar con el servicio de IA." });
  }
}