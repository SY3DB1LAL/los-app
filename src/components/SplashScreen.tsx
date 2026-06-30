import React, { useEffect, useState } from 'react';
interface SplashScreenProps {
  fading: boolean;
}
export function SplashScreen({ fading }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          return 100;
        }
        return p + 1;
      });
    }, 24); // 100 steps over 2400ms = 24ms per step
    return () => clearInterval(interval);
  }, []);
  let loadingLabel = 'Initialising system...';
  if (progress >= 75) loadingLabel = 'Ready.';else
  if (progress >= 50) loadingLabel = 'Connecting to bureau services...';else
  if (progress >= 25) loadingLabel = 'Loading configuration...';
  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        background:
        'linear-gradient(135deg, #003d4d 0%, #005a42 55%, #001a12 100%)',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        opacity: fading ? 0 : 1,
        transition: 'opacity 400ms ease-in'
      }}>
      
      {/* BACKGROUND TEXTURE LAYER */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage:
          'radial-gradient(rgba(0,201,150,0.06) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          zIndex: 1
        }} />
      
      <div
        style={{
          position: 'absolute',
          width: '500px',
          height: '500px',
          background:
          'radial-gradient(circle, rgba(0,201,150,0.12) 0%, transparent 70%)',
          top: '-100px',
          left: '-100px',
          zIndex: 1
        }} />
      
      <div
        style={{
          position: 'absolute',
          width: '400px',
          height: '400px',
          background:
          'radial-gradient(circle, rgba(0,90,66,0.3) 0%, transparent 70%)',
          bottom: '-80px',
          right: '-80px',
          zIndex: 1
        }} />
      

      {/* CENTRE CONTENT */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px',
          zIndex: 10
        }}>
        
        {/* LOGO BLOCK */}
        <div
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            border: '1px solid rgba(0,201,150,0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'scaleIn 0.6s ease-out forwards'
          }}>
          
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '14px',
              background: 'rgba(0,0,0,0.35)',
              border: '1px solid rgba(0,201,150,0.4)',
              boxShadow: '0 0 24px rgba(0,201,150,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
            
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#00c996"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round">
              
              <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
              <line x1="1" y1="10" x2="23" y2="10"></line>
            </svg>
          </div>
        </div>

        {/* SYSTEM NAME BLOCK */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            animation: 'fadeIn 0.5s ease-out 0.2s forwards',
            opacity: 0
          }}>
          
          <div
            style={{
              fontSize: '42px',
              fontWeight: 800,
              color: '#ffffff',
              letterSpacing: '-1px',
              lineHeight: 1
            }}>
            
            LOS
          </div>
          <div
            style={{
              fontSize: '13px',
              fontWeight: 400,
              color: 'rgba(255,255,255,0.5)',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              marginTop: '6px'
            }}>
            
            Loan Origination System
          </div>
        </div>

        {/* DIVIDER LINE */}
        <div
          style={{
            width: '48px',
            height: '1px',
            background:
            'linear-gradient(90deg, transparent, #00c996, transparent)',
            margin: '4px auto',
            animation: 'fadeIn 0.4s ease-out 0.4s forwards',
            opacity: 0,
            transformOrigin: 'center'
          }} />
        

        {/* BANK NAME */}
        <div
          style={{
            fontSize: '11px',
            color: 'rgba(255,255,255,0.35)',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            animation: 'fadeIn 0.4s ease-out 0.5s forwards',
            opacity: 0
          }}>
          
          Credit Card Division
        </div>
      </div>

      {/* LOADING BAR */}
      <div
        style={{
          position: 'absolute',
          bottom: '60px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          zIndex: 10,
          animation: 'fadeIn 0.5s ease-out 0.6s forwards',
          opacity: 0
        }}>
        
        <div
          style={{
            fontSize: '10px',
            color: 'rgba(255,255,255,0.35)',
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            marginBottom: '10px',
            textAlign: 'center'
          }}>
          
          {loadingLabel}
        </div>
        <div
          style={{
            width: '200px',
            height: '2px',
            background: 'rgba(255,255,255,0.08)',
            borderRadius: '2px',
            overflow: 'hidden'
          }}>
          
          <div
            style={{
              height: '100%',
              background: 'linear-gradient(90deg, #00c996, #00e6b0)',
              borderRadius: '2px',
              width: `${progress}%`,
              transition: 'width 24ms linear'
            }} />
          
        </div>
        <div
          style={{
            fontSize: '9px',
            color: 'rgba(255,255,255,0.2)',
            marginTop: '10px',
            textAlign: 'center'
          }}>
          
          v2.1.0 — June 2026
        </div>
      </div>
    </div>);

}