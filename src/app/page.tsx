const categories = [
  ["🎮", "شحن الألعاب", "UC وCoins وDiamonds وغيرها"],
  ["🕹️", "حسابات الألعاب", "عروض حسابات وفق شروط الناشرين"],
  ["🎧", "منتجات Gaming", "سماعات وماوس وكيبورد وإكسسوارات"],
  ["🔥", "العروض", "خصومات وكوبونات المتجر"],
];

export default function HomePage() {
  return (
    <main style={{ maxWidth: 1120, margin: "0 auto", padding: "48px 22px" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
        <strong style={{ fontSize: 22 }}>Gaming Marketplace</strong>
        <span style={{ color: "#9ca9c2" }}>متجرك لعالم الألعاب</span>
      </header>
      <section style={{ padding: "76px 0 48px" }}>
        <p style={{ color: "#8b9cff" }}>كل عالم الألعاب في مكان واحد</p>
        <h1 style={{ fontSize: "clamp(34px, 6vw, 58px)", lineHeight: 1.2, margin: "12px 0" }}>
          العب أكثر، وجهّز تجربتك
        </h1>
        <p style={{ color: "#aab4c8", fontSize: 18, maxWidth: 650, lineHeight: 1.9 }}>
          منصة عربية لشحن الألعاب واكتشاف المنتجات والعروض. تجربة واضحة وآمنة من الطلب حتى التسليم.
        </p>
      </section>
      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 16 }}>
        {categories.map(([icon, title, description]) => (
          <article key={title} style={{ background: "#111827", border: "1px solid #253047", borderRadius: 18, padding: 24 }}>
            <div style={{ fontSize: 34 }}>{icon}</div>
            <h2 style={{ marginBottom: 8 }}>{title}</h2>
            <p style={{ color: "#aab4c8", lineHeight: 1.8, margin: 0 }}>{description}</p>
          </article>
        ))}
      </section>
      <footer style={{ color: "#77839a", marginTop: 64, borderTop: "1px solid #253047", paddingTop: 20 }}>
        © {new Date().getFullYear()} Gaming Marketplace
      </footer>
    </main>
  );
}
