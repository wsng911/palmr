"use client";

import { ProtectedRoute } from "@/components/auth/protected-route";
import { LoadingScreen } from "@/components/layout/loading-screen";
import { Navbar } from "@/components/layout/navbar";
import { DefaultFooter } from "@/components/ui/default-footer";
import { 密码Form } from "./components/password-form";
import { ProfileForm } from "./components/profile-form";
import { ProfileHeader } from "./components/profile-header";
import { ProfilePicture } from "./components/profile-picture";
import { TwoFactorForm } from "./components/two-factor-form";
import { useProfile } from "./hooks/use-profile";

export default function ProfilePage() {
  const profile = useProfile();

  if (profile.isLoading) {
    return <LoadingScreen />;
  }

  return (
    <ProtectedRoute>
      <div class名称="w-full h-screen flex flex-col">
        <Navbar />
        <div class名称="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
          <div class名称="flex flex-col gap-8">
            <ProfileHeader />
            <div class名称="flex flex-col gap-8">
              <ProfilePicture
                userData={profile.userData}
                onImageChange={profile.handleImageChange}
                onImage移除={profile.handleImage移除}
              />
              <ProfileForm form={profile.profileForm} on提交={profile.onProfile提交} />
              <密码Form
                form={profile.passwordForm}
                is确认密码Visible={profile.is确认密码Visible}
                isNew密码Visible={profile.isNew密码Visible}
                on提交={profile.on密码提交}
                onToggle确认密码={() => profile.setIs确认密码Visible(!profile.is确认密码Visible)}
                onToggleNew密码={() => profile.setIsNew密码Visible(!profile.isNew密码Visible)}
              />
              <TwoFactorForm />
            </div>
          </div>
        </div>
        <DefaultFooter />
      </div>
    </ProtectedRoute>
  );
}
