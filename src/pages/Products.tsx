// 🛍️ صفحة المنتجات (محسنة بالألوان الرسمية)
// استيراد hooks من React
import { useEffect, useState } from 'react';
// استيراد أداة الاتصال بالـ API
import api from '../utils/api';
// استيراد مكون بطاقة المنتج
import ProductCard from '../components/ProductCard';

// تعريف مكون صفحة المنتجات
const Products = () => {
  // حالة لتخزين قائمة المنتجات
  const [products, setProducts] = useState([]);
  // حالة لتخزين قائمة التصنيفات
  const [categories, setCategories] = useState([]);
  // حالة لتتبع عملية التحميل
  const [loading, setLoading] = useState(true);
  // حالة لتخزين التصنيف المختار للفلترة
  const [selectedCategory, setSelectedCategory] = useState('');
  // حالة لتخزين نص البحث
  const [searchTerm, setSearchTerm] = useState('');

  // useEffect لجلب التصنيفات عند تحميل المكون لأول مرة
  useEffect(() => {
    fetchCategories();
  }, []);

  // useEffect لجلب المنتجات كلما تغير التصنيف المختار أو نص البحث
  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, searchTerm]);

  // دالة غير متزامنة لجلب التصنيفات من الـ API
  const fetchCategories = async () => {
    try {
      const { data } = await api.get('/categories');
      setCategories(data.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  // دالة غير متزامنة لجلب المنتجات من الـ API مع الفلترة
  const fetchProducts = async () => {
    setLoading(true);
    try {
      // بناء رابط الـ API بناءً على الفلاتر المختارة
      let url = '/products?';
      if (selectedCategory) url += `category=${selectedCategory}&`;
      if (searchTerm) url += `search=${searchTerm}`;
      
      // إرسال طلب GET للرابط
      const { data } = await api.get(url);
      // تحديث حالة المنتجات بالبيانات اللي رجعت
      setProducts(data.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      // إيقاف التحميل في كل الأحوال
      setLoading(false);
    }
  };

  // إرجاع JSX الخاص بصفحة المنتجات
  return (
    <div className="min-h-screen bg-emerald-50 dark:bg-gray-900 py-8 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-blue-700 dark:text-blue-400 mb-8">
          جميع المنتجات
        </h1>

        {/* Filters */}
        {/* // قسم الفلاتر (البحث والتصنيف) */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-8 transition-colors duration-300">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Search */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">البحث</label>
              <input
                type="text"
                placeholder="ابحث عن منتج..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
              />
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">التصنيف</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
              >
                <option value="">جميع التصنيفات</option>
                {categories.map((cat: any) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {/* // شبكة عرض المنتجات */}
        {loading ? (
          // عرض شاشة التحميل
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-4 border-emerald-500"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-300">جاري التحميل...</p>
          </div>
        ) : products.length > 0 ? (
          // لو فيه منتجات، يتم عرضها
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product: any) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          // لو مفيش منتجات، يتم عرض رسالة
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-300 text-lg">لا توجد منتجات</p>
          </div>
        )}
      </div>
    </div>
  );
};

// تصدير المكون
export default Products;

