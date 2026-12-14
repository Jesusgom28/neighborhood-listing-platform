
# Lab 9 — Webhook Event Sequence

## Project
Neighborhood Listing Platform

## Mode
Twilio-compatible simulator (no paid telephony required)

## Event sequence

1. A simulated caller initiates a property-information call.
2. The simulator sends a signed webhook request to the Next.js application.
3. The webhook handler verifies the signature against the configured callback URL.
4. The handler validates the request content type, size, and required fields.
5. The application checks whether the provider event has already been processed.
6. The application returns a minimal TwiML-compatible XML response.
7. If explicit SMS consent is recorded, the application prepares a confirmation.
8. The simulator records the confirmation without sending a real SMS.
9. A simulated status callback reports the confirmation outcome.
10. The application stores a minimal event record for testing and auditing.

## Security requirements

- Reject invalid signatures.
- Reject malformed or oversized requests.
- Do not trust caller-supplied callback URLs.
- Do not process duplicate events twice.
- Do not log full phone numbers or authentication tokens.
- Require consent before SMS confirmation.
- Disable actual outbound SMS by default.
- Use fictional demonstration data.

## Expected failure behavior

- Invalid signature: reject request.
- Missing required fields: return a validation error.
- Duplicate event: return a safe response without creating another SMS.
- Provider retry: recognize the existing event.
- SMS delivery failure: record a minimal failure status.
- Simulator unavailable: report the failure without inventing a successful delivery.

