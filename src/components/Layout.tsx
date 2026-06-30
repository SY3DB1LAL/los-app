import React from 'react';
export function Layout({ children }: {children: React.ReactNode;}) {
  return (
    <div className="flex h-screen w-full bg-white text-black">
      {/* Sidebar */}
      <aside className="w-64 border-r border-gray-200 bg-white flex flex-col">
        {/* Empty sidebar */}
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-white overflow-auto">{children}</main>
    </div>);

}