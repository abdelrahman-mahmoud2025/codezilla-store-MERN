// 👨‍💼 Admin Dashboard - Modern Tailwind + Dark Mode + Emerald Theme (Full File)
// استيراد الأدوات اللازمة من React
import React, { useEffect, useState } from 'react';
// استيراد hook للوصول لبيانات المصادقة
import { useAuth } from '../context/AuthContext';
// استيراد hook للتنقل بين الصفحات
import { useNavigate } from 'react-router-dom';
// استيراد أداة الاتصال بالـ API
import api from '../utils/api';
// استيراد أيقونات من مكتبة react-icons
import {
  FaTrash,
  FaPlus,
  FaBox,
  FaFolder,
  FaShoppingCart,
  FaEye,
  FaCheckCircle,
} from 'react-icons/fa';

// تعريف نوع بيانات المنتج
type ProductType = {
  _id: string;
  name: string;
  description?: string;
  price: number;
  stock: number;
  category?: { _id: string; name: string } | null;
  image?: string;
  isFeatured?: boolean;
};

// تعريف نوع بيانات التصنيف
type CategoryType = {
  _id: string;
  name: string;
  description?: string;
};

// تعريف نوع بيانات الطلب
type OrderType = {
  _id: string;
  orderNumber?: string | number;
  createdAt?: string;
  shippingInfo?: { name?: string; email?: string; phone?: string };
  items?: any[];
  totalAmount?: number;
  status?: 'pending' | 'processing' | 'completed' | 'cancelled';
  paymentStatus?: 'pending' | 'paid' | 'failed' | 'refunded';
};

