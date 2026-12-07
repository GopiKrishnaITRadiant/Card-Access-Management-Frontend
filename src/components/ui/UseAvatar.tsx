export default function UserAvatar({ initials }: { initials: string }) {
  return (
    <span
      aria-label={initials}
      style={{
        alignItems: "center",
        background: "var(--c-brand-soft)",
        borderRadius: "50%",
        color: "var(--c-brand-ink)",
        display: "inline-flex",
        fontWeight: 600,
        height: "2rem",
        justifyContent: "center",
        width: "2rem",
      }}
    >
      {initials}
    </span>
  );
}
