
interface LogoProps {
  className?: string;
  light?: boolean;
}

function Logo({
  className = "",
  light = false,
}: LogoProps) {
  return (
    <span
      className={`text-2xl font-extrabold tracking-tight ${
        light ? "text-white" : "text-brand-navy"
      } ${className}`}
      aria-label="Talentry"
    >
      Talentry
    </span>
  );
}

export default Logo;
