export function Mark({ size = 42, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path
        fill={color}
        d="M0 27 12 5h7l1 15h-6l-.3-6L7 27Zm10 0 3-5h4c2 0 3-1 3.6-3L25 5h7l-5 16q-2 6-9 6Z"
      />
    </svg>
  );
}
