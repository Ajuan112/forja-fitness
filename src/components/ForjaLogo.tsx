import React from 'react';

interface ForjaLogoProps {
  className?: string;
  showText?: boolean;
}

export const ForjaLogo: React.FC<ForjaLogoProps> = ({
  className = '',
  showText = true,
}) => {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="36" height="36" rx="10" fill="#23252B" />
        {/* Silhueta geométrica de bigorna + haltere em laranja vibrante */}
        <path
          d="M7 13H29L26.5 18.5H21.5L23 26H13L14.5 18.5H9.5L7 13Z"
          fill="#F97316"
        />
        <rect x="6" y="10" width="4" height="6" rx="1.5" fill="#FAFAFA" />
        <rect x="26" y="10" width="4" height="6" rx="1.5" fill="#FAFAFA" />
      </svg>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className="font-heading text-lg font-extrabold tracking-tight text-[#FAFAFA]">
            FORJA <span className="text-[#F97316]">FITNESS</span>
          </span>
        </div>
      )}
    </div>
  );
};
