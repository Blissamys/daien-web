"use client";

import { useMemo, useState } from "react";
import { productVariants } from "@/data/site-data";
import Image from "next/image";
import zfb from "../images/zfb.png";
import wx from "../images/wx.png";

export default function SpecSelector() {
  const [selected, setSelected] = useState(productVariants[0].id);
  const [payMethod, setPayMethod] = useState<'alipay' | 'wechat' | null>(null);

  const variant = useMemo(
    () => productVariants.find((item) => item.id === selected) ?? productVariants[0],
    [selected]
  );

  return (
    <div className="section-card p-5 sm:p-7">
      <h2 className="text-2xl font-semibold text-slate-800">Choose Your Specification</h2>
      <div className="mt-4 space-y-3">
        {productVariants.map((item) => {
          const active = item.id === selected;
          return (
            <button
              key={item.id}
              onClick={() => {
                setSelected(item.id);
                setPayMethod(null);
              }}
              className={`w-full rounded-xl border p-4 text-left transition-colors ${
                active ? "border-sky-500 bg-sky-50" : "border-sky-100 bg-white"
              }`}
            >
              <p className="font-semibold text-slate-800">{item.name}</p>
              <p className="text-sm text-slate-500">{item.note}</p>
              <p className="mt-1 text-sky-700">{item.price}</p>
            </button>
          );
        })}
      </div>

      {/* Payment Method Section */}
      <div className="mt-6 border-t border-slate-200 pt-6">
        <h3 className="text-xl font-semibold text-slate-800">Select Payment Method</h3>
        <div className="mt-4 grid grid-cols-2 gap-4">
          <button
            onClick={() => setPayMethod("alipay")}
            className={`rounded-xl border p-4 transition-colors ${
              payMethod === "alipay" ? "border-blue-500 bg-blue-50" : "border-slate-200 bg-white"
            }`}
          >
            <span className="text-lg font-medium text-blue-600">Alipay</span>
          </button>

          <button
            onClick={() => setPayMethod("wechat")}
            className={`rounded-xl border p-4 transition-colors ${
              payMethod === "wechat" ? "border-green-500 bg-green-50" : "border-slate-200 bg-white"
            }`}
          >
            <span className="text-lg font-medium text-green-600">WeChat Pay</span>
          </button>
        </div>
      </div>

      {/* QR Code Display —— Fully Centered */}
      {payMethod && (
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 text-center">
          <h4 className="text-lg font-medium text-slate-700 mb-4">
            {payMethod === "alipay" ? "Scan with Alipay" : "Scan with WeChat"}
          </h4>
          
          {/* 图片居中核心代码 */}
          <div className="flex justify-center items-center">
            <Image
              src={payMethod === "alipay" ? zfb : wx}
              alt="Payment QR Code"
              width={240}
              height={240}
              className="object-contain"
            />
          </div>

          <p className="mt-3 text-sm text-slate-500">
            Scan the QR code to complete your payment
          </p>
        </div>
      )}

      <p className="mt-4 text-sm text-slate-600">
        Selected package: <span className="font-semibold">{variant.name}</span>
      </p>
    </div>
  );
}