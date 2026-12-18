/**
 * Ponto de entrada raiz da aplicação React da MAGALT – Logística e Tecnologia.
 */

import { LanguageProvider } from './i18n/LanguageContext';
import { HomePage } from './pages/HomePage';

export default function App() {
  return (
    <LanguageProvider>
      <HomePage />
    </LanguageProvider>
  );
}
