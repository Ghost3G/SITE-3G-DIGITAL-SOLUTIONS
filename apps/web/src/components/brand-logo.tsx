import Image from 'next/image';
import { Link } from '@/i18n/navigation';

type BrandLogoProps = {
  /** on-dark = official blue+white mark; on-light = blue+charcoal for pale surfaces */
  variant?: 'on-dark' | 'on-light';
  className?: string;
  priority?: boolean;
};

export function BrandLogo({ variant = 'on-dark', className = '', priority }: BrandLogoProps) {
  const src = variant === 'on-light' ? '/brand/logo-3g-on-light.png' : '/brand/logo-3g-on-dark.png';

  return (
    <Link href="/" className={`inline-flex items-center ${className}`} aria-label="3G DIGITAL SOLUTIONS">
      <Image
        src={src}
        alt="3G DIGITAL SOLUTIONS"
        width={180}
        height={112}
        priority={priority}
        className="h-11 w-auto md:h-12"
        style={{ background: 'transparent' }}
      />
    </Link>
  );
}
