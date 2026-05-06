"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function DemoPage() {
  const router = useRouter();

  useEffect(() => {
    // Create a demo shop
    const demoShopId = "demo-shop";
    const shops = JSON.parse(localStorage.getItem("dawrak_shops") || "[]");
    
    if (!shops.find((s: { id: string }) => s.id === demoShopId)) {
      shops.push({
        id: demoShopId,
        name: "صالون الأمير للحلاقة",
        owner_name: "أحمد",
        phone: "0501234567",
        category: "barber",
        avg_service_time: 20,
        created_at: new Date().toISOString(),
      });
      localStorage.setItem("dawrak_shops", JSON.stringify(shops));
    }

    // Seed some queue entries
    const existingQueue = JSON.parse(localStorage.getItem(`dawrak_queue_${demoShopId}`) || "[]");
    if (existingQueue.length === 0) {
      const demoQueue = [
        { id: "d1", customer_name: "محمد العتيبي", position: 1, status: "serving", joined_at: new Date(Date.now() - 25 * 60000).toISOString(), called_at: new Date(Date.now() - 5 * 60000).toISOString() },
        { id: "d2", customer_name: "فهد السبيعي", position: 2, status: "waiting", joined_at: new Date(Date.now() - 15 * 60000).toISOString() },
        { id: "d3", customer_name: "خالد الحربي", position: 3, status: "waiting", joined_at: new Date(Date.now() - 10 * 60000).toISOString() },
        { id: "d4", customer_name: "عبدالله الشمري", position: 4, status: "waiting", joined_at: new Date(Date.now() - 5 * 60000).toISOString() },
      ];
      localStorage.setItem(`dawrak_queue_${demoShopId}`, JSON.stringify(demoQueue));
    }

    router.push(`/dashboard/${demoShopId}`);
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-[#6C63FF] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-[--color-text-secondary]">جاري تحميل العرض التوضيحي...</p>
      </div>
    </div>
  );
}
