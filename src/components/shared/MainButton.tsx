import { ComponentProps } from "react";
import { cva, VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const variants = cva(
  "rounded-xl text-sm cursor-pointer h-10 w-full outline-none flex items-center justify-center gap-3 transition-colors",
  {
    variants: {
      variant: {
        outlined: "border border-border-1 bg-transparent hover:bg-bg-2",
        filled: "bg-primary text-white hover:bg-primary/90",
      },
    },
  },
);

type Props = ComponentProps<"button"> & VariantProps<typeof variants>;

const MainButton = ({
  children,
  variant = "filled",
  type = "button",
  className,
  ...other
}: Props) => {
  return (
    <button
      className={cn(variants({ variant, className }))}
      type={type}
      {...other}
    >
      {children}
    </button>
  );
};

export default MainButton;
