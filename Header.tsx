
import React from 'react';
import { Languages, FileText } from 'lucide-react';
import { Language } from '../types';

interface HeaderProps {
  t: any;
  language: Language;
  toggleLanguage: () => void;
  openReports: () => void;
}

const Header: React.FC<HeaderProps> = ({ t, language, toggleLanguage, openReports }) => {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 z-50 px-6 flex items-center shadow-md">
      {/* Far Left Buttons */}
      <div className="flex items-center space-x-2 rtl:space-x-reverse">
        <button 
          onClick={toggleLanguage}
          className="p-2.5 rounded-xl hover:bg-blue-50 text-blue-600 transition-all flex items-center gap-2 border border-transparent hover:border-blue-100"
        >
          <Languages size={20} />
          <span className="text-sm font-semibold">{t.languageToggle}</span>
        </button>
        <button 
          onClick={openReports}
          className="p-2.5 rounded-xl hover:bg-blue-50 text-blue-600 transition-all flex items-center gap-2 border border-transparent hover:border-blue-100"
        >
          <FileText size={20} />
          <span className="text-sm font-semibold">{t.reports}</span>
        </button>
      </div>

      {/* Centered Title */}
      <div className="absolute left-1/2 -translate-x-1/2">
        <h1 className="text-2xl font-black tracking-tight text-gray-800 uppercase">
          {t.title}
        </h1>
      </div>
    </header>
  );
};

export default Header;
