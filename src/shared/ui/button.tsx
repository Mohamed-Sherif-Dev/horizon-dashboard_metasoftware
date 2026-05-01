import { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

type Variant = "primary" | "secondary";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

export const Button = ({ variant = "primary", className, ...props }: Props) => {
  return (
    <button
      className={clsx(
        "px-6 py-3 rounded-2xl transition text-sm sm:text-base",
        {
          "bg-[#6a47f5] hover:bg-brand-600 text-white shadow-card":
            variant === "primary",
          "border border-gray-200 text-gray-700 hover:bg-gray-100":
            variant === "secondary",
        },
        className,
      )}
      {...props}
    />
  );
};
