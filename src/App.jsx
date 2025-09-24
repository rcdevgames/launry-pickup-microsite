// Main app: Layout microsite dengan header (toggle tema), pricing section, form, footer. Semantik: <header>, <main>, <footer>. Responsif: flex-col pada mobile. A11y: aria-label untuk toggle.
import React, { useState, useEffect } from 'react';
import Form from './components/Form.jsx';
import Pricing from './components/Pricing.jsx';
import WelcomeModal from './components/WelcomeModal.jsx';

function App() {
  const [theme, setTheme] = useState(() => {
    // Initialize theme from localStorage or system preference
    try {
      const savedTheme = localStorage.getItem('laundry-theme');
      if (savedTheme) {
        return savedTheme;
      }
      // Check system preference
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    } catch (error) {
      console.log('localStorage not available for theme');
    }
    return 'light';
  }); // State lokal untuk tema, tanpa API.
  const [showWelcomeModal, setShowWelcomeModal] = useState(false); // State untuk popup selamat datang

  // Apply theme on component mount and when theme changes
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    document.documentElement.setAttribute('data-theme', theme);

    // Save theme preference
    try {
      localStorage.setItem('laundry-theme', theme);
    } catch (error) {
      console.log('localStorage not available for theme');
    }
  }, [theme]);

  useEffect(() => {
    // Cek apakah user sudah pernah mengunjungi situs (first visit detection)
    // Gunakan try-catch untuk handle error localStorage di private browsing
    try {
      const hasVisited = localStorage.getItem('laundry-visited');
      const visitedTime = localStorage.getItem('laundry-visited-time');
      const now = Date.now();

      // Jika belum pernah visit ATAU sudah lebih dari 24 jam (untuk testing)
      if (!hasVisited || (visitedTime && (now - parseInt(visitedTime)) > 86400000)) {
        // Update waktu visit
        localStorage.setItem('laundry-visited-time', now.toString());

        // Tampilkan modal setelah komponen mount
        const timer = setTimeout(() => {
          setShowWelcomeModal(true);
        }, 500); // Delay kecil untuk smooth loading

        return () => clearTimeout(timer);
      }
    } catch (error) {
      // Fallback jika localStorage tidak tersedia
      console.log('localStorage not available, showing modal');
      setTimeout(() => {
        setShowWelcomeModal(true);
      }, 500);
    }
  }, []);

  const handleCloseModal = () => {
    setShowWelcomeModal(false);
    try {
      localStorage.setItem('laundry-visited', 'true'); // Mark sebagai sudah pernah visit
      localStorage.setItem('laundry-visited-time', Date.now().toString()); // Update waktu visit
    } catch (error) {
      console.log('localStorage not available when closing modal');
    }
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);

    // Toggle dark class for Tailwind CSS dark mode
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Also update data-theme for CSS variables (backward compatibility)
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <header className="bg-gray-100 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4 shadow-sm">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">Laundry Pickup Service</h1>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {/* Inline SVG icon (Heroicons-inspired) */}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {theme === 'light' ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.0 0 0012 21a9.003 9.0 0 008.354-5.646z" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              )}
            </svg>
          </button>
        </div>
      </header>
      <main className="flex-1 p-4">
        <div className="max-w-6xl mx-auto space-y-8">
          <Pricing />
          <div id="booking-form">
            <Form />
          </div>
        </div>
      </main>
      <footer className="bg-gray-100 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-4 text-center text-sm text-gray-600 dark:text-gray-300 opacity-75">
        <p>&copy; 2023 Laundry Service. All rights reserved.</p>
      </footer>

      {/* Welcome Modal - tampil di atas semua konten */}
      <WelcomeModal
        isVisible={showWelcomeModal}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;