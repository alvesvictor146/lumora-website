import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { ParallaxProvider } from 'react-scroll-parallax';
import Hero from './components/Hero';
import Sobre from './components/Sobre';
import Comparacao from './components/Comparacao';
import Servicos from './components/Servicos';
import Engajamento from './components/Engajamento';
import PublicoValor from './components/PublicoValor';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true,
      offset: 50,
    });
  }, []);

  return (
    <ParallaxProvider>
      <div className="bg-grid"></div>
      <div className="bg-glow"></div>
      <div className="bg-glow-2"></div>
      
      <main>
        <Hero />
        <Sobre />
        <Comparacao />
        <Servicos />
        <Engajamento />
        <PublicoValor />
      </main>
      
      <footer className="glass-panel" style={{ borderRadius: 0, borderBottom: 'none', borderLeft: 'none', borderRight: 'none', marginTop: '4rem', padding: '3rem 2rem', textAlign: 'center' }}>
        <h3 className="text-gradient-primary" style={{ fontSize: '2rem', marginBottom: '1rem' }}>Pronto para modernizar?</h3>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Ajudamos empresas a sair do Excel e construir uma base de dados escalável.</p>
        <a href="#contato" className="btn btn-secondary">Falar com um Especialista</a>
        <p style={{ marginTop: '3rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>&copy; 2026 Lumora Data. Clareza. Estrutura. Autonomia.</p>
      </footer>
    </ParallaxProvider>
  );
}

export default App;
