import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

interface NeonButtonProps extends HTMLMotionProps<"button"> {
    children: React.ReactNode;
    variant?: "primary" | "secondary" | "danger" | "ghost";
    isLoading?: boolean;
    className?: string;
}

export function NeonButton({
    children,
    variant = "primary",
    isLoading = false,
    className,
    ...props
}: NeonButtonProps) {
    const variants = {
        primary: "bg-primary/10 border-primary text-primary hover:bg-primary hover:text-black hover:shadow-[0_0_20px_rgba(0,243,255,0.4)]",
        secondary: "bg-secondary/10 border-secondary text-secondary hover:bg-secondary hover:text-black hover:shadow-[0_0_20px_rgba(0,255,157,0.4)]",
        danger: "bg-accent/10 border-accent text-accent hover:bg-accent hover:text-white hover:shadow-[0_0_20px_rgba(255,0,60,0.4)]",
        ghost: "border-transparent text-muted-foreground hover:text-white hover:bg-white/5",
    };

    return (
        <motion.button
            whileTap={{ scale: 0.98 }}
            className={cn(
                "relative px-6 py-2.5 rounded-lg font-orbitron font-medium text-sm tracking-wide transition-all duration-300 border backdrop-blur-sm flex items-center justify-center gap-2",
                variants[variant],
                isLoading && "opacity-70 cursor-not-allowed",
                className
            )}
            disabled={isLoading || props.disabled}
            {...props}
        >
            {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
            {children}
        </motion.button>
    );
}
