// 🌐 ملف الاتصال بـ API
// استيراد مكتبة axios لإجراء طلبات HTTP
import axios from 'axios';

// تحديد رابط الـ API الأساسي، إما من المتغيرات البيئية (VITE_API_URL) أو قيمة افتراضية
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// إنشاء instance من axios
// إنشاء نسخة مخصصة من axios بإعدادات افتراضية
const api = axios.create({
  // تحديد الرابط الأساسي لكل الطلبات اللي هتتعمل باستخدام النسخة دي
  baseURL: API_URL,
  // تحديد الـ headers الافتراضية لكل الطلبات
  headers: {
    'Content-Type': 'application/json',
  },
});

// إضافة token للطلبات تلقائياً
// استخدام interceptor عشان نعدل على كل طلب قبل ما يتم إرساله
api.interceptors.request.use(
  // دالة بتشتغل على إعدادات الطلب (config)
  (config) => {
    // جلب التوكين من الـ localStorage بتاع المتصفح
    const token = localStorage.getItem('token');
    // لو التوكين موجود
    if (token) {
      // إضافة التوكين للـ Authorization header عشان المصادقة في السيرفر
      config.headers.Authorization = `Bearer ${token}`;
    }
    // إرجاع الإعدادات بعد التعديل عشان الطلب يكمل
    return config;
  },
  // دالة بتشتغل في حالة حدوث خطأ أثناء إعداد الطلب
  (error) => {
    // إرجاع Promise مرفوض مع الخطأ
    return Promise.reject(error);
  }
);

// تصدير نسخة axios المخصصة عشان نستخدمها في كل مكان بنعمل فيه طلبات للـ API
export default api;
