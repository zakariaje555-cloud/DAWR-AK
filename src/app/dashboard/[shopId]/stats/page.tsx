"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

interface QueueEntry {
  id: string;
  customer_name: string;
  status: string;
  joined_at: string;
  called_at?: string;
}

export default function StatsPage() {
  const params = useParams();
  const shopId = params.shopId as string;
  const [queue, setQueue] = useState<QueueEntry[]>([]);
  const [shop, setShop] = useState<{ name: string } | null>(null);

  useEffect(() => {
    const shops = JSON.parse(localStorage.getItem("dawrak_shops") || "[]");
    const s = shops.find((sh: { id: string }) => sh.id === shopId);
    if (s) setShop(s);
    const q = JSON.parse(localStorage.getItem(`dawrak_queue_${shopId}`) || "[]");
    setQueue(q);
  }, [shopId]);

  const served = queue.filter((e) => e.status === "done");
  const noShows = queue.filter((e) => e.status === "no_show");
  const waiting = queue.filter((e) => e.status === "waiting");
  const totalToday = served.length + noShows.length + waiting.length;
  const completionRate = totalToday > 0 ? Math.round((served.length / totalToday) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#FAFBFF]">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <a href={`/dashboard/${shopId}`} className="text-sm text-gray-500 hover:text-[#6C63FF]">← العودة</a>
          <h1 className="text-xl font-bold mt-2">{shop?.name} - الإحصائيات</h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-6 space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass-card p-5 text-center">
            <p className="text-3xl mb-1">👥</p>
            <p className="text-3xl font-bold">{totalToday}</p>
            <p className="text-xs text-gray-500">إجمالي اليوم</p>
          </div>
          <div className="glass-card p-5 text-center">
            <p className="text-3xl mb-1">📈</p>
            <p className="text-3xl font-bold">{completionRate}%</p>
            <p className="text-xs text-gray-500">نسبة الإكمال</p>
          </div>
          <div className="glass-card p-5 text-center">
            <p className="text-3xl mb-1">✅</p>
            <p className="text-3xl font-bold">{served.length}</p>
            <p className="text-xs text-gray-500">تمت خدمتهم</p>
          </div>
          <div className="glass-card p-5 text-center">
            <p className="text-3xl mb-1">❌</p>
            <p className="text-3xl font-bold">{noShows.length}</p>
            <p className="text-xs text-gray-500">لم يحضروا</p>
          </div>
        </div>

        <div className="glass-card overflow-hidden">
          <div className="p-4 border-b border-gray-200">
            <h2 className="font-bold">📋 آخر النشاطات</h2>
          </div>
          <div className="divide-y divide-gray-100 max-h-80 overflow-y-auto">
            {[...queue].reverse().slice(0, 20).map((entry) => (
              <div key={entry.id} className="p-4 flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${
                  entry.status === "done" ? "bg-green-400" :
                  entry.status === "serving" ? "bg-blue-400" :
                  entry.status === "no_show" ? "bg-red-400" : "bg-orange-400"
                }`} />
                <div className="flex-1">
                  <p className="font-medium text-sm">{entry.customer_name}</p>
                  <p className="text-xs text-gray-500">
                    {entry.status === "done" ? "تمت خدمته" :
                     entry.status === "serving" ? "يُخدم الآن" :
                     entry.status === "no_show" ? "لم يحضر" : "في الانتظار"}
                  </p>
                </div>
                <span className="text-xs text-gray-400">
                  {new Date(entry.joined_at).toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" })}
                </span>
              </div>
            ))}
            {queue.length === 0 && (
              <div className="p-10 text-center text-gray-400">لا توجد بيانات بعد</div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
