import { CheckCircle } from "@phosphor-icons/react/dist/ssr";
import React from "react";

export function WhyChoose() {
  return (
    <section className="why-choose-section" aria-labelledby="why-title">
      <div className="why-inner">
        <div className="why-copy">
          <h2 id="why-title">Por que escolher a Guded?</h2>
          <p className="why-intro">
            Criamos experiências digitais que permitem ao cliente conhecer seu espaço antes da visita e ajudam sua empresa a se destacar da concorrência.
          </p>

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
