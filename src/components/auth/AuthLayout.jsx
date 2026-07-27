import logoImg from "@/assets/logo.png";
import "../../index.css";

function AuthLogo({ size = "lg" }) {
  return (
    <div className="auth-logo-wrap">
      <span className="orion-glow" />
      <span className="orion-ring" />
      <span className="orion-ring" />
      <span className="orion-ring" />
      <img
        src={logoImg}
        alt="OrionHub"
        className={`orion-logo-img ${size === "lg" ? "auth-logo-lg" : "auth-logo-sm"}`}
      />
    </div>
  );
}

export function AuthLayout({
  heroLines,
  heroHighlight,
  heroDescription,
  stats,
  pageTitle,
  pageSubtitle,
  pageSubtitleHighlight,
  children,
}) {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <aside className="auth-panel-left">
          <div className="auth-glow auth-glow-bottom" />
          <div className="auth-glow auth-glow-top" />

          <div className="auth-hero">
            <AuthLogo size="lg" />

            <div>
              <span className="auth-brand sg">
                OrionHub<span className="auth-brand-suffix">.Space</span>
              </span>
              <h2 className="auth-heading sg">
                {heroLines.map((line) => (
                  <span key={line}>
                    {line}
                    <br />
                  </span>
                ))}
                <span className="gradient-text">{heroHighlight}</span>
              </h2>
              <p className="auth-description">{heroDescription}</p>
            </div>
          </div>

          {stats && stats.length > 0 && (
            <div className="auth-stats">
              {stats.map(([val, lbl]) => (
                <div key={lbl} className="auth-stat">
                  <span className="auth-stat-value sg">{val}</span>
                  <span className="auth-stat-label">{lbl}</span>
                </div>
              ))}
            </div>
          )}
        </aside>

        <section className="auth-panel-right">
          <div className="auth-mobile-brand">
            <AuthLogo size="sm" />
            <span className="auth-brand-sm sg">
              OrionHub<span className="auth-brand-suffix">.Space</span>
            </span>
          </div>

          {pageTitle && (
            <div className="auth-title-block">
              <h3 className="auth-title sg">{pageTitle}</h3>
              {pageSubtitle && (
                <p className="auth-subtitle">
                  {pageSubtitle}{" "}
                  {pageSubtitleHighlight && (
                    <span className="auth-subtitle-highlight">
                      {pageSubtitleHighlight}
                    </span>
                  )}
                </p>
              )}
            </div>
          )}

          {children}
        </section>
      </div>
    </div>
  );
}
