"use client";

import * as Radix from "@radix-ui/react-select";
import { Icon } from "@/components/icons";

type SelectProps = {
  id: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  options: readonly { value: string; label: string }[];
  invalid?: boolean;
  describedBy?: string;
};

/** A dropdown whose open list matches the site, with keyboard, type-ahead and touch support. */
export function Select({ id, value, onChange, placeholder, options, invalid, describedBy }: SelectProps) {
  return (
    <Radix.Root value={value} onValueChange={onChange}>
      <Radix.Trigger
        id={id}
        aria-invalid={Boolean(invalid)}
        aria-describedby={describedBy}
        className="field group !flex items-center justify-between gap-2 text-left transition-colors hover:bg-raise data-[state=open]:border-accent data-[placeholder]:text-muted"
      >
        <span className="truncate">
          <Radix.Value placeholder={placeholder} />
        </span>
        <Icon
          name="alt-arrow-down"
          className="text-muted transition-transform group-data-[state=open]:rotate-180"
        />
      </Radix.Trigger>
      <Radix.Portal>
        <Radix.Content
          position="popper"
          sideOffset={6}
          collisionPadding={12}
          className="z-50 max-h-[var(--radix-select-content-available-height)] w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[10px] border border-line bg-sheet text-ink shadow-[0_8px_24px_#2A1B1426] dark:shadow-[0_8px_24px_#00000066]"
        >
          <Radix.Viewport className="p-1">
            {options.map((option) => (
              <Radix.Item
                key={option.value}
                value={option.value}
                className="flex cursor-pointer select-none items-center justify-between gap-3 rounded-md px-2.5 py-2 text-[15px] outline-none data-[highlighted]:bg-raise data-[state=checked]:font-semibold max-md:py-2.5"
              >
                <Radix.ItemText>{option.label}</Radix.ItemText>
                <Radix.ItemIndicator className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              </Radix.Item>
            ))}
          </Radix.Viewport>
        </Radix.Content>
      </Radix.Portal>
    </Radix.Root>
  );
}
