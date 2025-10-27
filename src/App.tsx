// 🚀 ملف التطبيق الرئيسي
// استيراد المكونات والمكتبات اللازمة من react-router-dom لإدارة المسارات
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// استيراد AuthProvider لتوفير بيانات المصادقة لكل التطبيق
import { AuthProvider } from './context/AuthContext';
// استيراد CartProvider لتوفير بيانات سلة التسوق لكل التطبيق
import { CartProvider } from './context/CartContext';
// استيراد مكون شريط التنقل
import Navbar from './components/Navbar';
// استيراد صفحة الرئيسية
import Home from './pages/Home';
// استيراد صفحة المنتجات
import Products from './pages/Products';
// استيراد صفحة تفاصيل المنتج
import ProductDetail from './pages/ProductDetail';
// استيراد صفحة تسجيل الدخول
import Login from './pages/Login';
// استيراد صفحة إنشاء حساب جديد
import Register from './pages/Register';
// استيراد صفحة سلة التسوق
import Cart from './pages/Cart';
// استيراد صفحة الطلبات
import Orders from './pages/Orders';
// استيراد صفحة لوحة تحكم المدير
import Admin from './pages/Admin';
// استيراد صفحة إتمام الطلب
import Checkout from './pages/Checkout';
// استيراد صفحة نجاح الدفع
import PaymentSuccess from './pages/PaymentSuccess';

// تعريف المكون الرئيسي للتطبيق
function App() {
  // إرجاع JSX اللي بيمثل هيكل التطبيق
  return (
    // استخدام Router لتفعيل نظام المسارات في التطبيق
    <Router>
      {/* // تغليف التطبيق بـ AuthProvider عشان كل المكونات اللي جواه تقدر توصل لبيانات المستخدم */}
      <AuthProvider>
        {/* // تغليف التطبيق بـ CartProvider عشان كل المكونات اللي جواه تقدر توصل لبيانات سلة التسوق */}
        <CartProvider>
          {/* // حاوية رئيسية للتطبيق مع تنسيقات أساسية */}
          <div className="min-h-screen bg-gray-50">
            {/* // عرض مكون شريط التنقل في كل الصفحات */}
            <Navbar />
            {/* // استخدام Routes لتحديد مجموعة المسارات اللي في التطبيق */}
            <Routes>
              {/* // تعريف مسار الصفحة الرئيسية */}
              <Route path="/" element={<Home />} />
              {/* // تعريف مسار صفحة كل المنتجات */}
              <Route path="/products" element={<Products />} />
              {/* // تعريف مسار صفحة تفاصيل منتج معين باستخدام slug كمتغير */}
              <Route path="/product/:slug" element={<ProductDetail />} />
              {/* // تعريف مسار صفحة تسجيل الدخول */}
              <Route path="/login" element={<Login />} />
              {/* // تعريف مسار صفحة إنشاء حساب */}
              <Route path="/register" element={<Register />} />
              {/* // تعريف مسار صفحة سلة التسوق */}
              <Route path="/cart" element={<Cart />} />
              {/* // تعريف مسار صفحة إتمام الطلب */}
              <Route path="/checkout" element={<Checkout />} />
              {/* // تعريف مسار صفحة نجاح الدفع */}
              <Route path="/payment-success" element={<PaymentSuccess />} />
              {/* // تعريف مسار صفحة الطلبات */}
              <Route path="/orders" element={<Orders />} />
              {/* // تعريف مسار صفحة المدير */}
              <Route path="/admin" element={<Admin />} />
            </Routes>
          </div>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

// تصدير المكون الرئيسي App
export default App;
