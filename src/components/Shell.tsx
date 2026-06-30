import React, { useEffect, useState } from 'react';
import {
  Home,
  PlusSquare,
  Folder,
  Shield,
  Calculator,
  CheckSquare,
  Mail,
  Link,
  ChevronLeft,
  ChevronRight } from
'lucide-react';
interface ShellProps {
  children: React.ReactNode;
  activeModule: string;
  setActiveModule: (module: string) => void;
}
export function Shell({ children, activeModule, setActiveModule }: ShellProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  const navGroups = [
  {
    label: 'ACQUISITION',
    items: [
    {
      id: 'pipeline',
      label: 'Pipeline Dashboard',
      icon: Home,
      soon: false
    },
    {
      id: 'new-app',
      label: 'New Application',
      icon: PlusSquare,
      soon: false
    }]

  },
  {
    label: 'PROCESSING',
    items: [
    {
      id: 'docs',
      label: 'Document Management',
      icon: Folder,
      soon: false
    },
    {
      id: 'ecib',
      label: 'eCIB & Bureau',
      icon: Shield,
      soon: false
    },
    {
      id: 'underwriting',
      label: 'Credit Underwriting',
      icon: Calculator,
      soon: false
    }]

  },
  {
    label: 'APPROVAL WORKFLOW',
    items: [
    {
      id: 'approval',
      label: 'Approval Queue',
      icon: CheckSquare,
      soon: false
    }]

  },
  {
    label: 'CUSTOMER MANAGEMENT',
    items: [
    {
      id: 'handoff',
      label: 'Account Handoff',
      icon: Link,
      soon: false
    }]

  }];

  const activeItemLabel =
  navGroups.flatMap((g) => g.items).find((i) => i.id === activeModule)?.
  label || 'Module';
  return (
    <div
      className="flex h-screen w-full overflow-hidden"
      style={{
        background: '#f0f2f5',
        color: '#1a2e35'
      }}>
      
      {/* Sidebar */}
      <aside
        className="flex-shrink-0 flex flex-col transition-all duration-300 z-20"
        style={{
          background:
          'linear-gradient(180deg, #003d4d 0%, #005a42 55%, #00c996 100%)',
          width: isCollapsed ? '52px' : '210px',
          borderRight: '1px solid rgba(0,201,150,0.15)'
        }}>
        
        {/* Logo Area */}
        <div
          style={{
            padding: '14px',
            borderBottom: '1px solid rgba(255,255,255,0.08)'
          }}
          className="flex items-center">
          
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '7px',
              background: 'rgba(0,0,0,0.25)'
            }}
            className="flex items-center justify-center flex-shrink-0">
            
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#00c996"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round">
              
              <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
              <line x1="1" y1="10" x2="23" y2="10"></line>
            </svg>
          </div>
          {!isCollapsed &&
          <span
            style={{
              fontSize: '13px',
              fontWeight: 700,
              color: '#fff',
              letterSpacing: '-0.2px',
              marginLeft: '8px'
            }}>
            
              LOS
            </span>
          }
        </div>

        {/* Nav Items */}
        <div
          className="flex-1 overflow-y-auto scrollbar-hide"
          style={{
            padding: '10px 8px'
          }}>
          
          {navGroups.map((group, idx) =>
          <div
            key={idx}
            style={{
              marginBottom: '12px'
            }}>
            
              {!isCollapsed &&
            <div
              style={{
                fontSize: '9px',
                fontWeight: 600,
                color: 'rgba(255,255,255,0.30)',
                letterSpacing: '0.08em',
                padding: '6px 8px 2px',
                textTransform: 'uppercase'
              }}>
              
                  {group.label}
                </div>
            }
              <div className="space-y-0.5">
                {group.items.map((item) => {
                const isActive = activeModule === item.id;
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveModule(item.id)}
                    className={`nav-item ${isActive ? 'active' : ''} w-full relative group`}
                    style={{
                      padding: isCollapsed ? '8px' : '7px 10px',
                      justifyContent: isCollapsed ? 'center' : 'flex-start'
                    }}
                    title={isCollapsed ? item.label : undefined}>
                    
                      <Icon
                      size={13}
                      strokeWidth={1.8}
                      style={{
                        color: isActive ? '#ffffff' : 'currentColor',
                        flexShrink: 0
                      }} />
                    
                      {!isCollapsed &&
                    <span
                      style={{
                        marginLeft: '8px',
                        fontWeight: isActive ? 600 : 500,
                        flex: 1,
                        textAlign: 'left'
                      }}>
                      
                          {item.label}
                        </span>
                    }
                      {!isCollapsed && item.soon &&
                    <span
                      style={{
                        fontSize: '8px',
                        padding: '1px 5px',
                        borderRadius: '3px',
                        background: 'rgba(255,255,255,0.1)',
                        color: 'rgba(255,255,255,0.4)',
                        marginLeft: '4px'
                      }}>
                      
                          Soon
                        </span>
                    }
                    </button>);

              })}
              </div>
            </div>
          )}
        </div>

        {/* Collapse Toggle */}
        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.08)',
            padding: '10px 8px'
          }}
          className="flex justify-center">
          
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            style={{
              padding: '6px',
              borderRadius: '7px',
              background: 'rgba(0,0,0,0.18)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: 'rgba(255,255,255,0.55)',
              width: '100%',
              display: 'flex',
              justifyContent: 'center'
            }}
            className="hover:bg-black/30 transition-colors">
            
            {isCollapsed ?
            <ChevronRight size={14} strokeWidth={2} /> :

            <ChevronLeft size={14} strokeWidth={2} />
            }
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header
          className="flex items-center justify-between flex-shrink-0 z-10"
          style={{
            height: '46px',
            background: '#ffffff',
            borderBottom: '1px solid rgba(0,201,150,0.12)',
            boxShadow: '0 1px 3px rgba(0,61,77,0.06)',
            padding: '0 18px',
            gap: '14px'
          }}>
          
          <div
            className="flex items-center"
            style={{
              gap: '6px'
            }}>
            
            <span
              style={{
                fontSize: '11px',
                color: '#8faaa5'
              }}>
              
              LOS
            </span>
            <svg
              width="9"
              height="9"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#8faaa5"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round">
              
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
            <span
              style={{
                fontSize: '11px',
                color: '#00a57a',
                fontWeight: 600
              }}>
              
              {activeItemLabel}
            </span>
          </div>

          <div
            className="flex items-center"
            style={{
              gap: '14px'
            }}>
            
            <div
              style={{
                textAlign: 'right'
              }}>
              
              <div
                style={{
                  fontSize: '12px',
                  fontWeight: 600,
                  color: '#1a2e35',
                  fontVariantNumeric: 'tabular-nums'
                }}>
                
                {time.toLocaleTimeString('en-PK', {
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit'
                })}
              </div>
              <div
                style={{
                  fontSize: '10px',
                  color: '#8faaa5'
                }}>
                
                {time.toLocaleDateString('en-PK', {
                  weekday: 'short',
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric'
                })}
              </div>
            </div>

            <button
              className="relative flex items-center justify-center"
              style={{
                width: '24px',
                height: '24px'
              }}>
              
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#4a7a72"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round">
                
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
              </svg>
              <span
                style={{
                  position: 'absolute',
                  top: '2px',
                  right: '3px',
                  width: '5px',
                  height: '5px',
                  borderRadius: '50%',
                  background: '#00c996',
                  boxShadow: '0 0 4px #00c996'
                }}>
              </span>
            </button>

            <div
              className="flex items-center"
              style={{
                padding: '3px 10px 3px 4px',
                borderRadius: '20px',
                background: '#f0f2f5',
                border: '1px solid rgba(0,201,150,0.2)',
                gap: '6px'
              }}>
              
              <div
                style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #003d4d, #00c996)'
                }}
                className="flex items-center justify-center">
                
                <span
                  style={{
                    fontSize: '9px',
                    fontWeight: 700,
                    color: '#fff'
                  }}>
                  
                  SN
                </span>
              </div>
              <span
                style={{
                  fontSize: '11px',
                  color: '#1a2e35',
                  fontWeight: 500
                }}>
                
                Soban.Najam1
              </span>
            </div>

            <button
              style={{
                background: 'none',
                border: '1px solid rgba(229,62,62,0.3)',
                borderRadius: '6px',
                padding: '3px 10px',
                fontSize: '11px',
                color: 'rgba(229,62,62,0.8)',
                fontWeight: 500
              }}
              className="hover:bg-red-50 transition-colors">
              
              Sign out
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main
          className="flex-1 overflow-auto"
          style={{
            background: '#f0f2f5',
            padding: '20px'
          }}>
          
          {children}
        </main>
      </div>
    </div>);

}