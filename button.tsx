import * as React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'default' | 'outline';
};

export function Button({ className = '', variant = 'default', type = 'button', ...props }: ButtonProps) {
  const base =
    'inline-flex items-center justify-center border text-sm font-medium transition focus:outline-none disabled:cursor-not-allowed disabled:opacity-60';
  const styles =
    variant === 'outline'
      ? 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
      : 'border-transparent bg-slate-900 text-white hover:bg-slate-800';

  return <button type={type} className={`${base} ${styles} ${className}`} {...props} />;
}
