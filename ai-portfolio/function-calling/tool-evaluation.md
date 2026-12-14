# Function Calling Evaluation
Tools: getPropertyDetails and getNearbySponsors.
Property identifiers must be positive integers. ZIP codes must contain five digits.
Only approved property records and eligible sponsors are returned.
Local testing exercised successful lookup, invalid input, missing records and database failure.
Webhook signature rejection, duplicate-event handling and outage fallback were also tested.
The portfolio function declarations are reconstructed from application behavior, not original AI Studio exports.
The sponsor schema and sample JSON are retrospective portfolio examples.
Historical model settings and live provider calls remain unverified.
Evidence: src/lib/voiceAgent.ts, src/lib/voiceTools.ts, src/lib/voiceAgent.test.ts and PR 19.
