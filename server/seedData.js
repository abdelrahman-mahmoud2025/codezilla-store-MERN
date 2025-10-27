// 🌱 سكريبت لإضافة بيانات تجريبية
// استيراد mongoose
import mongoose from 'mongoose';
// استيراد dotenv لتحميل المتغيرات البيئية
import dotenv from 'dotenv';
// استيراد موديل التصنيف
import Category from './models/Category.js';
// استيراد موديل المنتج
import Product from './models/Product.js';
// استيراد موديل المستخدم (غير مستخدم هنا ولكن يمكن إضافته لإضافة مستخدمين تجريبيين)
import User from './models/User.js';

// تحميل المتغيرات البيئية من ملف .env
dotenv.config();

// مصفوفة تحتوي على بيانات التصنيفات التجريبية
const categories = [
  { name: 'Electronics', slug: 'electronics', description: 'أجهزة إلكترونية ومنتجات تقنية' },
  { name: 'Clothing', slug: 'clothing', description: 'ملابس وأزياء' },
  { name: 'Books', slug: 'books', description: 'كتب ومواد تعليمية' },
  { name: 'Home & Garden', slug: 'home-garden', description: 'منتجات منزلية وحدائق' },
  { name: 'Sports', slug: 'sports', description: 'معدات رياضية' },
];

// مصفوفة تحتوي على بيانات المنتجات التجريبية
const products = [
  // Electronics
  { name: 'Wireless Headphones', slug: 'wireless-headphones', description: 'سماعات لاسلكية عالية الجودة مع إلغاء الضوضاء', price: 99.99, stock: 50, category: 'Electronics', isFeatured: true },
  { name: 'Smart Watch', slug: 'smart-watch', description: 'ساعة ذكية مع تتبع اللياقة البدنية', price: 199.99, stock: 30, category: 'Electronics', isFeatured: true },
  { name: 'Bluetooth Speaker', slug: 'bluetooth-speaker', description: 'سماعة بلوتوث محمولة', price: 49.99, stock: 100, category: 'Electronics', isFeatured: false },
  { name: 'Laptop Stand', slug: 'laptop-stand', description: 'حامل لابتوب قابل للتعديل', price: 29.99, stock: 75, category: 'Electronics', isFeatured: false },
  { name: 'USB-C Hub', slug: 'usb-c-hub', description: 'موزع USB-C متعدد المنافذ', price: 39.99, stock: 60, category: 'Electronics', isFeatured: false },
  
  // Clothing
  { name: 'Cotton T-Shirt', slug: 'cotton-tshirt', description: 'تيشيرت قطني مريح بألوان متعددة', price: 19.99, stock: 200, category: 'Clothing', isFeatured: false },
  { name: 'Denim Jeans', slug: 'denim-jeans', description: 'بنطلون جينز عصري', price: 59.99, stock: 150, category: 'Clothing', isFeatured: true },
  { name: 'Hoodie', slug: 'hoodie', description: 'هودي دافئ للشتاء', price: 45.99, stock: 80, category: 'Clothing', isFeatured: false },
  { name: 'Running Shoes', slug: 'running-shoes', description: 'حذاء رياضي للجري', price: 89.99, stock: 100, category: 'Clothing', isFeatured: true },
  { name: 'Baseball Cap', slug: 'baseball-cap', description: 'قبعة بيسبول كاجوال', price: 15.99, stock: 120, category: 'Clothing', isFeatured: false },
  
  // Books
  { name: 'PHP Programming Book', slug: 'php-programming-book', description: 'دليل شامل لبرمجة PHP', price: 39.99, stock: 25, category: 'Books', isFeatured: true },
  { name: 'JavaScript Guide', slug: 'javascript-guide', description: 'تعلم JavaScript من الصفر', price: 34.99, stock: 30, category: 'Books', isFeatured: false },
  { name: 'React Handbook', slug: 'react-handbook', description: 'كتاب React للمبتدئين', price: 44.99, stock: 20, category: 'Books', isFeatured: false },
  { name: 'Database Design', slug: 'database-design', description: 'تصميم قواعد البيانات', price: 49.99, stock: 15, category: 'Books', isFeatured: false },
  { name: 'Web Development', slug: 'web-development', description: 'تطوير الويب الحديث', price: 54.99, stock: 18, category: 'Books', isFeatured: false },
  
  // Home & Garden
  { name: 'Coffee Maker', slug: 'coffee-maker', description: 'ماكينة قهوة أوتوماتيكية', price: 79.99, stock: 40, category: 'Home & Garden', isFeatured: false },
  { name: 'Plant Pot Set', slug: 'plant-pot-set', description: 'مجموعة أصص نباتات', price: 24.99, stock: 90, category: 'Home & Garden', isFeatured: false },
  { name: 'LED Desk Lamp', slug: 'led-desk-lamp', description: 'مصباح مكتب LED قابل للتعديل', price: 35.99, stock: 65, category: 'Home & Garden', isFeatured: false },
  { name: 'Storage Basket', slug: 'storage-basket', description: 'سلة تخزين منظمة', price: 18.99, stock: 110, category: 'Home & Garden', isFeatured: false },
  { name: 'Wall Clock', slug: 'wall-clock', description: 'ساعة حائط عصرية', price: 29.99, stock: 55, category: 'Home & Garden', isFeatured: false },
  
  // Sports
  { name: 'Yoga Mat', slug: 'yoga-mat', description: 'سجادة يوجا مريحة', price: 25.99, stock: 85, category: 'Sports', isFeatured: false },
  { name: 'Dumbbells Set', slug: 'dumbbells-set', description: 'مجموعة دمبلز للتمارين', price: 69.99, stock: 45, category: 'Sports', isFeatured: false },
  { name: 'Jump Rope', slug: 'jump-rope', description: 'حبل قفز احترافي', price: 12.99, stock: 150, category: 'Sports', isFeatured: false },
  { name: 'Water Bottle', slug: 'water-bottle', description: 'قارورة ماء رياضية', price: 16.99, stock: 200, category: 'Sports', isFeatured: false },
  { name: 'Gym Bag', slug: 'gym-bag', description: 'حقيبة رياضية واسعة', price: 39.99, stock: 70, category: 'Sports', isFeatured: false },
];

