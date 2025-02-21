// Tremor Raw Input [v1.0.0]

import { RiSearchLine } from "@remixicon/react"
import * as React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cx, hasErrorInput } from "@/lib/utils"

const inputStyles = tv({
    base: [
        // base
        "relative block w-full appearance-none rounded-md px-5 py-3 sm:text-sm overflow-hidden",
        // border color (border only used in dark mode for better aesthetics in filterbar)
        "rounded-3xl border-1 border-gray-300",
        // text color
        "text-gray-900 dark:text-gray-50",
        // placeholder color
        "placeholder-gray-400 dark:placeholder-gray-500",
        // background color
        "bg-transparent",
        // disabled
        "disabled:border-gray-300 disabled:bg-gray-100 disabled:text-gray-400",
        "disabled:dark:border-gray-700 disabled:dark:bg-gray-800 disabled:dark:text-gray-500",
        // hover
        "hover:border-indigo-500/50",
        // focus
        "focus:border-1 focus:border-indigo-500 focus:shadow-xs focus:shadow-indigo-500/50",
        //outline
        "outline outline-0 outline-indigo-500",
        // invalid (optional)
        // "aria-[invalid=true]:dark:ring-red-400/20 aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-red-200 aria-[invalid=true]:border-red-500 invalid:ring-2 invalid:ring-red-200 invalid:border-red-500"
        // remove search cancel button (optional)
        "[&::--webkit-search-cancel-button]:hidden [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden",
    ],
    variants: {
        hasError: {
            true: hasErrorInput,
        },
        // number input
        enableStepper: {
            true: "[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
        },
    },
})

interface InputProps
    extends React.InputHTMLAttributes<HTMLInputElement>,
    VariantProps<typeof inputStyles> {
    inputClassName?: string
}

const Searchbar = React.forwardRef<HTMLInputElement, InputProps>(
    (
        {
            className,
            inputClassName,
            hasError,
            enableStepper,
            type = "search",
            ...props
        }: InputProps,
        forwardedRef,
    ) => {
        return (
            <div className={cx("relative w-full", className)}>
                <input
                    ref={forwardedRef}
                    type={type}
                    className={cx(
                        inputStyles({ hasError, enableStepper }),
                        "pl-16",
                        inputClassName,
                    )}
                    {...props}
                />
                <div
                    className={cx(
                        // base
                        "pointer-events-none absolute bottom-0 left-5 flex h-full items-center justify-center",
                        // text color
                        "text-gray-400 dark:text-gray-600",
                    )}
                >
                    <RiSearchLine
                        className="size-[1.125rem] shrink-0 fill-gray-600"
                        aria-hidden="true"
                    />
                </div>
            </div>
        )
    },
)

Searchbar.displayName = "Searchbar"

export { Searchbar }
