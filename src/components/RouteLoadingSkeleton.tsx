/** Reusable route-level loading skeleton for instant link-click feedback. */
export default function RouteLoadingSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading page content"
      style={{
        maxWidth: "960px",
        margin: "2.5rem auto",
        padding: "0 1.25rem",
        opacity: 0.75,
        animation: "pulse 1.8s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      }}
    >
      <div
        style={{
          width: "140px",
          height: "1.25rem",
          backgroundColor: "var(--border, #e2e8f0)",
          borderRadius: "0.375rem",
          marginBottom: "1rem",
        }}
      />
      <div
        style={{
          width: "65%",
          height: "2.25rem",
          backgroundColor: "var(--border, #e2e8f0)",
          borderRadius: "0.5rem",
          marginBottom: "0.875rem",
        }}
      />
      <div
        style={{
          width: "90%",
          height: "1.125rem",
          backgroundColor: "var(--border, #e2e8f0)",
          borderRadius: "0.375rem",
          marginBottom: "2rem",
        }}
      />
      {[1, 2, 3].map((row) => (
        <div
          key={row}
          style={{
            padding: "1.25rem",
            borderRadius: "0.75rem",
            border: "1px solid var(--border, #e2e8f0)",
            marginBottom: "1rem",
          }}
        >
          <div
            style={{
              width: row === 2 ? "55%" : "70%",
              height: "1.25rem",
              backgroundColor: "var(--border, #e2e8f0)",
              borderRadius: "0.375rem",
              marginBottom: "0.75rem",
            }}
          />
          <div
            style={{
              width: "100%",
              height: "0.875rem",
              backgroundColor: "var(--border, #e2e8f0)",
              borderRadius: "0.25rem",
              marginBottom: "0.5rem",
            }}
          />
          <div
            style={{
              width: "82%",
              height: "0.875rem",
              backgroundColor: "var(--border, #e2e8f0)",
              borderRadius: "0.25rem",
            }}
          />
        </div>
      ))}
    </div>
  );
}
