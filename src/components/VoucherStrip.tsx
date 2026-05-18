"use client";

import { Tag, Gift, Percent, ArrowRight } from "lucide-react";

const vouchers = [
  { id: "v1", code: "FEMART50", desc: "৳50 off on orders ৳500+", expires: "Today only", icon: Tag, color: "#8b5cf6" },
  { id: "v2", code: "NEWUSER200", desc: "৳200 for new users", expires: "Expires in 3 days", icon: Gift, color: "#6366f1" },
  { id: "v3", code: "FLASH30", desc: "30% off flash items", expires: "Flash Sale only", icon: Percent, color: "#ec4899" },
];

export default function VoucherStrip() {
  return (
    <div className="max-w-7xl mx-auto px-3 md:px-4 mb-5">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-purple-100 rounded-lg flex items-center justify-center">
              <Tag size={15} className="text-purple-600" />
            </div>
            <h2 className="font-extrabold text-gray-800 text-base">Vouchers & Coupons</h2>
          </div>
          <a href="#" className="text-purple-600 text-xs font-bold flex items-center gap-1 bg-purple-50 hover:bg-purple-100 px-3.5 py-1.5 rounded-full transition-all">
            All Vouchers <ArrowRight size={13} />
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {vouchers.map((v) => (
            <div
              key={v.id}
              className="voucher-strip flex items-center gap-4 p-4"
              id={`voucher-${v.id}`}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-sm"
                style={{ background: `${v.color}15` }}
              >
                <v.icon size={20} style={{ color: v.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-black text-sm tracking-wider" style={{ color: v.color }}>{v.code}</p>
                <p className="text-gray-700 text-xs font-bold mt-1 truncate">{v.desc}</p>
                <p className="text-purple-400 font-semibold text-[10px] mt-0.5">{v.expires}</p>
              </div>
              <button
                className="text-xs font-extrabold px-4 py-2 rounded-lg text-white shrink-0 hover:scale-105 active:scale-95 transition-all shadow-sm"
                style={{ background: v.color }}
              >
                Claim
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
