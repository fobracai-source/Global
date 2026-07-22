export const metadata = {
  title: "GLOBAL — Acesso a todos os sistemas",
  description: "Hub de acesso rápido aos sistemas do projeto",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, fontFamily: "system-ui, -apple-system, sans-serif" }}>{children}</body>
    </html>
  );
}
