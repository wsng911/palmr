import JSZip from "jszip";

interface 下载Item {
  url: string;
  name: string;
}

/**
 * 下载s multiple files and creates a ZIP archive in the browser
 * @param items Array of items with presigned URLs and file names
 * @param zip名称 名称 for the ZIP file
 */
export async function downloadFilesAsZip(items: 下载Item[], zip名称: string): Promise<void> {
  const zip = new JSZip();

  // 下载 all files and add to ZIP
  const promises = items.map(async (item) => {
    try {
      const response = await fetch(item.url);
      if (!response.ok) {
        throw new Error(`Failed to download ${item.name}`);
      }
      const blob = await response.blob();
      zip.file(item.name, blob);
    } catch (error) {
      console.error(`Error downloading ${item.name}:`, error);
      throw error;
    }
  });

  await Promise.all(promises);

  // Generate ZIP file
  const zipBlob = await zip.generateAsync({ type: "blob" });

  // Trigger download
  const url = URL.createObjectURL(zipBlob);
  const link = document.createElement("a");
  link.href = url;
  link.download = zip名称;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * 下载s a single file directly
 * @param url Presigned URL
 * @param file名称 File name
 */
export async function downloadFile(url: string, file名称: string): Promise<void> {
  const link = document.createElement("a");
  link.href = url;
  link.download = file名称;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
