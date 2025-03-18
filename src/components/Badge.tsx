import React from "react"

interface BadgeProps extends React.ComponentPropsWithoutRef<"span"> { }

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ children, className, ...props }: BadgeProps, forwardedRef) => {
    return (
      <span
        ref={forwardedRef}
        className="z-10 block w-fit rounded-lg border border-astral-200/20 bg-astral-50/50 px-3 py-1.5 font-semibold uppercase leading-4 tracking-tighter sm:text-sm dark:border-astral-800/30 dark:bg-astral-900/20"
        {...props}
      >
        <span className="bg-linear-to-b from-astral-500 to-astral-600 bg-clip-text text-transparent dark:from-astral-200 dark:to-astral-400">
          {children}
        </span>
      </span>
    )
  },
)

Badge.displayName = "Badge"

export { Badge, type BadgeProps }
