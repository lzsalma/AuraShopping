import { cn } from "./ui/cn";

const Container = ({ children, className }) => {
  return (
    <div className={cn("max-w-screen-2xl mx-auto px-6 md:px-10 py-10", className)}>
      {children}
    </div>
  );
};

export default Container;
