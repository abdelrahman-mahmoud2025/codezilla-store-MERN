// استيراد StrictMode من React للمساعدة في اكتشاف المشاكل المحتملة في التطبيق
import { StrictMode } from 'react'
// استيراد دالة createRoot من react-dom/client لإنشاء نقطة بداية لتطبيق React
import { createRoot } from 'react-dom/client'
// استيراد ملف التنسيقات الرئيسي
import './index.css'
// استيراد المكون الرئيسي للتطبيق
import App from './App.tsx'

// استخدام createRoot لربط تطبيق React بعنصر الـ HTML اللي الـ id بتاعه 'root'
createRoot(document.getElementById('root')!).render(
  // استخدام StrictMode لتغليف التطبيق وتشغيل فحوصات إضافية في وضع التطوير
  <StrictMode>
    {/* // عرض المكون الرئيسي للتطبيق */}
    <App />
  </StrictMode>,
)
