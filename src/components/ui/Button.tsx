import * as React from "react";
import { cn } from "../../lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'icon';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants = {
      primary: 'bg-[#0F172A] text-white hover:bg-[#1E293B] shadow-sm',
      secondary: 'bg-[#F8FAFC] text-[#0F172A] hover:bg-slate-100',
      outline: 'border border-slate-200 bg-white hover:bg-[#F8FAFC] text-[#0F172A]',
      ghost: 'bg-transparent hover:bg-slate-100 text-[#64748B] hover:text-[#0F172A]',
    };

    const sizes = {
      sm: 'h-8 px-3 text-[14px]',
      md: 'h-10 px-4 py-2 text-[14px]',
      lg: 'h-12 px-8 text-[16px]',
      icon: 'h-10 w-10',
    };

    return (
      <button
        className={cn(
          'inline-flex items-center justify-center rounded-[8px] font-medium tracking-[0.01em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/30 disabled:pointer-events-none disabled:opacity-50',
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
