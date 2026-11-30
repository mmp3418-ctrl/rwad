export function PhoneNumber({
  value,
  className = "",
}: {
  value: string;
  className?: string;
}) {
  return (
    <span dir="ltr" className={`phone-ltr ${className}`.trim()}>
      {value}
    </span>
  );
}
