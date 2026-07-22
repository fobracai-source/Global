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
];

export default function GlobalPage() {
  return (
    <div style={styles.page}>
      <div style={styles.hero}>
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
        Desenvolvido por FABRICIO DA SILVA FRANCA, para fins didáticos.
      </footer>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#FFFBF6", display: "flex", flexDirection: "column" },
  hero: {
    background: "linear-gradient(135deg, #FF6B1A, #FF8C42)",
    padding: "56px 20px 64px",
    textAlign: "center",
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  title: {
    fontSize: 64,
    fontWeight: 900,
    letterSpacing: -2,
    margin: 0,
    color: "#fff",
    textShadow: "0 4px 20px rgba(0,0,0,0.12)",
  },
  subtitle: { fontSize: 15, color: "rgba(255,255,255,0.9)", marginTop: 10, fontWeight: 600 },
  content: { flex: 1, maxWidth: 900, margin: "0 auto", width: "100%", padding: "32px 20px 40px" },
  grupoBox: { marginBottom: 32 },
  grupoTitle: { fontSize: 13, fontWeight: 800, color: "#E4580D", textTransform: "uppercase", letterSpacing: 1, marginBottom: 14 },
  cardsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 },
  card: {
    display: "flex", flexDirection: "column", gap: 6,
    background: "#fff", border: "2px solid #FFE8D6",
    borderRadius: 20, padding: "28px 24px", textDecoration: "none",
    boxShadow: "0 4px 16px rgba(255,107,26,0.08)",
  },
  cardNome: { fontSize: 21, fontWeight: 800, color: "#16243D" },
  cardDesc: { fontSize: 13, color: "#8a8a8a" },
  cardButton: {
    marginTop: 14, alignSelf: "flex-start",
    background: "#FF6B1A", color: "#fff", fontSize: 13, fontWeight: 700,
    padding: "8px 18px", borderRadius: 999,
  },
  footer: { textAlign: "center", fontSize: 11, color: "#c9c9c9", padding: "0 16px 24px" },
};

