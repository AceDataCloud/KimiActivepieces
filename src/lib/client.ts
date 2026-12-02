import { httpClient } from './secure-http';

const endpoint = 'https://api.acedata.cloud/kimi/chat/completions';
const requestedModel = 'kimi-k3';

function object(value: unknown): Record<string, unknown> | undefined {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : undefined;
}

function tokens(value: unknown) {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0 ? value : null;
}

export async function completeText(input: Record<string, unknown>, apiKey: string) {
  const key = typeof apiKey === 'string' ? apiKey.trim() : '';
  if (!key || /^Bearer\s/i.test(key))
    throw new Error('Enter the application API key without the Bearer prefix.');
  const prompt = typeof input.prompt === 'string' ? input.prompt.trim() : '';
  if (!prompt || prompt.length > 8000)
    throw new Error('Enter a text prompt of up to 8000 characters.');
  if (input.confirmed !== true)
    throw new Error('Confirm the billable request before running Kimi K3.');
  if (input.model !== undefined && input.model !== requestedModel)
    throw new Error('This action uses the Kimi K3 model.');

  const response = await httpClient.sendRequest<unknown>({
    method: 'POST',
    url: endpoint,
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: {
      model: requestedModel,
      messages: [{ role: 'user', content: prompt }],
      stream: false,
      max_tokens: 2048
    }
  });
  const reply = object(response.body);
  const choice =
    Array.isArray(reply?.choices) && reply.choices.length === 1
      ? object(reply.choices[0])
      : undefined;
  const message = object(choice?.message);
  const finishReason = choice?.finish_reason;
  if (
    reply?.error ||
    message?.role !== 'assistant' ||
    typeof message.content !== 'string' ||
    !message.content.trim() ||
    (finishReason !== 'stop' && finishReason !== 'length')
  ) {
    throw new Error('Ace Data Cloud did not return a usable final text completion.');
  }
  const reportedModel = typeof reply?.model === 'string' ? reply.model : '';
  if (reportedModel !== requestedModel)
    throw new Error('Ace Data Cloud returned an unexpected model for this operation.');
  const usage = object(reply?.usage);
  return {
    answer: message.content,
    requestedModel,
    reportedModel,
    finishReason,
    promptTokens: tokens(usage?.prompt_tokens),
    completionTokens: tokens(usage?.completion_tokens),
    traceId: typeof reply?.trace_id === 'string' ? reply.trace_id : ''
  };
}
