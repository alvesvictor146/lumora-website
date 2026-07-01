import React from 'react';
import { Parallax } from 'react-scroll-parallax';
import { DatabaseZap, ArrowRight } from 'lucide-react';

const videoSrc = '/video.mp4';

const Hero = () => {
  const bgImage = '/bg_hero.png';
  const logoImage = '/logo.png';

  return (
    <section style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden',
      paddingTop: '6rem'
    }}>
      {/* Absolute Logo placement top-left */}
      <div style={{ position: 'absolute', top: '-1rem', left: '0%', zIndex: 10 }}>
        <img 
          src={logoImage} 
          alt="Lumora Logo" 
          style={{ 
            height: '260px', 
            objectFit: 'contain',
            WebkitMaskImage: 'radial-gradient(ellipse 45% 45% at 50% 50%, black 60%, transparent 100%)',
            maskImage: 'radial-gradient(ellipse 45% 45% at 50% 50%, black 60%, transparent 100%)',
            mixBlendMode: 'lighten'
          }} 
        />
      </div>

      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        opacity: 0.4
      }}>
        <Parallax speed={-20} style={{ height: '100%' }}>
          <img 
            src={bgImage} 
            alt="Data Nodes" 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Parallax>
      </div>
      
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '0.9fr 1.3fr', gap: '3rem', alignItems: 'center' }}>
          
          <div data-aos="fade-up" style={{ paddingTop: '4rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(45, 134, 226, 0.1)', padding: '0.5rem 1rem', borderRadius: '50px', border: '1px solid var(--primary)', color: 'var(--primary)', marginBottom: '2rem', fontWeight: 500 }}>
              <DatabaseZap size={18} />
              <span>Lumora Data Engineering</span>
            </div>
            
            <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
              <span className="text-gradient-primary">Modernização de Dados</span><br />
              & Engenharia Analítica
            </h1>
            
            <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '600px', lineHeight: 1.8 }}>
              Ajudamos empresas a sair do Excel e dos processos manuais e a construir uma base de dados moderna, escalável, confiável e mantida por dentro.
            </p>
            
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
              <a href="#servicos" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                Explorar Soluções <ArrowRight size={18} />
              </a>
              <a href="#sobre" className="btn btn-secondary">
                Entender a Transição
              </a>
            </div>
          </div>

          <div data-aos="fade-left" style={{ position: 'relative' }}>
            <div className="glass-panel" style={{ padding: '0.5rem', borderRadius: '24px', background: 'rgba(11, 25, 48, 0.4)', position: 'relative', zIndex: 2 }}>
               {videoSrc ? (
                 <video 
                   src={videoSrc} 
                   autoPlay 
                   loop 
                   muted 
                   playsInline 
                   style={{ width: '100%', borderRadius: '18px', border: '1px solid var(--glass-border)', display: 'block' }}
                 />
               ) : (
                 <div style={{ width: '100%', aspectRatio: '16/9', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-color)', borderRadius: '18px' }}>
                   <span style={{ color: 'var(--text-muted)' }}>Vídeo não encontrado</span>
                 </div>
               )}
            </div>
            <div style={{ position: 'absolute', top: '10%', right: '-10%', width: '150px', height: '150px', background: 'var(--secondary)', filter: 'blur(70px)', opacity: 0.3, zIndex: 1 }}></div>
            <div style={{ position: 'absolute', bottom: '-10%', left: '10%', width: '200px', height: '200px', background: 'var(--primary)', filter: 'blur(80px)', opacity: 0.3, zIndex: 1 }}></div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;
