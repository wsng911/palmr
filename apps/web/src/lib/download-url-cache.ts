import { get下载Url } from "@/http/endpoints";
import { downloadReverse分享File } from "@/http/endpoints/reverse-shares";

interface CacheEntry {
  url: string;
  expires: number;
  createdAt: number;
}

class 下载UrlCache {
  private cache = new Map<string, CacheEntry>();

  // Presigned URLs expire in 3600s (1h)
  // We cache for 3300s (55min) with a 5min safety margin
  private readonly CACHE_DURATION = 3300 * 1000; // 55min in ms
  private readonly SAFETY_BUFFER = 60 * 1000; // 1min buffer before using cached URL

  /**
   * Generates unique cache key considering object名称 and optional share password
   */
  private getCacheKey(object名称: string, options?: { headers?: { "x-share-password"?: string } }): string {
    const password = options?.headers?.["x-share-password"] || "";
    return password ? `${object名称}:${password}` : object名称;
  }

  /**
   * Checks if cache entry is still valid
   */
  private isValidCacheEntry(entry: CacheEntry): boolean {
    const now = Date.now();
    const timeUntilExpiration = entry.expires - now;
    return timeUntilExpiration > this.SAFETY_BUFFER;
  }

  /**
   * 移除s expired entries from cache
   */
  private evictExpiredEntries(): void {
    const now = Date.now();

    for (const [key, entry] of this.cache.entries()) {
      if (entry.expires <= now) {
        this.cache.delete(key);
      }
    }
  }

  /**
   * Gets download URL with intelligent caching
   */
  async getCached下载Url(
    object名称: string,
    options?: { headers?: { "x-share-password"?: string } }
  ): Promise<string> {
    const cacheKey = this.getCacheKey(object名称, options);
    const now = Date.now();
    const cached = this.cache.get(cacheKey);

    if (cached && this.isValidCacheEntry(cached)) {
      return cached.url;
    }

    const response = await get下载Url(object名称, options);
    const url = response.data.url;
    const entry: CacheEntry = {
      url,
      expires: now + this.CACHE_DURATION,
      createdAt: now,
    };

    this.cache.set(cacheKey, entry);

    if (this.cache.size % 10 === 0) {
      this.evictExpiredEntries();
    }

    return url;
  }

  /**
   * Gets download URL for reverse share with caching
   */
  async getCachedReverse分享下载Url(fileId: string): Promise<string> {
    const cacheKey = `reverse:${fileId}`;
    const now = Date.now();
    const cached = this.cache.get(cacheKey);

    if (cached && this.isValidCacheEntry(cached)) {
      return cached.url;
    }

    const response = await downloadReverse分享File(fileId);
    const url = response.data.url;
    const entry: CacheEntry = {
      url,
      expires: now + this.CACHE_DURATION,
      createdAt: now,
    };

    this.cache.set(cacheKey, entry);

    return url;
  }
}

// Singleton instance
export const downloadUrlCache = new 下载UrlCache();

// Export main methods
export const getCached下载Url = downloadUrlCache.getCached下载Url.bind(downloadUrlCache);
export const getCachedReverse分享下载Url =
  downloadUrlCache.getCachedReverse分享下载Url.bind(downloadUrlCache);
