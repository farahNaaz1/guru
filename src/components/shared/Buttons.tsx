import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  target?: string;
  rel?: string;
  children: React.ReactNode;
  className?: string;
}

export const PrimaryButton: React.FC<ButtonProps> = ({
  href,
  target,
  rel,
  children,
  className = '',
  ...props
}) => {
  const baseClasses = `
    inline-flex items-center justify-center rounded-full bg-[#702D36] text-[#FAF8F3]
    uppercase tracking-widest font-medium px-7 py-3 md:px-9 md:py-3.5 text-xs md:text-sm
    transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0
    hover:outline hover:outline-2 hover:outline-[#B59A69] hover:outline-offset-[-4px]
    shadow-sm hover:shadow-md cursor-pointer select-none
    ${className}
  `.trim();

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={baseClasses}>
        {children}
      </a>
    );
  }

  return (
    <button className={baseClasses} {...props}>
      {children}
    </button>
  );
};

export const GhostButton: React.FC<ButtonProps> = ({
  href,
  target,
  rel,
  children,
  className = '',
  ...props
}) => {
  const baseClasses = `
    inline-flex items-center justify-center rounded-full border border-[#242321] text-[#242321]
    uppercase tracking-widest font-medium px-7 py-3 md:px-9 md:py-3.5 text-xs md:text-sm
    transition-all duration-300 ease-out hover:bg-[#242321]/5 hover:-translate-y-0.5 active:translate-y-0
    cursor-pointer select-none
    ${className}
  `.trim();

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={baseClasses}>
        {children}
      </a>
    );
  }

  return (
    <button className={baseClasses} {...props}>
      {children}
    </button>
  );
};
