import { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, ImagePlus } from 'lucide-react';
import { MEDIA_CONFIG } from '../config/mediaConfig';

function CornerRoseAccent({ className }: { className?: string }) {
  return (
    <svg
      width="42"
      height="42"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="32" cy="32" r="16" fill="#ec4899" fillOpacity="0.85" />
      <path
        d="M32 16C23 16 17 23 19 32C21 40 29 45 36 43C43 41 47 33 44 25C41 18 37 16 32 16Z"
        fill="#f472b6"
        fillOpacity="0.9"
      />
      <path
        d="M32 21C26 21 23 26 24 31C25 36 30 39 35 38C40 37 41 31 39 27C37 23 35 21 32 21Z"
        fill="#fbcfe8"
        fillOpacity="0.88"
      />
    </svg>
  );
}

export function CelebrationView() {
  const [photoFailed, setPhotoFailed] = useState(false);
  const hasFinalPhoto = Boolean(MEDIA_CONFIG.FINAL_PHOTO_URL) && !photoFailed;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-4xl mx-auto"
    >
      <div className="glass-romantic rounded-3xl p-6 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Romantic Celebration Message */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm tracking-wide text-pink-200/90">
              <Heart className="h-4 w-4 text-pink-400 fill-pink-400" />
              <span>আমাদের নতুন গল্প শুরু · Anika Tabassum</span>
            </div>

            <h1 className="font-display-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-pink-200 via-white to-purple-200 leading-[1.12] text-balance">
              Congratulations My Girlfriend!
            </h1>

            <div className="space-y-4 text-base sm:text-lg text-pink-50/90 leading-relaxed">
              <p>
                অনিকা, আজকের এই মুহূর্তটা আমার জীবনের সবচেয়ে সুন্দর উপহার। তোমার “হ্যাঁ” শুধু একটা উত্তর নয়—এটা আমার প্রতিটা সকালকে আরও রঙিন করে দেওয়ার প্রতিশ্রুতি।
              </p>
              <p className="text-pink-100/80">
                কথা দিলাম—তোমার হাসির কারণ হয়ে থাকবো, মন খারাপের দিনে সবচেয়ে নিরাপদ আশ্রয় হয়ে পাশে থাকবো, আর প্রতিটা দিন তোমাকে একটু একটু করে আরও বেশি ভালোবাসবো।
              </p>
            </div>

            <div className="pt-2 border-t border-pink-200/15 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-sm text-pink-200/80">
              <span>চিরকালের পাশে থাকা</span>
              <span aria-hidden="true">·</span>
              <span>অফুরন্ত ভালোবাসা ও সম্মান</span>
            </div>
          </div>

          {/* Right: Dedicated Rose-Framed Portrait Area for Anika Tabassum's Final Photo */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-xs sm:max-w-sm rounded-3xl p-3 bg-gradient-to-br from-pink-400/25 via-purple-400/20 to-rose-400/25 border border-pink-200/35 shadow-2xl shadow-pink-950/60">
              <CornerRoseAccent className="pointer-events-none absolute -top-4 -left-4 z-20 drop-shadow-md" />
              <CornerRoseAccent className="pointer-events-none absolute -bottom-4 -right-4 z-20 drop-shadow-md rotate-180" />

              <div className="aspect-[3/4] w-full rounded-2xl overflow-hidden bg-purple-950/75 border border-pink-200/20 relative flex flex-col items-center justify-center">
                {hasFinalPhoto ? (
                  <img
                    src={MEDIA_CONFIG.FINAL_PHOTO_URL}
                    alt="Anika Tabassum"
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <>
                    <img
                      src={MEDIA_CONFIG.ROSE_CREST_IMAGE}
                      alt="Romantic purple and pink rose backdrop for Anika Tabassum"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 h-full w-full object-cover opacity-35"
                    />
                    <div className="relative z-10 p-6 text-center space-y-3 bg-gradient-to-t from-purple-950/85 via-purple-950/55 to-purple-950/40 inset-0 absolute flex flex-col items-center justify-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-500/20 border border-pink-200/35 text-pink-200">
                        <ImagePlus className="h-6 w-6" />
                      </div>
                      <p className="text-base font-semibold text-white">
                        অনিকা তাবাসসুম-এর ছবির ফ্রেম
                      </p>
                      <p className="text-xs sm:text-sm text-pink-100/75 leading-relaxed max-w-[22ch]">
                        পরবর্তী ধাপে এখানে তোমার প্রিয় ছবিটি যুক্ত করা হবে
                      </p>
                    </div>
                  </>
                )}
              </div>

              <div className="pt-3 pb-1 text-center">
                <p className="font-display-serif italic text-lg text-pink-100">
                  For My Dearest Anika
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
