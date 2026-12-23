/**
 * Runs a database read. Failures are logged and rethrown with a safe message,
 * so TanStack Query treats them as errors instead of caching them as data.
 */
export async function read<T>(message: string, query: () => Promise<T>) {
  try {
    return await query();
  } catch (err) {
    console.error(`${message}:`, err);
    throw new Error(message);
  }
}
