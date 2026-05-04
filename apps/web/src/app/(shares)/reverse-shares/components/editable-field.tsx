"use client";

import { useEffect, useRef, useState } from "react";
import { IconCheck, Icon编辑, IconX } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface 编辑ableFieldProps {
  label: string;
  value: any;
  on保存: (value: any) => void;
  type?: "text" | "select" | "datetime-local" | "number";
  placeholder?: string;
  options?: { value: string; label: string }[];
  disabled?: boolean;
  renderValue?: (value: any) => React.ReactNode;
  checkboxLabel?: string;
  checkboxCondition?: (value: any) => boolean;
  onCheckboxChange?: (checked: boolean, setValue: (value: any) => void) => void;
  custom编辑or?: (props: {
    value: string;
    onChange: (value: string) => void;
    onKeyDown: (e: React.KeyboardEvent) => void;
  }) => React.ReactNode;
}

export function 编辑ableField({
  label,
  value,
  on保存,
  type = "text",
  placeholder,
  options,
  disabled = false,
  renderValue,
  checkboxLabel,
  checkboxCondition,
  onCheckboxChange,
  custom编辑or,
}: 编辑ableFieldProps) {
  const [is编辑ing, setIs编辑ing] = useState(false);
  const [editValue, set编辑Value] = useState("");
  const [checkboxChecked, setCheckboxChecked] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (is编辑ing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [is编辑ing]);

  const start编辑 = () => {
    setIs编辑ing(true);

    if (checkboxCondition) {
      const isChecked = checkboxCondition(value);
      setCheckboxChecked(isChecked);
    }

    if (type === "datetime-local" && value) {
      set编辑Value(new Date(value).toISOString().slice(0, 16));
    } else {
      set编辑Value(value?.toString() || "");
    }
  };

  const handle保存 = async () => {
    let processedValue: any = editValue;

    if (type === "number") {
      processedValue = editValue ? parseInt(editValue) : null;
    } else if (type === "datetime-local") {
      processedValue = editValue ? new Date(editValue).toISOString() : null;
    }

    await on保存(processedValue);
    setIs编辑ing(false);
  };

  const handle取消 = () => {
    setIs编辑ing(false);
    set编辑Value("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handle保存();
    } else if (e.key === "Escape") {
      handle取消();
    }
  };

  const handleCheckboxChange = (checked: boolean) => {
    setCheckboxChecked(checked);
    if (onCheckboxChange) {
      onCheckboxChange(checked, set编辑Value);
    }
  };

  const displayValue = renderValue ? renderValue(value) : value?.toString() || placeholder || "";

  return (
    <div>
      <div class名称="flex items-center gap-2 mb-1">
        <label class名称="text-sm font-medium text-muted-foreground">{label}</label>
        {!disabled && !is编辑ing && (
          <Button
            size="icon"
            variant="ghost"
            class名称="h-5 w-5 text-muted-foreground hover:text-foreground"
            onClick={start编辑}
          >
            <Icon编辑 class名称="h-3 w-3" />
          </Button>
        )}
      </div>

      {is编辑ing ? (
        <div class名称="space-y-2">
          {checkboxLabel && (
            <div class名称="flex items-center gap-2">
              <Checkbox checked={checkboxChecked} onCheckedChange={handleCheckboxChange} />
              <label class名称="text-xs text-muted-foreground cursor-pointer">{checkboxLabel}</label>
            </div>
          )}

          {(!checkboxLabel || !checkboxChecked) && (
            <>
              {custom编辑or ? (
                custom编辑or({
                  value: editValue,
                  onChange: set编辑Value,
                  onKeyDown: handleKeyDown,
                })
              ) : type === "select" ? (
                <Select value={editValue} onValueChange={set编辑Value}>
                  <SelectTrigger class名称="h-8 flex-1 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {options?.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <Input
                  ref={inputRef}
                  type={type}
                  value={editValue}
                  onChange={(e) => set编辑Value(e.target.value)}
                  onKeyDown={handleKeyDown}
                  class名称="h-8 flex-1 text-sm"
                  placeholder={placeholder}
                  min={type === "number" ? "1" : undefined}
                />
              )}
            </>
          )}

          <div class名称="flex items-center gap-2">
            <Button
              size="icon"
              variant="ghost"
              class名称="h-6 w-6 text-green-600 hover:text-green-700"
              onClick={handle保存}
            >
              <IconCheck class名称="h-3 w-3" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              class名称="h-6 w-6 text-red-600 hover:text-red-700"
              onClick={handle取消}
            >
              <IconX class名称="h-3 w-3" />
            </Button>
          </div>
        </div>
      ) : (
        <div class名称="text-sm">{displayValue}</div>
      )}
    </div>
  );
}
