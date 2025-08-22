import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface AnimatedIconProps {
  icon: LucideIcon;
  className?: string;
  size?: number;
  hoverEffect?: "bounce" | "scale" | "rotate" | "float";
}

export function AnimatedIcon({ 
  icon: Icon, 
  className, 
  size = 24, 
  hoverEffect = "scale" 
}: AnimatedIconProps) {
  const getHoverClass = () => {
    switch (hoverEffect) {
      case "bounce":
        return "hover:animate-bounce";
      case "scale":
        return "hover:scale-110 transform transition-transform duration-300";
      case "rotate":
        return "hover:rotate-12 transform transition-transform duration-300";
      case "float":
        return "animate-float";
      default:
        return "hover:scale-110 transform transition-transform duration-300";
    }
  };

  return (
    <Icon 
      size={size} 
      className={cn(
        "text-primary icon-hover transition-all duration-300",
        getHoverClass(),
        className
      )} 
    />
  );
}
