// Orders Service: Fungsi-fungsi khusus untuk API orders
// Fitur: Create order, get order status, update order, etc.
import { apiService } from './api.js';

class OrdersService {
  /**
   * Membuat order baru
   */
  async createOrder(orderData) {
    try {
      console.log('Creating new order:', orderData);
      const response = await apiService.post('/orders', orderData);

      // Show success notification
      if (response.success) {
        // SweetAlert2 success modal will be handled by the component
        console.log('Order created successfully:', response);
      }

      return response;
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  }

  /**
   * Mendapatkan status order berdasarkan ID
   */
  async getOrderStatus(orderId) {
    try {
      const response = await apiService.get(`/orders/${orderId}/status`);
      return response;
    } catch (error) {
      console.error('Error fetching order status:', error);
      throw error;
    }
  }

  /**
   * Mendapatkan daftar order user
   */
  async getUserOrders(userId, params = {}) {
    try {
      const response = await apiService.get(`/users/${userId}/orders`, params);
      return response;
    } catch (error) {
      console.error('Error fetching user orders:', error);
      throw error;
    }
  }

  /**
   * Update status order
   */
  async updateOrderStatus(orderId, status, notes = '') {
    try {
      const response = await apiService.put(`/orders/${orderId}/status`, {
        status,
        notes,
        updatedAt: new Date().toISOString()
      });
      return response;
    } catch (error) {
      console.error('Error updating order status:', error);
      throw error;
    }
  }

  /**
   * Cancel order
   */
  async cancelOrder(orderId, reason = '') {
    try {
      const response = await apiService.put(`/orders/${orderId}/cancel`, {
        reason,
        cancelledAt: new Date().toISOString()
      });
      return response;
    } catch (error) {
      console.error('Error cancelling order:', error);
      throw error;
    }
  }

  /**
   * Upload bukti pembayaran
   */
  async uploadPaymentProof(orderId, file, onProgress) {
    try {
      const response = await apiService.upload(
        `/orders/${orderId}/payment-proof`,
        file,
        onProgress
      );
      return response;
    } catch (error) {
      console.error('Error uploading payment proof:', error);
      throw error;
    }
  }

  /**
   * Validasi data order sebelum dikirim
   */
  validateOrderData(orderData) {
    const errors = [];

    // Validasi nama
    if (!orderData.name || orderData.name.trim().length < 2) {
      errors.push('Nama lengkap minimal 2 karakter');
    }

    // Validasi nomor WhatsApp
    if (!orderData.whatsapp || !/^(\+62|62|0)[8-9][0-9]{7,11}$/.test(orderData.whatsapp)) {
      errors.push('Format nomor WhatsApp tidak valid');
    }

    // Validasi alamat
    if (!orderData.address || orderData.address.trim().length < 10) {
      errors.push('Alamat minimal 10 karakter');
    }

    // Validasi paket yang dipilih
    if (!orderData.planId) {
      errors.push('Pilih paket laundry terlebih dahulu');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  /**
   * Format data order untuk API
   */
  formatOrderData(formData, pricingPlans) {
    const selectedPlan = pricingPlans.find(plan => plan.id === formData.planId);

    return {
      customer: {
        name: formData.name.trim(),
        whatsapp: formData.whatsapp.trim(),
        address: formData.address.trim()
      },
      order: {
        planId: formData.planId,
        planName: selectedPlan?.name || 'Unknown',
        weight: parseFloat(formData.weight) || 0,
        price: this.calculateOrderPrice(formData, pricingPlans),
        estimatedTime: selectedPlan?.estimatedTime || '1-2 hari'
      },
      metadata: {
        source: 'web',
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent
      }
    };
  }

  /**
   * Menghitung total harga order
   */
  calculateOrderPrice(orderData, pricingPlans) {
    const plan = pricingPlans.find(p => p.id === orderData.planId);
    if (!plan) return 0;

    const weight = parseFloat(orderData.weight) || 0;
    let price = plan.price * weight;

    // Minimum order
    if (plan.minOrder && weight < plan.minOrder) {
      price = plan.price * plan.minOrder;
    }

    return price;
  }
}

// Export singleton instance
export const ordersService = new OrdersService();
export default ordersService;