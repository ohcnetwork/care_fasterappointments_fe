// Class strings and markup copied from care_fe so the host's stylesheet styles them.

import type { ReactNode } from "react";

const BUTTON_BASE =
  "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md not-in-data-[slot=button-group]:rounded-squircle-lg border border-transparent bg-clip-padding text-sm font-semibold tracking-wide outline-0 select-none shrink-0 transition touch-action-manipulation [-webkit-tap-highlight-color:transparent] group/button [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-invalid:outline-2 aria-invalid:outline-offset-2 aria-invalid:outline-destructive";

const BUTTON_SIZE_DEFAULT =
  "h-(--button-height) px-(--button-padding-x) [--button-height:--spacing(12)] [--button-padding-x:--spacing(4.5)] md:[--button-height:--spacing(10)] md:[--button-padding-x:--spacing(3.5)] has-data-[icon=inline-start]:pl-3 has-data-[icon=inline-end]:pr-3 in-data-[slot=button-group]:rounded-[min(var(--radius-md),10px)]";

const BUTTON_SIZE_ICON =
  "h-(--button-size) w-(--button-size) [--button-size:--spacing(12)] md:[--button-size:--spacing(10)]";

export const BUTTON_PRIMARY = `${BUTTON_BASE} ${BUTTON_SIZE_DEFAULT} text-shadow-xs text-shadow-primary-950/75 dark:text-shadow-primary-200/50 border-primary-950/90 dark:border-primary-900 bg-primary text-primary-foreground shadow-md shadow-primary/50 dark:shadow-background hover:bg-primary/90 not-disabled:inset-shadow-2xs not-disabled:inset-shadow-primary-200/30 dark:not-disabled:inset-shadow-2xs dark:not-disabled:inset-shadow-primary-200/80 [:active,[data-pressed]]:bg-primary/80 [:active,[data-pressed]]:inset-shadow-sm [:active,[data-pressed]]:inset-shadow-primary-800 dark:[:active,[data-pressed]]:inset-shadow-sm dark:[:active,[data-pressed]]:inset-shadow-primary-800 [:disabled,:active,[data-pressed]]:shadow-none`;

export const BUTTON_OUTLINE = `${BUTTON_BASE} ${BUTTON_SIZE_DEFAULT} border-border border-stronger-border bg-muted-background shadow-md hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground [:active,[data-pressed]]:bg-muted/80 [:active,[data-pressed]]:inset-shadow-sm [:active,[data-pressed]]:inset-shadow-neutral-400/50 dark:[:active,[data-pressed]]:inset-shadow-neutral-950/80 [:disabled,:active,[data-pressed]]:shadow-none dark:border-input dark:bg-input/30 dark:hover:bg-input/50`;

export const BUTTON_GHOST_ICON = `${BUTTON_BASE} ${BUTTON_SIZE_ICON} hover:bg-muted-background hover:text-foreground aria-expanded:bg-muted [:active,[data-pressed]]:bg-muted dark:hover:bg-muted [:active,[data-pressed]]:bg-muted/90 [:active,[data-pressed]]:inset-shadow-sm [:active,[data-pressed]]:inset-shadow-neutral-400/40 dark:[:active,[data-pressed]]:inset-shadow-neutral-950/80`;

const KBD_BASE =
  "border border-b-2 h-5 w-fit min-w-5 gap-1 rounded-sm px-1 font-sans text-xs font-medium [&_svg:not([class*='size-'])]:size-3 pointer-events-none inline-flex items-center justify-center select-none";

const KBD_VARIANTS = {
  default:
    "bg-muted bg-radial-[at_50%_75%] from-muted-background via-soft-background to-strong-background to-90% border-strong-border text-soft-foreground dark:text-muted-foreground",
  primary:
    "bg-primary bg-radial-[at_50%_75%] from-green-500/40 via-green-500/20 to-green-500/10 to-90% border-primary-950/60 dark:border-primary-700 text-primary-foreground",
} as const;

// The host's global shortcut handler clicks the button containing the badge with the matching id.
export function ShortcutBadge({
  actionId,
  label,
  variant = "default",
}: {
  actionId: string;
  label: ReactNode;
  // "primary" inside a primary button.
  variant?: keyof typeof KBD_VARIANTS;
}) {
  return (
    <kbd
      data-slot="kbd"
      data-variant={variant}
      data-shortcut-id={actionId}
      className={`${KBD_BASE} ${KBD_VARIANTS[variant]}`}
    >
      {label}
    </kbd>
  );
}
