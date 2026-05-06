"use client";

import { useState, useEffect, useCallback, useRef } from "react";

interface QueueEntry {
  id: string;
  customer_name: string;
  position: number;
  status: string;
  joined_at: string;
}

export default function CustomerQueuePage({ params }: { params: Promise<{ shopId: string }> }) {
  const [shopId, setShopId] = useState<string>("");
  const [shop, setShop] = useState<{ name: string; avg_service_time: number; category: string } | null>(null);
  const [queue, setQueue] = useState<QueueEntry[]>([]);
  const [myEntry, setMyEntry] = useState<QueueEntry | null>(null);
  const [name, setName] = useState("");
  const [joined, setJoined] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const prevPositionRef = useRef<number>(0);

  useEffect(() => {
    params.then((p) => setShopId(p.shopId));
  }, [params]);

  const loadData = useCallback(() => {
    if (!shopId) return;
    const shops = JSON.parse(localStorage.getItem("dawrak_shops") || "[]");
    const s = shops.find((sh: { id: string }) => sh.id === shopId);
    if (s) setShop(s);

    const q = JSON.parse(localStorage.getItem(`dawrak_queue_${shopId}`) || "[]");
    const active = q.filter((e: QueueEntry) => e.status === "waiting" || e.status === "serving");
    setQueue(active);

    const myId = localStorage.getItem(`dawrak_my_entry_${shopId}`);
    if (myId) {
      const entry = q.find((e: QueueEntry) => e.id === myId);
      if (entry && (entry.status === "waiting" || entry.status === "serving")) {
        setMyEntry(entry);
        setJoined(true);
      }
    }
  }, [shopId]);

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 3000);
    return () => clearInterval(interval);
  }, [loadData]);

  // Notification when position changes
  useEffect(() => {
    if (!myEntry || myEntry.status !== "waiting") return;
    const pos = queue.filter((e) => e.status === "waiting").findIndex((e) => e.id === myEntry.id) + 1;

    if (notificationsEnabled && prevPositionRef.current > 0 && pos < prevPositionRef.current) {
      if (pos === 1) {
        new Notification("أنت التالي! 🎉", { body: `جهّز نفسك، دورك قادم في ${shop?.name}`, dir: "rtl" });
      } else if (pos === 2) {
        new Notification("اقترب دورك ⏰", { body: `بقي شخص واحد قبلك في ${shop?.name}`, dir: "rtl" });
      }
    }
    prevPositionRef.current = pos;
  }, [queue, myEntry, shop, notificationsEnabled]);

  const joinQueue = () => {
    if (!name.trim() || !shopId) return;

    const q = JSON.parse(localStorage.getItem(`dawrak_queue_${shopId}`) || "[]");
    const waiting = q.filter((e: QueueEntry) => e.status === "waiting");

    const entry: QueueEntry = {
      id: Math.random().toString(36).substring(2, 10),
      customer_name: name.trim(),
      position: waiting.length + 1,
      status: "waiting",
      joined_at: new Date().toISOString(),
    };

    q.push(entry);
    localStorage.setItem(`dawrak_queue_${shopId}`, JSON.stringify(q));
    localStorage.setItem(`dawrak_my_entry_${shopId}`, entry.id);

    setMyEntry(entry);
    setJoined(true);
    loadData();

    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission().then((perm) => {
        setNotificationsEnabled(perm === "granted");
      });
    }
  };

  const enableNotifications = async () => {
    if ("Notification" in window) {
      const perm = await Notification.requestPermission();
      setNotificationsEnabled(perm === "granted");
    }
  };

  const waitingCount = queue.filter((e) => e.status === "waiting").length;
  const myPosition = myEntry ? queue.filter((e) => e.status === "waiting").findIndex((e) => e.id === myEntry.id) + 1 : 0;
  const estimatedWait = myPosition * (shop?.avg_service_time || 15);

  if (!shop) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-[#6C63FF] border-t-transparent rounded-full animate-spin mx-auto" />
      </div>
    );
  }

  // Joined - show status
  if (joined && myEntry) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#FAFBFF]">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <h1 className="text-xl font-bold">{shop.name}</h1>
            <p className="text-gray-500 text-sm">قائمة الانتظار</p>
          </div>

          <div className="glass-card p-8 text-center mb-6 animate-slide-up">
            {myEntry.status === "serving" ? (
              <>
                <div className="w-24 h-24 bg-[#00D9A6] rounded-full flex items-center justify-center mx-auto mb-4 relative">
                  <span className="text-4xl">✓</span>
                  <div className="absolute inset-0 rounded-full bg-[#00D9A6]/30 animate-pulse-ring" />
                </div>
                <h2 className="text-2xl font-bold text-[#00D9A6] mb-2">دورك الآن! 🎉</h2>
                <p className="text-gray-500">توجه للمحل - تم مناداتك</p>
              </>
            ) : (
              <>
                <div className="w-24 h-24 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl font-bold text-white">{myPosition}</span>
                </div>
                <h2 className="text-lg font-bold mb-1">ترتيبك في الطابور</h2>
                <p className="text-gray-500 text-sm">
                  {myPosition === 1 ? "أنت التالي!" : `${myPosition - 1} أشخاص قبلك`}
                </p>
              </>
            )}
          </div>

          {myEntry.status === "waiting" && (
            <div className="glass-card p-5 flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-2xl">⏱️</div>
              <div>
                <p className="text-sm text-gray-500">الوقت المتوقع</p>
                <p className="font-bold text-lg">{estimatedWait} دقيقة تقريباً</p>
              </div>
            </div>
          )}

          {!notificationsEnabled && myEntry.status === "waiting" && (
            <button
              onClick={enableNotifications}
              className="w-full glass-card p-4 flex items-center gap-3 text-right hover:shadow-md transition"
            >
              <div className="w-10 h-10 bg-[#6C63FF]/10 rounded-xl flex items-center justify-center text-xl">🔔</div>
              <div className="flex-1">
                <p className="font-semibold text-sm">فعّل الإشعارات</p>
                <p className="text-xs text-gray-500">ننبهك لما يقرب دورك</p>
              </div>
            </button>
          )}

          <div className="mt-6 text-center text-sm text-gray-400">
            <p>إجمالي المنتظرين: {waitingCount}</p>
          </div>

          <div className="mt-10 text-center">
            <p className="text-xs text-gray-400">مدعوم من <span className="font-bold text-[#6C63FF]">دورك</span></p>
          </div>
        </div>
      </div>
    );
  }

  // Join form
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#FAFBFF]">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8 animate-fade-in">
          <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl">
            {shop.category === "barber" ? "💈" : shop.category === "restaurant" ? "🍽️" : "🏪"}
          </div>
          <h1 className="text-2xl font-bold">{shop.name}</h1>
          <p className="text-gray-500">قائمة الانتظار الرقمية</p>
        </div>

        <div className="glass-card p-5 flex items-center gap-4 mb-6 animate-slide-up">
          <div className="w-12 h-12 bg-[#6C63FF]/10 rounded-xl flex items-center justify-center text-2xl">👥</div>
          <div>
            <p className="text-sm text-gray-500">في الانتظار حالياً</p>
            <p className="font-bold text-lg">{waitingCount} {waitingCount === 1 ? "شخص" : "أشخاص"}</p>
          </div>
          <div className="mr-auto text-left">
            <p className="text-sm text-gray-500">الوقت المتوقع</p>
            <p className="font-bold text-lg">{waitingCount * (shop.avg_service_time || 15)} د</p>
          </div>
        </div>

        <div className="glass-card p-6 animate-slide-up">
          <h2 className="font-bold mb-4">📝 سجّل دورك</h2>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="اسمك (للمناداة)"
            className="w-full px-4 py-3 border border-gray-200 rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-[#6C63FF]/30 focus:border-[#6C63FF]"
            onKeyDown={(e) => e.key === "Enter" && joinQueue()}
          />
          <button
            onClick={joinQueue}
            disabled={!name.trim()}
            className="w-full bg-[#6C63FF] text-white py-3 rounded-xl font-semibold hover:bg-[#5A52D5] transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            احجز دوري
          </button>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-400">مدعوم من <span className="font-bold text-[#6C63FF]">دورك</span></p>
        </div>
      </div>
    </div>
  );
}
