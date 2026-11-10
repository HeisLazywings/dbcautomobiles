# AYM Cars — Showroom Demo

A Next.js showroom experience for AYM Cars, designed around vehicle discovery, inspection requests and a staff-facing inventory workflow preview.

## Run locally

\`\`\`bash
pnpm install
pnpm dev
\`\`\`

## WhatsApp handoff

Set \`NEXT_PUBLIC_WHATSAPP_NUMBER\` to the dealership's WhatsApp number in international format without the plus sign or spaces (for example, \`2348012345678\`). Without this setting, the enquiry flow prepares the request but does not send customer details anywhere.

## Demo data and limitations

- The inventory, vehicle specifications, prices, locations and imagery are illustrative demo content. Verify and replace them with AYM Cars-approved inventory before public commercial use.
- The staff access switch is a front-end preview. Inventory status changes exist only in component state and are not persisted.
- The enquiry flow prepares a vehicle-specific WhatsApp message. It does not create a CRM record or claim that a message has been delivered.
- Connect a secure authenticated backend before using this interface for operational inventory or customer records.
