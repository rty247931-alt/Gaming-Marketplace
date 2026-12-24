const categories = [
  ["⚡", "شحن الألعاب", "PUBG UC وFree Fire Diamonds وeFootball Coins وغيرها"],
  ["🎮", "حسابات الألعاب", "حسابات ألعاب متنوعة مع تفاصيل واضحة وحالة التوفر"],
  ["🎧", "منتجات Gaming", "سماعات وماوس وكيبورد وأذرع تحكم وإكسسوارات"],
  ["🎁", "العروض والهدايا", "خصومات وكوبونات وعروض NovaStore"],
];

export default function HomePage() {
  return (
    <main style={{ maxWidth: 1120, margin: "0 auto", padding: "32px 22px 48px" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, borderBottom: "1px solid #29204b", paddingBottom: 18 }}>
        <strong style={{ fontSize: 30, fontWeight: 900, letterSpacing: "-1px" }}>
          <span style={{ color: "#f5f3ff" }}>Nova</span><span style={{ color: "#d946ef" }}>Store</span>
        </strong>
        <span style={{ color: "#a5a1c2" }}>GAMING & DIGITAL STORE</span>
      </header>
      <section style={{ padding: "76px 0 48px", textAlign: "center" }}>
        <p style={{ color: "#22d3ee", fontWeight: 700 }}>كل عالم الألعاب في مكان واحد</p>
        <h1 style={{ fontSize: "clamp(36px, 7vw, 64px)", lineHeight: 1.15, margin: "12px 0", fontWeight: 900 }}>
          مرحباً بك في <span style={{ color: "#d946ef" }}>NovaStore</span>
        </h1>
        <p style={{ color: "#b8b5cc", fontSize: 18, maxWidth: 680, lineHeight: 1.9, margin: "0 auto" }}>
          شحن ألعابك، حسابات الألعاب، وكل مستلزمات الجيمينج في مكان واحد.
        </p>
      </section>
      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 16 }}>
        {categories.map(([icon, title, description]) => (
          <article key={title} style={{ background: "linear-gradient(145deg,#17132b,#101426)", border: "1px solid #51318b", borderRadius: 18, padding: 24, boxShadow: "0 8px 28px #6d28d922" }}>
            <div style={{ fontSize: 34 }}>{icon}</div>
            <h2 style={{ marginBottom: 8, color: "#f5f3ff" }}>{title}</h2>
            <p style={{ color: "#b8b5cc", lineHeight: 1.8, margin: 0 }}>{description}</p>
          </article>
        ))}
      </section>
      <footer style={{ color: "#85809e", marginTop: 64, borderTop: "1px solid #29204b", paddingTop: 20, textAlign: "center" }}>
        © {new Date().getFullYear()} NovaStore · Gaming & Digital Store
      </footer>
    </main>
  );
}
