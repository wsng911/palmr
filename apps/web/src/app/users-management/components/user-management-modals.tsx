import { UserManagementModalsProps } from "../types";
import { User删除Modal } from "./user-delete-modal";
import { UserFormModal } from "./user-form-modal";
import { User状态Modal } from "./user-status-modal";

export function UserManagementModals({
  modals,
  selectedUser,
  deleteModalUser,
  statusModalUser,
  on提交,
  on删除,
  onToggle状态,
  formMethods,
}: UserManagementModalsProps) {
  return (
    <>
      <UserFormModal
        formMethods={formMethods}
        isOpen={modals.isOpen}
        modalMode={modals.modalMode}
        selectedUser={selectedUser}
        on关闭={modals.on关闭}
        on提交={on提交}
      />

      <User删除Modal
        isOpen={modals.is删除ModalOpen}
        user={deleteModalUser}
        on关闭={modals.on删除Modal关闭}
        on确认={on删除}
      />

      <User状态Modal
        isOpen={modals.is状态ModalOpen}
        user={statusModalUser}
        on关闭={modals.on状态Modal关闭}
        on确认={onToggle状态}
      />
    </>
  );
}
