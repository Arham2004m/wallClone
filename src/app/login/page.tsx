"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { ChevronDown, Eye, EyeOff } from "lucide-react";
import { brand } from "@/config/brand";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState<string>(brand.sellerEmail);
  const [password, setPassword] = useState("••••••••••••");
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/home");
  };

  return (
    <div className="min-h-screen flex bg-white text-text-900">
      {/* Left 34% navy promo panel */}
      <div className="w-[34%] min-w-[400px] bg-navy-900 text-white px-10 py-9 flex flex-col justify-between">
        <div className="flex items-center justify-center gap-2.5 pt-2">
          <span className="text-[28px] font-bold tracking-tight">
            {brand.marketplaceName}
          </span>
          <Image src={brand.logo} alt={brand.marketplaceName} width={32} height={32} />
        </div>

        <div className="flex flex-col items-center text-center my-6">
          {/* Phone mockup illustration */}
          <div className="relative w-44 h-60 mb-6 flex items-center justify-center">
            <div className="absolute inset-x-0 bottom-0 h-32 rounded-t-full bg-white/5" />
            <div className="relative w-32 h-52 bg-white rounded-2xl border-4 border-[#1b355c] shadow-xl p-2.5 flex flex-col text-left text-text-900">
              <div className="w-10 h-1.5 bg-text-900/20 rounded-full mx-auto mb-2" />
              <div className="text-[8px] font-bold text-blue-600 mb-1">
                {brand.marketplaceName} Seller
              </div>
              <div className="grid grid-cols-2 gap-1 mb-2">
                <div className="bg-blue-50 p-1 rounded">
                  <div className="text-[6px] text-text-500">Orders</div>
                  <div className="text-[9px] font-bold">14</div>
                </div>
                <div className="bg-blue-50 p-1 rounded">
                  <div className="text-[6px] text-text-500">Sales</div>
                  <div className="text-[9px] font-bold">$579</div>
                </div>
              </div>
              <div className="flex-1 bg-bg-page rounded p-1.5 flex items-end gap-1">
                <div className="w-2 h-5 bg-blue-500/40 rounded-t" />
                <div className="w-2 h-8 bg-blue-500/60 rounded-t" />
                <div className="w-2 h-6 bg-blue-500/50 rounded-t" />
                <div className="w-2 h-11 bg-blue-600 rounded-t" />
                <div className="w-2 h-9 bg-blue-500/70 rounded-t" />
              </div>
            </div>
          </div>

          <h1 className="text-[22px] leading-7 font-bold max-w-xs">
            Manage your business with {brand.marketplaceName} Seller App.
          </h1>
          <p className="mt-2.5 text-[12px] leading-4 text-white/80 max-w-xs">
            Track orders, update listings, and monitor performance anytime,
            anywhere. Available for US Marketplace Sellers only.
          </p>
        </div>

        {/* QR code + app badges */}
        <div className="flex items-center justify-center gap-4 pb-2">
          <div className="w-24 h-24 bg-white p-1.5 rounded">
            <svg viewBox="0 0 36 36" className="w-full h-full" fill="#041E42">
              <rect x="2" y="2" width="10" height="10" />
              <rect x="4" y="4" width="6" height="6" fill="#FFFFFF" />
              <rect x="5" y="5" width="4" height="4" />
              <rect x="24" y="2" width="10" height="10" />
              <rect x="26" y="4" width="6" height="6" fill="#FFFFFF" />
              <rect x="27" y="5" width="4" height="4" />
              <rect x="2" y="24" width="10" height="10" />
              <rect x="4" y="26" width="6" height="6" fill="#FFFFFF" />
              <rect x="5" y="27" width="4" height="4" />
              <rect x="15" y="4" width="3" height="3" />
              <rect x="15" y="10" width="6" height="3" />
              <rect x="14" y="16" width="8" height="4" />
              <rect x="25" y="16" width="5" height="5" />
              <rect x="16" y="25" width="6" height="4" />
              <rect x="26" y="26" width="6" height="6" />
            </svg>
          </div>
          <div className="flex flex-col gap-2">
            <div className="px-3 py-1.5 rounded bg-black border border-white/30 text-left w-32">
              <div className="text-[8px] text-white/75 leading-none">
                Download on the
              </div>
              <div className="text-[12px] font-bold leading-tight">
                App Store
              </div>
            </div>
            <div className="px-3 py-1.5 rounded bg-black border border-white/30 text-left w-32">
              <div className="text-[8px] text-white/75 leading-none">
                GET IT ON
              </div>
              <div className="text-[12px] font-bold leading-tight">
                Google Play
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right 66% login card */}
      <div className="flex-1 flex flex-col justify-between p-8 relative">
        <div className="flex justify-end">
          <button
            type="button"
            className="h-9 px-3.5 border border-border-200 rounded bg-white inline-flex items-center gap-2 text-[13px] text-text-900 hover:bg-bg-hover cursor-pointer"
          >
            <span aria-hidden="true">🇺🇸</span>
            <span>English</span>
            <ChevronDown className="w-3.5 h-3.5 text-text-500" />
          </button>
        </div>

        <div className="flex flex-col items-center justify-center my-auto">
          <div className="w-[375px] bg-white border border-border-200 rounded-lg shadow-card p-8">
            <h2 className="text-[24px] font-bold text-text-900 text-center mb-6">
              Welcome!
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[12px] font-semibold text-text-700 mb-1.5">
                  Email or User ID
                </label>
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-10 px-3 border border-text-400 rounded text-[14px] text-text-900 focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-text-700 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPass ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full h-10 pl-3 pr-10 border border-text-400 rounded text-[14px] text-text-900 bg-blue-50/40 focus:outline-none focus:border-blue-600"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((s) => !s)}
                    aria-label={showPass ? "Hide password" : "Show password"}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-500 hover:text-text-900 cursor-pointer"
                  >
                    {showPass ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full h-11 rounded bg-blue-login hover:bg-blue-600 text-white text-[14px] font-bold tracking-wide transition-colors cursor-pointer mt-2"
              >
                LOG IN
              </button>
            </form>

            <div className="mt-4 text-center text-[13px] text-text-700">
              Forgot your{" "}
              <button
                type="button"
                onClick={() => router.push("/home")}
                className="text-blue-500 hover:underline cursor-pointer"
              >
                Password?
              </button>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-3 text-[12px] text-text-500">
            <a href="#privacy-center" className="underline hover:text-text-900">
              Privacy Center
            </a>
            <span>|</span>
            <a href="#privacy-policy" className="underline hover:text-text-900">
              Privacy Policy
            </a>
            <span>|</span>
            <a href="#contact" className="underline hover:text-text-900">
              Contact Support
            </a>
          </div>
          <p className="mt-2 text-[11px] text-text-400">
            Demo environment — click LOG IN to enter {brand.productName}
          </p>
        </div>

        <div />
      </div>
    </div>
  );
}
