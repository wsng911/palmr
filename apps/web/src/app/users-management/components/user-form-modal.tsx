import { IconDeviceFloppy, IconUserPlus } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UserFormModalProps } from "../types";

export function UserFormModal({ isOpen, on关闭, modalMode, selectedUser, formMethods, on提交 }: UserFormModalProps) {
  const t = useTranslations();
  const {
    register,
    formState: { errors, is提交ting },
    control,
  } = formMethods;

  return (
    <Dialog open={isOpen} onOpenChange={on关闭}>
      <DialogContent>
        <Form {...formMethods}>
          <form on提交={formMethods.handle提交(on提交)}>
            <DialogHeader>
              <DialogTitle class名称="flex items-center gap-2 mb-2">
                <IconUserPlus size={24} class名称="mr-1" />
                {modalMode === "create" ? t("users.form.title创建") : t("users.form.title编辑")}
              </DialogTitle>
            </DialogHeader>
            <div class名称="py-4">
              <div class名称="flex flex-col gap-4">
                <div class名称="grid grid-cols-2 gap-4">
                  <FormField
                    control={control}
                    name="first名称"
                    render={({ field }) => (
                      <FormItem>
                        <Label>{t("users.form.first名称")}</Label>
                        <Input {...field} class名称={errors.first名称 ? "border-destructive" : ""} />
                        {errors.first名称 && <FormMessage>{errors.first名称.message}</FormMessage>}
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={control}
                    name="last名称"
                    render={({ field }) => (
                      <FormItem>
                        <Label>{t("users.form.last名称")}</Label>
                        <Input {...field} class名称={errors.last名称 ? "border-destructive" : ""} />
                        {errors.last名称 && <FormMessage>{errors.last名称.message}</FormMessage>}
                      </FormItem>
                    )}
                  />
                </div>

                <div class名称="space-y-2">
                  <Label>{t("users.form.username")}</Label>
                  <Input {...register("username")} class名称={errors.username ? "border-destructive" : ""} />
                  {errors.username && <FormMessage>{errors.username.message}</FormMessage>}
                </div>

                <div class名称="space-y-2">
                  <Label>{t("users.form.email")}</Label>
                  <Input {...register("email")} type="email" class名称={errors.email ? "border-destructive" : ""} />
                  {errors.email && <FormMessage>{errors.email.message}</FormMessage>}
                </div>

                <div class名称="space-y-2">
                  <Label>{modalMode === "create" ? t("users.form.password") : t("users.form.new密码")}</Label>
                  <Input
                    {...register("password")}
                    type="password"
                    class名称={errors.password ? "border-destructive" : ""}
                    placeholder={modalMode === "edit" ? t("users.form.passwordPlaceholder") : undefined}
                  />
                  {errors.password && <FormMessage>{errors.password.message}</FormMessage>}
                </div>

                {modalMode === "edit" && (
                  <div class名称="space-y-2">
                    <Label>{t("users.form.role")}</Label>
                    <FormField
                      control={control}
                      name="isAdmin"
                      render={({ field }) => (
                        <FormItem>
                          <Select
                            defaultValue={selectedUser?.isAdmin ? "true" : "false"}
                            onValueChange={(value) => field.onChange(value === "true")}
                            value={field.value?.toString()}
                          >
                            <SelectTrigger class名称={errors.isAdmin ? "border-destructive" : ""}>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="false">{t("users.form.roleUser")}</SelectItem>
                              <SelectItem value="true">{t("users.form.roleAdmin")}</SelectItem>
                            </SelectContent>
                          </Select>
                          {errors.isAdmin && <FormMessage>{errors.isAdmin.message}</FormMessage>}
                        </FormItem>
                      )}
                    />
                  </div>
                )}
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={on关闭} type="button">
                {t("common.cancel")}
              </Button>
              <Button disabled={is提交ting} type="submit">
                {modalMode === "create" ? "" : <IconDeviceFloppy class名称="h-4 w-4" />}
                {modalMode === "create" ? t("users.form.create") : t("users.form.save")}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
