"use client";

import * as React from "react";
import * as DialogPrimitive from "@ui-sdk/react/dialog";

import { cn } from "@/utils/cn";

const Dialog = DialogPrimitive.Dialog;
const DialogTrigger = DialogPrimitive.DialogTrigger;
const DialogClose = DialogPrimitive.DialogClose;

type WithClassName<T extends React.ElementType> = Omit<
  React.ComponentProps<T>,
  "className"
> & { className?: string };

function DialogContent({
  className,
  originRef,
  ref,
  ...props
}: WithClassName<typeof DialogPrimitive.DialogContent> & {
  originRef?: React.RefObject<HTMLElement | null>;
}) {
  const contentRef = React.useRef<HTMLDivElement | null>(null);

  const updateTransformOrigin = React.useCallback(() => {
    const contentNode = contentRef.current;
    const triggerNode = originRef?.current;

    if (!contentNode || !triggerNode) {
      return;
    }

    const contentRect = contentNode.getBoundingClientRect();
    const triggerRect = triggerNode.getBoundingClientRect();
    const x = Math.min(
      Math.max(triggerRect.left + triggerRect.width / 2 - contentRect.left, 0),
      contentRect.width,
    );
    const y = Math.min(
      Math.max(triggerRect.top + triggerRect.height / 2 - contentRect.top, 0),
      contentRect.height,
    );

    contentNode.style.transformOrigin = `${x}px ${y}px`;
  }, [originRef]);

  const setRefs = React.useCallback(
    (node: HTMLDivElement | null) => {
      contentRef.current = node;

      if (typeof ref === "function") {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }

      if (node) {
        window.requestAnimationFrame(updateTransformOrigin);
      }
    },
    [ref, updateTransformOrigin],
  );

  React.useLayoutEffect(() => {
    updateTransformOrigin();

    const rafId = window.requestAnimationFrame(updateTransformOrigin);
    window.addEventListener("resize", updateTransformOrigin);
    window.addEventListener("scroll", updateTransformOrigin, true);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updateTransformOrigin);
      window.removeEventListener("scroll", updateTransformOrigin, true);
    };
  }, [updateTransformOrigin]);

  return (
    <>
      <DialogPrimitive.DialogBackdrop className="fixed inset-0 bg-(--dialog-backdrop) backdrop-blur-[2px] data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:fill-mode-forwards duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]" />
      <DialogPrimitive.DialogContent
        ref={setRefs}
        className={cn(
          "fixed top-[50%] left-[50%] grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border bg-background p-6 text-foreground shadow-lg outline-none data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-closed:fill-mode-forwards duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] sm:max-w-lg",
          className,
        )}
        {...props}
      />
    </>
  );
}

function DialogTitle({
  className,
  ...props
}: WithClassName<typeof DialogPrimitive.DialogTitle>) {
  return (
    <DialogPrimitive.DialogTitle
      className={cn("text-lg leading-none font-semibold", className)}
      {...props}
    />
  );
}

function DialogDescription({
  className,
  ...props
}: WithClassName<typeof DialogPrimitive.DialogDescription>) {
  return (
    <DialogPrimitive.DialogDescription
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
};
