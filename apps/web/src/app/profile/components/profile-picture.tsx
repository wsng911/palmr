"use client";

import { useRef, useState } from "react";
import { IconCamera, IconTrash } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Image编辑Modal } from "@/components/modals/image-edit-modal";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import type { ProfilePictureProps } from "../types";

export function ProfilePicture({ userData, onImageChange, onImage移除 }: ProfilePictureProps) {
  const t = useTranslations();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [is编辑ModalOpen, setIs编辑ModalOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      setSelectedFile(file);
      setIs编辑ModalOpen(true);
    }
  };

  const handleImage编辑 = async (croppedImageFile: File) => {
    setIsLoading(true);
    setIs编辑ModalOpen(false);
    setSelectedFile(null);
    // Reset the file input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    try {
      await onImageChange(croppedImageFile);
    } finally {
      setIsLoading(false);
    }
  };

  const handle编辑Modal关闭 = () => {
    setIs编辑ModalOpen(false);
    setSelectedFile(null);
    // Reset the file input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleImage移除 = async () => {
    setIsLoading(true);
    try {
      await onImage移除();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader class名称="flex flex-row items-center gap-4">
        <div class名称="relative group">
          {isLoading ? (
            <Skeleton class名称="w-25 h-25 rounded-full" />
          ) : (
            <Avatar class名称="w-25 h-25">
              <AvatarImage src={userData?.image} />
              <AvatarFallback class名称="absolute inset-0 rounded-full border text-4xl font-bold">
                {userData?.first名称
                  ? userData.first名称
                      .split(" ")
                      .map((first名称) => first名称[0])
                      .join("")
                      .toUpperCase()
                  : ""}
              </AvatarFallback>
            </Avatar>
          )}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                size="icon"
                class名称="absolute bottom-0 right-0 bg-primary text-primary-foreground rounded-full cursor-pointer"
                variant="default"
                disabled={isLoading}
              >
                <IconCamera class名称="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {!!userData?.image ? (
                <DropdownMenuItem class名称="text-destructive" onClick={handleImage移除} disabled={isLoading}>
                  <IconTrash class名称="h-4 w-4" />
                  {t("profile.picture.removePhoto")}
                </DropdownMenuItem>
              ) : (
                <DropdownMenuItem onClick={handleAvatarClick} disabled={isLoading}>
                  <IconCamera class名称="h-4 w-4" />
                  {t("profile.picture.uploadPhoto")}
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
          <Input ref={fileInputRef} accept="image/*" class名称="hidden" type="file" onChange={handleFileChange} />
        </div>
        <div>
          <h2 class名称="text-lg font-semibold">{t("profile.picture.title")}</h2>
          <p class名称="text-sm text-muted-foreground">{t("profile.picture.description")}</p>
        </div>
      </CardHeader>

      <Image编辑Modal
        isOpen={is编辑ModalOpen}
        on关闭={handle编辑Modal关闭}
        on保存={handleImage编辑}
        imageFile={selectedFile}
      />
    </Card>
  );
}
