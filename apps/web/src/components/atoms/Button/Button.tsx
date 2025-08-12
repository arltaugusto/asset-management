import clsx from "clsx";
import React from "react";
import { cva, VariantProps } from "class-variance-authority";

type ButtonVariantProps = VariantProps<typeof buttonStyles>;
const buttonStyles = cva(
  "rounded py-2 px-3 transition-colors hover:cursor-pointer font-semibold",
  {
    variants: {
      color: {
        blue: "text-blue-500 bg-blue-600 hover:bg-blue-900",
        orange: "text-orange-500 border-orange-500",
        red: "text-red-500 border-red-500 hover:bg-red-100",
      },
      variant: {
        primary: "bg-blue-600 border-blue-600 text-white",
        secondary: "bg-transparent border border-blue-500 text-blue-500",
      },
    },
    defaultVariants: {
      variant: "primary",
      color: "blue",
    },
  },
);
interface Props extends React.ComponentProps<"button"> {
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
}

const Button = ({
  variant,
  color,
  children,
  className,
  onClick,
}: React.PropsWithChildren<Props & ButtonVariantProps>) => {
  return (
    <button
      className={clsx(buttonStyles({ variant, color }), "text-re", className)}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export { Button };
