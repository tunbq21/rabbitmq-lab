import React, { createContext, useContext, useState } from 'react';
import { Lang, TranslationKey, translations } from './translations';

// --- Context Types ---
interface LangContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: TranslationKey) => string;
}

// --- Context Definition ---
const LangContext = createContext<LangContextValue>({
  lang: 'en',
  setLang: () => {},
  t: (key) => key,
});

// --- Provider Component ---
interface LangProviderProps {
  children: React.ReactNode;
}

export const LangProvider: React.FC<LangProviderProps> = ({ children }) => {
  // Mặc định ngôn ngữ là English
  const [lang, setLang] = useState<Lang>('en');

  // Hàm tra cứu chuỗi dịch, fallback về key nếu chưa có bản dịch
  const t = (key: TranslationKey): string => {
    return translations[lang][key] ?? key;
  };

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
};

// --- Custom Hook ---
export const useLang = (): LangContextValue => {
  return useContext(LangContext);
};
