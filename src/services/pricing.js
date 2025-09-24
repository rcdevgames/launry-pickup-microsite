// Pricing Service: Fungsi-fungsi khusus untuk API pricing
// Fitur: Get pricing plans, calculate prices, get promotions, etc.
import { apiService } from './api.js';

class PricingService {
  // Cache untuk menyimpan data pricing (untuk performa)
  static pricingCache = null;
  static cacheTimestamp = 0;
  static CACHE_DURATION = 5 * 60 * 1000; // 5 menit

  /**
   * Mendapatkan semua paket pricing
   */
  async getPricingPlans() {
    try {
      // Cek cache terlebih dahulu
      if (this.isCacheValid()) {
        console.log('Using cached pricing data');
        return PricingService.pricingCache;
      }

      console.log('Fetching fresh pricing data from API');
      const response = await apiService.get('/pricing');
      console.log('Raw API response:', response);

      // Ensure response has the expected structure
      let processedResponse = response;

      // If response is an array, wrap it in the expected structure
      if (Array.isArray(response)) {
        processedResponse = { plans: response };
      } else if (response && typeof response === 'object' && !response.plans) {
        // If response doesn't have plans property, assume the whole response is plans
        processedResponse = { plans: response };
      }

      // Update cache
      PricingService.pricingCache = processedResponse;
      PricingService.cacheTimestamp = Date.now();

      return processedResponse;
    } catch (error) {
      console.error('Error fetching pricing plans:', error);

      // Fallback ke data dummy jika API gagal
      const dummyData = this.getDummyPricingData();
      console.log('Using dummy pricing data as fallback:', dummyData);
      return dummyData;
    }
  }

  /**
   * Mendapatkan paket pricing berdasarkan kategori
   */
  async getPricingByCategory(category) {
    try {
      const response = await this.getPricingPlans();
      const plans = response.plans || [];
      return plans.filter(plan => plan.category === category);
    } catch (error) {
      console.error('Error fetching pricing by category:', error);
      return [];
    }
  }

  /**
   * Mendapatkan paket pricing yang populer
   */
  async getPopularPlans() {
    try {
      const response = await this.getPricingPlans();
      const plans = response.plans || [];
      return plans.filter(plan => plan.popular);
    } catch (error) {
      console.error('Error fetching popular plans:', error);
      return [];
    }
  }

  /**
   * Menghitung harga berdasarkan berat dan paket
   */
  calculatePrice(weight, planId, plans) {
    const plan = plans.find(p => p.id === planId);
    if (!plan) return 0;

    let price = plan.price * weight;

    // Tambahkan biaya minimum order jika ada
    if (plan.minOrder && weight < plan.minOrder) {
      price = Math.max(price, plan.price * plan.minOrder);
    }

    return price;
  }

  /**
   * Mendapatkan estimasi waktu pengerjaan
   */
  getEstimatedTime(planId, plans) {
    const plan = plans.find(p => p.id === planId);
    return plan?.estimatedTime || '1-2 hari';
  }

  /**
   * Cek apakah cache masih valid
   */
  isCacheValid() {
    if (!PricingService.pricingCache) return false;

    const now = Date.now();
    return (now - PricingService.cacheTimestamp) < PricingService.CACHE_DURATION;
  }

  /**
   * Data dummy sebagai fallback
   */
  getDummyPricingData() {
    return {
      plans: [
        {
          id: 'basic',
          name: 'Cuci Kering',
          price: 8000,
          perUnit: '/kg',
          description: 'Cuci dan kering tanpa setrika',
          features: [
            '✓ Cuci mesin berkualitas',
            '✓ Pengering cepat',
            '✓ Wangi tahan lama',
            '✓ Minimum order 3kg'
          ],
          popular: false,
          color: 'border-gray-200 hover:border-gray-300 dark:border-gray-600 dark:hover:border-gray-500',
          category: 'basic',
          minOrder: 3,
          estimatedTime: '6-8 jam'
        },
        {
          id: 'standard',
          name: 'Cuci + Setrika',
          price: 12000,
          perUnit: '/kg',
          description: 'Layanan lengkap cuci dan setrika',
          features: [
            '✓ Cuci mesin premium',
            '✓ Setrika rapi dan presisi',
            '✓ Lipat dan packing',
            '✓ Minimum order 2kg',
            '✓ Express 1 hari'
          ],
          popular: true,
          color: 'border-[var(--accent)] hover:border-blue-400 bg-blue-50 dark:bg-blue-900/20',
          category: 'standard',
          minOrder: 2,
          estimatedTime: '1 hari'
        },
        {
          id: 'premium',
          name: 'VIP Express',
          price: 18000,
          perUnit: '/kg',
          description: 'Layanan premium dengan antar jemput',
          features: [
            '✓ Cuci + setrika premium',
            '✓ Antar jemput gratis',
            '✓ Express 6 jam',
            '✓ Parfum premium',
            '✓ Minimum order 1kg',
            '✓ Garansi kepuasan'
          ],
          popular: false,
          color: 'border-purple-200 hover:border-purple-300 dark:border-purple-600 dark:hover:border-purple-500',
          category: 'premium',
          minOrder: 1,
          estimatedTime: '6 jam'
        }
      ],
      promotions: [
        {
          id: 'promo1',
          title: 'Diskon 20% Member Baru',
          description: 'Diskon khusus untuk pelanggan baru dengan minimal order 5kg',
          discount: 20,
          validUntil: '2024-12-31',
          applicablePlans: ['basic', 'standard']
        }
      ],
      lastUpdated: new Date().toISOString()
    };
  }
}

// Export singleton instance
export const pricingService = new PricingService();
export default pricingService;