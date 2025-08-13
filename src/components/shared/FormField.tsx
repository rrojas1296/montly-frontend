import { cn } from "@/lib/utils";
import { ComponentProps } from "react";

interface Props extends ComponentProps<"input"> {
  label: string;
  Icon?: React.ReactNode;
  error?: string;
}
const FormField = ({
  id,
  type = "text",
  label,
  Icon,
  error,
  ...other
}: Props) => {
  return (
    <div className="flex flex-col gap-2">
      <label
        className={cn("text-sm font-semibold", error && "text-danger")}
        htmlFor={id}
      >
        {label}
      </label>
      <div
        className={cn(
          "border-border-1 border rounded-xl h-10 px-4 flex justify-between items-center",
          error && "border-danger ring-2 ring-danger/30",
        )}
      >
        <input
          id={id}
          type={type}
          className="text-sm h-full w-full placeholder:text-text-2 outline-none"
          {...other}
        />
        {Icon}
      </div>
      {error && <p className="text-danger text-sm"> {error}</p>}
    </div>
  );
};

export default FormField;
