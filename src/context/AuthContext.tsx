// 🔐 Context للمصادقة
// استيراد الأدوات اللازمة من React لإنشاء واستخدام الـ Context
import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
// استيراد نسخة axios المخصصة للتواصل مع الـ API
import api from '../utils/api';

// تعريف واجهة (interface) لتحديد أنواع بيانات المستخدم
interface User {
  _id: string;
  username: string;
  email: string;
  fullName: string;
  role: string;
}

// تعريف واجهة لتحديد أنواع البيانات والدوال اللي هيوفرها الـ Context
interface AuthContextType {
  user: User | null; // بيانات المستخدم أو null لو مش مسجل دخوله
  loading: boolean; // حالة التحميل (عشان نعرف إذا كان لسه بيتحقق من المصادقة)
  login: (email: string, password: string) => Promise<void>; // دالة تسجيل الدخول
  register: (userData: any) => Promise<void>; // دالة إنشاء حساب جديد
  logout: () => void; // دالة تسجيل الخروج
}

// إنشاء الـ Context نفسه، وقيمته الأولية undefined
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// إنشاء المكون "المُزوِّد" (Provider) اللي هيغلف التطبيق ويوفر البيانات
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  // استخدام useState لتخزين بيانات المستخدم
  const [user, setUser] = useState<User | null>(null);
  // استخدام useState لتخزين حالة التحميل
  const [loading, setLoading] = useState(true);

  // التحقق من تسجيل الدخول عند تحميل التطبيق
  // استخدام useEffect لتشغيل كود معين مرة واحدة عند تحميل المكون
  useEffect(() => {
    // تعريف دالة غير متزامنة للتحقق من المصادقة
    const checkAuth = async () => {
      // جلب التوكين من الـ localStorage
      const token = localStorage.getItem('token');
      // لو التوكين موجود
      if (token) {
        // بداية بلوك try-catch للتعامل مع الأخطاء
        try {
          // إرسال طلب للـ API لجلب بيانات المستخدم باستخدام التوكين
          const { data } = await api.get('/auth/me');
          // تحديث حالة المستخدم بالبيانات اللي رجعت من الـ API
          setUser(data.data);
        // في حالة حدوث خطأ (زي توكين غير صالح)
        } catch (error) {
          // حذف التوكين من الـ localStorage
          localStorage.removeItem('token');
        }
      }
      // بعد انتهاء التحقق، يتم إيقاف حالة التحميل
      setLoading(false);
    };
    // استدعاء دالة التحقق
    checkAuth();
  }, []); // المصفوفة الفارغة [] بتضمن إن الكود ده يشتغل مرة واحدة بس

  // تعريف دالة تسجيل الدخول
  const login = async (email: string, password: string) => {
    // إرسال طلب للـ API لتسجيل الدخول مع البريد الإلكتروني وكلمة المرور
    const { data } = await api.post('/auth/login', { email, password });
    // تخزين التوكين اللي رجع من الـ API في الـ localStorage
    localStorage.setItem('token', data.data.token);
    // تحديث حالة المستخدم بالبيانات اللي رجعت
    setUser(data.data.user);
    // إعادة تحميل الصفحة لمزامنة السلة
    // إعادة تحميل الصفحة عشان كل أجزاء التطبيق تتحدث بحالة تسجيل الدخول الجديدة
    window.location.href = '/';
  };

  // تعريف دالة إنشاء حساب جديد
  const register = async (userData: any) => {
    // إرسال طلب للـ API لإنشاء حساب جديد مع بيانات المستخدم
    const { data } = await api.post('/auth/register', userData);
    // تخزين التوكين اللي رجع في الـ localStorage
    localStorage.setItem('token', data.data.token);
    // تحديث حالة المستخدم بالبيانات اللي رجعت
    setUser(data.data.user);
    // إعادة تحميل الصفحة لمزامنة السلة
    window.location.href = '/';
  };

  // تعريف دالة تسجيل الخروج
  const logout = () => {
    // حذف التوكين من الـ localStorage
    localStorage.removeItem('token');
    // مسح السلة من localStorage عند تسجيل الخروج
    localStorage.removeItem('cart'); // مسح السلة من localStorage
    // تفريغ حالة المستخدم (جعله null)
    setUser(null);
    // إعادة تحميل الصفحة الرئيسية
    window.location.href = '/';
  };

  // إرجاع مكون Provider وتمرير البيانات والدوال كقيمة له
  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {/* // عرض المكونات الأبناء (children) اللي هيتم تغليفها */}
      {children}
    </AuthContext.Provider>
  );
};

// إنشاء hook مخصص لتسهيل استخدام الـ AuthContext
export const useAuth = () => {
  // استخدام useContext للوصول لبيانات الـ context
  const context = useContext(AuthContext);
  // لو الـ hook تم استخدامه خارج الـ AuthProvider، يتم إظهار خطأ
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  // إرجاع الـ context
  return context;
};