// تعريف دالة غير متزامنة لإضافة البيانات التجريبية
const seedDatabase = async () => {
  // بداية بلوك try-catch
  try {
    // الاتصال بقاعدة البيانات
    // الاتصال بقاعدة البيانات باستخدام الرابط من المتغيرات البيئية
    await mongoose.connect(process.env.MONGODB_URI);
    // طباعة رسالة نجاح
    console.log('✅ تم الاتصال بقاعدة البيانات');

    // حذف البيانات القديمة
    // حذف كل التصنيفات الموجودة
    await Category.deleteMany({});
    // حذف كل المنتجات الموجودة
    await Product.deleteMany({});
    // طباعة رسالة تأكيد الحذف
    console.log('🗑️ تم حذف البيانات القديمة');

    // إضافة التصنيفات
    // إضافة كل التصنيفات من مصفوفة categories
    const createdCategories = await Category.insertMany(categories);
    // طباعة رسالة بعدد التصنيفات اللي تمت إضافتها
    console.log(`✅ تم إضافة ${createdCategories.length} تصنيف`);

    // ربط المنتجات بالتصنيفات
    // المرور على كل منتج في مصفوفة products
    const productsWithCategories = products.map(product => {
      // البحث عن الـ id بتاع التصنيف المطابق لاسم التصنيف الموجود في المنتج
      const category = createdCategories.find(cat => cat.name === product.category);
      // إرجاع كائن جديد للمنتج مع استبدال اسم التصنيف بالـ id بتاعه
      return {
        ...product,
        category: category._id,
      };
    });

    // إضافة المنتجات
    // إضافة كل المنتجات (بعد ربطها بالتصنيفات) إلى قاعدة البيانات
    const createdProducts = await Product.insertMany(productsWithCategories);
    // طباعة رسالة بعدد المنتجات اللي تمت إضافتها
    console.log(`✅ تم إضافة ${createdProducts.length} منتج`);

    // طباعة رسالة نجاح العملية كلها
    console.log('\n🎉 تم إضافة جميع البيانات التجريبية بنجاح!');
    // طباعة إحصائيات سريعة
    console.log('\n📊 الإحصائيات:');
    console.log(`   - التصنيفات: ${createdCategories.length}`);
    console.log(`   - المنتجات: ${createdProducts.length}`);
    console.log(`   - المنتجات المميزة: ${createdProducts.filter(p => p.isFeatured).length}`);
    
    // إيقاف السكريبت بنجاح (كود 0)
    process.exit(0);
  // في حالة حدوث أي خطأ
  } catch (error) {
    // طباعة رسالة الخطأ
    console.error('❌ خطأ:', error.message);
    // إيقاف السكريبت مع كود خطأ (1)
    process.exit(1);
  }
};

// استدعاء الدالة لبدء عملية إضافة البيانات
seedDatabase();
