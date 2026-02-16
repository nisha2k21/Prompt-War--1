import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { motion, HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger';
}

// Using motion.button for animations
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    'relative px-6 py-3 font-bold text-white uppercase tracking-wider transition-all duration-300',
                    'border-2 border-transparent hover:border-white/50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black',
                    'disabled:opacity-50 disabled:cursor-not-allowed',
                    {
                        'bg-gradient-to-r from-red-600 to-red-800 shadow-[0_0_20px_rgba(220,38,38,0.5)] hover:shadow-[0_0_30px_rgba(220,38,38,0.7)]': variant === 'danger',
                        'bg-gradient-to-r from-cyan-600 to-blue-800 shadow-[0_0_20px_rgba(8,145,178,0.5)] hover:shadow-[0_0_30px_rgba(8,145,178,0.7)]': variant === 'primary',
                        'bg-zinc-800 hover:bg-zinc-700': variant === 'secondary',
                    },
                    className
                )}
                {...props}
            >
                <span className="relative z-10 drop-shadow-md">{props.children}</span>
                {/* Hollywood Glare Effect */}
                <div className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity duration-300" />
            </button>
        );
    }
);

Button.displayName = 'Button';
