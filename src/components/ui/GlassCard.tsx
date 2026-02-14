import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLMotionProps<"div"> {
    children: React.ReactNode;
    className?: string;
    hoverEffect?: boolean;
}

export function GlassCard({ children, className, hoverEffect = false, ...props }: GlassCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={hoverEffect ? { scale: 1.01, boxShadow: "0 0 20px rgba(0, 243, 255, 0.15)" } : {}}
            className={cn(
                "glass rounded-xl p-6 border border-white/5 bg-white/5 relative overflow-hidden",
                hoverEffect && "cursor-pointer transition-all duration-300 hover:border-primary/50",
                className
            )}
            {...props}
        >
            {/* Subtle glow effect */}
            <div className="absolute -top-20 -left-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">{children}</div>
        </motion.div>
    );
}
