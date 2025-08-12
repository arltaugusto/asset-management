import clsx from "clsx";

interface Props extends React.ComponentProps<"input"> {
  value?: string;
  placeholder?: string;
  className?: string;
}

const Input = ({ placeholder, value, className, ...rest }: Props) => {
  return (
    <input
      className={clsx(
        "rounded border px-2 text-black hover:border-blue-700 transition-colors border-blue-500",
        className,
      )}
      placeholder={placeholder}
      value={value}
      {...rest}
    />
  );
};

export { Input };
