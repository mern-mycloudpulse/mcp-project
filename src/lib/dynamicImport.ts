/** Retries once, then hard-reloads once on ChunkLoadError (stale .next after restart). */
export function dynamicImport<T>(loader: () => Promise<T>): Promise<T> {
  return loader().catch(async (error: unknown) => {
    const message = error instanceof Error ? error.message : String(error);
    const isChunkError =
      message.includes('Loading chunk') ||
      message.includes('ChunkLoadError') ||
      (error instanceof Error && error.name === 'ChunkLoadError');

    if (!isChunkError) throw error;

    try {
      return await loader();
    } catch (retryError) {
      if (typeof window !== 'undefined') {
        const key = 'mcp-chunk-reload';
        if (!sessionStorage.getItem(key)) {
          sessionStorage.setItem(key, '1');
          window.location.reload();
        }
      }
      throw retryError;
    }
  });
}
