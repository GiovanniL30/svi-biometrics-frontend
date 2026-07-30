import {
  Modal as GLIModal,
  ModalContent,
  ModalDescription,
  ModalHeader,
  ModalTitle,
  ModalTrigger,
} from "@glinui/ui";
import clsx from "clsx";
import type { ReactNode } from "react";
import AppButton from "./button";

interface ModalProps {
  open: boolean;
  onOpenChange: (value: boolean) => void;
  children: ReactNode;
  modalTitle?: string;
  modalDescription?: string;
  trigger?: ReactNode;
  onSubmit?: () => boolean | void | Promise<boolean | void>;
  onCancel?: () => boolean | void | Promise<boolean | void>;
  submitLabel?: string;
  cancelLabel?: string;
  hideFooter?: boolean;
  contentClassName?: string;
}

const GlassModal = ({
  open,
  onOpenChange,
  children,
  modalTitle,
  modalDescription,
  trigger,
  onSubmit,
  onCancel,
  submitLabel = "Submit",
  cancelLabel = "Cancel",
  hideFooter = false,
  contentClassName,
}: ModalProps) => {
  const handleSubmit = async () => {
    const result = await onSubmit?.();

    if (result !== false) {
      onOpenChange(false);
    }
  };

  const handleCancel = async () => {
    const result = await onCancel?.();

    if (result !== false) {
      onOpenChange(false);
    }
  };

  return (
    <GLIModal open={open} onOpenChange={onOpenChange}>
      {trigger && <ModalTrigger asChild>{trigger}</ModalTrigger>}

      <ModalContent variant="matte" size="lg" className={clsx(contentClassName)}>
        {!modalTitle && <ModalTitle className="sr-only">Identity verification</ModalTitle>}
        {(modalTitle || modalDescription) && (
          <ModalHeader>
            {modalTitle && <ModalTitle>{modalTitle}</ModalTitle>}
            {modalDescription && <ModalDescription>{modalDescription}</ModalDescription>}
          </ModalHeader>
        )}

        {children && <div className="py-2">{children}</div>}

        {!hideFooter && (
          <div className="flex justify-end gap-2">
            <AppButton
              variant={"ghost"}
              className="
                  bg-(--glass-1-surface)
                  border-t-(--glass-refraction-top)
                  border-white/10
                  dark:bg-white/6
                  text-white!
              "
              onClick={handleCancel}
            >
              {cancelLabel}
            </AppButton>

            <AppButton onClick={handleSubmit}>{submitLabel}</AppButton>
          </div>
        )}
      </ModalContent>
    </GLIModal>
  );
};

export default GlassModal;
