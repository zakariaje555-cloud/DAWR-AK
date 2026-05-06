"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function QRPrintPage() {
  const params = useParams();
  const shopId = params.shopId as string;
  const [shop, setShop] = useState<{ name: string; category: string } | null>(null);
  const [queueUrl, setQueueUrl] = useState("");

  useEffect(() => {
    const shops = JSON.parse(localStorage.getItem("dawrak_shops") || "[]");
    const s = shops.find((sh: { id: string }) => sh.id === shopId);
    if (s) setShop(s);
    setQueueUrl(`${window.location.origin}/q/${shopId}`);
  }, [shopId]);

  const handlePrint = () => window.print();

  if (!shop) return null;

  return (
    <div className="min-h-screen bg-[#FAFBFF] p-6">
      <div className="max-w-md mx-auto mb-6 print:hidden">
        <button onClick={handlePrint} className="w-full bg-[#6C63FF] text-white py-3 rounded-xl font-semibold hover:bg-[#5A52D5] transition">
          🖨️ طباعة
        </button>
      </div>

      <div className="max-w-md mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden print:shadow-none">
          <div className="gradient-primary p-8 text-center text-white">
            <h1 className="text-3xl font-bold mb-1">{shop.name}</h1>
            <p className="opacity-80">نظام الانتظار الرقمي</p>
          </div>

          <div className="p-10 text-center">
            <div className="bg-white p-6 rounded-2xl inline-block shadow-inner border border-gray-100">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(queueUrl)}`}
                alt="QR Code"
                width={220}
                height={220}
              />
            </div>
          </div>

          <div className="px-8 pb-8 text-center">
            <div className="bg-[#6C63FF]/5 rounded-2xl p-6">
              <h2 className="font-bold text-lg mb-4 text-[#6C63FF]">كيف تحجز دورك؟</h2>
              <div className="space-y-3 text-sm text-right">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 bg-[#6C63FF] text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">1</span>
                  <span>امسح الكود بكاميرا جوالك</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 bg-[#6C63FF] text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">2</span>
                  <span>سجّل اسمك واحصل على رقمك</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 bg-[#6C63FF] text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">3</span>
                  <span>راح ننبهك لما يجي دورك</span>
                </div>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-gray-100">
              <p className="text-xs text-gray-400">مدعوم من <span className="font-bold text-[#6C63FF]">دورك</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
