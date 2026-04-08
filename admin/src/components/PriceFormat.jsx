import { cn } from "./ui/cn";

const PriceFormat = ({ amount, className }) => {
  const formattedAmount = new Number(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return <span className={cn(className)}>{formattedAmount} DH</span>;
};

export default PriceFormat;
