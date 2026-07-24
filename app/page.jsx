"use client";

const SISTEMAS = [
  {
    grupo: "Minha Loja",
    itens: [
      { nome: "Site da Loja", desc: "Catálogo, carrinho e checkout", url: "https://minha-loja-site.vercel.app" },
      { nome: "Painel Admin", desc: "ERP completo — 14 módulos", url: "https://minha-loja-admin.vercel.app" },
    ],
  },
  {
    grupo: "Atacarejo",
    itens: [
      { nome: "Site da Loja", desc: "Catálogo, carrinho e checkout", url: "https://atacarejo-site-gamma.vercel.app" },
      { nome: "Painel Admin", desc: "ERP completo — 14 módulos", url: "https://atacarejo-admin-nine.vercel.app" },
    ],
  },
  {
    grupo: "Banco Alegre",
    itens: [
      { nome: "Painel do Banco", desc: "Captação, empréstimos, clientes", url: "https://banco-alegre-admin.vercel.app" },
    ],
  },
  {
    grupo: "Governo",
    itens: [
      { nome: "Painel do Governo", desc: "Arrecadação de impostos e orçamento público", url: "https://governo-admin.vercel.app" },
    ],
  },
];

export default function GlobalPage() {
  return (
    <div style={styles.page}>
      <div style={styles.hero}>
        <svg style={styles.heroLines} viewBox="0 0 800 300" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="0" y1="260" x2="220" y2="20" stroke="#FF6B1A" strokeWidth="2" opacity="0.55" />
          <line x1="40" y1="300" x2="300" y2="0" stroke="#FF6B1A" strokeWidth="2" opacity="0.35" />
          <line x1="600" y1="0" x2="820" y2="180" stroke="#FF6B1A" strokeWidth="2" opacity="0.5" />
          <line x1="680" y1="0" x2="800" y2="120" stroke="#FF6B1A" strokeWidth="2" opacity="0.3" />
          <polygon points="720,260 800,180 800,300" fill="#FF6B1A" opacity="0.15" />
          <polygon points="0,300 100,300 20,220" fill="#FF6B1A" opacity="0.12" />
          <circle cx="750" cy="60" r="5" fill="#FF6B1A" opacity="0.6" />
          <circle cx="60" cy="70" r="4" fill="#FF6B1A" opacity="0.5" />
          <line x1="500" y1="300" x2="620" y2="180" stroke="#FF6B1A" strokeWidth="1.5" opacity="0.25" />
        </svg>
        <h1 style={styles.title}>GLOBAL</h1>
        <p style={styles.subtitle}>Acesso rápido a todos os sistemas do projeto</p>
      </div>

      <div style={styles.content}>
        {SISTEMAS.map((grupo) => (
          <div key={grupo.grupo} style={styles.grupoBox}>
            <h2 style={styles.grupoTitle}>{grupo.grupo}</h2>
            <div style={styles.cardsGrid}>
              {grupo.itens.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.card}
                >
                  <span style={styles.cardNome}>{item.nome}</span>
                  <span style={styles.cardDesc}>{item.desc}</span>
                  <span style={styles.cardButton}>Acessar →</span>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      <footer style={styles.footer}>
        Desenvolvido por Fabrício da Silva França, para fins didáticos
      </footer>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#F8FAFC", display: "flex", flexDirection: "column" },
  hero: {
    position: "relative",
    overflow: "hidden",
    background: "linear-gradient(135deg, #0B1120, #16274D)",
    padding: "56px 20px 64px",
    textAlign: "center",
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  heroLines: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    pointerEvents: "none",
  },
  title: {
    position: "relative",
    zIndex: 1,
    fontSize: 64,
    fontWeight: 900,
    letterSpacing: -2,
    margin: 0,
    color: "#fff",
    textShadow: "0 4px 20px rgba(0,0,0,0.25)",
  },
  subtitle: { position: "relative", zIndex: 1, fontSize: 15, color: "rgba(255,255,255,0.7)", marginTop: 10, fontWeight: 600 },
  content: { flex: 1, maxWidth: 900, margin: "0 auto", width: "100%", padding: "32px 20px 40px" },
  grupoBox: { marginBottom: 32 },
  grupoTitle: { fontSize: 13, fontWeight: 800, color: "#2563EB", textTransform: "uppercase", letterSpacing: 1, marginBottom: 14 },
  cardsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 },
  card: {
    display: "flex", flexDirection: "column", gap: 6,
    background: "#fff", border: "1px solid #E2E8F0",
    borderRadius: 20, padding: "28px 24px", textDecoration: "none",
    boxShadow: "0 4px 16px rgba(11,17,32,0.06)",
  },
  cardNome: { fontSize: 21, fontWeight: 800, color: "#0B1120" },
  cardDesc: { fontSize: 13, color: "#64748B" },
  cardButton: {
    marginTop: 14, alignSelf: "flex-start",
    background: "#2563EB", color: "#fff", fontSize: 13, fontWeight: 700,
    padding: "8px 18px", borderRadius: 999,
  },
  footer: { textAlign: "center", fontSize: 11, color: "#94A3B8", padding: "0 16px 24px" },
};

