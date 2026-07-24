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
    <div className="page">
      <header className="topbar">
        <span className="topbarLogo">GLOBAL</span>
        <span className="topbarTag">projeto escolar</span>
      </header>

      <div className="hero">
        <h1 className="title">Todos os sistemas,<br />num só lugar</h1>
        <p className="subtitle">Acesso rápido a cada site e painel do projeto</p>
      </div>

      <main className="content">
        {SISTEMAS.map((grupo) => (
          <section key={grupo.grupo} className="grupoBox">
            <h2 className="grupoTitle">{grupo.grupo}</h2>
            <div className="cardsGrid">
              {grupo.itens.map((item) => (
                <a key={item.url} href={item.url} target="_blank" rel="noopener noreferrer" className="card">
                  <span className="cardNome">{item.nome}</span>
                  <span className="cardDesc">{item.desc}</span>
                  <span className="cardButton">Acessar →</span>
                </a>
              ))}
            </div>
          </section>
        ))}
      </main>

      <footer className="footer">
        Desenvolvido por Fabrício da Silva França, para fins didáticos
      </footer>

      <style jsx global>{`
        * { box-sizing: border-box; }
        body { margin: 0; font-family: Arial, "Helvetica Neue", sans-serif; background: #F5F7FA; }

        .page { min-height: 100vh; display: flex; flex-direction: column; }

        .topbar {
          position: sticky; top: 0; z-index: 20;
          display: flex; align-items: center; justify-content: space-between;
          background: #0038A8; padding: 14px 18px;
        }
        .topbarLogo { color: #fff; font-weight: 900; font-size: 20px; letter-spacing: -0.5px; }
        .topbarTag {
          color: #0038A8; background: #F9DD16; font-size: 10.5px; font-weight: 700;
          padding: 4px 10px; border-radius: 999px; text-transform: uppercase;
        }

        .hero {
          background: #0038A8;
          padding: 28px 20px 56px;
          text-align: center;
          border-bottom: 6px solid #F9DD16;
        }
        .title { color: #fff; font-size: 26px; font-weight: 900; line-height: 1.25; margin: 0; }
        .subtitle { color: rgba(255,255,255,0.85); font-size: 14px; margin: 10px 0 0; font-weight: 400; }

        .content {
          flex: 1;
          max-width: 780px;
          width: 100%;
          margin: -28px auto 0;
          padding: 0 16px 40px;
        }
        .grupoBox { margin-bottom: 22px; }
        .grupoTitle {
          background: #F9DD16;
          color: #0038A8;
          display: inline-block;
          font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px;
          padding: 6px 14px; border-radius: 8px 8px 0 0;
          margin: 0;
        }
        .cardsGrid {
          display: flex;
          flex-direction: column;
          gap: 10px;
          background: #fff;
          border: 1px solid #E2E8F0;
          border-radius: 0 12px 12px 12px;
          padding: 14px;
          box-shadow: 0 2px 10px rgba(0,56,168,0.06);
        }
        .card {
          display: flex;
          flex-direction: column;
          gap: 3px;
          text-decoration: none;
          padding: 14px 16px;
          border-radius: 10px;
          border: 1px solid #E2E8F0;
          background: #FAFBFF;
          transition: border-color 0.15s, background 0.15s;
          -webkit-tap-highlight-color: transparent;
        }
        .card:active { background: #EFF3FF; border-color: #0038A8; }
        .cardNome { font-size: 16px; font-weight: 800; color: #0B1F4D; }
        .cardDesc { font-size: 12.5px; color: #64748B; }
        .cardButton {
          margin-top: 10px;
          align-self: flex-start;
          background: #F9DD16;
          color: #0038A8;
          font-size: 12.5px;
          font-weight: 800;
          padding: 7px 16px;
          border-radius: 999px;
        }

        .footer {
          text-align: center;
          font-size: 11px;
          color: #94A3B8;
          padding: 0 16px 26px;
        }

        /* ───────── Tablet e desktop ───────── */
        @media (min-width: 640px) {
          .topbar { padding: 16px 32px; }
          .topbarLogo { font-size: 22px; }
          .hero { padding: 40px 20px 72px; }
          .title { font-size: 38px; }
          .subtitle { font-size: 15px; }
          .content { margin-top: -36px; padding: 0 24px 48px; }
          .cardsGrid { flex-direction: row; flex-wrap: wrap; }
          .card { flex: 1 1 260px; }
        }

        @media (min-width: 960px) {
          .title { font-size: 46px; }
          .content { max-width: 960px; }
        }
      `}</style>
    </div>
  );
}
