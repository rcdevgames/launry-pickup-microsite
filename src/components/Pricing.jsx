// Komponen pricing section: Daftar harga laundry dengan lazy loading dan shimmer effect.
// Fitur: API integration, caching, loading states, error handling.
import React, { useState, useEffect } from 'react';
import pricingService from '../services/pricing.js';
import Shimmer from './Shimmer.jsx';

function Pricing() {
  const [pricingPlans, setPricingPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPricingData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Simulate loading delay for better UX
        await new Promise(resolve => setTimeout(resolve, 1000));

        const response = await pricingService.getPricingPlans();
        console.log('API Response:', response);

        // Handle different response structures
        let plans = [];
        if (response && Array.isArray(response.plans)) {
          plans = response.plans;
        } else if (response && Array.isArray(response)) {
          plans = response;
        } else if (response && response.data && Array.isArray(response.data)) {
          plans = response.data;
        } else {
          throw new Error('Invalid response structure');
        }

        setPricingPlans(plans);
      } catch (err) {
        console.error('Error loading pricing data:', err);
        setError('Gagal memuat data harga. Menggunakan data default.');
        // Fallback to dummy data
        const dummyData = await pricingService.getDummyPricingData();
        console.log('Using dummy pricing data:', dummyData);
        setPricingPlans(dummyData.plans || []);
      } finally {
        setLoading(false);
      }
    };

    fetchPricingData();
  }, []);

  // Show shimmer loading effect
  if (loading) {
    return <Shimmer />;
  }

  // Show error state if needed
  if (error && (!pricingPlans || pricingPlans.length === 0)) {
    return (
      <section className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
        <div className="text-center">
          <div className="text-red-500 dark:text-red-400 mb-4">
            <svg className="w-16 h-16 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-200 mb-2">Gagal Memuat Data</h3>
          <p className="text-gray-600 dark:text-gray-300 opacity-75 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 transition-colors"
          >
            Coba Lagi
          </button>
        </div>
      </section>
    );
  }

  // Safety check: ensure pricingPlans is valid before rendering
  if (!pricingPlans || !Array.isArray(pricingPlans) || pricingPlans.length === 0) {
    return (
      <section className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
        <div className="text-center">
          <div className="text-yellow-500 dark:text-yellow-400 mb-4">
            <svg className="w-16 h-16 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-200 mb-2">Data Tidak Tersedia</h3>
          <p className="text-gray-600 dark:text-gray-300 opacity-75 mb-4">Saat ini tidak ada paket harga yang tersedia.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold mb-2 text-blue-600 dark:text-blue-400">Daftar Harga Laundry</h2>
        <p className="text-gray-600 dark:text-gray-300 opacity-75">
          Pilih paket yang sesuai dengan kebutuhan Anda
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {pricingPlans.map((plan) => (
          <div
            key={plan.id}
            className={`relative p-6 rounded-lg border-2 transition-all duration-200 hover:shadow-lg ${
              plan.color
            } ${plan.popular ? 'transform scale-105' : ''} bg-white dark:bg-gray-800`}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg dark:bg-blue-500 dark:text-white">
                  Paling Populer
                </span>
              </div>
            )}

            <div className="text-center mb-4">
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-200 mb-1">
                {plan.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 opacity-60 mb-2">
                {plan.description}
              </p>
              <div className="flex items-baseline justify-center">
                <span className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                  {plan.price}
                </span>
                <span className="text-lg text-gray-600 dark:text-gray-300 opacity-60 ml-1">
                  {plan.perUnit}
                </span>
              </div>
            </div>

            <ul className="space-y-2 mb-6">
              {plan.features.map((feature, index) => (
                <li key={index} className="flex items-start text-sm text-gray-600 dark:text-gray-300">
                  <span className="text-green-500 dark:text-green-400 mr-2 mt-0.5">✓</span>
                  {feature}
                </li>
              ))}
            </ul>

            <button
              className={`w-full py-3 px-4 rounded-md font-medium transition-colors ${
                plan.popular
                  ? 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:bg-blue-500 dark:hover:bg-blue-600'
                  : 'bg-gray-50 hover:bg-gray-100 text-gray-700 hover:text-gray-900 focus:ring-2 focus:ring-offset-2 focus:ring-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white'
              }`}
              onClick={() => {
                // Scroll to form
                document.getElementById('booking-form')?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start'
                });
              }}
            >
              Pilih Paket Ini
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-700 rounded-md">
        <div className="flex items-start">
          <span className="text-yellow-600 dark:text-yellow-400 mr-2">💡</span>
          <div className="text-sm text-[var(--fg-primary)] dark:text-gray-200">
            <p className="font-medium mb-1 text-[var(--fg-primary)] dark:text-gray-200">Tips Hemat:</p>
            <p className="text-[var(--fg-primary)] dark:text-gray-200">Paket Cuci + Setrika adalah pilihan terpopuler dengan harga terbaik untuk kualitas premium.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Pricing;