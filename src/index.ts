import { createPiece } from '@activepieces/pieces-framework';
import { completeTextAction } from './lib/actions/complete-text';
import { aceAuth } from './lib/auth';

export const aceKimi = createPiece({
  displayName: 'Ace Data Cloud Kimi',
  description: 'Run a Kimi K3 text completion with an Ace Data Cloud application key.',
  logoUrl: 'https://cdn.acedata.cloud/57ebgy.png',
  authors: ['Ace Data Cloud'],
  minimumSupportedRelease: '0.94.0',
  auth: aceAuth,
  actions: [completeTextAction],
  triggers: []
});
