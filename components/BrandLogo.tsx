import Image from 'next/image';
import tatviumEmblem from '@/public/assets/aistudio/6_20261205_003104_0005_34eb6368.png';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({ variant = 'light', size = 'md' }: BrandLogoProps) {
  const iconDim = size === 'sm' ? 30 : size === 'lg' ? 42 : 34;
  const textSize =
    size === 'sm' ? 'text-[15px]' : size === 'lg' ? 'text-[22px]' : 'text-[17px]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <span
        className="relative inline-flex items-center justify-center overflow-hidden shrink-0"
        style={{ width: iconDim, height: iconDim }}
      >
        <Image
          src={tatviumEmblem}
          alt="Tatvium Emblem"
          width={iconDim * 2}
          height={iconDim * 2}
          priority
          referrerPolicy="no-referrer"
          className={
            variant === 'dark'
              ? 'h-full w-full object-contain invert hue-rotate-180 contrast-125 brightness-110 mix-blend-lighten'
              : 'h-full w-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.14]'
          }
        />
      </span>
      <span
        className={`font-display font-semibold tracking-[0.14em] uppercase leading-none ${textSize} ${
          variant === 'dark' ? 'text-[#FFFFFF]' : 'text-[#00224D]'
        }`}
      >
        TATVIUM
      </span>
    </span>
  );
}
