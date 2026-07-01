import React from 'react';
import { Users, Search, Activity, Layers, Wrench } from 'lucide-react';
import { Parallax } from 'react-scroll-parallax';

const Servicos = () => {
  const bgImage = '/bg_servicos.png';

  const servicos = [
    {
      icon: <Users size={32} />,
      title: "Aumento de Capacidade",
      desc: "Você já tem equipe, mas faltam especialistas no stack moderno. Alocamos engenheiros experientes no seu time, com foco total em execução. Ideal para times com liderança técnica mas pouca capacidade.",
      color: "var(--primary)"
    },
    {
      icon: <Search size={32} />,
      title: "Sprint de Diagnóstico",
      desc: "Imersão de 1 a 2 semanas. Mapeamos o estado atual da stack e processos críticos. Você recebe o gap analysis, roadmap priorizado e recomendação de arquitetura clara.",
      color: "var(--secondary)"
    },
    {
      icon: <Activity size={32} />,
      title: "Projetos Focados",
      desc: "Uma área, um problema crítico. Escopo delimitado (ex: automação do fechamento financeiro) mudando do legado para dbt + warehouse. Duração de 8-12 semanas com entrega em produção.",
      color: "var(--primary)"
    },
    {
      icon: <Layers size={32} />,
      title: "Plataforma Completa",
      desc: "Modernização end-to-end: ingestão, dbt, qualidade, Airflow e consumo (BI). Para empresas que precisam de base sólida para crescer. 12-20 semanas de projeto.",
      color: "var(--primary)"
    },
    {
      icon: <Wrench size={32} />,
      title: "Suporte Contínuo",
      desc: "Evolução sem dívida técnica. Code review, novas integrações, ajustes de pipelines e suporte especializado em dbt e orquestração para seu time.",
      color: "var(--secondary)"
    }
  ];

  return (
    <section id="servicos" style={{ position: 'relative' }}>
      <div style={{ position: 'absolute', top: '10%', right: 0, width: '40%', height: '80%', zIndex: -1, opacity: 0.3, maskImage: 'linear-gradient(to left, black, transparent)' }}>
         <Parallax speed={10} style={{ height: '100%' }}>
            <img src={bgImage} alt="Pipeline" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
         </Parallax>
      </div>

      <div className="container">
        <div style={{ textAlign: 'left', marginBottom: '4rem' }} data-aos="fade-right">
          <h2 className="section-title" style={{ textAlign: 'left' }}>Portfólio de <span className="text-gradient-secondary">Serviços</span></h2>
          <p className="section-subtitle" style={{ textAlign: 'left', marginLeft: 0 }}>
            Opções flexíveis de entrega: assumindo tudo, alocando especialistas ou construindo junto.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
          {servicos.map((s, i) => (
            <div key={i} className="glass-panel" data-aos="fade-up" data-aos-delay={i * 100} style={{
              position: 'relative',
              overflow: 'hidden',
              borderTop: `2px solid ${s.color}`
            }}>
              <div style={{ 
                position: 'absolute', 
                top: '-20px', 
                right: '-20px', 
                background: s.color, 
                width: '100px', 
                height: '100px', 
                filter: 'blur(50px)', 
                opacity: 0.2,
                borderRadius: '50%'
              }}></div>
              <div style={{ color: s.color, marginBottom: '1.5rem' }}>{s.icon}</div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{s.title}</h3>
              <p style={{ color: 'var(--text-muted)' }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Servicos;
