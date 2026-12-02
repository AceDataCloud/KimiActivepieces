import { createAction, Property } from '@activepieces/pieces-framework';
import { aceAuth } from '../auth';
import { completeText } from '../client';

export const completeTextAction = createAction({
  name: 'complete_text',
  displayName: 'Complete text with Kimi K3',
  description: 'Send one confirmed prompt and return the final answer and reported token usage.',
  auth: aceAuth,
  props: {
    prompt: Property.LongText({ displayName: 'Text prompt', required: true }),
    confirmed: Property.Checkbox({
      displayName: 'Confirm billable request',
      description: 'Confirm before sending the prompt.',
      required: false
    })
  },
  async run({ auth, propsValue }) {
    return completeText(propsValue, auth.secret_text);
  }
});
