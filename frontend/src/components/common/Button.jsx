import React from 'react';
import { Link } from 'react-router-dom';

export const Button = ({
 children,
 to,
 onClick,
 variant = 'primary', // 'primary', 'secondary', 'outline', 'gold', 'white', 'glass'
 size = 'md', // 'sm', 'md', 'lg'
 className = '',
 icon: Icon,
 iconPosition = 'right',
 type = 'button',
 disabled = false,
 ...props
}) => {
 const baseStyles = 'inline-flex items-center justify-center font-semibold transition-all duration-300 rounded-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#22C55E] disabled:opacity-50 disabled:cursor-not-allowed';
 
 const sizeStyles = {
 sm: 'px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm gap-1.5',
 md: 'px-4 py-2 sm:px-6 sm:py-3 text-xs sm:text-base gap-1.5 sm:gap-2 shadow-md hover:shadow-lg',
 lg: 'px-4 py-2 sm:px-8 sm:py-3.5 text-xs sm:text-lg gap-1.5 sm:gap-2.5 shadow-lg hover:shadow-xl'
 };

 const variantStyles = {
 primary: 'bg-[#166534] hover:bg-[#0f4d22] text-white hover:scale-[1.02]',
 secondary: 'bg-slate-900 hover:bg-[#166534] text-white hover:scale-[1.02]',
 gold: 'bg-linear-to-r from-lime-400 to-green-500 hover:from-[#166534] hover:to-[#166534] text-slate-950 hover:text-white font-bold hover:scale-[1.02]',
 outline: 'bg-white border-2 border-[#166534] text-[#166534] hover:bg-[#166534] hover:text-white hover:scale-[1.02]',
 white: 'bg-white text-slate-900 hover:bg-[#166534] hover:text-white hover:border-[#166534] hover:scale-[1.02] shadow-md border border-slate-200',
 glass: 'bg-white/15 backdrop-blur-md border border-white/35 text-white hover:bg-[#166534]/90 hover:border-[#166534] hover:scale-[1.02] shadow-md'
 };

 const combinedClasses = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

 const content = (
 <>
 {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />}
 <span>{children}</span>
 {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />}
 </>
 );

 if (to) {
 return (
 <Link to={to} className={combinedClasses} {...props}>
 {content}
 </Link>
 );
 }

 return (
 <button type={type} onClick={onClick} disabled={disabled} className={combinedClasses} {...props}>
 {content}
 </button>
 );
};

export default Button;
