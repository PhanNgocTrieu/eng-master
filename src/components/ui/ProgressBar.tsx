"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface ProgressBarProps {
    value: number;
    max?: number;
    size?: "sm" | "md" | "lg";
    showLabel?: boolean;
    color?: "primary" | "secondary" | "success" | "warning";
    animated?: boolean;
    className?: string;
}

export function ProgressBar({
    value,
    max = 100,
    size = "md",
    showLabel = false,
    color = "primary",
    animated = true,
    className,
}: ProgressBarProps) {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

    const sizes = {
        sm: "h-1.5",
        md: "h-2.5",
        lg: "h-4",
    };

    const colors = {
        primary: "bg-primary-500",
        secondary: "bg-secondary-500",
        success: "bg-green-500",
        warning: "bg-yellow-500",
    };

    const bgColors = {
        primary: "bg-primary-100 dark:bg-primary-900/30",
        secondary: "bg-secondary-100 dark:bg-secondary-900/30",
        success: "bg-green-100 dark:bg-green-900/30",
        warning: "bg-yellow-100 dark:bg-yellow-900/30",
    };

    return (
        <div className={cn("w-full", className)}>
            {showLabel && (
                <div className="flex justify-between mb-1 text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Tiến độ</span>
                    <span className="font-medium">{Math.round(percentage)}%</span>
                </div>
            )}
            <div
                className={cn(
                    "w-full rounded-full overflow-hidden",
                    sizes[size],
                    bgColors[color]
                )}
            >
                {animated ? (
                    <motion.div
                        className={cn("h-full rounded-full", colors[color])}
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                ) : (
                    <div
                        className={cn("h-full rounded-full transition-all duration-300", colors[color])}
                        style={{ width: `${percentage}%` }}
                    />
                )}
            </div>
        </div>
    );
}
