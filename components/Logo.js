// The wordmark: dotless ı with the terracotta dot.
export default function Logo({ className = "" }) {
  return (
    <span className={`logo ${className}`} aria-label="pixlo">
      p<span className="logo-i">ı<b /></span>xlo
    </span>
  );
}
