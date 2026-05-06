"use client";

import { useState } from "react";
import Link from "next/link";

const categories = [
  { value: "barber", label: "صالون حلاقة", emoji: "💈" },
  { value: "salon", label: "صالون تجميل", emoji: "💅" },
  { value: "restaurant", label: "مطعم", emoji: "🍽️" },
  { value: "clinic", label: "عيادة", emoji: "🏥" },
  { value: "carwash", label: "مغسلة سيارات", emoji: "🚗" },
  { value: "other", label: "أخرى", emoji: "🏪" },
];

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    shop_name: "",
    owner_name: "",
    phone: "",
    category: "",
    avg_service_time: 15,
  });
  const [loading, setLoading] = useState(false);
  const [shopId, setShopId] = useState<string | null>(null);

  const handleSubmit = async () => {
    setLoading(true);
    const id = Math.random().toString(36).substring(2, 10);
    const shop = { id, ...formData, created_at: new Date().toISOString() };
    const shops = JSON.parse(localStorage.getItem("dawrak_shops") || "[]");
    shops.push(shop);
    localStorage.setItem("dawrak_shops", JSON.stringify(shops));
    localStorage.setItem(`dawrak_queue_${id}`, JSON.stringify([]));
    setShopId(id);
    setLoading(false);
    setStep(3);
  };

  if (step === 3 && shopId) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-[#FAFBFF]">
        <div className="glass-card p-10 max-w-md w-full text-center animate-slide-up">
          <div className="w-20 h-20 bg-[#00D9A6] rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">🎉</div>
          <h1 className="text-2xl font-bold mb-4">تم تسجيل محلك بنجاح!</h1>
          <p className="text-gray-500 mb-8">محلك &quot;{formData.shop_name}&quot; جاهز لاستقبال الزبائن</p>
          <div className="space-y-4">
            <Link href={`/dashboard/${shopId}`} className="block w-full bg-[#6C63FF] text-white py-3 rounded-xl font-semibold hover:bg-[#5A52D5] transition">
              افتح لوحة التحكم
            </Link>
            <Link href={`/q/${shopId}`} className="block w-full border-2 border-[#6C63FF] text-[#6C63FF] py-3 rounded-xl font-semibold hover:bg-[#6C63FF]/5 transition">
              شوف صفحة الزبائن
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#FAFBFF]">
      <div className="glass-card p-10 max-w-md w-full animate-slide-up">
        <Link href="/" className="flex items-center gap-2 text-gray-500 mb-8 hover:text-[#6C63FF] transition text-sm">
          ← الرئيسية
        </Link>

        <h1 className="text-2xl font-bold mb-2">سجّل محلك</h1>
        <p className="text-gray-500 mb-8">أقل من دقيقة وتبدأ تستقبل زبائنك</p>

        <div className="flex gap-2 mb-8">
          <div className={`h-1 flex-1 rounded-full ${step >= 1 ? "bg-[#6C63FF]" : "bg-gray-200"}`} />
          <div className={`h-1 flex-1 rounded-full ${step >= 2 ? "bg-[#6C63FF]" : "bg-gray-200"}`} />
        </div>

        {step === 1 && (
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-2">اسم المحل</label>
              <input
                type="text"
                value={formData.shop_name}
                onChange={(e) => setFormData({ ...formData, shop_name: e.target.value })}
                placeholder="مثال: صالون الأمير"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6C63FF]/30 focus:border-[#6C63FF]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">اسمك</label>
              <input
                type="text"
                value={formData.owner_name}
                onChange={(e) => setFormData({ ...formData, owner_name: e.target.value })}
                placeholder="الاسم الكامل"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6C63FF]/30 focus:border-[#6C63FF]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">رقم الجوال</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="05XXXXXXXX"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6C63FF]/30 focus:border-[#6C63FF]"
                dir="ltr"
              />
            </div>
            <button
              onClick={() => setStep(2)}
              disabled={!formData.shop_name || !formData.owner_name || !formData.phone}
              className="w-full bg-[#6C63FF] text-white py-3 rounded-xl font-semibold hover:bg-[#5A52D5] transition disabled:opacity-50"
            >
              التالي
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-3">نوع المحل</label>
              <div className="grid grid-cols-2 gap-3">
                {categories.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => setFormData({ ...formData, category: cat.value })}
                    className={`p-3 rounded-xl border text-center transition ${
                      formData.category === cat.value ? "border-[#6C63FF] bg-[#6C63FF]/5" : "border-gray-200 hover:border-[#6C63FF]/50"
                    }`}
                  >
                    <span className="text-2xl block mb-1">{cat.emoji}</span>
                    <span className="text-sm">{cat.label}</span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">متوسط وقت الخدمة (بالدقائق)</label>
              <input
                type="number"
                value={formData.avg_service_time}
                onChange={(e) => setFormData({ ...formData, avg_service_time: parseInt(e.target.value) || 15 })}
                min="5"
                max="120"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6C63FF]/30 focus:border-[#6C63FF]"
                dir="ltr"
              />
            </div>
            <div className="flex gap-3">
              <button onClick={() => setStep(1)} className="flex-1 border border-gray-200 py-3 rounded-xl font-semibold hover:bg-gray-50 transition">
                رجوع
              </button>
              <button
                onClick={handleSubmit}
                disabled={!formData.category || loading}
                className="flex-1 bg-[#6C63FF] text-white py-3 rounded-xl font-semibold hover:bg-[#5A52D5] transition disabled:opacity-50"
              >
                {loading ? "جاري التسجيل..." : "سجّل محلي"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
