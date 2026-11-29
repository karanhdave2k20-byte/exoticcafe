import React, { useState } from 'react';
import { Newspaper, ExternalLink, Globe, Sparkles } from 'lucide-react';

interface NewsArticle {
  id: string;
  category: string;
  title: string;
  summary: string;
  time: string;
  source: string;
  lang: 'en' | 'hi' | 'gu';
}

const NEWS_DATA: NewsArticle[] = [
  {
    id: '1',
    category: 'Coffee & Gastronomy',
    title: 'Specialty Arabica Cultivation Surges Across Southern Highlands',
    summary: 'Coffee farmers and micro-roasteries report record demand for single-origin anaerobic beans in India.',
    time: '20m ago',
    source: 'Culinary Daily',
    lang: 'en',
  },
  {
    id: '2',
    category: 'Tech & Lifestyle',
    title: 'Smart Cafés Adopt QR & Ambient Music Integration For Social Dining',
    summary: 'Diners enjoy split-billing, personalized tables, and interactive tabletop games directly from their phones.',
    time: '1h ago',
    source: 'TechPulse',
    lang: 'en',
  },
  {
    id: '3',
    category: 'Food Trends',
    title: 'Wood-Fired Sourdough Pizzas Become Top Choice For Casual Dining',
    summary: 'Artisanal sourdough crusts paired with fresh buffalo mozzarella dominate weekend café orders.',
    time: '2h ago',
    source: 'Foodie Guide',
    lang: 'en',
  },
  {
    id: '4',
    category: 'खान-पान और स्वाद',
    title: 'भारत में स्पेशल कॉफ़ी और आर्टिसनल ब्रू की लोकप्रियता में भारी उछाल',
    summary: 'युवाओं के बीच एस्प्रेसो, हेज़लनट लाटे और कोल्ड ब्रू की मांग तेजी से बढ़ रही है।',
    time: '40m ago',
    source: 'दैनिक भोजन',
    lang: 'hi',
  },
  {
    id: '5',
    category: 'ટેક અને ફૂડ',
    title: 'કનેક્ટઆઇક્યુ સ્માર્ટ ડાઇનિંગ: હવે ટેબલ પરથી સીધું ઓર્ડર અને લાઇવ ટ્રેકિંગ',
    summary: 'કેફેમાં મિત્રો સાથે બિલ સ્પ્લિટ અને ક્રિકેટ સ્કોરબોર્ડ જોવાની સુવિધા ગ્રાહકોને ખૂબ પસંદ આવી રહી છે.',
    time: '30m ago',
    source: 'ગુજરાત સમાચાર ટેક',
    lang: 'gu',
  },
  {
    id: '6',
    category: 'કેફે કલ્ચર',
    title: 'વુડ-ફાયર્ડ પિઝા અને પેરી-પેરી ફ્રાઈસ બન્યા સુરતના યુવાનોના ફેવરિટ',
    summary: 'મિત્રો સાથે સાંજની મુલાકાતમાં ટેબલ સાઇડ ઓર્ડરિંગનો નવો ટ્રેન્ડ જોવા મળી રહ્યો છે.',
    time: '1h ago',
    source: 'સૌરાષ્ટ્ર સમાચાર',
    lang: 'gu',
  },
];

export const NewsView: React.FC = () => {
  const [selectedLang, setSelectedLang] = useState<'en' | 'hi' | 'gu'>('en');

  const filteredNews = NEWS_DATA.filter((n) => n.lang === selectedLang);

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-black text-slate-900">Café Buzz & News</h3>
          <p className="text-[11px] text-slate-500">Curated headlines across coffee, tech & culture</p>
        </div>

        {/* Language Switcher */}
        <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-xl border border-slate-200">
          <button
            onClick={() => setSelectedLang('en')}
            className={`px-2 py-1 rounded-lg text-[10px] font-bold cursor-pointer transition-all ${
              selectedLang === 'en' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'
            }`}
          >
            EN
          </button>
          <button
            onClick={() => setSelectedLang('hi')}
            className={`px-2 py-1 rounded-lg text-[10px] font-bold cursor-pointer transition-all ${
              selectedLang === 'hi' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'
            }`}
          >
            हिंदी
          </button>
          <button
            onClick={() => setSelectedLang('gu')}
            className={`px-2 py-1 rounded-lg text-[10px] font-bold cursor-pointer transition-all ${
              selectedLang === 'gu' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'
            }`}
          >
            ગુજરાતી
          </button>
        </div>
      </div>

      <div className="space-y-2.5">
        {filteredNews.map((news) => (
          <div
            key={news.id}
            className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs space-y-1.5"
          >
            <div className="flex items-center justify-between text-[10px]">
              <span className="font-extrabold text-brand-700 bg-brand-50 px-2 py-0.5 rounded-full border border-brand-200">
                {news.category}
              </span>
              <span className="text-slate-400 font-medium">{news.time}</span>
            </div>

            <h4 className="font-bold text-xs text-slate-900 leading-snug">{news.title}</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed">{news.summary}</p>

            <div className="flex items-center justify-between pt-1 border-t border-slate-100 text-[10px] text-slate-400">
              <span className="font-semibold text-slate-600">{news.source}</span>
              <span className="text-brand-600 font-bold flex items-center gap-0.5">
                Verified News <Sparkles className="w-2.5 h-2.5" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
