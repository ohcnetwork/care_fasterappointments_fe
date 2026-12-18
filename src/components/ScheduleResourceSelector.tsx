import { ArrowBigUp } from "lucide-react";
import { type ComponentType, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";

import { ShortcutBadge } from "./ui";

interface ResourceState {
  resource_type: string;
  resource: unknown | null;
}

interface Props {
  facilityId: string;
  selectedResource: ResourceState;
  setSelectedResource: (resource: ResourceState) => void;
  // Injected by the host's override registry.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  __base?: ComponentType<any>;
}

const storageKey = (facilityId: string, type: string) =>
  `care_fasterappointments_last_resource:${facilityId}:${type}`;

function readStored(facilityId: string, type: string): unknown | null {
  try {
    return JSON.parse(
      localStorage.getItem(storageKey(facilityId, type)) ?? "null",
    );
  } catch {
    return null;
  }
}

// The Confirm Appointment button lives in the host, so a badge is mounted into it from outside.
function useConfirmButtonBadgeHost(label: string) {
  const [host, setHost] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const slot = document.createElement("span");
    slot.className = "contents";

    const attach = () => {
      const button = Array.from(
        document.querySelectorAll<HTMLButtonElement>("button"),
      ).find((b) => b.textContent?.trim().startsWith(label));
      if (button && slot.parentElement !== button) button.appendChild(slot);
    };

    setHost(slot);
    attach();
    const observer = new MutationObserver(attach);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      slot.remove();
    };
  }, [label]);

  return host;
}

export default function ScheduleResourceSelector({
  __base: Base,
  ...props
}: Props) {
  const { t } = useTranslation();
  const badgeHost = useConfirmButtonBadgeHost(t("confirm_appointment"));
  const { facilityId, selectedResource, setSelectedResource } = props;
  const type = selectedResource.resource_type;
  const restoredFor = useRef<string | null>(null);

  // Restore once per resource type so the user can still clear the selection.
  useEffect(() => {
    if (restoredFor.current === type) return;
    restoredFor.current = type;
    if (selectedResource.resource) return;

    const stored = readStored(facilityId, type);
    if (stored) setSelectedResource({ resource: stored, resource_type: type });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type]);

  useEffect(() => {
    if (selectedResource.resource) {
      localStorage.setItem(
        storageKey(facilityId, type),
        JSON.stringify(selectedResource.resource),
      );
    }
  }, [facilityId, type, selectedResource.resource]);

  return (
    <>
      {Base ? <Base {...props} /> : null}
      {badgeHost &&
        createPortal(
          <ShortcutBadge
            actionId="submit-action"
            label={
              <>
                <ArrowBigUp /> + ENTER
              </>
            }
          />,
          badgeHost,
        )}
    </>
  );
}
