import { Context } from 'hono';

export function handleError(c: Context, error: unknown, defaultMessage: string) {
  console.error(`Error: ${defaultMessage}`, error);
  
  const errorMessage = error instanceof Error ? error.message : 'Unknown error';
  
  return c.json(
    {
      error: errorMessage
    },
    500
  );
}