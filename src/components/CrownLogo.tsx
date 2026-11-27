import CrownLogoSvg from './CrownLogo.svg';

interface CrownLogoProps {
  className?: string;
  size?: number;
}

export default function CrownLogo({ className = "", size = 32 }: CrownLogoProps) {
  return (
    <img
      src={CrownLogoSvg}
      alt="Crown Logo"
      width={size}
      height={size}
      className={className}
      style={{ aspectRatio: '1', objectFit: 'contain' }}
    />
  );
}
