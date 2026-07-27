import logo from "../../assets/logo.png";

export function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A0A0F]">
      <div className="orion-logo-wrap" style={{ padding: 16 }}>
        <span className="orion-glow" />
        <span className="orion-ring" />
        <span className="orion-ring" />
        <span className="orion-ring" />
        <img
          src={logo}
          alt="Carregando"
          className="orion-logo-img"
          style={{
            width: 88,
            height: 88,
            objectFit: "contain",
            filter:
              "drop-shadow(0 0 16px rgba(124,58,237,0.5)) drop-shadow(0 0 32px rgba(168,85,247,0.3))",
          }}
        />
      </div>
    </div>
  );
}
