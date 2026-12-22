"use client"

import * as React from "react"
import { ChevronDownIcon } from "lucide-react"
import * as AccordionPrimitive from "@ui-sdk/react/accordion"

import { cn } from "@/utils/cn"

const Accordion = AccordionPrimitive.Accordion

type WithClassName<T extends React.ElementType> = Omit<
  React.ComponentProps<T>,
  "className"
> & { className?: string }

function AccordionItem({
  className,
  ...props
}: WithClassName<typeof AccordionPrimitive.AccordionItem>) {
  return (
    <AccordionPrimitive.AccordionItem
      className={cn("border-b last:border-b-0", className)}
      {...props}
    />
  )
}

function AccordionTrigger({
  className,
  children,
  ...props
}: Omit<
  WithClassName<typeof AccordionPrimitive.AccordionTrigger>,
  "children"
> & { children?: React.ReactNode }) {
  return (
    <AccordionPrimitive.AccordionHeader className="flex">
      <AccordionPrimitive.AccordionTrigger
        className={cn(
          "focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&[data-open]>svg]:rotate-180",
          className
        )}
        {...props}
      >
        {children}
        <ChevronDownIcon className="text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200" />
      </AccordionPrimitive.AccordionTrigger>
    </AccordionPrimitive.AccordionHeader>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: Omit<
  WithClassName<typeof AccordionPrimitive.AccordionPanel>,
  "children"
> & { children?: React.ReactNode }) {
  return (
    <AccordionPrimitive.AccordionPanel
      className="h-(--accordion-panel-height) overflow-hidden text-sm transition-[height] duration-200 ease-out data-starting-style:h-0 data-ending-style:h-0"
      {...props}
    >
      <div className={cn("pt-0 pb-4", className)}>{children}</div>
    </AccordionPrimitive.AccordionPanel>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
