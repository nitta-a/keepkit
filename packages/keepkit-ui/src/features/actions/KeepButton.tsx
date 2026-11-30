"use client";

import {
  KeepButton as CoreKeepButton,
  type KeepButtonProps as CoreKeepButtonProps,
  useKeepStore,
} from "@keepkit/core/react";
import { type MouseEvent, type Ref, useState } from "react";
import { renderKeepIcon } from "../../foundation/icon";
import type { KeepButtonIcons, KeepButtonLabels } from "../../foundation/shared";
import { UndoUnavailableError } from "../../foundation/shared";
import { useUiLabelVisibility } from "../../foundation/ui-context";
import { useKeepButton } from "./hooks/useKeepButton";

export type { KeepButtonIcon, KeepButtonIconProps, KeepButtonIcons, KeepButtonLabels } from "../../foundation/shared";

export type KeepButtonProps<TMeta = Record<string, unknown>> = CoreKeepButtonProps<TMeta> & {
  undoable?: never;
  ref?: Ref<HTMLElement> | { readonly current: unknown };
  labels?: KeepButtonLabels;
  icons?: KeepButtonIcons;
  iconOnly?: boolean;
  showLabel?: boolean;
  iconClassName?: string;
};

/** A style-free save toggle with localized labels and the core button's ARIA/asChild behavior. */
export function KeepButton<TMeta = Record<string, unknown>>({
  labels,
  icons,
  iconOnly = false,
  showLabel = true,
  iconClassName,
  onClick,
  onToggleError,
  onToggleSuccess,
  ...props
}: KeepButtonProps<TMeta>) {
  const [failedItem, setFailedItem] = useState<string | null>(null);
  const { store } = useKeepStore<TMeta>();
  const view = useKeepButton<TMeta>({ item: props.item, labels, icons }, failedItem === props.item.id);
  const showSaveLabel = useUiLabelVisibility("save");
  const showSavedLabel = useUiLabelVisibility("saved");
  const showLoadingLabel = useUiLabelVisibility("loading");
  const showErrorLabel = useUiLabelVisibility("error");
  const emitToggleFeedback = () => {
    const snapshot = store.getSnapshot();
    const savedItem = snapshot.items.find((item) => item.id === props.item.id);
    if (!view.buttonState.isSaved && savedItem) {
      view.emitFeedback({ type: "item-saved", item: savedItem, message: view.labels.savedMessage });
      return;
    }
    if (!view.buttonState.isSaved || savedItem || !view.buttonState.item) return;
    const removedItem = view.buttonState.item;
    const currentUndo = snapshot.undo;
    const undoState = currentUndo?.ids.includes(removedItem.id) ? currentUndo : undefined;
    view.emitFeedback({
      type: "item-removed",
      item: removedItem,
      message: view.labels.removedMessage,
      undoLabel: view.labels.undo,
      undo: async () => {
        if (
          !undoState?.canUndo ||
          store.getSnapshot().undo !== undoState ||
          (undoState.expiresAt ?? 0) <= Date.now() ||
          store.getSnapshot().items.some((item) => item.id === removedItem.id)
        ) {
          throw new UndoUnavailableError(view.labels.error);
        }
        await view.buttonState.undo();
        view.emitFeedback({
          type: "item-restored",
          item: removedItem,
          items: [removedItem],
          message: view.labels.restoredMessage,
        });
      },
    });
  };
  const icon = props.children === undefined && !props.asChild ? renderKeepIcon(view.icon, iconClassName) : null;
  const visible = showLabel && !iconOnly;
  const savedLabel = visible && showSavedLabel ? (labels?.saved ?? props.savedLabel ?? view.labels.saved) : null;
  const unsavedLabel = visible && showSaveLabel ? (labels?.unsaved ?? props.unsavedLabel ?? view.labels.save) : null;
  const meta = props.item.meta;
  const title =
    typeof meta === "object" && meta !== null && "title" in meta && typeof meta.title === "string"
      ? meta.title.trim()
      : "";
  const accessibleLabel = (label: string) => (title ? `${label}: ${title}` : label);
  const sharedProps = {
    ...props,
    undoable: true,
    onClick: (event: MouseEvent<HTMLElement>) => {
      onClick?.(event as MouseEvent<HTMLButtonElement> & MouseEvent<HTMLElement>);
      if (!event.defaultPrevented) {
        setFailedItem(null);
      }
    },
    onToggleError: (error: unknown) => {
      setFailedItem(props.item.id);
      onToggleError?.(error);
    },
    onToggleSuccess: () => {
      emitToggleFeedback();
      onToggleSuccess?.();
    },
    "data-keepkit": "button",
    "data-keep-action": "toggle-save",
    "data-has-custom-icon": icon ? "true" : undefined,
    "data-icon-only": iconOnly ? "true" : undefined,
    "aria-busy": props["aria-busy"] ?? (view.buttonState.isLoading || view.buttonState.isMutating),
    savedLabel,
    unsavedLabel,
    savedAriaLabel:
      labels?.savedAriaLabel ??
      props.savedAriaLabel ??
      (props.children === undefined && !props.asChild ? accessibleLabel(view.labels.save) : undefined),
    unsavedAriaLabel:
      labels?.unsavedAriaLabel ??
      props.unsavedAriaLabel ??
      (props.children === undefined && !props.asChild ? accessibleLabel(view.labels.save) : undefined),
  };
  if (props.children !== undefined || props.asChild || !view.customStateLabel) {
    return <CoreKeepButton<TMeta> {...sharedProps} />;
  }
  const stateLabels = {
    error: visible && showErrorLabel ? (labels?.error ?? view.labels.error) : null,
    loading: visible && showLoadingLabel ? (labels?.loading ?? view.labels.loading) : null,
    saved: savedLabel,
    save: unsavedLabel,
  };
  return (
    <CoreKeepButton<TMeta> {...sharedProps} asChild={false}>
      {icon}
      {stateLabels[view.slot]}
    </CoreKeepButton>
  );
}
