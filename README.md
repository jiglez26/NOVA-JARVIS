# NOVA JARVIS

Asistente personal web instalable (PWA), con interfaz de conversación, reconocimiento de voz del navegador, selección de voz de respuesta y almacenamiento local del historial.

## Estado
Prototipo inicial. La interfaz funciona en navegador compatible. La conversación con IA requiere configurar una clave privada en Vercel.

## Despliegue en Vercel
1. Importa este repositorio en Vercel o conecta el proyecto mediante Git.
2. En Settings → Environment Variables añade `OPENAI_API_KEY` con una clave válida.
3. Opcionalmente añade `OPENAI_MODEL` para seleccionar el modelo disponible en tu cuenta.
4. Vuelve a desplegar.

**Seguridad:** nunca guardes claves API en archivos del repositorio, código del navegador, capturas ni mensajes públicos.

## Uso
Abre la URL HTTPS en Android. Desde el menú del navegador puedes elegir “Añadir a pantalla de inicio” o “Instalar aplicación” si está disponible.

El reconocimiento de voz depende del navegador y sus permisos. La aplicación no controla automáticamente otras apps ni funciones del sistema Android.

## Archivos
- `index.html`: interfaz y funciones de voz.
- `api/chat.js`: endpoint de servidor para la API de OpenAI.
- `manifest.json` y `sw.js`: soporte PWA básico.
