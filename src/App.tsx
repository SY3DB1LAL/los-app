import React, { useEffect, useState } from 'react';
import { Shell } from './components/Shell';
import { PipelineDashboard } from './components/PipelineDashboard';
import { useScreenInit } from './useScreenInit.js';
import { NewApplication } from './components/NewApplication';
import { SplashScreen } from './components/SplashScreen';
import { DocumentManagement } from './components/DocumentManagement';
import { EcibBureau } from './components/EcibBureau';
import { CreditUnderwriting } from './components/CreditUnderwriting';
import { ApprovalQueue } from './components/ApprovalQueue';
import { AccountHandoff } from './components/AccountHandoff';
import { LosDataProvider } from './LosDataContext';
export function App() {
  const screenInit = useScreenInit();
  const [activeModule, setActiveModule] = useState(
    screenInit?.activeModule || 'pipeline'
  );
  const [isFormDirty, setIsFormDirty] = useState(false);
  const [pendingModule, setPendingModule] = useState<string | null>(null);
  const [showSplash, setShowSplash] = useState(true);
  const [splashFading, setSplashFading] = useState(false);
  useEffect(() => {
    const fadeTimer = setTimeout(() => setSplashFading(true), 2400);
    const hideTimer = setTimeout(() => setShowSplash(false), 2800);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);
  const handleModuleChange = (module: string) => {
    if (isFormDirty && activeModule === 'new-app') {
      setPendingModule(module);
    } else {
      setActiveModule(module);
    }
  };
  const confirmNavigation = () => {
    if (pendingModule) {
      setIsFormDirty(false);
      setActiveModule(pendingModule);
      setPendingModule(null);
    }
  };
  return (
    <LosDataProvider>
      {showSplash ?
      <SplashScreen fading={splashFading} /> :

      <div
        style={{
          animation: 'fadeIn 0.3s ease-in',
          opacity: 1,
          height: '100vh'
        }}>
        
          <Shell
          activeModule={activeModule}
          setActiveModule={handleModuleChange}>
          
            {activeModule === 'pipeline' ?
          <PipelineDashboard setActiveModule={handleModuleChange} /> :
          activeModule === 'new-app' ?
          <NewApplication
            setActiveModule={handleModuleChange}
            setIsFormDirty={setIsFormDirty} /> :

          activeModule === 'docs' ?
          <DocumentManagement setActiveModule={handleModuleChange} /> :
          activeModule === 'ecib' ?
          <EcibBureau setActiveModule={handleModuleChange} /> :
          activeModule === 'underwriting' ?
          <CreditUnderwriting setActiveModule={handleModuleChange} /> :
          activeModule === 'approval' ?
          <ApprovalQueue setActiveModule={handleModuleChange} /> :
          activeModule === 'handoff' ?
          <AccountHandoff setActiveModule={handleModuleChange} /> :

          <div className="flex items-center justify-center h-full text-[#8faaa5]">
                Module "{activeModule}" is under construction.
              </div>
          }
          </Shell>
        </div>
      }

      {/* Unsaved Changes Warning Modal */}
      {pendingModule &&
      <div
        className="fixed inset-0 flex items-center justify-center"
        style={{
          background: 'rgba(0,0,0,0.45)',
          zIndex: 9999
        }}>
        
          <div
          style={{
            background: '#ffffff',
            borderRadius: '10px',
            width: '400px',
            padding: '24px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.18)'
          }}>
          
            <h3
            style={{
              fontSize: '16px',
              fontWeight: 600,
              color: '#1a2e35',
              marginBottom: '8px'
            }}>
            
              Unsaved Changes
            </h3>
            <p
            style={{
              fontSize: '13px',
              color: '#4a7a72',
              marginBottom: '24px'
            }}>
            
              Unsaved application will be lost. Continue?
            </p>
            <div className="flex justify-end gap-3">
              <button
              onClick={() => setPendingModule(null)}
              className="px-4 py-2 text-sm font-medium border border-gray-300 rounded hover:bg-gray-50 transition-colors"
              style={{
                color: '#1a2e35'
              }}>
              
                Stay on form
              </button>
              <button
              onClick={confirmNavigation}
              className="px-4 py-2 text-sm font-medium rounded transition-colors"
              style={{
                background: '#e53e3e',
                color: '#ffffff'
              }}>
              
                Yes, leave
              </button>
            </div>
          </div>
        </div>
      }
    </LosDataProvider>);

}