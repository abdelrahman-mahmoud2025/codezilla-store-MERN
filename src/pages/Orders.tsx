// 📦 صفحة الطلبات (محسنة بالألوان الرسمية)
// استيراد hooks من React
import { useEffect, useState } from 'react';
// استيراد أداة الاتصال بالـ API
import api from '../utils/api';

// تعريف مكون صفحة الطلبات
const Orders = () => {
  // حالة لتخزين قائمة الطلبات
  const [orders, setOrders] = useState([]);
  // حالة لتتبع عملية التحميل
  const [loading, setLoading] = useState(true);

  // useEffect لجلب الطلبات عند تحميل المكون
  useEffect(() => {
    fetchOrders();
  }, []);

  // دالة غير متزامنة لجلب طلبات المستخدم الحالي
  const fetchOrders = async () => {
    try {
      // إرسال طلب GET لجلب الطلبات
      const { data } = await api.get('/orders/my-orders');
      // تحديث حالة الطلبات بالبيانات اللي رجعت
      setOrders(data.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      // إيقاف حالة التحميل بعد انتهاء العملية
      setLoading(false);
    }
  };

  // دالة لتحديد لون شارة حالة الطلب
  const getStatusColor = (status: string) => {
    const colors: any = {
      pending: 'bg-yellow-100 text-yellow-800',
      processing: 'bg-blue-100 text-blue-800',
      completed: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  // دالة لترجمة حالة الطلب إلى نص عربي
  const getStatusText = (status: string) => {
    const texts: any = {
      pending: '⏳ قيد الانتظار',
      processing: '🔄 قيد المعالجة',
      completed: '✅ مكتمل',
      cancelled: '❌ ملغي',
    };
    return texts[status] || status;
  };

  // دالة لتحديد لون شارة حالة الدفع
  const getPaymentStatusColor = (status: string) => {
    const colors: any = {
      pending: 'bg-gray-100 text-gray-800',
      paid: 'bg-green-100 text-green-800',
      failed: 'bg-red-100 text-red-800',
      refunded: 'bg-purple-100 text-purple-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  // دالة لترجمة حالة الدفع إلى نص عربي
  const getPaymentStatusText = (status: string) => {
    const texts: any = {
      pending: '⏳ معلق',
      paid: '💳 مدفوع',
      failed: '❌ فشل',
      refunded: '💰 مسترد',
    };
    return texts[status] || status;
  };

  // عرض شاشة التحميل أثناء جلب البيانات
  if (loading) {
    return (
      <div className="min-h-screen bg-emerald-50 dark:bg-gray-900 py-12 flex items-center justify-center transition-colors duration-300">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-4 border-emerald-500"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-300">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  // إرجاع JSX الخاص بصفحة الطلبات
  return (
    <div className="min-h-screen bg-emerald-50 dark:bg-gray-900 py-8 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-gray-800 dark:text-white">طلباتي</h1>

        {/* // لو مفيش طلبات، يتم عرض رسالة */}
        {orders.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-2xl shadow-lg transition-colors duration-300">
            <p className="text-gray-600 dark:text-gray-300 text-lg">لا توجد طلبات</p>
          </div>
        ) : (
          // لو فيه طلبات، يتم عرضها في قائمة
          <div className="space-y-6">
            {orders.map((order: any) => (
              // كارت الطلب الواحد
              <div key={order._id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 transition-colors duration-300">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                  <div>
                    <h3 className="font-bold text-lg text-gray-800 dark:text-white">طلب #{order.orderNumber}</h3>
                    <p className="text-gray-500 dark:text-gray-300 text-sm">
                      {new Date(order.createdAt).toLocaleDateString('ar-EG')}
                    </p>
                  </div>
                  <div className="flex gap-2 mt-2 md:mt-0 flex-wrap">
                    {/* // شارة حالة الطلب */}
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                      {getStatusText(order.status)}
                    </span>
                    {/* // شارة حالة الدفع */}
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getPaymentStatusColor(order.paymentStatus)}`}>
                      {getPaymentStatusText(order.paymentStatus)}
                    </span>
                  </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                  <h4 className="font-semibold mb-2 text-gray-800 dark:text-white">المنتجات:</h4>
                  {order.items.map((item: any, index: number) => (
                    <div key={index} className="flex justify-between py-2 text-gray-700 dark:text-gray-200">
                      <span>{item.productName} × {item.quantity}</span>
                      <span className="font-semibold">${item.subtotal}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 mt-4 pt-4 flex justify-between items-center text-gray-800 dark:text-white">
                  <span className="font-bold">الإجمالي:</span>
                  <span className="text-2xl font-bold text-emerald-600">${order.totalAmount}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// تصدير المكون
export default Orders;
