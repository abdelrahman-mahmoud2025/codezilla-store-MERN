// 🛒 صفحة السلة (Cart Page) - ألوان Code2Z + Dark Mode + مودرن
// استيراد Link للتنقل
import { Link } from 'react-router-dom';
// استيراد hook useCart للوصول لبيانات ودوال السلة
import { useCart } from '../context/CartContext';
// استيراد أيقونات
import { FiTrash2, FiShoppingCart } from 'react-icons/fi';

// تعريف مكون صفحة السلة
const Cart = () => {
  // الحصول على بيانات ودوال السلة من الـ context
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  // لو السلة فاضية، يتم عرض رسالة للمستخدم
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center text-center px-4 transition-colors duration-300">
        <FiShoppingCart className="text-6xl text-green-400 dark:text-green-300 mb-4" />
        <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-100">
          السلة فارغة
        </h2>
        <Link
          to="/products"
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl shadow-md transition"
        >
          تصفح المنتجات
        </Link>
      </div>
    );
  }

  // لو السلة فيها منتجات، يتم عرض محتوياتها
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-10 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-10 text-gray-800 dark:text-gray-100 text-center lg:text-left">
          🛒 سلة المشتريات
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 🧺 العناصر */}
          {/* // قسم عرض منتجات السلة */}
          <div className="lg:col-span-2 space-y-5">
            {cart.map((item) => (
              // كارت المنتج الواحد
              <div
                key={item.product}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition p-5 flex flex-col sm:flex-row gap-5"
              >
                {/* صورة المنتج */}
                <div className="w-full sm:w-32 h-32 bg-gray-100 dark:bg-gray-700 rounded-xl overflow-hidden flex items-center justify-center shrink-0">
                  {item.image ? (
                    <img
                      src={`${import.meta.env.VITE_SERVER_URL || 'http://localhost:3001'}${item.image}`}
                      alt={item.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <FiShoppingCart className="text-4xl text-green-400 dark:text-green-300" />
                  )}
                </div>

                {/* تفاصيل المنتج */}
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-100 mb-1">
                    {item.name}
                  </h3>
                  <p className="text-green-600 dark:text-green-400 font-bold text-xl mb-2">
                    ${item.price}
                  </p>
                  {item.stock !== undefined && (
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                      متوفر: {item.stock} قطعة
                    </p>
                  )}

                  {/* التحكم بالكمية */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updateQuantity(item.product, item.quantity - 1)}
                      className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 w-8 h-8 rounded-lg font-bold text-gray-700 dark:text-gray-100 transition disabled:opacity-50"
                      disabled={item.quantity <= 1}
                    >
                      -
                    </button>
                    <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-lg font-semibold text-gray-800 dark:text-gray-100">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.product, item.quantity + 1)}
                      className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 w-8 h-8 rounded-lg font-bold text-gray-700 dark:text-gray-100 transition disabled:opacity-50"
                      disabled={item.stock !== undefined && item.quantity >= item.stock}
                    >
                      +
                    </button>

                    {item.stock !== undefined && item.quantity >= item.stock && (
                      <span className="text-xs text-red-500 ml-2">الحد الأقصى</span>
                    )}

                    {/* زر الحذف */}
                    <button
                      onClick={() => removeFromCart(item.product)}
                      className="ml-auto bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 transition shadow-md"
                    >
                      <FiTrash2 />
                      حذف
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 💰 ملخص الطلب */}
          {/* // قسم عرض ملخص الطلب */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 h-fit sticky top-24 transition">
            <h2 className="text-xl font-bold mb-6 text-gray-800 dark:text-gray-100 text-center">
              ملخص الطلب
            </h2>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mb-4">
              <div className="flex justify-between text-gray-700 dark:text-gray-300 mb-2">
                <span>الإجمالي:</span>
                <span className="font-bold text-2xl text-green-600 dark:text-green-400">
                  ${cartTotal.toFixed(2)}
                </span>
              </div>
            </div>

            <Link
              to="/checkout"
              className="block w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl text-center font-semibold shadow-md transition"
            >
              المتابعة للدفع
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

// تصدير المكون
export default Cart;
