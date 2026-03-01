import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline';
    fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
    children,
    variant = 'primary',
    fullWidth = false,
    className = '',
    ...props
}) => {
    const baseStyles = 'px-6 py-3 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-95';

    const variants = {
        primary: 'bg-primary text-white hover:bg-primary-hover shadow-lg hover:shadow-primary/30',
        secondary: 'bg-card text-foreground hover:bg-slate-100 dark:hover:bg-slate-800 border border-border shadow-sm',
        outline: 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white',
    };

    const widthStyle = fullWidth ? 'w-full' : '';

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${widthStyle} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, className = '', ...props }) => {
    return (
        <div className={`space-y-1.5 ${className}`}>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">
                {label}
            </label>
            <input
                className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border ${error ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 dark:border-slate-700 focus:ring-primary/20'
                    } focus:ring-4 focus:outline-none transition-all duration-200 text-foreground`}
                {...props}
            />
            {error && <p className="text-xs text-red-500 mt-1 ml-1">{error}</p>}
        </div>
    );
};
