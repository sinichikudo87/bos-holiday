'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  COPYWRITING_SAMPLES 
} from '@/lib/data';
import { 
  Sparkles, 
  Copy, 
  CheckCheck, 
  Instagram,
  Facebook,
  ExternalLink,
  MessageSquare, 
  Share2, 
  Heart, 
  Bookmark, 
  Send, 
  Tag, 
  Flame,
  MessageCircle
} from 'lucide-react';

export function CopywritingSection() {
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const [waRecipientName, setWaRecipientName] = useState<string>('Pak Dimas');
  const [waDiscountCode, setWaDiscountCode] = useState<string>('BOSHEMAT');

  const { socialMediaPost, whatsappBroadcast } = COPYWRITING_SAMPLES;

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2500);
  };

  const getPersonalizedWaText = () => {
    return whatsappBroadcast.message
      .replace(/\[Nama Pelanggan\]/g, waRecipientName || 'Sahabat')
      .replace(/BOSHEMAT/g, waDiscountCode || 'BOSHEMAT');
  };

  const fullSocialText = `${socialMediaPost.hook}\n\n${socialMediaPost.body}\n\n${socialMediaPost.cta}\n\n${socialMediaPost.hashtags}`;

  return (
    <section id="materi-promosi" className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-amber-100 text-amber-800 mb-3 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Materi Promosi &amp; Copywriting
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 tracking-tight">
            Draft Materi Promosi Siap Pakai untuk BosHoliday
          </h2>
          <p className="mt-2.5 text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed">
            Diformulasikan khusus dengan teknik copywriting bernilai konversi tinggi: hook memikat, value proposition kuat (free antar jemput Juanda, armada steril), dan CTA yang mendorong aksi instan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Variasi 1: Instagram / Facebook Feed Post (7 Cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
            <div className="p-4 sm:p-5 bg-gradient-to-r from-rose-500 via-pink-600 to-amber-500 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Instagram className="w-5 h-5" />
                <span className="font-black text-sm">Variasi 1: Postingan Instagram & Facebook Feed</span>
              </div>
              <button
                onClick={() => handleCopy(fullSocialText, 'social')}
                className="px-3.5 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold backdrop-blur-md flex items-center gap-1.5 transition-all cursor-pointer"
              >
                {copiedType === 'social' ? (
                  <>
                    <CheckCheck className="w-3.5 h-3.5 text-emerald-300" />
                    <span>Tersalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Salin Seluruh Teks</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Post Mockup */}
            <div className="p-6">
              {/* Profile Bar */}
              <div className="flex items-center justify-between mb-4">
                <a
                  href="https://www.instagram.com/bos_holiday?utm_source=qr&jplx=aG5mam5sZjAxNXFz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center ring-2 ring-pink-500 p-1 overflow-hidden shrink-0">
                    <Image
                      src="/assets/logo-bosholiday.webp"
                      alt="BosHoliday"
                      width={432}
                      height={143}
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <span className="font-extrabold text-sm text-slate-900 group-hover:text-amber-600 transition-colors">@bos_holiday</span>
                      <span className="text-[10px] text-blue-500">✓</span>
                    </div>
                    <span className="text-[11px] text-slate-500 font-medium">Bandar Udara Internasional Juanda &amp; Sidoarjo</span>
                  </div>
                </a>
                <span className="text-slate-400 font-bold">•••</span>
              </div>

              {/* Feed Visual Mockup */}
              <div className="relative rounded-2xl overflow-hidden mb-4 bg-slate-900 border border-slate-100 aspect-16/9">
                <Image
                  src="/assets/fleet/innova-zenix-juanda.webp"
                  alt="BosHoliday Juanda"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex flex-col justify-end p-4">
                  <span className="inline-block bg-amber-500 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded-sm uppercase w-max">
                    Special Promo Juanda
                  </span>
                  <div className="text-white font-black text-base sm:text-lg mt-1">
                    Rental Mobil Sidoarjo & Free Antar Jemput Juanda 24 Jam
                  </div>
                </div>
              </div>

              {/* Interaction Bar */}
              <div className="flex items-center justify-between text-slate-700 mb-3 text-xs">
                <div className="flex items-center gap-4">
                  <Heart className="w-5 h-5 text-rose-500 fill-rose-500 cursor-pointer" />
                  <MessageSquare className="w-5 h-5 cursor-pointer" />
                  <Share2 className="w-5 h-5 cursor-pointer" />
                </div>
                <Bookmark className="w-5 h-5 cursor-pointer" />
              </div>

              {/* Caption Breakdown */}
              <div className="text-xs space-y-3 font-normal text-slate-800 border-t border-slate-100 pt-3">
                <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-xl">
                  <span className="font-bold text-amber-900 block mb-1 flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 text-amber-600" /> Hook Pembuka:
                  </span>
                  <p className="font-semibold text-slate-800 italic">
                    &ldquo;{socialMediaPost.hook}&rdquo;
                  </p>
                </div>

                <div className="whitespace-pre-line text-slate-700 leading-relaxed text-xs">
                  {socialMediaPost.body}
                </div>

                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
                  <span className="font-bold text-emerald-900 block mb-1">Call to Action (CTA):</span>
                  <p className="font-bold text-emerald-800 text-xs">
                    {socialMediaPost.cta}
                  </p>
                </div>

                <div className="pt-2 text-[11px] text-blue-600 font-medium leading-relaxed">
                  {socialMediaPost.hashtags}
                </div>

                {/* Direct Social Media Profile Buttons */}
                <div className="pt-4 mt-2 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href="https://www.instagram.com/bos_holiday?utm_source=qr&jplx=aG5mam5sZjAxNXFz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-rose-500 via-pink-600 to-amber-500 hover:opacity-95 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
                  >
                    <Instagram className="w-4 h-4" />
                    <span>Kunjungi Instagram @bos_holiday</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://www.facebook.com/share/p/1AUkWpGJtC/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
                  >
                    <Facebook className="w-4 h-4" />
                    <span>Lihat Postingan Facebook</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Variasi 2: WhatsApp Broadcast Template (5 Cols) */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden flex flex-col justify-between">
            <div>
              <div className="p-4 sm:p-5 bg-emerald-600 text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  <span className="font-black text-sm">Variasi 2: Broadcast WhatsApp Ramah</span>
                </div>
                <button
                  onClick={() => handleCopy(getPersonalizedWaText(), 'whatsapp')}
                  className="px-3.5 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold backdrop-blur-md flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  {copiedType === 'whatsapp' ? (
                    <>
                      <CheckCheck className="w-3.5 h-3.5 text-emerald-200" />
                      <span>Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Salin WA</span>
                    </>
                  )}
                </button>
              </div>

              {/* Personalization Fields */}
              <div className="p-5 border-b border-slate-100 bg-slate-50/70">
                <div className="text-xs font-bold text-slate-600 mb-2 uppercase tracking-wider">
                  Kustomisasi Parameter Broadcast:
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-500 block mb-1">Nama Penerima</label>
                    <input
                      type="text"
                      value={waRecipientName}
                      onChange={(e) => setWaRecipientName(e.target.value)}
                      placeholder="Contoh: Pak Hendra"
                      className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs font-bold focus:outline-hidden focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-slate-500 block mb-1">Kode Voucher Promo</label>
                    <input
                      type="text"
                      value={waDiscountCode}
                      onChange={(e) => setWaDiscountCode(e.target.value)}
                      placeholder="BOSHEMAT"
                      className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs font-bold focus:outline-hidden focus:border-emerald-500 font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* WhatsApp Bubble Preview */}
              <div className="p-5 bg-[#e5ddd5]/30">
                <div className="bg-white rounded-2xl rounded-tl-none p-4 shadow-sm border border-slate-200 text-xs text-slate-800 whitespace-pre-line leading-relaxed font-sans relative">
                  {getPersonalizedWaText()}
                  <div className="text-[10px] text-slate-400 text-right mt-2 flex items-center justify-end gap-1">
                    <span>10:45 WIB</span>
                    <span className="text-blue-500 font-bold">✓✓</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Test Send Button */}
            <div className="p-5 bg-slate-50 border-t border-slate-100">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(getPersonalizedWaText())}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Tes Kirim ke WhatsApp Anda Sekarang</span>
              </a>
              <p className="text-[11px] text-slate-500 text-center mt-2">
                Tips: Gunakan broadcast WhatsApp Business untuk menjangkau kontak alumni tour & pelanggan korporat.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
