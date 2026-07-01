import React from 'react';
import { Route, Play, RefreshCw } from 'lucide-react';

const Engajamento = () => {
  return (
    <section id="engajamento" className="container">
      <div style={{ textAlign: 'center', marginBottom: '4rem' }} data-aos="fade-up">
        <h2 className="section-title">Modelo de <span className="text-gradient-primary">Engajamento</span></h2>
        <p className="section-subtitle">
          O caminho natural segue uma progressão de entendimento antes de execução.
        </p>
      </div>

      <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
        {/* Linha vertical */}
        <div style={{ 
          position: 'absolute', 
          left: '50px', 
          top: 0, 
          bottom: 0, 
          width: '2px', 
          background: 'linear-gradient(to bottom, var(--secondary), var(--primary), rgba(255,255,255,0.1))',
          zIndex: 0
        }}></div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem', position: 'relative', zIndex: 1 }}>
          <div data-aos="fade-right" style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
            <div style={{ 
              background: 'var(--bg-color)', 
              border: '2px solid var(--secondary)', 
              borderRadius: '50%', 
              width: '100px', 
              height: '100px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 0 20px var(--secondary-glow)'
            }}>
              <Route size={40} color="var(--secondary)" />
            </div>
            <div className="glass-panel" style={{ flexGrow: 1 }}>
              <span style={{ color: 'var(--secondary)', fontWeight: 'bold', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Passo 1</span>
              <h3 style={{ fontSize: '1.5rem', margin: '0.5rem 0' }}>Sprint de Diagnóstico</h3>
              <p style={{ color: 'var(--text-muted)' }}>Entendemos onde você está e definimos o caminho com um roadmap claro e arquitetura recomendada.</p>
            </div>
          </div>

          <div data-aos="fade-right" data-aos-delay="100" style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
            <div style={{ 
              background: 'var(--bg-color)', 
              border: '2px solid var(--primary)', 
              borderRadius: '50%', 
              width: '100px', 
              height: '100px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 0 20px var(--primary-glow)'
            }}>
              <Play size={40} color="var(--primary)" />
            </div>
            <div className="glass-panel" style={{ flexGrow: 1 }}>
              <span style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Passo 2</span>
              <h3 style={{ fontSize: '1.5rem', margin: '0.5rem 0' }}>Projeto de Modernização</h3>
              <p style={{ color: 'var(--text-muted)' }}>Executa a transição. Pode ser um Projeto Focado (uma área) ou Modernização de Plataforma Completa.</p>
            </div>
          </div>

          <div data-aos="fade-right" data-aos-delay="200" style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
            <div style={{ 
              background: 'var(--bg-color)', 
              border: '2px solid rgba(255,255,255,0.2)', 
              borderRadius: '50%', 
              width: '100px', 
              height: '100px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <RefreshCw size={40} color="rgba(255,255,255,0.5)" />
            </div>
            <div className="glass-panel" style={{ flexGrow: 1, opacity: 0.8 }}>
              <span style={{ color: 'rgba(255,255,255,0.5)', fontWeight: 'bold', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Passo 3 (Opcional)</span>
              <h3 style={{ fontSize: '1.5rem', margin: '0.5rem 0' }}>Suporte Contínuo</h3>
              <p style={{ color: 'var(--text-muted)' }}>Mantém e evolui a plataforma modernizada sem acumular dívida técnica.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Engajamento;
