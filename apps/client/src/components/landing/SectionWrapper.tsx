import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export default function SectionWrapper({ children, className, id }: SectionWrapperProps) {
  return (
    <section id={id} className={cn("py-20 md:py-32 px-4 relative overflow-hidden", className)}>
      <div className="container mx-auto max-w-6xl relative z-10">
        {children}
      </div>
    </section>
  );
}
