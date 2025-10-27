// ✅ صفحة نجاح الدفع (محسنة بالألوان الرسمية)
// استيراد hooks من React و react-router-dom
import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
// استيراد hook السلة لمسحها بعد نجاح الدفع
import { useCart } from '../context/CartContext';

// تعريف مكون صفحة نجاح الدفع
const PaymentSuccess = () => {
  // استخدام hook useSearchParams للوصول لمتغيرات الـ URL (زي success و order_id)
  const [searchParams] = useSearchParams();
  // استخدام hook useNavigate للتوجيه بين الصفحات
  const navigate = useNavigate();
  // استخدام hook useCart للحصول على دالة مسح السلة
  const { clearCart } = useCart();
  // حالة لتتبع عملية التحقق من الدفع
  const [loading, setLoading] = useState(true);

  // useEffect لتشغيل الكود عند تحميل المكون أو تغيير متغيرات الـ URL
  useEffect(() => {
    // دالة غير متزامنة لتحديث حالة الدفع
    const updatePayment = async () => {
      // الحصول على قيم success و order_id من الـ URL
      const success = searchParams.get('success');
      const orderId = searchParams.get('order_id');

      // لو الدفع نجح وفيه orderId
      if (success === 'true' && orderId) {
        try {
          // تحديث حالة الدفع في السيرفر
          // الحصول على التوكين من localStorage
          const token = localStorage.getItem('token');
          // إرسال طلب PUT للسيرفر لتحديث حالة الطلب إلى مدفوع
          await fetch(`${import.meta.env.VITE_API_URL}/orders/${orderId}/payment`, {
            method: 'PUT',
            headers: {
              'Authorization': `Bearer ${token}`,
            },
          });
        } catch (error) {
          console.error('Error updating payment:', error);
        }
        
        // مسح السلة من الـ context
        clearCart();
        // مسح معلومات الشحن من localStorage
        localStorage.removeItem('shippingInfo');
        // إيقاف حالة التحميل
        setLoading(false);
      } else {
        // لو الدفع فشل أو مفيش orderId، يتم توجيه المستخدم لصفحة السلة
        navigate('/cart');
      }
    };

    // استدعاء دالة تحديث الدفع
    updatePayment();
  }, [searchParams, clearCart, navigate]);

  // عرض شاشة التحميل أثناء التحقق
  if (loading) {
    return (
      <div className="min-h-screen bg-emerald-50 dark:bg-gray-900 flex items-center justify-center transition-colors duration-300">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-emerald-500 mx-auto mb-4"></div>
          <p className="text-gray-700 dark:text-gray-300">جاري التحقق من الدفع...</p>
        </div>
      </div>
    );
  }

  // إرجاع JSX الخاص بصفحة نجاح الدفع
  return (
    <div className="min-h-screen bg-emerald-50 dark:bg-gray-900 flex items-center justify-center transition-colors duration-300">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 max-w-md text-center transition-colors duration-300">
        <div className="mb-6">
          <div className="w-24 h-24 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-14 h-14 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">تم الدفع بنجاح! 🎉</h1>
          <p className="text-gray-600 dark:text-gray-300">شكراً لك! تم استلام طلبك وسيتم معالجته قريباً.</p>
        </div>

        <div className="bg-blue-50 dark:bg-blue-900 rounded-lg p-4 mb-6 transition-colors duration-300">
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">رقم الطلب</p>
          <p className="font-mono font-bold text-blue-600 dark:text-blue-400">{searchParams.get('order_id')}</p>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => navigate('/orders')}
            className="w-full bg-emerald-600 text-white py-3 rounded-lg hover:bg-emerald-700 transition-colors duration-300"
          >
            عرض طلباتي
          </button>
          <button
            onClick={() => navigate('/products')}
            className="w-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 py-3 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-300"
          >
            متابعة التسوق
          </button>
        </div>
      </div>
    </div>
  );
};

// تصدير المكون
export default PaymentSuccess;