// تعريف مكون لوحة تحكم المدير
const Admin: React.FC = () => {
  // استخدام hook useAuth للحصول على بيانات المستخدم
  const { user } = useAuth();
  // استخدام hook useNavigate للتوجيه بين الصفحات
  const navigate = useNavigate();

  // حالة لتتبع التبويب النشط (منتجات، تصنيفات، طلبات)
  const [activeTab, setActiveTab] = useState<'products' | 'categories' | 'orders'>('products');
  // حالة لتخزين قائمة المنتجات
  const [products, setProducts] = useState<ProductType[]>([]);
  // حالة لتخزين قائمة التصنيفات
  const [categories, setCategories] = useState<CategoryType[]>([]);
  // حالة لتخزين قائمة الطلبات
  const [orders, setOrders] = useState<OrderType[]>([]);
  // حالة لإظهار أو إخفاء فورم إضافة منتج
  const [showProductForm, setShowProductForm] = useState(false);
  // حالة لإظهار أو إخفاء فورم إضافة تصنيف
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  // حالة لتتبع عملية رفع الصورة
  const [uploadingImage, setUploadingImage] = useState(false);

  // حالة لتخزين بيانات فورم المنتج الجديد
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    category: '',
    image: '',
    isFeatured: false,
  });

  // حالة لتخزين بيانات فورم التصنيف الجديد
  const [categoryForm, setCategoryForm] = useState({
    name: '',
    description: '',
  });

  // useEffect للتحقق من صلاحيات المستخدم وجلب البيانات عند تحميل المكون
  useEffect(() => {
    // لو المستخدم مش موجود أو مش مدير
    if (!user || user.role !== 'admin') {
      // توجيهه للصفحة الرئيسية
      navigate('/');
      return;
    }
    // جلب البيانات من السيرفر
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, navigate]);

  // دالة غير متزامنة لجلب كل البيانات (منتجات، تصنيفات، طلبات)
  const fetchData = async () => {
    try {
      // استخدام Promise.all لجلب كل البيانات في نفس الوقت
      const [productsRes, categoriesRes, ordersRes] = await Promise.all([
        api.get('/products'),
        api.get('/categories'),
        api.get('/orders'),
      ]);
      // تحديث الحالات بالبيانات اللي رجعت
      setProducts(productsRes.data.data || []);
      setCategories(categoriesRes.data.data || []);
      setOrders(ordersRes.data.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  // دالة لإضافة تصنيف جديد
  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // إرسال طلب POST لإضافة التصنيف
      await api.post('/categories', categoryForm);
      alert('✅ تم إضافة التصنيف بنجاح');
      // تفريغ الفورم وإخفائه
      setCategoryForm({ name: '', description: '' });
      setShowCategoryForm(false);
      // إعادة جلب البيانات لتحديث القائمة
      fetchData();
    } catch (error: any) {
      alert(error.response?.data?.message || 'حدث خطأ');
    }
  };

  // دالة لرفع صورة المنتج
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    setUploadingImage(true);
    try {
      // إرسال طلب POST لرفع الصورة
      const { data } = await api.post('/upload/image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      // تحديث رابط الصورة في فورم المنتج
      setProductForm({ ...productForm, image: data.imageUrl });
      alert('📸 تم رفع الصورة بنجاح');
    } catch (error: any) {
      alert(error.response?.data?.message || 'فشل رفع الصورة');
    } finally {
      setUploadingImage(false);
    }
  };

  // دالة لإضافة منتج جديد
  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // إرسال طلب POST لإضافة المنتج مع تحويل السعر والمخزون لأرقام
      await api.post('/products', {
        ...productForm,
        price: parseFloat(productForm.price),
        stock: parseInt(productForm.stock),
      });
      alert('✅ تم إضافة المنتج بنجاح');
      // تفريغ الفورم وإخفائه
      setProductForm({
        name: '',
        description: '',
        price: '',
        stock: '',
        category: '',
        image: '',
        isFeatured: false,
      });
      setShowProductForm(false);
      // إعادة جلب البيانات
      fetchData();
    } catch (error: any) {
      alert(error.response?.data?.message || 'حدث خطأ');
    }
  };

  // دالة لحذف منتج
  const handleDeleteProduct = async (id: string) => {
    if (!confirm('هل تريد حذف هذا المنتج؟')) return;
    try {
      await api.delete(`/products/${id}`);
      alert('تم حذف المنتج');
      fetchData();
    } catch (error: any) {
      alert(error.response?.data?.message || 'حدث خطأ');
    }
  };

  // دالة لحذف تصنيف
  const handleDeleteCategory = async (id: string) => {
    if (!confirm('هل تريد حذف هذا التصنيف؟')) return;
    try {
      await api.delete(`/categories/${id}`);
      alert('تم حذف التصنيف');
      fetchData();
    } catch (error: any) {
      alert(error.response?.data?.message || 'حدث خطأ');
    }
  };

  // دالة لتحديث حالة الطلب
  const handleUpdateOrderStatus = async (orderId: string, status: string) => {
    try {
      await api.put(`/orders/${orderId}/status`, { status });
      alert('تم تحديث حالة الطلب');
      fetchData();
    } catch (error: any) {
      alert(error.response?.data?.message || 'حدث خطأ');
    }
  };

  // دالة لتحديث حالة الدفع
  const handleUpdatePaymentStatus = async (orderId: string, paymentStatus: string) => {
    try {
      await api.put(`/orders/${orderId}/status`, { paymentStatus });
      alert('تم تحديث حالة الدفع');
      fetchData();
    } catch (error: any) {
      alert(error.response?.data?.message || 'حدث خطأ');
    }
  };

  // إرجاع JSX الخاص بصفحة المدير
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-10 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <h1 className="text-3xl font-bold mb-8 text-center text-gray-800 dark:text-gray-100">
          لوحة تحكم المدير
        </h1>

        {/* Tabs */}
        {/* // أزرار التبويبات للتنقل بين الأقسام */}
        <div className="flex gap-3 justify-center mb-8">
          {[
            { key: 'products', label: '🛍️ المنتجات', count: products.length },
            { key: 'categories', label: '📁 التصنيفات', count: categories.length },
            { key: 'orders', label: '📦 الطلبات', count: orders.length },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`px-6 py-3 rounded-full font-semibold shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                activeTab === tab.key
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        {/* // عرض المحتوى بناءً على التبويب النشط */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 transition-all">
          {activeTab === 'products' && (
            <ProductsSection
              products={products}
              productForm={productForm}
              setProductForm={setProductForm}
              showProductForm={showProductForm}
              setShowProductForm={setShowProductForm}
              categories={categories}
              handleAddProduct={handleAddProduct}
              handleDeleteProduct={handleDeleteProduct}
              handleImageUpload={handleImageUpload}
              uploadingImage={uploadingImage}
            />
          )}

          {activeTab === 'categories' && (
            <CategoriesSection
              categories={categories}
              categoryForm={categoryForm}
              setCategoryForm={setCategoryForm}
              showCategoryForm={showCategoryForm}
              setShowCategoryForm={setShowCategoryForm}
              handleAddCategory={handleAddCategory}
              handleDeleteCategory={handleDeleteCategory}
            />
          )}

          {activeTab === 'orders' && (
            <OrdersSection
              orders={orders}
              handleUpdateOrderStatus={handleUpdateOrderStatus}
              handleUpdatePaymentStatus={handleUpdatePaymentStatus}
            />
          )}
        </div>
      </div>
    </div>
  );
};

// تصدير المكون
export default Admin;

/* ============================
   ProductsSection Component
   ============================ */
// مكون فرعي لعرض قسم المنتجات
const ProductsSection: React.FC<any> = ({
  products,
  productForm,
  setProductForm,
  showProductForm,
  setShowProductForm,
  categories,
  handleAddProduct,
  handleDeleteProduct,
  handleImageUpload,
  uploadingImage,
}) => {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
          <FaBox /> قائمة المنتجات
        </h2>
        <button
          onClick={() => setShowProductForm(!showProductForm)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          <FaPlus /> {showProductForm ? 'إغلاق' : 'إضافة منتج'}
        </button>
      </div>

      {/* // عرض فورم إضافة المنتج عند الضغط على الزر */}
      {showProductForm && (
        <form
          onSubmit={handleAddProduct}
          className="bg-gray-50 dark:bg-gray-900 p-5 rounded-lg border border-gray-200 dark:border-gray-700 mb-8"
        >
          {/* // حقول الفورم */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="اسم المنتج"
              className="p-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:ring-emerald-500 focus:border-emerald-500"
              value={productForm.name}
              onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
              required
            />
            <input
              type="number"
              placeholder="السعر"
              className="p-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:ring-emerald-500 focus:border-emerald-500"
              value={productForm.price}
              onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
              required
            />
            <input
              type="number"
              placeholder="المخزون"
              className="p-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:ring-emerald-500 focus:border-emerald-500"
              value={productForm.stock}
              onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
              required
            />
            <select
              className="p-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100"
              value={productForm.category}
              onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
            >
              <option value="">اختر التصنيف</option>
              {categories.map((c: any) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
            <textarea
              placeholder="الوصف"
              className="md:col-span-2 p-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:ring-emerald-500 focus:border-emerald-500"
              value={productForm.description}
              onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
              rows={3}
            />
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-200">صورة المنتج</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="text-gray-600 dark:text-gray-300"
              />
              {uploadingImage && <p className="text-sm text-gray-500 mt-1">⏳ جاري رفع الصورة...</p>}
              {productForm.image && (
                <div className="mt-2">
                  <img
                    src={`${import.meta.env.VITE_SERVER_URL || 'http://localhost:3001'}${productForm.image}`}
                    alt="Preview"
                    className="w-32 h-32 object-cover rounded"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-3 mt-4">
            <button
              type="submit"
              disabled={uploadingImage}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-semibold transition disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {uploadingImage ? '⏳ جاري الرفع...' : '💾 حفظ المنتج'}
            </button>
            <button
              type="button"
              onClick={() =>
                setProductForm({
                  name: '',
                  description: '',
                  price: '',
                  stock: '',
                  category: '',
                  image: '',
                  isFeatured: false,
                })
              }
              className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 px-4 py-2 rounded-lg transition focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              مسح الحقول
            </button>
          </div>
        </form>
      )}

      {/* // جدول عرض المنتجات */}
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100">
            <tr>
              <th className="py-3 px-4 text-right">الاسم</th>
              <th className="py-3 px-4 text-right">السعر</th>
              <th className="py-3 px-4 text-right">المخزون</th>
              <th className="py-3 px-4 text-right">التصنيف</th>
              <th className="py-3 px-4 text-center">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {products.length > 0 ? (
              products.map((p: ProductType) => (
                <tr key={p._id} className="hover:bg-gray-700 dark:hover:bg-gray-750 transition">
                  <td className="py-3 px-4 text-white">{p.name}</td>
                  <td className="py-3 px-4 text-emerald-600 dark:text-emerald-400">{p.price} ج.م</td>
                  <td className="py-3 px-4 text-white">{p.stock}</td>
                  <td className="py-3 px-4 text-white">{p.category?.name || '-'}</td>
                  <td className="py-3 px-4 text-center flex gap-3 justify-center">
                    <button
                      onClick={() => handleDeleteProduct(p._id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded flex items-center gap-2"
                    >
                      <FaTrash /> حذف
                    </button>
                    <button className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 px-3 py-1 rounded flex items-center gap-2">
                      <FaEditIconFallback /> تعديل
                    </button>
                    <button className="bg-emerald-50 text-emerald-700 px-2 py-1 rounded text-sm flex items-center gap-1">
                      <FaCheckCircle /> تمييز
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="py-6 text-center text-gray-500">
                  لا توجد منتجات
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* Simple fallback for edit icon (to avoid missing import). You can replace with any edit icon from react-icons */
// مكون بديل لأيقونة التعديل (لتجنب خطأ لو الأيقونة مش موجودة)
const FaEditIconFallback: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="inline-block">
    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z" fill="currentColor" />
    <path d="M20.71 7.04a1.003 1.003 0 0 0 0-1.42l-2.34-2.34a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82z" fill="currentColor" />
  </svg>
);

/* ============================
   CategoriesSection Component
   ============================ */
// مكون فرعي لعرض قسم التصنيفات
const CategoriesSection: React.FC<any> = ({
  categories,
  categoryForm,
  setCategoryForm,
  showCategoryForm,
  setShowCategoryForm,
  handleAddCategory,
  handleDeleteCategory,
}) => {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
          <FaFolder /> التصنيفات
        </h2>
        <button
          onClick={() => setShowCategoryForm(!showCategoryForm)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          <FaPlus /> {showCategoryForm ? 'إغلاق' : 'إضافة تصنيف'}
        </button>
      </div>

      {showCategoryForm && (
        <form
          onSubmit={handleAddCategory}
          className="bg-gray-50 dark:bg-gray-900 p-5 rounded-lg border border-gray-200 dark:border-gray-700 mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="اسم التصنيف"
              className="p-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:ring-emerald-500 focus:border-emerald-500"
              value={categoryForm.name}
              onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="الوصف"
              className="p-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:ring-emerald-500 focus:border-emerald-500"
              value={categoryForm.description}
              onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })}
            />
          </div>
          <div className="flex gap-3 mt-4">
            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-semibold transition focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              حفظ التصنيف
            </button>
            <button
              type="button"
              onClick={() => setCategoryForm({ name: '', description: '' })}
              className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 px-4 py-2 rounded-lg transition focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              مسح الحقول
            </button>
          </div>
        </form>
      )}

      {/* // قائمة عرض التصنيفات */}
      <ul className="divide-y divide-gray-200 dark:divide-gray-700">
        {categories.length > 0 ? (
          categories.map((c: CategoryType) => (
            <li
              key={c._id}
              className="flex justify-between items-center py-3 px-4 hover:bg-gray-700 dark:hover:bg-gray-750 transition"
            >
              <div>
                <h3 className="font-medium text-gray-800 dark:text-gray-100">{c.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{c.description}</p>
              </div>
              <button
                onClick={() => handleDeleteCategory(c._id)}
                className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded flex items-center gap-2"
              >
                <FaTrash /> حذف
              </button>
            </li>
          ))
        ) : (
          <li className="py-6 text-center text-gray-500">لا توجد تصنيفات</li>
        )}
      </ul>
    </div>
  );
};

/* ============================
   OrdersSection Component
   ============================ */
// مكون فرعي لعرض قسم الطلبات
const OrdersSection: React.FC<any> = ({ orders, handleUpdateOrderStatus, handleUpdatePaymentStatus }) => {
  // دالة لتنسيق التاريخ
  const formatDate = (d?: string) => {
    if (!d) return '-';
    try {
      return new Date(d).toLocaleDateString('ar-EG');
    } catch {
      return d;
    }
  };

  // دالة لتحديد لون شارة حالة الطلب
  const statusBadge = (status?: string) => {
    if (status === 'completed') return 'bg-emerald-100 text-emerald-800';
    if (status === 'processing') return 'bg-blue-100 text-blue-800';
    if (status === 'cancelled') return 'bg-red-100 text-red-800';
    return 'bg-yellow-100 text-yellow-800';
  };

  // دالة لتحديد لون شارة حالة الدفع
  const paymentBadge = (paymentStatus?: string) => {
    if (paymentStatus === 'paid') return 'bg-emerald-100 text-emerald-800';
    if (paymentStatus === 'failed') return 'bg-red-100 text-red-800';
    return 'bg-gray-100 text-gray-800';
  };

  return (
    <div>
      <h2 className="text-xl font-semibold text-emerald-600 dark:text-emerald-400 mb-6 flex items-center gap-2">
        <FaShoppingCart /> الطلبات
      </h2>

      {/* // جدول عرض الطلبات */}
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100 text-center">
            <tr>
              <th className="py-3 px-4">#</th>
              <th className="py-3 px-4">التاريخ</th>
              <th className="py-3 px-4">العميل</th>
              <th className="py-3 px-4">عدد المنتجات</th>
              <th className="py-3 px-4">الإجمالي</th>
              <th className="py-3 px-4">حالة الطلب</th>
              <th className="py-3 px-4">حالة الدفع</th>
              <th className="py-3 px-4">إجراءات</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {orders.length > 0 ? (
              orders.map((order: OrderType) => (
                <tr key={order._id} className="hover:bg-gray-700 dark:hover:bg-gray-750 transition text-center">
                  <td className="py-3 px-4 font-medium text-white">#{order.orderNumber || order._id.slice(-6)}</td>
                  <td className="py-3 px-4 text-white">{formatDate(order.createdAt)}</td>
                  <td className="py-3 px-4 text-white">
                    <div className="">{order.shippingInfo?.name || '-'}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">{order.shippingInfo?.email || ''}</div>
                  </td>
                  <td className="py-3 px-4 text-white">{order.items?.length || 0}</td>
                  <td className="py-3 px-4 font-bold text-emerald-600 dark:text-emerald-400">
                    ${order.totalAmount?.toFixed ? order.totalAmount.toFixed(2) : order.totalAmount || 0}
                  </td>

                  <td className="py-3 px-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${statusBadge(order.status)}`}>
                      {order.status === 'completed'
                        ? 'مكتمل'
                        : order.status === 'processing'
                        ? 'قيد المعالجة'
                        : order.status === 'cancelled'
                        ? 'ملغي'
                        : 'قيد الانتظار'}
                    </span>

                    {/* // قائمة منسدلة لتغيير حالة الطلب */}
                    <div className="mt-2">
                      <select
                        value={order.status}
                        onChange={(e) => handleUpdateOrderStatus(order._id, e.target.value)}
                        className="mt-2 w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      >
                        <option value="pending">⏳ قيد الانتظار</option>
                        <option value="processing">🔄 قيد المعالجة</option>
                        <option value="completed">✅ مكتمل</option>
                        <option value="cancelled">❌ ملغي</option>
                      </select>
                    </div>
                  </td>

                  <td className="py-3 px-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${paymentBadge(order.paymentStatus)}`}>
                      {order.paymentStatus === 'paid' ? '💳 مدفوع' : order.paymentStatus === 'failed' ? '❌ فشل' : '⏳ معلق'}
                    </span>

                    {/* // قائمة منسدلة لتغيير حالة الدفع */}
                    <div className="mt-2">
                      <select
                        value={order.paymentStatus}
                        onChange={(e) => handleUpdatePaymentStatus(order._id, e.target.value)}
                        className="mt-2 w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="pending">⏳ معلق</option>
                        <option value="paid">💳 مدفوع</option>
                        <option value="failed">❌ فشل</option>
                        <option value="refunded">💰 مسترد</option>
                      </select>
                    </div>
                  </td>

                  <td className="py-3 px-4 text-center flex gap-2 justify-center">
                    <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded flex items-center gap-2">
                      <FaEye /> عرض
                    </button>
                    <button
                      onClick={() =>
                        window.confirm('هل أنت متأكد من كون هذا الإجراء مطلوب؟') // temporary safeguard
                      }
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded flex items-center gap-2"
                    >
                      <FaTrash /> حذف
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="py-8 text-center text-gray-500">
                  لا توجد طلبات
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
