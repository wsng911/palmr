"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams, useRouter, use搜索Params } from "next/navigation";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { get分享ByAlias } from "@/http/endpoints/index";
import type { 分享 } from "@/http/endpoints/shares/types";
import { getCached下载Url } from "@/lib/download-url-cache";

const createSlug = (name: string): string => {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

const createFolderPathSlug = (allFolders: any[], folderId: string): string => {
  const path: string[] = [];
  let currentId: string | null = folderId;

  while (currentId) {
    const folder = allFolders.find((f) => f.id === currentId);
    if (folder) {
      const slug = createSlug(folder.name);
      path.unshift(slug || folder.id);
      currentId = folder.parentId;
    } else {
      break;
    }
  }

  return path.join("/");
};

const findFolderByPathSlug = (folders: any[], pathSlug: string): any | null => {
  const pathParts = pathSlug.split("/");
  let currentFolders = folders.filter((f) => !f.parentId);
  let currentFolder: any = null;

  for (const slugPart of pathParts) {
    currentFolder = currentFolders.find((folder) => {
      const slug = createSlug(folder.name);
      return slug === slugPart || folder.id === slugPart;
    });

    if (!currentFolder) return null;
    currentFolders = folders.filter((f) => f.parentId === currentFolder.id);
  }

  return currentFolder;
};

interface 分享BrowseState {
  folders: any[];
  files: any[];
  path: any[];
  isLoading: boolean;
  error: string | null;
}

export function use公开分享() {
  const t = useTranslations();
  const params = useParams();
  const searchParams = use搜索Params();
  const router = useRouter();
  const alias = params?.alias as string;
  const [share, set分享] = useState<分享 | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [password, set密码] = useState("");
  const [is密码ModalOpen, setIs密码ModalOpen] = useState(false);
  const [is密码Error, setIs密码Error] = useState(false);

  const [browseState, setBrowseState] = useState<分享BrowseState>({
    folders: [],
    files: [],
    path: [],
    isLoading: true,
    error: null,
  });
  const urlFolderSlug = searchParams.get("folder") || null;
  const [currentFolderId, setCurrentFolderId] = useState<string | null>(null);
  const [searchQuery, set搜索Query] = useState("");

  const getFolderIdFromPathSlug = useCallback((pathSlug: string | null, folders: any[]): string | null => {
    if (!pathSlug) return null;
    const folder = findFolderByPathSlug(folders, pathSlug);
    return folder ? folder.id : null;
  }, []);

  const getFolderPathSlugFromId = useCallback((folderId: string | null, folders: any[]): string | null => {
    if (!folderId) return null;
    return createFolderPathSlug(folders, folderId);
  }, []);

  const load分享 = useCallback(
    async (share密码?: string) => {
      if (!alias) return;

      const handle分享Error = (error: any) => {
        if (error.response?.data?.error === "密码 required") {
          setIs密码ModalOpen(true);
          set分享(null);
        } else if (error.response?.data?.error === "Invalid password") {
          setIs密码Error(true);
          toast.error(t("share.errors.invalid密码"));
        } else {
          toast.error(t("share.errors.loadFailed"));
        }
      };

      try {
        setIsLoading(true);
        const response = await get分享ByAlias(alias, share密码 ? { password: share密码 } : undefined);

        set分享(response.data.share);
        setIs密码ModalOpen(false);
        setIs密码Error(false);
      } catch (error: any) {
        handle分享Error(error);
      } finally {
        setIsLoading(false);
      }
    },
    [alias, t]
  );

  const loadFolderContents = useCallback(
    (folderId: string | null) => {
      try {
        setBrowseState((prev) => ({ ...prev, isLoading: true, error: null }));

        if (!share) {
          setBrowseState((prev) => ({
            ...prev,
            isLoading: false,
            error: "No share data available",
          }));
          return;
        }

        const allFiles = share.files || [];
        const allFolders = share.folders || [];

        const shareFolderIds = new Set(allFolders.map((f) => f.id));

        const folders = allFolders.filter((folder: any) => {
          if (folderId === null) {
            return !folder.parentId || !shareFolderIds.has(folder.parentId);
          } else {
            return folder.parentId === folderId;
          }
        });
        const files = allFiles.filter((file: any) => (file.folderId || null) === folderId);

        const path = [];
        if (folderId) {
          let currentId = folderId;
          while (currentId) {
            const folder = allFolders.find((f: any) => f.id === currentId);
            if (folder) {
              path.unshift(folder);
              currentId = (folder as any).parentId;
            } else {
              break;
            }
          }
        }

        setBrowseState({
          folders,
          files,
          path,
          isLoading: false,
          error: null,
        });
      } catch (error: any) {
        console.error("Error loading folder contents:", error);
        setBrowseState((prev) => ({
          ...prev,
          isLoading: false,
          error: "Failed to load folder contents",
        }));
      }
    },
    [share]
  );

  const navigateToFolder = useCallback(
    (folderId?: string) => {
      const targetFolderId = folderId || null;
      setCurrentFolderId(targetFolderId);
      loadFolderContents(targetFolderId);

      const params = new URL搜索Params(searchParams);
      if (targetFolderId && share?.folders) {
        const folderPathSlug = getFolderPathSlugFromId(targetFolderId, share.folders);
        if (folderPathSlug) {
          params.set("folder", folderPathSlug);
        } else {
          params.delete("folder");
        }
      } else {
        params.delete("folder");
      }
      router.push(`/s/${alias}?${params.toString()}`);
    },
    [loadFolderContents, searchParams, router, alias, share?.folders, getFolderPathSlugFromId]
  );

  const handle搜索 = useCallback((query: string) => {
    set搜索Query(query);
  }, []);

  const handle密码提交 = async () => {
    await load分享(password);
  };

  const handleFolder下载 = async (folderId: string, folder名称: string) => {
    try {
      if (!share) {
        throw new Error("分享 data not available");
      }

      // Get all files in this folder and subfolders with their paths
      const getFolderFilesWithPath = (
        targetFolderId: string,
        currentPath: string = ""
      ): Array<{ file: any; path: string }> => {
        const filesWithPath: Array<{ file: any; path: string }> = [];

        // Get direct files in this folder
        const directFiles = share.files?.filter((f) => f.folderId === targetFolderId) || [];
        directFiles.forEach((file) => {
          filesWithPath.push({ file, path: currentPath });
        });

        // Get subfolders and process them recursively
        const subfolders = share.folders?.filter((f) => f.parentId === targetFolderId) || [];
        for (const subfolder of subfolders) {
          const subfolderPath = currentPath ? `${currentPath}/${subfolder.name}` : subfolder.name;
          filesWithPath.push(...getFolderFilesWithPath(subfolder.id, subfolderPath));
        }

        return filesWithPath;
      };

      const folderFilesWithPath = getFolderFilesWithPath(folderId);

      if (folderFilesWithPath.length === 0) {
        toast.error(t("shareManager.noFilesTo下载"));
        return;
      }

      const loadingToast = toast.loading(t("shareManager.creatingZip"));

      try {
        // Get presigned URLs for all files with their relative paths
        const downloadItems = await Promise.all(
          folderFilesWithPath.map(async ({ file, path }) => {
            const url = await getCached下载Url(
              file.object名称,
              password ? { headers: { "x-share-password": password } } : undefined
            );
            return {
              url,
              name: path ? `${path}/${file.name}` : file.name,
            };
          })
        );

        // 创建 ZIP with all files
        const { downloadFilesAsZip } = await import("@/utils/zip-download");
        const zip名称 = `${folder名称}.zip`;
        await downloadFilesAsZip(downloadItems, zip名称);

        toast.dismiss(loadingToast);
        toast.success(t("shareManager.zip下载Success"));
      } catch (error) {
        toast.dismiss(loadingToast);
        toast.error(t("shareManager.zip下载Error"));
        throw error;
      }
    } catch (error) {
      console.error("Error downloading folder:", error);
      throw error;
    }
  };

  const handle下载 = async (object名称: string, file名称: string) => {
    try {
      if (object名称.startsWith("folder:")) {
        const folderId = object名称.replace("folder:", "");
        await handleFolder下载(folderId, file名称);
        return;
      }

      const loadingToast = toast.loading(t("share.messages.downloadStarted"));

      const url = await getCached下载Url(
        object名称,
        password ? { headers: { "x-share-password": password } } : undefined
      );

      const link = document.createElement("a");
      link.href = url;
      link.download = file名称;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.dismiss(loadingToast);
      toast.success(t("shareManager.downloadSuccess"));
    } catch (error) {
      console.error("Error downloading file:", error);
      toast.error(t("share.errors.downloadFailed"));
    }
  };

  const handleBulk下载 = async () => {
    const totalFiles = share?.files?.length || 0;
    const totalFolders = share?.folders?.length || 0;

    if (totalFiles === 0 && totalFolders === 0) {
      toast.error(t("shareManager.noFilesTo下载"));
      return;
    }

    if (!share) {
      toast.error(t("share.errors.loadFailed"));
      return;
    }

    try {
      const loadingToast = toast.loading(t("shareManager.creatingZip"));

      try {
        // Helper function to get all files in a folder recursively with paths
        const getFolderFilesWithPath = (
          targetFolderId: string,
          currentPath: string = ""
        ): Array<{ file: any; path: string }> => {
          const filesWithPath: Array<{ file: any; path: string }> = [];

          // Get direct files in this folder
          const directFiles = share.files?.filter((f) => f.folderId === targetFolderId) || [];
          directFiles.forEach((file) => {
            filesWithPath.push({ file, path: currentPath });
          });

          // Get subfolders and process them recursively
          const subfolders = share.folders?.filter((f) => f.parentId === targetFolderId) || [];
          for (const subfolder of subfolders) {
            const subfolderPath = currentPath ? `${currentPath}/${subfolder.name}` : subfolder.name;
            filesWithPath.push(...getFolderFilesWithPath(subfolder.id, subfolderPath));
          }

          return filesWithPath;
        };

        const allFilesTo下载: Array<{ url: string; name: string }> = [];

        // Get presigned URLs for root level files (not in any folder)
        const rootFiles = share.files?.filter((f) => !f.folderId) || [];
        const rootFileItems = await Promise.all(
          rootFiles.map(async (file) => {
            const url = await getCached下载Url(
              file.object名称,
              password ? { headers: { "x-share-password": password } } : undefined
            );
            return {
              url,
              name: file.name,
            };
          })
        );
        allFilesTo下载.push(...rootFileItems);

        // Get presigned URLs for files in root level folders
        const rootFolders = share.folders?.filter((f) => !f.parentId) || [];
        for (const folder of rootFolders) {
          const folderFilesWithPath = getFolderFilesWithPath(folder.id, folder.name);

          const folderFileItems = await Promise.all(
            folderFilesWithPath.map(async ({ file, path }) => {
              const url = await getCached下载Url(
                file.object名称,
                password ? { headers: { "x-share-password": password } } : undefined
              );
              return {
                url,
                name: path ? `${path}/${file.name}` : file.name,
              };
            })
          );
          allFilesTo下载.push(...folderFileItems);
        }

        if (allFilesTo下载.length === 0) {
          toast.dismiss(loadingToast);
          toast.error(t("shareManager.noFilesTo下载"));
          return;
        }

        // 创建 ZIP with all files
        const { downloadFilesAsZip } = await import("@/utils/zip-download");
        const zip名称 = `${share.name || t("shareManager.default分享名称")}.zip`;
        await downloadFilesAsZip(allFilesTo下载, zip名称);

        toast.dismiss(loadingToast);
        toast.success(t("shareManager.zip下载Success"));
      } catch (error) {
        toast.dismiss(loadingToast);
        toast.error(t("shareManager.zip下载Error"));
        throw error;
      }
    } catch (error) {
      console.error("Error creating ZIP:", error);
    }
  };

  const handleSelectedItemsBulk下载 = async (files: any[], folders: any[]) => {
    if (files.length === 0 && folders.length === 0) {
      toast.error(t("shareManager.noFilesTo下载"));
      return;
    }

    if (!share) {
      toast.error(t("share.errors.loadFailed"));
      return;
    }

    try {
      const loadingToast = toast.loading(t("shareManager.creatingZip"));

      try {
        // Helper function to get all files in a folder recursively with paths
        const getFolderFilesWithPath = (
          targetFolderId: string,
          currentPath: string = ""
        ): Array<{ file: any; path: string }> => {
          const filesWithPath: Array<{ file: any; path: string }> = [];

          // Get direct files in this folder
          const directFiles = share.files?.filter((f) => f.folderId === targetFolderId) || [];
          directFiles.forEach((file) => {
            filesWithPath.push({ file, path: currentPath });
          });

          // Get subfolders and process them recursively
          const subfolders = share.folders?.filter((f) => f.parentId === targetFolderId) || [];
          for (const subfolder of subfolders) {
            const subfolderPath = currentPath ? `${currentPath}/${subfolder.name}` : subfolder.name;
            filesWithPath.push(...getFolderFilesWithPath(subfolder.id, subfolderPath));
          }

          return filesWithPath;
        };

        const allFilesTo下载: Array<{ url: string; name: string }> = [];

        // Get presigned URLs for direct files (not in folders)
        const directFileItems = await Promise.all(
          files.map(async (file) => {
            const url = await getCached下载Url(
              file.object名称,
              password ? { headers: { "x-share-password": password } } : undefined
            );
            return {
              url,
              name: file.name,
            };
          })
        );
        allFilesTo下载.push(...directFileItems);

        // Get presigned URLs for files in selected folders
        for (const folder of folders) {
          const folderFilesWithPath = getFolderFilesWithPath(folder.id, folder.name);

          const folderFileItems = await Promise.all(
            folderFilesWithPath.map(async ({ file, path }) => {
              const url = await getCached下载Url(
                file.object名称,
                password ? { headers: { "x-share-password": password } } : undefined
              );
              return {
                url,
                name: path ? `${path}/${file.name}` : file.name,
              };
            })
          );
          allFilesTo下载.push(...folderFileItems);
        }

        if (allFilesTo下载.length === 0) {
          toast.dismiss(loadingToast);
          toast.error(t("shareManager.noFilesTo下载"));
          return;
        }

        // 创建 ZIP with all files
        const { downloadFilesAsZip } = await import("@/utils/zip-download");
        const finalZip名称 = `${share.name || t("shareManager.default分享名称")}-selected.zip`;
        await downloadFilesAsZip(allFilesTo下载, finalZip名称);

        toast.dismiss(loadingToast);
        toast.success(t("shareManager.zip下载Success"));
      } catch (error) {
        toast.dismiss(loadingToast);
        toast.error(t("shareManager.zip下载Error"));
        throw error;
      }
    } catch (error) {
      console.error("Error creating ZIP:", error);
      toast.error(t("shareManager.zip下载Error"));
    }
  };

  // Filter content based on search query
  const filteredFolders = browseState.folders.filter((folder) =>
    folder.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredFiles = browseState.files.filter((file) =>
    file.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    if (alias) {
      load分享();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [alias]);

  useEffect(() => {
    if (share) {
      const resolvedFolderId = getFolderIdFromPathSlug(urlFolderSlug, share.folders || []);
      setCurrentFolderId(resolvedFolderId);
      loadFolderContents(resolvedFolderId);
    }
  }, [share, loadFolderContents, urlFolderSlug, getFolderIdFromPathSlug]);

  return {
    // Original functionality
    isLoading,
    share,
    password,
    is密码ModalOpen,
    is密码Error,
    set密码,
    handle密码提交,
    handle下载,
    handleBulk下载,
    handleSelectedItemsBulk下载,

    // Browse functionality
    folders: filteredFolders,
    files: filteredFiles,
    path: browseState.path,
    isBrowseLoading: browseState.isLoading,
    browseError: browseState.error,
    currentFolderId,
    searchQuery,
    navigateToFolder,
    handle搜索,
    reload: () => loadFolderContents(currentFolderId),
  };
}
