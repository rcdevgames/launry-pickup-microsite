// Komponen popup selamat datang: Full-page overlay yang muncul di load pertama.
// Fitur: Click anywhere to close, smooth scroll to top, responsive, a11y.
import React from 'react';

function WelcomeModal({ isVisible, onClose }) {
  if (!isVisible) return null;

  const handleOverlayClick = (e) => {
    // Close only if clicking on the overlay itself, not child elements
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  const handleClose = () => {
    onClose();
    // Smooth scroll to top after popup closes
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }, 100);
  };

  return (
    <div
      className="modal-overlay flex items-center justify-center bg-black bg-opacity-90 backdrop-blur-sm transition-opacity duration-300"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-title"
    >
      <div className="relative max-w-2xl mx-4 bg-[var(--card-bg)] rounded-lg shadow-2xl overflow-hidden transform transition-all duration-300 scale-95 hover:scale-100">
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[var(--fg-primary)] bg-opacity-20 hover:bg-opacity-30 transition-colors"
          aria-label="Tutup popup"
        >
          <svg className="w-6 h-6 text-[var(--fg-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Content */}
        <div className="p-8 text-center">
          {/* Icon */}
          <div className="mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-[var(--accent)] rounded-full mb-4">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
              </svg>
            </div>
            <h1 id="welcome-title" className="text-3xl font-bold text-[var(--fg-primary)] mb-2">
              Selamat Datang di Laundry Service
            </h1>
            <p className="text-lg text-[var(--fg-primary)] opacity-75">
              Layanan Laundry Premium dengan Antar Jemput
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="p-4 bg-[var(--input-bg)] rounded-lg">
              <div className="text-2xl mb-2">🚚</div>
              <h3 className="font-semibold text-[var(--fg-primary)] mb-1">Antar Jemput</h3>
              <p className="text-sm text-[var(--fg-primary)] opacity-75">Gratis jemput dan antar pakaian</p>
            </div>
            <div className="p-4 bg-[var(--input-bg)] rounded-lg">
              <div className="text-2xl mb-2">⚡</div>
              <h3 className="font-semibold text-[var(--fg-primary)] mb-1">Express Service</h3>
              <p className="text-sm text-[var(--fg-primary)] opacity-75">Layanan cepat 6-24 jam</p>
            </div>
            <div className="p-4 bg-[var(--input-bg)] rounded-lg">
              <div className="text-2xl mb-2">💯</div>
              <h3 className="font-semibold text-[var(--fg-primary)] mb-1">Garansi Kualitas</h3>
              <p className="text-sm text-[var(--fg-primary)] opacity-75">Hasil cucian sesuai standar</p>
            </div>
          </div>

          {/* CTA */}
          <div className="space-y-4">
            <button
              onClick={handleClose}
              className="w-full py-4 px-8 bg-[var(--accent)] text-white rounded-lg font-semibold text-lg hover:bg-blue-600 focus:ring-2 focus:ring-offset-2 focus:ring-[var(--accent)] transition-colors"
            >
              Mulai Pesan Laundry
            </button>
            <p className="text-sm text-[var(--fg-primary)] opacity-60">
              Klik di mana saja untuk menutup popup ini
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WelcomeModal;