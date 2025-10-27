// 🛍️ بطاقة المنتج (ProductCard)
// استيراد مكون Link للتنقل بين الصفحات
import { Link } from 'react-router-dom';
// استيراد hook useCart للوصول لدوال سلة التسوق
import { useCart } from '../context/CartContext';
// استيراد hook useAuth للوصول لبيانات المستخدم
import { useAuth } from '../context/AuthContext';

// تعريف واجهة (interface) لتحديد أنواع بيانات المنتج
interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  salePrice?: number; // سعر التخفيض (اختياري)
  image?: string; // رابط الصورة (اختياري)
  stock: number;
}

// تعريف واجهة لتحديد أنواع props الخاصة بمكون ProductCard
interface ProductCardProps {
  product: Product;
}

// تعريف مكون بطاقة المنتج، ويستقبل بيانات المنتج كـ prop
const ProductCard = ({ product }: ProductCardProps) => {
  // استخدام hook useCart للحصول على دالة إضافة منتج للسلة
  const { addToCart } = useCart();
  // استخدام hook useAuth للحصول على بيانات المستخدم الحالي
  const { user } = useAuth();

  // دالة يتم استدعاؤها عند الضغط على زر "إضافة للسلة"
  const handleAddToCart = () => {
    // استدعاء دالة addToCart من context سلة التسوق مع تمرير بيانات المنتج
    addToCart({
      product: product._id,
      name: product.name,
      price: product.salePrice || product.price, // استخدام سعر التخفيض لو موجود
      quantity: 1, // إضافة قطعة واحدة
      image: product.image,
      stock: product.stock,
    });
    // إظهار رسالة تأكيد للمستخدم
    alert('تم إضافة المنتج للسلة');
  };

  // تحديد السعر اللي هيتم عرضه (سعر التخفيض لو موجود، وإلا فالسعر العادي)
  const displayPrice = product.salePrice || product.price;
  // التحقق إذا كان فيه تخفيض على المنتج
  const hasDiscount = product.salePrice && product.salePrice < product.price;

  // إرجاع JSX الخاص ببطاقة المنتج
  return (
    // الحاوية الرئيسية للبطاقة مع تنسيقات Tailwind CSS
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700">
      {/* صورة المنتج */}
      {/* // رابط يوجه لصفحة تفاصيل المنتج عند الضغط على الصورة */}
      <Link to={`/product/${product.slug}`}>
        {/* // حاوية الصورة */}
        <div className="h-48 bg-gray-200 dark:bg-gray-700 flex items-center justify-center overflow-hidden">
          {/* // لو المنتج له صورة، يتم عرضها */}
          {product.image ? (
            <img
              // تكوين رابط الصورة الكامل من رابط السيرفر واسم الصورة
              src={`${import.meta.env.VITE_SERVER_URL || 'http://localhost:3001'}${product.image}`}
              alt={product.name}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          ) : (
            // لو مفيش صورة، يتم عرض أيقونة كبديل
            <span className="text-gray-500 text-5xl">📦</span>
          )}
        </div>
      </Link>

      {/* معلومات المنتج */}
      {/* // حاوية معلومات المنتج (الاسم، الوصف، السعر، ...) */}
      <div className="p-4 space-y-3">
        {/* // رابط يوجه لصفحة تفاصيل المنتج عند الضغط على الاسم */}
        <Link to={`/product/${product.slug}`}>
          {/* // اسم المنتج */}
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* // وصف المنتج مع تحديد عدد الأسطر (line-clamp-2) */}
        <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2">
          {product.description}
        </p>

        {/* السعر */}
        {/* // حاوية عرض السعر */}
        <div className="flex items-center gap-2">
          {/* // السعر المعروض (displayPrice) */}
          <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            ${displayPrice}
          </span>
          {/* // لو فيه تخفيض، يتم عرض السعر الأصلي مشطوب عليه */}
          {hasDiscount && (
            <span className="text-gray-400 dark:text-gray-500 line-through">
              ${product.price}
            </span>
          )}
        </div>

        {/* الكمية المتوفرة */}
        {/* // عرض حالة المخزون */}
        <p
          className={`text-sm ${
            product.stock > 0
              ? 'text-gray-500 dark:text-gray-400' // لون عادي لو متوفر
              : 'text-red-600 dark:text-red-400' // لون أحمر لو غير متوفر
          }`}
        >
          {product.stock > 0 ? `متوفر: ${product.stock}` : 'غير متوفر'}
        </p>

        {/* زر الإضافة للسلة */}
        {/* // التحقق إذا كان المستخدم مسجل دخوله والمنتج متوفر */}
        {user && product.stock > 0 ? (
          // لو الشروط متحققة، يتم عرض زر "إضافة للسلة"
          <button
            onClick={handleAddToCart}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2.5 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
          >
            إضافة للسلة
          </button>
        ) : !user ? (
          // لو المستخدم مش مسجل دخوله، يتم عرض رابط لصفحة تسجيل الدخول
          <Link
            to="/login"
            className="block w-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 py-2.5 rounded-lg text-center font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition"
          >
            سجل دخول للشراء
          </Link>
        ) : (
          // لو المنتج غير متوفر، يتم عرض زر معطل
          <button
            disabled
            className="w-full bg-red-100 dark:bg-red-600/20 text-red-600 dark:text-red-400 py-2.5 rounded-lg cursor-not-allowed"
          >
            غير متوفر
          </button>
        )}
      </div>
    </div>
  );
};

// تصدير مكون بطاقة المنتج
export default ProductCard;
