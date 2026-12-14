# Voice runbook
See voice-agent-system-prompt.md and telephony-event-sequence.md for existing design and prompt evidence.

Configure VOICE_TOOL_TOKEN for authenticated tool requests. For signed Twilio webhook tests configure TWILIO_AUTH_TOKEN and TWILIO_VOICE_WEBHOOK_URL to match the actual request URL. Keep secrets server-side. Routes: /api/voice/tools and /api/webhooks/voice.

Use fictional approved properties and sponsors. Validate property IDs and five-digit ZIP codes. Unknown results must remain unknown; never invent amenities or offers. Simulated flow supports disclosure, consent, escalation and tool failure handling. Do not claim a simulated transfer or SMS was delivered.

Run unit tests with npm test. The repository also includes scripts/test-telephony.mjs and scripts/voice-proxy.mjs; inspect their configuration before execution. Earlier local tests exercised signature rejection, duplicate webhook requests, tool failures and database outage fallback. Live calls are not verified.

If provider or database fails, return safe unavailability messaging. Stop temporary tunnels when finished. Never publish tokens, real caller data or recordings.
