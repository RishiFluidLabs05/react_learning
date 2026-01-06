import React, { useState } from 'react';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);

  const menuItems = [
    { name: 'Dashboard', category: 'General' },
    { name: 'Analytics', category: 'General' },
    // { name: 'Inventory', category: 'Management' },
    // { name: 'Orders', category: 'Management' },
    { name: 'Customers', category: 'Management' },
    // { name: 'Settings', category: 'System' },
    { name: 'Help Center', category: 'System' },
  ];

  // Grouping items by category (optional, for better UI)
  const categories = ['General', 'Management', 'System'];

  return (
    <div className={`h-screen bg-slate-900 text-slate-300 transition-all duration-300 flex flex-col ${isOpen ? 'w-64' : 'w-0 -ml-1'}`}>
      
      {/* Header */}
      <div className="p-6 flex items-center justify-between border-b border-slate-800">
        <h2 onClick={() => setIsOpen(!isOpen)} className={`font-bold text-white tracking-widest transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0'}`}>
          ADMIN PANEL
        </h2>
      </div>

      {/* Toggle Button (Floating outside when closed) */}
      {/* <button 
        onClick={() => setIsOpen(!isOpen)}
        className="absolute top-5 left-full ml-4 bg-slate-900 text-white p-2 rounded-md border border-slate-700 text-xs uppercase tracking-tighter hover:bg-slate-800"
      >
        {isOpen ? 'Close' : 'Menu'}
      </button> */}

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto py-4">
        {categories.map((cat) => (
          <div key={cat} className="mb-6">
            {isOpen && (
              <p className="px-6 text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-2">
                {cat}
              </p>
            )}
            <ul>
              {menuItems
                .filter((item) => item.category === cat)
                .map((item) => (
                  <li key={item.name}>
                    <a
                      href={`#${item.name.toLowerCase()}`}
                      className="block px-6 py-2.5 text-sm hover:bg-slate-800 hover:text-white transition-colors border-l-2 border-transparent hover:border-indigo-500"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer / Logout */}
      <div className="p-4 border-t border-slate-800">
        <button className="w-full text-left px-2 py-2 text-sm text-red-400 hover:text-red-300 transition-colors">
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default Sidebar;