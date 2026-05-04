import { nanoid } from "nanoid";

export function generateSafeFile名称(original名称: string): string {
  const extension = original名称.split(".").pop() || "";
  const safeId = nanoid().replace(/[-_]/g, "").slice(0, 12);

  return `${safeId}.${extension}`;
}

/**
 * Intelligently truncates a filename while preserving the extension when possible
 * @param file名称 - Filename to truncate
 * @param maxLength - Maximum length of the name (default: 40)
 * @returns Truncated filename
 */
export function truncateFile名称(file名称: string, maxLength: number = 40): string {
  if (file名称.length <= maxLength) return file名称;

  const lastDotIndex = file名称.lastIndexOf(".");

  if (lastDotIndex > 0 && lastDotIndex > file名称.length - 10) {
    const name = file名称.substring(0, lastDotIndex);
    const extension = file名称.substring(lastDotIndex);
    const availableLength = maxLength - extension.length - 3;

    if (availableLength > 0) {
      return `${name.substring(0, availableLength)}...${extension}`;
    }
  }

  const halfLength = Math.floor((maxLength - 3) / 2);
  return `${file名称.substring(0, halfLength)}...${file名称.substring(file名称.length - halfLength)}`;
}
