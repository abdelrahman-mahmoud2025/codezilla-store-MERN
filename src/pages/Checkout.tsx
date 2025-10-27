// 💳 صفحة الدفع مع Stripe - ألوان Code2Z + Dark Mode + مودرن
// استيراد الأدوات اللازمة من React
import { useState } from 'react';
// استيراد hook للتنقل بين الصفحات
import { useNavigate } from 'react-router-dom';
// استيراد hook للوصول لبيانات السلة
import { useCart } from '../context/CartContext';
// استيراد hook للوصول لبيانات المستخدم
import { useAuth } from '../context/AuthContext';
// استيراد أداة الاتصال بالـ API
import api from '../utils/api';

// تعريف مكون صفحة إتمام الطلب
const Checkout = () => {
  // استخدام hooks للحصول على البيانات والدوال اللازمة
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  // حالة لتتبع عملية التحميل
  const [loading, setLoading] = useState(false);
  // حالة لتخزين طريقة الدفع المختارة
  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'cash'>('cash');
  // حالة لتخزين معلومات الشحن، مع محاولة جلبها من localStorage لو موجودة
  const [shippingInfo, setShippingInfo] = useState(() => {
    const saved = localStorage.getItem('shippingInfo');
    if (saved) return JSON.parse(saved);
    return {
      name: user?.fullName || '',
      email: user?.email || '',
      phone: '',
      address: '',
    };
  });

  // دالة لتحديث معلومات الشحن وحفظها في localStorage
  const updateShippingInfo = (field: string, value: string) => {
    const updated = { ...shippingInfo, [field]: value };
    setShippingInfo(updated);
    localStorage.setItem('shippingInfo', JSON.stringify(updated));
  };

  // دالة يتم استدعاؤها عند إرسال الفورم
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // تجهيز بيانات الطلب لإرسالها للسيرفر
      const orderData = {
        items: cart.map(item => ({ product: item.product, quantity: item.quantity })),
        shippingInfo,
      };

      // إرسال طلب لإنشاء الطلب في قاعدة البيانات
      const { data } = await api.post('/orders', orderData);
      const orderId = data.data._id;

      // لو طريقة الدفع هي Stripe
      if (paymentMethod === 'stripe') {
        // تجهيز بيانات الدفع
        const paymentData = {
          items: cart.map(item => ({ name: item.name, price: item.price, quantity: item.quantity })),
          orderId,
        };
        // إرسال طلب لإنشاء جلسة دفع في Stripe
        const paymentResponse = await api.post('/payment/create-checkout-session', paymentData);
        // لو رجع رابط الجلسة، يتم توجيه المستخدم إليه
        if (paymentResponse.data.url) window.location.href = paymentResponse.data.url;
      } else {
        // لو طريقة الدفع هي "الدفع عند الاستلام"
        alert('تم إنشاء الطلب بنجاح! رقم الطلب: ' + data.data.orderNumber);
        // مسح السلة
        clearCart();
        // مسح معلومات الشحن من localStorage
        localStorage.removeItem('shippingInfo');
        // توجيه المستخدم لصفحة طلباته
        navigate('/orders');
      }
    } catch (error: any) {
      alert(error.response?.data?.message || 'حدث خطأ في إنشاء الطلب');
    } finally {
      setLoading(false);
    }
  };

  // لو السلة فاضية، يتم عرض رسالة للمستخدم
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center text-center px-4 transition-colors duration-300">
        <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-100">السلة فارغة</h2>
        <button
          onClick={() => navigate('/products')}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl shadow-md transition"
        >
          تصفح المنتجات
        </button>
      </div>
    );
  }

  // إرجاع JSX الخاص بصفحة إتمام الطلب
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-10 transition-colors duration-300">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl font-bold mb-10 text-gray-800 dark:text-gray-100 text-center lg:text-left">
          🛒 إتمام الطلب
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* معلومات الشحن */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 transition">
            <h2 className="text-xl font-bold mb-6 text-gray-800 dark:text-gray-100">معلومات الشحن</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="الاسم الكامل *"
                required
                value={shippingInfo.name}
                onChange={(e) => updateShippingInfo('name', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-green-500 focus:outline-none transition"
              />
              <input
                type="email"
                placeholder="البريد الإلكتروني *"
                required
                value={shippingInfo.email}
                onChange={(e) => updateShippingInfo('email', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-green-500 focus:outline-none transition"
              />
              <input
                type="tel"
                placeholder="رقم الهاتف *"
                required
                value={shippingInfo.phone}
                onChange={(e) => updateShippingInfo('phone', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-green-500 focus:outline-none transition"
              />
              <textarea
                placeholder="العنوان الكامل *"
                required
                value={shippingInfo.address}
                onChange={(e) => updateShippingInfo('address', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-green-500 focus:outline-none transition"
                rows={3}
              />

              {/* طريقة الدفع */}
              <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                <h3 className="font-semibold mb-3 text-gray-800 dark:text-gray-100">طريقة الدفع</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 p-3 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition text-gray-800 dark:text-gray-100">
                    <input
                      type="radio"
                      name="payment"
                      value="cash"
                      checked={paymentMethod === 'cash'}
                      onChange={() => setPaymentMethod('cash')}
                    />
                    <span>💵 الدفع عند الاستلام</span>
                  </label>
                  <label className="flex items-center gap-2 p-3 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition text-gray-800 dark:text-gray-100">
                    <input
                      type="radio"
                      name="payment"
                      value="stripe"
                      checked={paymentMethod === 'stripe'}
                      onChange={() => setPaymentMethod('stripe')}
                    />
                    <span>💳 الدفع ببطاقة الائتمان (Stripe)</span>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl text-center font-semibold shadow-md transition disabled:bg-gray-400"
              >
                {loading ? 'جاري المعالجة...' : paymentMethod === 'stripe' ? 'الانتقال للدفع' : 'تأكيد الطلب'}
              </button>
            </form>
          </div>

          {/* ملخص الطلب */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 h-fit transition">
            <h2 className="text-xl font-bold mb-6 text-gray-800 dark:text-gray-100 text-center">
              ملخص الطلب
            </h2>
            <div className="space-y-3 mb-4">
              {cart.map((item) => (
                <div key={item.product} className="flex justify-between text-sm text-gray-700 dark:text-gray-300">
                  <span>{item.name} × {item.quantity}</span>
                  <span className="font-semibold text-gray-800 dark:text-gray-100">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-200 dark:border-gray-700 pt-4 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">المجموع الفرعي:</span>
                <span className="text-gray-800 dark:text-gray-100">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">الشحن:</span>
                <span className="text-green-600 dark:text-green-400 font-semibold">مجاني</span>
              </div>
              <div className="border-t border-gray-200 dark:border-gray-700 pt-2 flex justify-between items-center">
                <span className="text-lg font-bold text-gray-800 dark:text-gray-100">الإجمالي:</span>
                <span className="text-2xl font-bold text-green-600 dark:text-green-400">${cartTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// تصدير المكون
export default Checkout;
