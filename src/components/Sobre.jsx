import React from 'react';
import { Target, ServerCrash, ShieldCheck } from 'lucide-react';

const Sobre = () => {
  return (
    <section id="sobre" className="container">
      <div style={{ textAlign: 'center', marginBottom: '4rem' }} data-aos="fade-up">
        <h2 className="section-title">Nosso <span className="text-gradient-secondary">Posicionamento</span></h2>
        <p className="section-subtitle">
          A Lumora apoia empresas de médio porte a migrar seus dados e processos analíticos do modelo legado para uma base moderna e autônoma.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div className="glass-panel" data-aos="fade-up" data-aos-delay="100">
          <div style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>
            <ServerCrash size={40} />
          </div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Saindo do Legado</h3>
          <p style={{ color: 'var(--text-muted)' }}>
            Migramos você das planilhas, bancos legados e processos manuais para uma infraestrutura sólida e confiável.
          </p>
        </div>

        <div className="glass-panel floating" data-aos="fade-up" data-aos-delay="200" style={{ border: '1px solid var(--primary)', background: 'rgba(45, 134, 226, 0.05)' }}>
          <div style={{ color: 'var(--secondary)', marginBottom: '1.5rem' }}>
            <Target size={40} />
          </div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Foco na Transição Real</h3>
          <p style={{ color: 'var(--text-muted)' }}>
            Nosso foco não é vender tecnologia. É garantir que a transição aconteça de verdade, com os processos críticos rodando em produção.
          </p>
        </div>

        <div className="glass-panel" data-aos="fade-up" data-aos-delay="300">
          <div style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>
            <ShieldCheck size={40} />
          </div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Autonomia do Time</h3>
          <p style={{ color: 'var(--text-muted)' }}>
            Deixamos a casa arrumada com o stack certo instalado e com o seu time interno capaz de operar e evoluir o ambiente de forma autônoma.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Sobre;
