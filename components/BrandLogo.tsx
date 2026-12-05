import Image from 'next/image';
import tatviumEmblem from '@/public/assets/aistudio/6_20261205_003104_0005_34eb6368.png';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({ variant = 'light', size = 'md' }: BrandLogoProps) {
  const iconDim = size === 'sm' ? 32 : size === 'lg' ? 44 : 38;
  const textSize =
    size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg';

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
              : 'h-full w-full object-contain mix-blend-multiply brightness-[1.07] contrast-[1.14]'
          }
        />
      </span>
      <span
        className={`font-serif font-semibold tracking-[0.22em] uppercase leading-none ${textSize} ${
          variant === 'dark' ? 'text-[#F7F1E6]' : 'text-[#161310]'
        }`}
      >
        TATVIUM
      </span>
    </span>
  );
}
