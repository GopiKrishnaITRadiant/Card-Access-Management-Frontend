import type { ReactNode } from "react";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";

type ConfirmSeverity =
  | "primary"
  | "secondary"
  | "success"
  | "info"
  | "warning"
  | "danger"
  | "help"
  | "contrast";

type CustomDialogProps = {
  visible: boolean;
  title: string;
  description: ReactNode;
  onHide: () => void;
  onCancel?: () => void;
  onConfirm?: () => void;
  showCancelButton?: boolean;
  showConfirmButton?: boolean;
  cancelLabel?: string;
  confirmLabel?: string;
  confirmSeverity?: ConfirmSeverity;
  loading?: boolean;
  confirmDisabled?: boolean;
};

export default function CustomDialog({
  visible,
  title,
  description,
  onHide,
  onCancel,
  onConfirm,
  showCancelButton = true,
  showConfirmButton = true,
  cancelLabel = "Cancel",
  confirmLabel = "Confirm",
  confirmSeverity = "primary",
  loading = false,
  confirmDisabled = false,
}: CustomDialogProps) {
  const footer = (
    <div className="flex justify-end gap-2">
      {showCancelButton && (
        <Button
          type="button"
          label={cancelLabel}
          severity="secondary"
          outlined
          disabled={loading}
          onClick={onCancel ?? onHide}
        />
      )}

      {showConfirmButton && (
        <Button
          type="button"
          label={loading ? "Please wait..." : confirmLabel}
          severity={confirmSeverity === "primary" ? undefined : confirmSeverity}
          loading={loading}
          disabled={confirmDisabled}
          onClick={onConfirm}
        />
      )}
    </div>
  );

  return (
    <Dialog
      header={title}
      visible={visible}
      onHide={onHide}
      footer={footer}
      modal
      draggable={false}
      resizable={false}
      className="w-[calc(100vw-2rem)] max-w-md"
      breakpoints={{ "640px": "calc(100vw - 2rem)" }}
    >
      <p className="m-0 leading-relaxed text-muted-foreground">
        {description}
      </p>
    </Dialog>
  );
}