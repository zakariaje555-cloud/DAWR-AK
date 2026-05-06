import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <header className="gradient-hero text-white">
        <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold">دورك</div>
          <Link href="/register" className="bg-white text-[#6C63FF] px-5 py-2 rounded-full font-semibold text-sm hover:bg-opacity-90 transition">
            سجّل محلك مجاناً
          </Link>
        </nav>

        <div className="max-w-6xl mx-auto px-6 py-20 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight animate-fade-in">
            ودّع الطوابير.<br />
            <span className="text-[#00D9A6]">رحّب بالزبائن.</span>
          </h1>
          <p className="text-xl md:text-2xl opacity-90 mb-10 max-w-2xl mx-auto animate-fade-in">
            نظام قوائم انتظار ذكي يخلّي زبائنك يحجزون دورهم بمسح QR واحد - بدون تطبيق، بدون تحميل.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
            <Link href="/register" className="bg-[#00D9A6] text-gray-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-[#00c49a] transition shadow-lg">
              ابدأ مجاناً - بدون بطاقة
            </Link>
            <Link href="/demo" className="border-2 border-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-gray-900 transition">
              جرّب العرض التوضيحي
            </Link>
          </div>
        </div>

        <div className="relative">
          <svg viewBox="0 0 1440 120" className="w-full block">
            <path fill="#FAFBFF" d="M0,60 C360,120 1080,0 1440,60 L1440,120 L0,120 Z" />
          </svg>
        </div>
      </header>

      {/* How it works */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
          كيف يعمل؟ <span className="text-[#6C63FF]">أبسط مما تتخيل</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="glass-card p-8 text-center animate-slide-up">
            <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center text-white mx-auto mb-6 text-3xl">📱</div>
            <div className="w-8 h-8 bg-[#6C63FF] text-white rounded-full flex items-center justify-center text-sm font-bold mx-auto mb-4">1</div>
            <h3 className="text-xl font-bold mb-3">الزبون يمسح الكود</h3>
            <p className="text-gray-500">يمسح QR Code عند باب محلك - يفتح صفحة مباشرة بدون تحميل</p>
          </div>
          <div className="glass-card p-8 text-center animate-slide-up">
            <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center text-white mx-auto mb-6 text-3xl">🎫</div>
            <div className="w-8 h-8 bg-[#6C63FF] text-white rounded-full flex items-center justify-center text-sm font-bold mx-auto mb-4">2</div>
            <h3 className="text-xl font-bold mb-3">يأخذ رقمه ويمشي</h3>
            <p className="text-gray-500">يحصل على رقم رقمي ويشوف كم شخص قبله. يروح يتمشى أو يجلس بسيارته</p>
          </div>
          <div className="glass-card p-8 text-center animate-slide-up">
            <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center text-white mx-auto mb-6 text-3xl">🔔</div>
            <div className="w-8 h-8 bg-[#6C63FF] text-white rounded-full flex items-center justify-center text-sm font-bold mx-auto mb-4">3</div>
            <h3 className="text-xl font-bold mb-3">يوصله تنبيه</h3>
            <p className="text-gray-500">يوصله إشعار في المتصفح لما يقرب دوره. يرجع للمحل بالوقت المناسب</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">لصاحب المحل</h2>
          <p className="text-center text-gray-500 mb-16 text-lg">لوحة تحكم بسيطة تدير طابورك بكبسة زر</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-xl border border-gray-200 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-[#6C63FF]/10 rounded-xl flex items-center justify-center mb-4 text-2xl">👥</div>
              <h3 className="text-lg font-bold mb-2">إدارة الطابور</h3>
              <p className="text-gray-500">شوف كل الزبائن المنتظرين. نادي التالي بضغطة واحدة.</p>
            </div>
            <div className="p-6 rounded-xl border border-gray-200 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-[#6C63FF]/10 rounded-xl flex items-center justify-center mb-4 text-2xl">⏱️</div>
              <h3 className="text-lg font-bold mb-2">وقت الانتظار</h3>
              <p className="text-gray-500">النظام يحسب تلقائياً متوسط وقت الخدمة ويخبر الزبائن.</p>
            </div>
            <div className="p-6 rounded-xl border border-gray-200 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-[#6C63FF]/10 rounded-xl flex items-center justify-center mb-4 text-2xl">📊</div>
              <h3 className="text-lg font-bold mb-2">إحصائيات ذكية</h3>
              <p className="text-gray-500">تعرف أوقات الذروة، عدد الزبائن اليومي، ومعدل الانتظار.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
          أسعار <span className="text-[#6C63FF]">بسيطة وشفافة</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="glass-card rounded-2xl p-8 text-center">
            <h3 className="text-xl font-bold mb-2">مجاني</h3>
            <div className="mb-6"><span className="text-4xl font-bold">0</span><span className="text-sm opacity-80"> ريال/شهر</span></div>
            <ul className="space-y-3 mb-8 text-sm text-gray-500">
              <li>✓ حتى 10 زبائن / يوم</li>
              <li>✓ QR Code واحد</li>
              <li>✓ إشعارات المتصفح</li>
            </ul>
            <Link href="/register" className="block py-3 rounded-full font-semibold bg-[#6C63FF] text-white hover:bg-[#5A52D5] transition">ابدأ مجاناً</Link>
          </div>
          <div className="gradient-primary text-white rounded-2xl p-8 text-center shadow-2xl scale-105">
            <h3 className="text-xl font-bold mb-2">أساسي</h3>
            <div className="mb-6"><span className="text-4xl font-bold">29</span><span className="text-sm opacity-80"> ريال/شهر</span></div>
            <ul className="space-y-3 mb-8 text-sm opacity-90">
              <li>✓ زبائن غير محدودين</li>
              <li>✓ إحصائيات أساسية</li>
              <li>✓ دعم واتساب</li>
              <li>✓ تخصيص الألوان</li>
            </ul>
            <Link href="/register" className="block py-3 rounded-full font-semibold bg-white text-[#6C63FF] hover:bg-opacity-90 transition">اشترك الآن</Link>
          </div>
          <div className="glass-card rounded-2xl p-8 text-center">
            <h3 className="text-xl font-bold mb-2">احترافي</h3>
            <div className="mb-6"><span className="text-4xl font-bold">79</span><span className="text-sm opacity-80"> ريال/شهر</span></div>
            <ul className="space-y-3 mb-8 text-sm text-gray-500">
              <li>✓ كل مميزات الأساسي</li>
              <li>✓ عدة فروع</li>
              <li>✓ تقارير متقدمة</li>
              <li>✓ API للربط</li>
            </ul>
            <Link href="/register" className="block py-3 rounded-full font-semibold bg-[#6C63FF] text-white hover:bg-[#5A52D5] transition">اشترك الآن</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-primary text-white py-20 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">جاهز تودّع الفوضى؟</h2>
          <p className="text-xl opacity-90 mb-8">سجّل محلك في أقل من دقيقة وابدأ تستقبل زبائنك بطريقة احترافية</p>
          <Link href="/register" className="inline-block bg-white text-[#6C63FF] px-10 py-4 rounded-full font-bold text-lg hover:bg-opacity-90 transition shadow-lg">
            سجّل مجاناً الآن
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-10 text-center">
        <p className="text-lg font-bold text-white mb-2">دورك</p>
        <p>نظام قوائم الانتظار الذكي للمحلات الخدمية</p>
        <p className="mt-4 text-sm">© 2026 دورك. جميع الحقوق محفوظة.</p>
      </footer>
    </div>
  );
}
