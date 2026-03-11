import React from 'react';
import clsx from 'clsx';
import svgPaths from '../../../imports/svg-vdrao5ma7n';

interface LogoProps {
  className?: string;
  variant?: 'default' | 'white';
}

export const Logo = ({ className = "h-12 w-auto", variant = 'default' }: LogoProps) => {
  const navyColor = variant === 'white' ? '#FFFFFF' : '#09082F';
  const redColor = variant === 'white' ? '#FFFFFF' : '#D3000D';

  return (
    <svg 
      className={clsx("block", className)} 
      viewBox="0 0 240 48" 
      fill="none" 
      preserveAspectRatio="xMinYMid meet"
      aria-label="Nova News Logo" 
      role="img"
    >
      <svg x="13.03%" y="19.04%" width="12.11%" height="64.24%" viewBox="0 0 29.0606 30.8384">
        <path d={svgPaths.p25835500} fill={navyColor} />
      </svg>
      <svg x="25.55%" y="19.94%" width="12.11%" height="62.44%" viewBox="0 0 29.0625 29.9681">
        <path d={svgPaths.p7199471} fill={navyColor} />
      </svg>
      <svg x="36.54%" y="19.94%" width="12.05%" height="62.44%" viewBox="0 0 28.9237 29.9681">
        <path d={svgPaths.p192a2f80} fill={navyColor} />
      </svg>
      <svg x="50.34%" y="18.33%" width="10.04%" height="64.70%" viewBox="0 0 24.0956 31.0578">
        <g>
          <path d={svgPaths.p93c9c00} fill={redColor} />
          <path d={svgPaths.p3809ca80} fill={redColor} />
        </g>
      </svg>
      <svg x="63.85%" y="18.33%" width="8.34%" height="64.71%" viewBox="0 0 20.0212 31.0597">
        <g>
          <path d={svgPaths.p101bc100} fill={redColor} />
          <path d={svgPaths.p3ece6280} fill={redColor} />
        </g>
      </svg>
      <svg x="73.19%" y="18.33%" width="16.19%" height="64.70%" viewBox="0 0 38.8613 31.0597">
        <g>
          <path d={svgPaths.pba5b480} fill={redColor} />
          <path d={svgPaths.p19a8a2f0} fill={redColor} />
        </g>
      </svg>
      <svg x="90.34%" y="17.43%" width="9.13%" height="66.33%" viewBox="0 0 21.93 31.84">
        <g>
          <path d={svgPaths.pfb100} fill={redColor} />
          <path d={svgPaths.p343d7100} fill={redColor} />
        </g>
      </svg>
      <svg x="0.79%" y="2.71%" width="1.93%" height="9.67%" viewBox="0 0 4.63001 4.63953">
        <path d={svgPaths.p1aaa8580} fill={redColor} />
      </svg>
      <svg x="9.5%" y="86.6%" width="1.93%" height="9.67%" viewBox="0 0 4.63001 4.63953">
        <path d={svgPaths.p1aaa8580} fill={redColor} />
      </svg>
      <svg x="4.37%" y="15.93%" width="7.06%" height="67.40%" viewBox="0 0 16.9578 32.3557">
        <path d={svgPaths.p4cdea00} fill={navyColor} />
      </svg>
      <svg x="0.79%" y="15.86%" width="7.06%" height="68.24%" viewBox="0 0 16.9578 32.7552">
        <path d={svgPaths.pe824f00} fill={navyColor} />
      </svg>
    </svg>
  );
};
