import Link from "next/link";

type FooterProps = {
  homeLinks?: boolean;
};

export default function Footer({ homeLinks = false }: FooterProps) {
  return (
    <>
      <footer className="site-footer">
        <div className="footer-quality">
          <div className="container footer-quality-layout">
            <div className="footer-quality-heading">
              <p className="eyebrow">Qualidade acompanhada</p>
              <h2>Controle técnico informado pelo laboratório.</h2>
            </div>
            <div className="footer-credentials">
              <article className="credential-item">
                <span className="credential-icon" aria-hidden="true">&#10003;</span>
                <div>
                  <strong>Controle Interno de Qualidade</strong>
                  <p>Acompanhamento dos processos de análise.</p>
                </div>
              </article>
              <article className="credential-item">
                <span className="credential-icon" aria-hidden="true">&#10003;</span>
                <div>
                  <strong>Ensaio de Proficiência Controllab</strong>
                  <p>Participação informada desde 2008.</p>
                </div>
              </article>
            </div>
          </div>
        </div>
        <div className="container footer-layout">
          <div className="footer-brand">
            <img src="/assets/logo.png" alt="Laboratório Pró Clínica" />
            <p>Desde 1986, exames clínicos com cuidado e proximidade para Nova Petrópolis e região.</p>
          </div>
          <div className="footer-contact">
            <p><strong>Laboratório Pró Clínica</strong><br />Rua Coronel Alfredo Steglich, 68 - Sala 01<br />Centro, Nova Petrópolis - RS</p>
            <p><a href="tel:+555432811578">(54) 3281-1578</a><br /><a href="https://wa.me/5554992400995" target="_blank" rel="noopener">WhatsApp: (54) 99240-0995</a><br /><a href="mailto:proclinica@royalnet.com.br">proclinica@royalnet.com.br</a><br />Segunda a sexta: 7h às 12h e 13h30 às 18h.</p>
          </div>
          <div className="footer-links">
            <Link href="/duvidas">Dúvidas</Link>
            <Link href={homeLinks ? "#contato" : "/#contato"}>Contato</Link>
            <Link href={homeLinks ? "#inicio" : "/"}>{homeLinks ? "Voltar ao início" : "Início"}</Link>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>&copy; 2026 Laboratório Pró Clínica. Todos os direitos reservados.</p>
          <p className="footer-credit">Desenvolvido pela <a href="https://southmindly.com/home" target="_blank" rel="noopener"><img src="/assets/southmindly-logo.png" alt="SouthMindly" /></a></p>
        </div>
      </footer>
      <a
        className="mobile-results"
        href="https://proclinicalaboratorio.com.br/resultados/"
        target="_blank"
        rel="noopener"
      >
        Resultados on-line
      </a>
    </>
  );
}
