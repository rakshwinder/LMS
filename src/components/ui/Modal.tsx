"use client";

"use client";

import { useEffect, useId } from "react";
import { X } from "lucide-react";
import { Text } from "./Text";
import { useAppCopy } from "@/content/useAppCopy";

interface ModalProps {
  isOpen: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  panelClassName?: string;
  bodyClassName?: string;
  closeOnBackdrop?: boolean;
  closeOnEscape?: boolean;
}

export function Modal({
  isOpen,
  title,
  onClose,
  children,
  panelClassName = "",
  bodyClassName = "",
  closeOnBackdrop = true,
  closeOnEscape = true,
}: ModalProps) {
  const titleId = useId();
  const {common} = useAppCopy();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !closeOnEscape) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeOnEscape, isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/60 backdrop-blur-[2px] p-4 sm:p-8"
      onClick={() => {
        if (closeOnBackdrop) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`w-full max-w-3xl rounded-[1.75rem] bg-card shadow-[0_30px_90px_rgba(0,0,0,0.32)] ${panelClassName}`.trim()}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-5 pt-5 sm:px-8 sm:pt-8">
          <Text as="h2" id={titleId} size="2xl" weight="bold">
            {title}
          </Text>
          <button
            type="button"
            onClick={onClose}
            aria-label={`${common.close} ${title}`}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-primary dark:bg-primary text-danger dark:text-danger/80 transition-colors hover:bg-primary dark:hover:bg-primary cursor-pointer"
          >
            <X className="h-5 w-5" strokeWidth={3} />
          </button>
        </div>

        <div className={`px-5 pb-5 sm:px-8 sm:pb-8 ${bodyClassName}`.trim()}>
          {children}
        </div>
      </div>
    </div>
  );
}
