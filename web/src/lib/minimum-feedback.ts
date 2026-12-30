export async function withMinimumFeedback<T>(request: Promise<T>): Promise<T> {
  const minimum = new Promise<void>((resolve) => setTimeout(resolve, 1000));
  try {
    return await request;
  } finally {
    await minimum;
  }
}
