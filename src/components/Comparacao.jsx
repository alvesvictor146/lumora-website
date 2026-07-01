import React from 'react';
import { XCircle, CheckCircle2 } from 'lucide-react';

const comparacoes = [
  { ant: "Excel e planilhas como fonte de verdade", nov: "dbt + warehouse centralizado" },
  { ant: "SQL direto no banco de produção", nov: "Camadas modeladas e versionadas" },
  { ant: "Pipelines frágeis ou inexistentes", nov: "Airflow / Prefect orquestrando ingestão" },
  { ant: "BI conectado direto no banco", nov: "Metabase / Looker / PowerBI no warehouse" },
  { ant: "Processos críticos dependem de pessoas", nov: "Automação e documentação operacional" },
  { ant: "Zero governança de dados", nov: "Ownership claro, qualidade monitorada" },
];

const Comparacao = () => {
  return (
    <section id="comparacao" className="container">
      <div style={{ textAlign: 'center', marginBottom: '4rem' }} data-aos="fade-up">
        <h2 className="section-title">O Que Entendemos por <br/><span className="text-gradient-primary">Novo Mundo de Dados</span></h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', padding: '1rem 2rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <h3 style={{ color: 'var(--text-muted)', fontSize: '1.2rem', textAlign: 'center' }}>Mundo Antigo</h3>
          <h3 className="text-gradient-primary" style={{ fontSize: '1.2rem', textAlign: 'center' }}>Mundo Novo</h3>
        </div>
        
        {comparacoes.map((item, index) => (
          <div key={index} data-aos="fade-up" data-aos-delay={index * 100} style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: '2rem',
            alignItems: 'center'
          }}>
            <div className="glass-panel" style={{ 
              padding: '1.5rem', 
              borderLeft: '4px solid #ef4444', 
              opacity: 0.7,
              display: 'flex',
              gap: '1rem',
              alignItems: 'center'
            }}>
              <XCircle color="#ef4444" size={24} style={{ flexShrink: 0 }} />
              <span>{item.ant}</span>
            </div>
            
            <div className="glass-panel" style={{ 
              padding: '1.5rem', 
              borderLeft: '4px solid var(--primary)',
              background: 'rgba(45, 134, 226, 0.1)',
              display: 'flex',
              gap: '1rem',
              alignItems: 'center',
              transform: 'scale(1.02)'
            }}>
              <CheckCircle2 color="var(--primary)" size={24} style={{ flexShrink: 0 }} />
              <span style={{ fontWeight: 500 }}>{item.nov}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Comparacao;
