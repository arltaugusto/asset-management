import clsx from "clsx";

interface Props extends React.ComponentProps<"label"> {
  text: string;
  className?: string;
}

const Label = ({ text, className }: Props) => {
  return (
    <label className={clsx("font-semibold text-black", className)}>
      {text}
    </label>
  );
};

export { Label };
