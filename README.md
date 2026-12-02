# Ace Data Cloud Kimi for Activepieces

Run one Kimi K3 text completion from an Activepieces flow using its own Ace Data Cloud application key. Map the answer, finish reason, reported model and token counts into later steps. [Public API](https://docs.acedata.cloud/openapi/kimi.json)

## Quick start

1. Install `@acedatacloud/piece-kimi` in Activepieces CE 0.94.0 or later.
2. Add **Complete text with Kimi K3** and configure an Ace Data Cloud application key with Kimi access. Enter or map one text prompt of up to 8000 characters, then enable **Confirm billable request**. [Applications](https://platform.acedata.cloud/console/applications?utm_source=activepieces&utm_medium=referral&utm_campaign=evergreen)
3. Run the action once and pass `answer` downstream. The request uses `kimi-k3`, with a 2048-token output cap. `finishReason: length` identifies a shortened response. Usage fields are null when absent.

Leave step retries off. After a timeout, check application history before running the action again. The manual quickstart starts with an empty connection and billing confirmation disabled. [Quickstart](examples/kimi-quickstart.json)

## Development

Use Node.js 24. Run `npm ci`, `npm test`, and `npm pack --dry-run`. The tests use fixtures. [MIT license](LICENSE)
