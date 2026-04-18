import logo from "../assets/logo.png";

// ─── SHOP CONFIG ──────────────────────────────────────────────
export const SHOP = {
  name: "Erivum Puliyum",
  tagline: "Wholesale & Retail",
  address: "Block Road Junction, Balussery",
  phone: "+91 9048707193",
};
// ─────────────────────────────────────────────────────────────

export default function Header() {
  return (
    <div className="header">
      <div className="header-inner">
        <img src={logo} alt="Erivum Puliyum Logo" className="header-logo" />
        <div className="header-text">
          <div className="header-name">{SHOP.name}</div>
          <div className="header-sub">{SHOP.tagline}</div>
        </div>
      </div>
    </div>
  );
}
