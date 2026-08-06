import { CheckCircle } from "@phosphor-icons/react/dist/ssr";
import React from "react";

export function WhyChoose() {
  return (
    <section className="why-choose-section" aria-labelledby="why-title">
      <div className="why-inner">
        <div className="why-copy">
          <span className="eyebrow">Por que nos escolher</span>
          <h2 id="why-title">Por Que Empresas Locais Escolhem a Guded</h2>
          <p className="why-intro">
            Existe muito gestor de tráfego, social media e freelancer dizendo que faz SEO local. A TNG Digital se diferencia no que mais importa: estrutura, processo e resultado tangível para empresas locais.
          </p>

          <ul className="why-list">
            <li>
              <CheckCircle aria-hidden="true" size={18} />
              <div>
                <strong>Cliente como parceiro.</strong> Você não é número. É um projeto que acompanhamos mês a mês com
                ajustes baseados em dados reais.
              </div>
            </li>
          </ul>
        </div>

        <aside className="why-stats" aria-hidden>
          <div className="stat-card">
            <h3 className="stat-number">5+</h3>
            <small>Anos de experiência</small>
          </div>
          <div className="stat-card">
            <h3 className="stat-number">1.800+</h3>
            <small>Profissionais treinados</small>
          </div>
          <div className="stat-card">
            <h3 className="stat-number">200+</h3>
            <small>Clientes ativos</small>
          </div>
          <div className="stat-card">
            <h3 className="stat-number">1.200+</h3>
            <small>Perfis otimizados</small>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default WhyChoose;
