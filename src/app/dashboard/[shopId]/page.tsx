"use client";

import { useState, useEffect, useCallback } from "react";

interface QueueEntry {
  id: string;
  customer_name: string;
  position: number;
  status: string;
  joined_at: string;
  called_at?: string;
  completed_at?: string;
}

interface Shop {
  id: string;
  name: string;
  avg_service_time: number;
  category: string;
}

export default function DashboardPage({ params }: { params: Promise<{ shopId: string }> }) {
  const [shopId, setShopId] = useState<string>("");
  const [shop, setShop] = useState<Shop | null>(null);
  const [queue, setQueue] = useState<QueueEntry[]>([]);
  const [showQR, setShowQR] = useState(false);

  useEffect(() => {
    params.then((p) => setShopId(p.shopId));
  }, [params]);

  const loadData = useCallback(() => {
    if (!shopId) return;
    const shops = JSON.parse(localStorage.getItem("dawrak_shops") || "[]");
    const s = shops.find((sh: Shop) => sh.id === shopId);
    if (s) setShop(s);
    const q = JSON.parse(localStorage.getItem(`dawrak_queue_${shopId}`) || "[]");
    setQueue(q);
  }, [shopId]);

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 2000);
    return () => clearInterval(interval);
  }, [loadData]);

  const callNext = () => {
    const q = [...queue];
    const serving = q.find((e) => e.status === "serving");
    if (serving) {
      serving.status = "done";
      serving.completed_at = new Date().toISOString();
    }
    const next = q.find((e) => e.status === "waiting");
    if (next) {
      next.status = "serving";
      next.called_at = new Date().toISOString();
    }
    localStorage.setItem(`dawrak_queue_${shopId}`, JSON.stringify(q));
    setQueue(q);

    if ("Notification" in window && Notification.permission === "granted" && next) {
      new Notification("دورك! 🎉", {
        body: `${next.customer_name}، دورك الآن في ${shop?.name}`,
      });
    }
  };

  const markNoShow = (id: string) => {
    const q = [...queue];
    const entry = q.find((e) => e.id === id);
    if (entry) {
      entry.status = "no_show";
      entry.completed_at = new Date().toISOString();
    }
    localStorage.setItem(`dawrak_queue_${shopId}`, JSON.stringify(q));
    setQueue(q);
  };

  const resetQueue = () => {
    localStorage.setItem(`dawrak_queue_${shopId}`, JSON.stringify([]));
    setQueue([]);
  };

  const waiting = queue.filter((e) => e.status === "waiting");
  const serving = queue.find((e) => e.status === "serving");
  const servedToday = queue.filter((e) => e.status === "done").length;
  const noShows = queue.filter((e) => e.status === "no_show").length;
  const queueUrl = typeof window !== "undefined" ? `${window.location.origin}/q/${shopId}` : "";

  if (!shop) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-[#6C63FF] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFBFF]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">{shop.name}</h1>
            <p className="text-sm text-gray-500">لوحة التحكم</p>
          </div>
          <button
            onClick={() => setShowQR(!showQR)}
            className="flex items-center gap-2 bg-[#6C63FF] text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-[#5A52D5] transition"
          >
            📱 QR Code
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-6">
        {/* QR */}
        {showQR && (
          <div className="glass-card p-8 mb-6 text-center animate-slide-up">
            <h2 className="font-bold mb-4">رابط QR لمحلك</h2>
            <div className="bg-gray-100 p-4 rounded-2xl inline-block mb-4">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(queueUrl)}`}
                alt="QR Code"
                width={200}
                height={200}
              />
            </div>
            <p className="text-sm text-gray-500 mb-2">اطبع هذا الكود وعلّقه عند باب المحل</p>
            <p className="text-xs bg-gray-100 p-2 rounded-lg font-mono" dir="ltr">{queueUrl}</p>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="glass-card p-4">
            <p className="text-sm text-gray-500 mb-1">⏳ في الانتظار</p>
            <p className="text-2xl font-bold">{waiting.length}</p>
          </div>
          <div className="glass-card p-4">
            <p className="text-sm text-gray-500 mb-1">✅ تمت خدمتهم</p>
            <p className="text-2xl font-bold">{servedToday}</p>
          </div>
          <div className="glass-card p-4">
            <p className="text-sm text-gray-500 mb-1">⏱️ متوسط الانتظار</p>
            <p className="text-2xl font-bold">{shop.avg_service_time}د</p>
          </div>
          <div className="glass-card p-4">
            <p className="text-sm text-gray-500 mb-1">❌ لم يحضروا</p>
            <p className="text-2xl font-bold">{noShows}</p>
          </div>
        </div>

        {/* Currently serving */}
        {serving && (
          <div className="glass-card p-5 mb-6 border-2 border-[#00D9A6] animate-slide-up">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#00D9A6] rounded-full flex items-center justify-center text-white text-lg">▶</div>
                <div>
                  <p className="text-xs text-gray-500">يُخدم الآن</p>
                  <p className="font-bold text-lg">{serving.customer_name}</p>
                </div>
              </div>
              <button
                onClick={callNext}
                className="bg-[#6C63FF] text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-[#5A52D5] transition"
              >
                ⏭️ التالي
              </button>
            </div>
          </div>
        )}

        {/* Call next button */}
        {!serving && waiting.length > 0 && (
          <button
            onClick={callNext}
            className="w-full gradient-primary text-white py-4 rounded-2xl font-bold text-lg mb-6 hover:opacity-90 transition shadow-lg animate-slide-up"
          >
            📢 نادِ التالي: {waiting[0]?.customer_name}
          </button>
        )}

        {/* Waiting list */}
        <div className="glass-card overflow-hidden">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <h2 className="font-bold">👥 قائمة الانتظار ({waiting.length})</h2>
            {queue.length > 0 && (
              <button onClick={resetQueue} className="text-xs text-red-500 hover:text-red-700 transition">
                مسح الكل
              </button>
            )}
          </div>

          {waiting.length === 0 ? (
            <div className="p-10 text-center text-gray-400">
              <p className="text-4xl mb-3">📭</p>
              <p>لا يوجد أحد في الانتظار حالياً</p>
              <p className="text-sm mt-1">شارك كود QR مع زبائنك</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {waiting.map((entry, index) => (
                <div key={entry.id} className="p-4 flex items-center gap-4 hover:bg-gray-50 transition">
                  <div className="w-8 h-8 bg-[#6C63FF]/10 rounded-full flex items-center justify-center text-sm font-bold text-[#6C63FF]">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold">{entry.customer_name}</p>
                    <p className="text-xs text-gray-500">
                      انضم {new Date(entry.joined_at).toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                  <button
                    onClick={() => markNoShow(entry.id)}
                    className="text-xs text-red-400 hover:text-red-600 px-3 py-1 rounded-lg hover:bg-red-50 transition"
                  >
                    لم يحضر
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
