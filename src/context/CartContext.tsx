// 🛒 Context لسلة المشتريات
// استيراد الأدوات اللازمة من React
import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
// استيراد نسخة axios المخصصة
import api from '../utils/api';

// تعريف واجهة لبيانات المنتج داخل السلة
interface CartItem {
  product: string; // ID المنتج
  name: string;
  price: number;
  quantity: number;
  image?: string;
  stock?: number;
}

// تعريف واجهة للبيانات والدوال اللي هيوفرها الـ Context
interface CartContextType {
  cart: CartItem[]; // مصفوفة المنتجات في السلة
  addToCart: (item: CartItem) => void; // دالة لإضافة منتج
  removeFromCart: (productId: string) => void; // دالة لحذف منتج
  updateQuantity: (productId: string, quantity: number) => void; // دالة لتحديث الكمية
  clearCart: () => void; // دالة لمسح السلة بالكامل
  cartTotal: number; // إجمالي سعر السلة
  cartCount: number; // إجمالي عدد القطع في السلة
  syncCart: () => void; // دالة لمزامنة السلة مع السيرفر
}

// إنشاء الـ Context نفسه
const CartContext = createContext<CartContextType | undefined>(undefined);

// إنشاء المكون "المُزوِّد" (Provider)
export const CartProvider = ({ children }: { children: ReactNode }) => {
  // استخدام useState لتخزين حالة السلة (مصفوفة المنتجات)
  const [cart, setCart] = useState<CartItem[]>([]);

  // تحميل السلة من السيرفر عند تسجيل الدخول
  // تعريف دالة لمزامنة السلة
  const syncCart = async () => {
    // جلب التوكين من الـ localStorage
    const token = localStorage.getItem('token');
    // لو المستخدم مش مسجل دخوله
    if (!token) {
      // إذا لم يكن مسجل دخول، استخدم localStorage
      // محاولة جلب السلة المحفوظة في الـ localStorage (للضيوف)
      const savedCart = localStorage.getItem('cart');
      // لو فيه سلة محفوظة
      if (savedCart) {
        // تحديث حالة السلة بالبيانات المحفوظة بعد تحويلها من نص لـ JSON
        setCart(JSON.parse(savedCart));
      }
      // إنهاء الدالة
      return;
    }

    // لو المستخدم مسجل دخوله
    try {
      // إرسال طلب للـ API لجلب سلة التسوق من قاعدة البيانات
      const { data } = await api.get('/cart');
      // تحويل شكل البيانات اللي راجعة من الـ API للشكل المستخدم في الـ frontend
      const formattedCart = data.data.items.map((item: any) => ({
        product: item.product._id,
        name: item.product.name,
        price: item.product.salePrice || item.product.price,
        quantity: item.quantity,
        image: item.product.image,
        stock: item.product.stock,
      }));
      // تحديث حالة السلة بالبيانات اللي جاية من السيرفر
      setCart(formattedCart);
    } catch (error) {
      // في حالة حدوث خطأ، يتم طباعته في الكونسول
      console.error('Error syncing cart:', error);
    }
  };

  // استخدام useEffect لاستدعاء دالة المزامنة مرة واحدة عند تحميل المكون
  useEffect(() => {
    syncCart();
  }, []);

  // حفظ السلة في localStorage للمستخدمين غير المسجلين
  // استخدام useEffect لمراقبة أي تغيير في السلة
  useEffect(() => {
    // جلب التوكين
    const token = localStorage.getItem('token');
    // لو المستخدم مش مسجل دخوله
    if (!token) {
      // حفظ السلة الحالية في الـ localStorage بعد تحويلها لنص
      localStorage.setItem('cart', JSON.stringify(cart));
    }
  }, [cart]); // الكود ده هيشتغل كل ما حالة 'cart' تتغير

  // تعريف دالة إضافة منتج للسلة
  const addToCart = async (item: CartItem) => {
    // جلب التوكين
    const token = localStorage.getItem('token');
    
    // لو المستخدم مسجل دخوله
    if (token) {
      // إضافة للسيرفر
      try {
        // إرسال طلب للـ API لإضافة المنتج
        await api.post('/cart/add', {
          productId: item.product,
          quantity: item.quantity,
        });
        // إعادة مزامنة السلة مع السيرفر لجلب التحديثات
        syncCart();
      } catch (error) {
        console.error('Error adding to cart:', error);
      }
    } else {
      // إضافة لـ localStorage (لو المستخدم ضيف)
      // تحديث حالة السلة مباشرة
      setCart((prevCart) => {
        // البحث عن المنتج في السلة الحالية
        const existingItem = prevCart.find((i) => i.product === item.product);
        // لو المنتج موجود
        if (existingItem) {
          // تحديث الكمية فقط
          return prevCart.map((i) =>
            i.product === item.product
              ? { ...i, quantity: i.quantity + item.quantity }
              : i
          );
        }
        // لو المنتج مش موجود، يتم إضافته للمصفوفة
        return [...prevCart, item];
      });
    }
  };

  // تعريف دالة حذف منتج من السلة
  const removeFromCart = async (productId: string) => {
    const token = localStorage.getItem('token');
    
    if (token) {
      try {
        // إرسال طلب للـ API لحذف المنتج
        await api.delete(`/cart/${productId}`);
        // إعادة مزامنة السلة
        syncCart();
      } catch (error) {
        console.error('Error removing from cart:', error);
      }
    } else {
      // الحذف من الـ localStorage (للضيف)
      // تحديث الحالة عن طريق فلترة المنتج المطلوب حذفه
      setCart((prevCart) => prevCart.filter((item) => item.product !== productId));
    }
  };

  // تعريف دالة تحديث الكمية
  const updateQuantity = async (productId: string, quantity: number) => {
    // لو الكمية صفر أو أقل، يتم حذف المنتج
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    
    const token = localStorage.getItem('token');
    
    if (token) {
      try {
        // إرسال طلب للـ API لتحديث الكمية
        await api.put('/cart/update', { productId, quantity });
        // إعادة مزامنة السلة
        syncCart();
      } catch (error) {
        console.error('Error updating cart:', error);
      }
    } else {
      // التحديث في الـ localStorage (للضيف)
      // تحديث كمية المنتج المطلوب في الحالة مباشرة
      setCart((prevCart) =>
        prevCart.map((item) =>
          item.product === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  // تعريف دالة مسح السلة بالكامل
  const clearCart = async () => {
    const token = localStorage.getItem('token');
    
    if (token) {
      try {
        // إرسال طلب للـ API لمسح السلة
        await api.delete('/cart');
        // تفريغ حالة السلة في الـ frontend
        setCart([]);
      } catch (error) {
        console.error('Error clearing cart:', error);
      }
    } else {
      // المسح من الـ localStorage (للضيف)
      setCart([]);
      localStorage.removeItem('cart');
    }
  };

  // حساب إجمالي سعر السلة باستخدام reduce
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  // حساب إجمالي عدد القطع في السلة
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  // إرجاع Provider وتمرير كل البيانات والدوال
  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
        syncCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// إنشاء hook مخصص لتسهيل استخدام الـ CartContext
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};
