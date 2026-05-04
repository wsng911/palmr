"use client";

import React from "react";
import { DragDropContext, Draggable, Droppable, DropResult } from "@hello-pangea/dnd";
import { Icon设置 } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { AuthProvider } from "./edit-provider-form";
import { ProviderRow } from "./provider-row";

interface ProviderListProps {
  providers: AuthProvider[];
  filteredProviders: AuthProvider[];
  hideDisabledProviders: boolean;
  onDragEnd: (result: DropResult) => void;
  onUpdateProvider: (id: string, updates: Partial<AuthProvider>) => void;
  on编辑Provider: (provider: AuthProvider) => void;
  on删除Provider: (provider: AuthProvider) => void;
  saving: string | null;
  getIcon: (provider: AuthProvider) => React.ReactNode;
  editingProvider: AuthProvider | null;
  editProvider: (data: Partial<AuthProvider>) => void;
  on取消编辑: () => void;
  editingFormData: Record<string, any>;
  set编辑ingFormData: (data: Record<string, any>) => void;
}

export function ProviderList({
  filteredProviders,
  hideDisabledProviders,
  onDragEnd,
  onUpdateProvider,
  on编辑Provider,
  on删除Provider,
  saving,
  getIcon,
  editingProvider,
  editProvider,
  on取消编辑,
  editingFormData,
  set编辑ingFormData,
}: ProviderListProps) {
  const t = useTranslations();

  if (filteredProviders.length === 0) {
    return (
      <div class名称="text-center py-8 text-muted-foreground">
        <Icon设置 class名称="h-12 w-12 mx-auto mb-4 opacity-50" />
        <p>
          {hideDisabledProviders ? t("authProviders.noProvidersEnabled") : t("authProviders.noProvidersConfigured")}
        </p>
      </div>
    );
  }

  return (
    <div class名称="space-y-2">
      <div class名称="flex items-center justify-between">
        <p class名称="text-sm text-muted-foreground">
          {hideDisabledProviders ? t("authProviders.dragDisabledMessage") : t("authProviders.dragEnabledMessage")}
        </p>
      </div>

      {!hideDisabledProviders ? (
        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId="providers">
            {(provided) => (
              <div {...provided.droppableProps} ref={provided.innerRef} class名称="space-y-2">
                {filteredProviders.map((provider, index) => (
                  <Draggable key={provider.id} draggableId={provider.id} index={index}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        class名称={`transition-all ${snapshot.isDragging ? "shadow-lg scale-105" : ""}`}
                      >
                        <ProviderRow
                          provider={provider}
                          onUpdate={(updates) => onUpdateProvider(provider.id, updates)}
                          on编辑={() => on编辑Provider(provider)}
                          on删除={() => on删除Provider(provider)}
                          saving={saving === provider.id}
                          getIcon={getIcon}
                          editingProvider={editingProvider}
                          editProvider={editProvider}
                          on取消编辑={on取消编辑}
                          editingFormData={editingFormData}
                          set编辑ingFormData={set编辑ingFormData}
                          dragHandleProps={provided.dragHandleProps}
                          isDragging={snapshot.isDragging}
                          isDragDisabled={false}
                        />
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      ) : (
        <div class名称="space-y-2">
          {filteredProviders.map((provider) => (
            <ProviderRow
              key={provider.id}
              provider={provider}
              onUpdate={(updates) => onUpdateProvider(provider.id, updates)}
              on编辑={() => on编辑Provider(provider)}
              on删除={() => on删除Provider(provider)}
              saving={saving === provider.id}
              getIcon={getIcon}
              editingProvider={editingProvider}
              editProvider={editProvider}
              on取消编辑={on取消编辑}
              editingFormData={editingFormData}
              set编辑ingFormData={set编辑ingFormData}
              dragHandleProps={null}
              isDragging={false}
              isDragDisabled={true}
            />
          ))}
        </div>
      )}
    </div>
  );
}
