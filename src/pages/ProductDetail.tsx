// 🛍️ صفحة تفاصيل المنتج (ألوانك الرسمية + دعم Dark Mode)
// استيراد hooks وأدوات من React و react-router-dom
import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
// استيراد hooks مخصصة للوصول لبيانات السلة والمصادقة
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
// استيراد أداة الاتصال بالـ API
import api from '../utils/api';

// تعريف واجهة (interface) لتحديد أنواع بيانات المنتج
interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  salePrice?: number;
  image?: string;
  stock: number;
  category: { _id: string; name: string };
  isFeatured: boolean;
}

// تعريف مكون صفحة تفاصيل المنتج
const ProductDetail = () => {
  // استخدام hook useParams للحصول على متغيرات الـ URL (هنا slug المنتج)
  const { slug } = useParams();
  // استخدام hook useNavigate للتوجيه بين الصفحات
  const navigate = useNavigate();
  // استخدام hook useCart للحصول على دالة إضافة منتج للسلة
  const { addToCart } = useCart();
  // استخدام hook useAuth للحصول على بيانات المستخدم
  const { user } = useAuth();
  // حالة لتخزين بيانات المنتج اللي هيتم عرضه
  const [product, setProduct] = useState<Product | null>(null);
  // حالة لتخزين الكمية اللي اختارها المستخدم
  const [quantity, setQuantity] = useState(1);
  // حالة لتتبع عملية التحميل
  const [loading, setLoading] = useState(true);

  // useEffect لجلب بيانات المنتج عند تحميل المكون أو تغيير الـ slug
  useEffect(() => { fetchProduct(); }, [slug]);

  // دالة غير متزامنة لجلب بيانات المنتج من الـ API
  const fetchProduct = async () => {
    try {
      // إرسال طلب GET للـ API باستخدام slug المنتج
      const { data } = await api.get(`/products/slug/${slug}`);
      // تحديث حالة المنتج بالبيانات اللي رجعت
      setProduct(data.data);
    } catch {
      // في حالة حدوث خطأ (زي المنتج مش موجود)، يتم توجيه المستخدم لصفحة المنتجات
      navigate('/products');
    } finally { setLoading(false); } // إيقاف التحميل في كل الأحوال
  };

  // دالة لإضافة المنتج للسلة
  const handleAddToCart = () => {
    if (!product) return;
    // استدعاء دالة addToCart من context السلة
    addToCart({
      product: product._id,
      name: product.name,
      price: product.salePrice || product.price,
      quantity,
      image: product.image,
      stock: product.stock,
    });
    alert('✅ تم إضافة المنتج للسلة');
  };

  // عرض شاشة التحميل أثناء جلب البيانات
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-emerald-600 mx-auto mb-4"></div>
          <p className="text-emerald-600 dark:text-emerald-400 font-semibold">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  // لو المنتج مش موجود بعد انتهاء التحميل
  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-4">المنتج غير موجود</h2>
          <Link to="/products" className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 font-semibold">
            العودة للمنتجات
          </Link>
        </div>
      </div>
    );
  }

  // حسابات خاصة بالسعر والخصم
  const displayPrice = product.salePrice || product.price;
  const hasDiscount = product.salePrice && product.salePrice < product.price;
  const discountPercent = hasDiscount 
    ? Math.round(((product.price - product.salePrice!) / product.price) * 100)
    : 0;

  // إرجاع JSX الخاص بصفحة تفاصيل المنتج
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        {/* // شريط التنقل (مسار الصفحة الحالي) */}
        <div className="mb-6 text-sm text-gray-600 dark:text-gray-300">
          <Link to="/" className="hover:text-emerald-500">الرئيسية</Link>
          <span className="mx-2">/</span>
          <Link to="/products" className="hover:text-emerald-500">المنتجات</Link>
          <span className="mx-2 text-gray-800 dark:text-gray-100">{product.name}</span>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
            {/* صورة المنتج */}
            <div className="overflow-hidden flex items-center justify-center">
              {product.image ? (
                <img
                  src={`${import.meta.env.VITE_SERVER_URL || 'http://localhost:3001'}${product.image}`}
                  alt={product.name}
                  className="w-full h-96 object-cover rounded-lg"
                />
              ) : (
                <span className="text-gray-400 dark:text-gray-300 text-9xl">📦</span>
              )}
            </div>

            {/* معلومات المنتج */}
            <div className="flex flex-col">
              {/* التصنيف */}
              <Link 
                to={`/products?category=${product.category._id}`}
                className="inline-block text-sm text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 mb-2"
              >
                {product.category.name}
              </Link>

              {/* اسم المنتج */}
              <h1 className="text-3xl font-bold mb-4 text-emerald-600 dark:text-emerald-400">{product.name}</h1>

              {/* السعر */}
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-4xl font-bold text-emerald-600 dark:text-emerald-400">${displayPrice}</span>
                  {hasDiscount && (
                    <>
                      <span className="text-2xl text-gray-400 dark:text-gray-300 line-through">${product.price}</span>
                      <span className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-full text-sm font-bold">
                        خصم {discountPercent}%
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* الوصف */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-gray-100">الوصف</h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{product.description}</p>
              </div>

              {/* الحالة */}
              <div className="mb-6">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-800 dark:text-gray-100">الحالة:</span>
                  {product.stock > 0 ? (
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">متوفر ({product.stock} قطعة)</span>
                  ) : (
                    <span className="text-red-600 dark:text-red-400 font-semibold">غير متوفر</span>
                  )}
                </div>
              </div>

              {/* اختيار الكمية */}
              {product.stock > 0 && user && (
                <div className="mb-6">
                  <label className="block font-semibold mb-2 text-gray-800 dark:text-gray-100">الكمية:</label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 w-10 h-10 rounded-lg font-bold"
                    >-</button>
                    <input
                      type="number"
                      min="1"
                      max={product.stock}
                      value={quantity}
                      onChange={(e) => setQuantity(Math.min(product.stock, Math.max(1, parseInt(e.target.value) || 1)))}
                      className="w-20 text-center border border-gray-300 dark:border-gray-600 rounded-lg py-2 font-semibold text-gray-800 dark:text-gray-100 bg-white dark:bg-gray-900 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 w-10 h-10 rounded-lg font-bold"
                    >+</button>
                  </div>
                </div>
              )}

              {/* أزرار الإجراءات */}
              <div className="flex gap-4 mt-auto">
                {user && product.stock > 0 ? (
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg font-semibold text-lg"
                  >
                    🛒 إضافة للسلة
                  </button>
                ) : !user ? (
                  <Link
                    to="/login"
                    className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-3 rounded-lg text-center font-semibold text-lg"
                  >
                    سجل دخول للشراء
                  </Link>
                ) : (
                  <button
                    disabled
                    className="flex-1 bg-gray-300 text-gray-500 py-3 rounded-lg cursor-not-allowed font-semibold text-lg"
                  >
                    غير متوفر
                  </button>
                )}
                
                <Link
                  to="/products"
                  className="px-6 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 font-semibold"
                >
                  العودة
                </Link>
              </div>

              {/* شارة المنتج المميز */}
              {product.isFeatured && (
                <div className="mt-4 inline-flex items-center gap-2 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 px-4 py-2 rounded-full w-fit">
                  <span>⭐</span>
                  <span className="font-semibold">منتج مميز</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// تصدير المكون
export default ProductDetail;
