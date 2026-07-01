import React from 'react';
import { AlertTriangle, CheckCircle, Zap } from 'lucide-react';
import { Parallax } from 'react-scroll-parallax';

const PublicoValor = () => {
  const bgImage = '/bg_grid.png';

  const sinais = [
    "'Nossos analistas passam mais tempo limpando dados do que analisando'",
    "'Cada área tem seu próprio número — ninguém confia no mesmo dado'",
    "'Quando a pessoa X sai, ninguém sabe como aquele processo funciona'",
    "'Nosso Power BI está conectado direto no banco de produção'"
  ];

  return (
    <section id="publico-valor" style={{ position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1, opacity: 0.2 }}>
        <Parallax speed={-10} style={{ height: '100%' }}>
          <img src={bgImage} alt="Grid" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </Parallax>
      </div>

      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '4rem' }}>
          
          <div data-aos="fade-right">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--secondary)', marginBottom: '1rem' }}>
              <AlertTriangle size={24} />
              <span style={{ fontWeight: 'bold' }}>Sinais de que você está pronto</span>
            </div>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>A dor do <span className="text-gradient-secondary">Crescimento</span></h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {sinais.map((sinal, idx) => (
                <div key={idx} className="glass-panel" style={{ padding: '1rem 1.5rem', display: 'flex', gap: '1rem', alignItems: 'flex-start', borderLeft: '3px solid var(--secondary)' }}>
                  <Zap size={20} color="var(--secondary)" style={{ flexShrink: 0, marginTop: '4px' }} />
                  <p style={{ color: 'var(--text-main)', fontStyle: 'italic' }}>{sinal}</p>
                </div>
              ))}
            </div>
            
            <div style={{ marginTop: '3rem' }}>
              <p style={{ color: 'var(--text-muted)' }}>
                <strong>Público:</strong> 200 a 2.000 colaboradores em crescimento acelerado. <br/>
                <strong>Setores:</strong> Varejo, Financeiro, Indústria, SaaS B2B, Saúde.
              </p>
            </div>
          </div>

          <div data-aos="fade-left">
            <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Nossa <span className="text-gradient-primary">Proposta de Valor</span></h2>
            
            <div className="glass-panel" style={{ background: 'rgba(45, 134, 226, 0.05)', border: '1px solid var(--primary)' }}>
              <p style={{ fontSize: '1.2rem', lineHeight: 1.8, marginBottom: '2rem' }}>
                Trabalhamos com empresas que cresceram mas ainda têm o Excel como centro do universo analítico. Entramos, entendemos o que existe, e construímos a transição para <strong style={{color:'var(--primary)'}}>dbt, warehouse e pipelines confiáveis</strong>.
              </p>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <li style={{ display: 'flex', gap: '1rem' }}>
                  <CheckCircle size={24} color="var(--primary)" style={{ flexShrink: 0 }} />
                  <div>
                    <strong>Execução, não consultoria conceitual</strong>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>Entregamos código em produção, não apenas recomendações.</p>
                  </div>
                </li>
                <li style={{ display: 'flex', gap: '1rem' }}>
                  <CheckCircle size={24} color="var(--primary)" style={{ flexShrink: 0 }} />
                  <div>
                    <strong>Construir & Capacitar</strong>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>O time do cliente sai mais forte, não mais dependente. Três modos de entrega à sua escolha.</p>
                  </div>
                </li>
                <li style={{ display: 'flex', gap: '1rem' }}>
                  <CheckCircle size={24} color="var(--primary)" style={{ flexShrink: 0 }} />
                  <div>
                    <strong>Stack moderna de verdade</strong>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>dbt, Airflow, cloud warehouse, BI desacoplado — sem legado.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default PublicoValor;
