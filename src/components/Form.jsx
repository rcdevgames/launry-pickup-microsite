// Komponen form: Input nama, WhatsApp, alamat dengan React Hook Form + Yup validation.
// Fitur: Real-time validation, SweetAlert2 modals, API integration, better UX, a11y support.
import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Swal from 'sweetalert2';
import ordersService from '../services/orders.js';
import pricingService from '../services/pricing.js';

// Validation schema dengan Yup
const validationSchema = yup.object({
  name: yup
    .string()
    .required('Nama lengkap wajib diisi')
    .min(2, 'Nama minimal 2 karakter')
    .max(50, 'Nama maksimal 50 karakter')
    .matches(/^[a-zA-Z\s]+$/, 'Nama hanya boleh berisi huruf dan spasi'),
  whatsapp: yup
    .string()
    .required('Nomor WhatsApp wajib diisi')
    .matches(/^(\+62|62|0)[8-9][0-9]{7,11}$/, 'Format nomor WhatsApp tidak valid (contoh: +628123456789)')
    .min(10, 'Nomor WhatsApp minimal 10 digit')
    .max(15, 'Nomor WhatsApp maksimal 15 digit'),
  address: yup
    .string()
    .required('Alamat lengkap wajib diisi')
    .min(10, 'Alamat minimal 10 karakter')
    .max(200, 'Alamat maksimal 200 karakter')
});

function Form() {
  const [loading, setLoading] = useState(false);
  const [pricingPlans, setPricingPlans] = useState([]);

  // Setup React Hook Form dengan Yup resolver
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch
  } = useForm({
    resolver: yupResolver(validationSchema),
    mode: 'onBlur', // Validate on blur
    defaultValues: {
      name: '',
      whatsapp: '',
      address: ''
    }
  });

  // Watch form values untuk real-time feedback
  const watchedValues = watch();

  // Load pricing plans on component mount
  useEffect(() => {
    const loadPricingPlans = async () => {
      try {
        const response = await pricingService.getPricingPlans();
        setPricingPlans(response.plans);
      } catch (error) {
        console.error('Error loading pricing plans:', error);
        // Fallback to dummy data
        const dummyData = await pricingService.getDummyPricingData();
        setPricingPlans(dummyData.plans);
      }
    };

    loadPricingPlans();
  }, []);

  const onSubmit = async (data) => {
    setLoading(true);

    try {
      // Validate order data
      const validation = ordersService.validateOrderData(data);
      if (!validation.isValid) {
        await Swal.fire({
          icon: 'warning',
          title: 'Data Belum Lengkap',
          html: validation.errors.map(error => `• ${error}`).join('<br>'),
          confirmButtonText: 'Perbaiki',
          confirmButtonColor: '#007ACC'
        });
        return;
      }

      // Format order data
      const orderData = ordersService.formatOrderData(data, pricingPlans);

      // Create order using service
      const response = await ordersService.createOrder(orderData);

      // Success modal dengan SweetAlert2
      await Swal.fire({
        icon: 'success',
        title: 'Order Berhasil Dibuat!',
        html: `
          <div class="text-left">
            <p><strong>Order ID:</strong> ${response.orderId || 'N/A'}</p>
            <p><strong>Paket:</strong> ${data.planName}</p>
            <p><strong>Total Harga:</strong> Rp ${response.totalPrice?.toLocaleString() || 'N/A'}</p>
            <p><strong>Estimasi:</strong> ${response.estimatedTime || 'N/A'}</p>
            <p class="mt-3 text-sm text-gray-600">Kami akan menghubungi Anda segera melalui WhatsApp untuk konfirmasi.</p>
          </div>
        `,
        confirmButtonText: 'Tutup',
        confirmButtonColor: '#007ACC',
        timer: 8000,
        timerProgressBar: true,
        showClass: {
          popup: 'animate__animated animate__fadeInDown'
        },
        hideClass: {
          popup: 'animate__animated animate__fadeOutUp'
        }
      });

      reset(); // Reset form setelah berhasil
    } catch (error) {
      console.error('Order submission error:', error);

      // Error modal dengan SweetAlert2
      await Swal.fire({
        icon: 'error',
        title: 'Gagal Membuat Order',
        text: error.message || 'Terjadi kesalahan saat mengirim pesanan. Silakan coba lagi.',
        confirmButtonText: 'Coba Lagi',
        confirmButtonColor: '#007ACC',
        showClass: {
          popup: 'animate__animated animate__fadeInDown'
        },
        hideClass: {
          popup: 'animate__animated animate__fadeOutUp'
        }
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-[var(--card-bg)] p-6 rounded-lg shadow-md border border-[var(--border)]">
      <h2 className="text-xl font-semibold mb-4 text-[var(--fg-primary)]">Pesan Laundry Pickup</h2>

      <div className="space-y-4">
        {/* Name Field */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-[var(--fg-primary)] mb-1">
            Nama Lengkap <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="name"
            {...register('name')}
            className={`w-full p-3 border rounded-md bg-[var(--input-bg)] text-[var(--fg-primary)] focus:ring-2 focus:ring-[var(--accent)] focus:outline-none transition-colors ${
              errors.name ? 'border-red-500 dark:border-red-400' : 'border-[var(--border)]'
            }`}
            placeholder="Masukkan nama lengkap Anda"
            aria-invalid={errors.name ? 'true' : 'false'}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400" role="alert">
              {errors.name.message}
            </p>
          )}
        </div>

        {/* WhatsApp Field */}
        <div>
          <label htmlFor="whatsapp" className="block text-sm font-medium text-[var(--fg-primary)] mb-1">
            Nomor WhatsApp <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            id="whatsapp"
            {...register('whatsapp')}
            className={`w-full p-3 border rounded-md bg-[var(--input-bg)] text-[var(--fg-primary)] focus:ring-2 focus:ring-[var(--accent)] focus:outline-none transition-colors ${
              errors.whatsapp ? 'border-red-500 dark:border-red-400' : 'border-[var(--border)]'
            }`}
            placeholder="Contoh: +628123456789"
            aria-invalid={errors.whatsapp ? 'true' : 'false'}
          />
          {errors.whatsapp && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400" role="alert">
              {errors.whatsapp.message}
            </p>
          )}
        </div>

        {/* Address Field */}
        <div>
          <label htmlFor="address" className="block text-sm font-medium text-[var(--fg-primary)] mb-1">
            Alamat Lengkap <span className="text-red-500">*</span>
          </label>
          <textarea
            id="address"
            {...register('address')}
            rows="3"
            className={`w-full p-3 border rounded-md bg-[var(--input-bg)] text-[var(--fg-primary)] focus:ring-2 focus:ring-[var(--accent)] focus:outline-none transition-colors resize-vertical ${
              errors.address ? 'border-red-500 dark:border-red-400' : 'border-[var(--border)]'
            }`}
            placeholder="Masukkan alamat lengkap untuk penjemputan"
            aria-invalid={errors.address ? 'true' : 'false'}
          />
          {errors.address && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400" role="alert">
              {errors.address.message}
            </p>
          )}
          <p className="mt-1 text-xs text-[var(--fg-primary)] opacity-60">
            {watchedValues.address?.length || 0}/200 karakter
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full p-3 bg-[var(--accent)] text-white rounded-md hover:bg-blue-600 focus:ring-2 focus:ring-offset-2 focus:ring-[var(--accent)] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium"
        >
          {loading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Mengirim Pesanan...
            </span>
          ) : (
            'Kirim Pesanan'
          )}
        </button>
      </div>
    </form>
  );
}

export default Form;