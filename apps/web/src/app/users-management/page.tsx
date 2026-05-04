"use client";

import { useState } from "react";

import { ProtectedRoute } from "@/components/auth/protected-route";
import { LoadingScreen } from "@/components/layout/loading-screen";
import { Navbar } from "@/components/layout/navbar";
import { DefaultFooter } from "@/components/ui/default-footer";
import { GenerateInviteLinkModal } from "./components/generate-invite-link-modal";
import { UserManagementModals } from "./components/user-management-modals";
import { UsersHeader } from "./components/users-header";
import { UsersTable } from "./components/users-table";
import { useUserManagement } from "./hooks/use-user-management";

export default function AdminAreaPage() {
  const {
    users,
    isLoading,
    currentUser,
    modals,
    selectedUser,
    deleteModalUser,
    statusModalUser,
    handle创建User,
    handle编辑User,
    handle删除User,
    handleToggleUser状态,
    on提交,
    formMethods,
  } = useUserManagement();

  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <ProtectedRoute requireAdmin>
      <div class名称="w-full h-screen flex flex-col">
        <Navbar />
        <div class名称="flex-1 max-w-7xl mx-auto w-full py-8 px-6">
          <div class名称="flex flex-col gap-8">
            <UsersHeader on创建User={handle创建User} onGenerateInvite={() => setIsInviteModalOpen(true)} />

            <UsersTable
              currentUser={currentUser}
              users={users}
              on删除={(user) => {
                modals.set删除ModalUser(user);
                modals.on删除ModalOpen();
              }}
              on编辑={handle编辑User}
              onToggle状态={(user) => {
                modals.set状态ModalUser(user);
                modals.on状态ModalOpen();
              }}
            />
          </div>
        </div>
        <DefaultFooter />

        <UserManagementModals
          deleteModalUser={deleteModalUser}
          formMethods={formMethods}
          modals={modals}
          selectedUser={selectedUser}
          statusModalUser={statusModalUser}
          on删除={handle删除User}
          on提交={on提交}
          onToggle状态={handleToggleUser状态}
        />

        <GenerateInviteLinkModal isOpen={isInviteModalOpen} on关闭={() => setIsInviteModalOpen(false)} />
      </div>
    </ProtectedRoute>
  );
}
