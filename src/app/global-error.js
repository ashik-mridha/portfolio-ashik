"use client";

// Last-resort boundary: replaces the root layout, so it brings its own <html>/<body>.
export default function GlobalError({ unstable_retry }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "#060814", color: "#eceefb", fontFamily: "system-ui, sans-serif", textAlign: "center" }}>
        <div>
          <h1>Something went wrong</h1>
          <p style={{ color: "#b0b6d6" }}>Please try again.</p>
          <button onClick={() => unstable_retry()} style={{ marginTop: 16, padding: "10px 24px", borderRadius: 999, border: 0, background: "#6366f1", color: "#fff", fontWeight: 600, cursor: "pointer" }}>
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
