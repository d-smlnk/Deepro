import { Home } from 'lucide-react';
import { LanguageProvider } from './context/LanguageContext';
import { HomePage } from './components/HomePage';

export default function Page() {
  return (
    <LanguageProvider>
      <HomePage />
    </LanguageProvider>
  );
}
