export default function NotFound() {
  return (
    <html lang="en">
      <body
        style={{
          background: "#05070a",
          color: "#e6e8ee",
          fontFamily: "system-ui, sans-serif",
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <h1 style={{ fontSize: 32, fontWeight: 700 }}>404</h1>
          <p style={{ color: "#9aa3b2", marginTop: 8 }}>Page not found.</p>
          <a href="/" style={{ color: "#7c9cff", marginTop: 16, display: "inline-block" }}>
            Go home
          </a>
        </div>
      </body>
    </html>
  );
}
