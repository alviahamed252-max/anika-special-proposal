import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { Eye, EyeOff, Heart, LockKeyhole, ShieldAlert } from 'lucide-react';
import { MEDIA_CONFIG } from '../config/mediaConfig';

interface LoginScreenProps {
  isBlocked: boolean;
  onSuccessLogin: () => void;
  onAttemptBlockedLogin: () => void;
}

const VALID_PASSWORD = '212006';

export function LoginScreen({
  isBlocked,
  onSuccessLogin,
  onAttemptBlockedLogin,
}: LoginScreenProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [imgFailed, setImgFailed] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = password.trim();

    if (isBlocked) {
      onAttemptBlockedLogin();
      return;
    }

    if (trimmed !== VALID_PASSWORD) {
      setErrorMessage('পাসওয়ার্ডটি সঠিক নয়। অনুগ্রহ করে আবার চেষ্টা করো।');
      return;
    }

    setErrorMessage('');
    onSuccessLogin();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-lg mx-auto"
    >
      <div className="glass-romantic rounded-3xl p-7 sm:p-10 text-center">
        {/* Botanical Rose Emblem */}
        <div className="mx-auto mb-6 h-28 w-28 sm:h-32 sm:w-32 rounded-2xl overflow-hidden border border-pink-200/25 shadow-lg shadow-pink-950/50 bg-purple-950/60 flex items-center justify-center">
          {!imgFailed ? (
            <img
              src={MEDIA_CONFIG.ROSE_CREST_IMAGE}
              alt="Purple and pink rose bouquet crest"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <Heart className="h-10 w-10 text-pink-300" />
          )}
        </div>

        <p className="text-xs sm:text-sm tracking-wide text-pink-200/80 mb-2">
          শুধুমাত্র তোমার জন্য · Anika Tabassum
        </p>

        <h1 className="text-2xl sm:text-3xl font-bold text-white leading-snug text-balance mb-3">
          একটি বিশেষ হৃদয়ের বার্তা
        </h1>

        {isBlocked ? (
          <div className="mt-6 rounded-2xl bg-purple-950/55 border border-pink-300/20 p-6 text-center space-y-3">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-pink-500/15 border border-pink-300/30 text-pink-200">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <h2 className="text-lg font-semibold text-pink-100">
              সেশনটি ইতোমধ্যে লক করা হয়েছে
            </h2>
            <p className="text-sm sm:text-base text-pink-100/80 leading-relaxed">
              অনিকা, তোমার প্রবেশ ও উত্তর ইতোমধ্যে সংরক্ষিত হয়ে গেছে। একবার প্রবেশের পর এই ডিভাইস থেকে দ্বিতীয়বার প্রবেশ করার অনুমতি নেই।
            </p>
          </div>
        ) : (
          <>
            <p className="text-sm sm:text-base text-pink-100/80 leading-relaxed mb-7">
              ভেতরে প্রবেশ করতে তোমার জন্য নির্ধারিত গোপন পাসওয়ার্ডটি দাও। মনে রেখো, একবার প্রবেশ করলে এটি তোমার ব্যক্তিগত যাত্রা হিসেবে সংরক্ষিত থাকবে।
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div>
                <label
                  htmlFor="anika-password"
                  className="block text-sm font-medium text-pink-100/90 mb-2"
                >
                  গোপন পাসওয়ার্ড
                </label>
                <div className="relative flex items-center">
                  <LockKeyhole className="pointer-events-none absolute left-4 h-4 w-4 text-pink-300/75" />
                  <input
                    id="anika-password"
                    type={showPassword ? 'text' : 'password'}
                    inputMode="numeric"
                    autoComplete="off"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errorMessage) setErrorMessage('');
                    }}
                    placeholder="পাসওয়ার্ড লিখো..."
                    className="w-full min-h-[48px] rounded-xl bg-white/8 border border-pink-200/25 pl-11 pr-12 py-3 text-base text-white placeholder:text-pink-200/40 focus:outline-none focus:ring-2 focus:ring-pink-400/70 focus:border-pink-300/60 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'পাসওয়ার্ড লুকাও' : 'পাসওয়ার্ড দেখো'}
                    className="absolute right-1.5 flex h-11 w-11 items-center justify-center rounded-lg text-pink-200/75 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-300"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errorMessage && (
                  <p role="alert" className="mt-2 text-sm text-rose-300">
                    {errorMessage}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="btn-romantic w-full min-h-[48px] rounded-xl px-6 py-3 text-base font-semibold text-white flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-200"
              >
                <span>ভেতরে প্রবেশ করো</span>
                <Heart className="h-4 w-4 fill-current" />
              </button>
            </form>
          </>
        )}
      </div>
    </motion.div>
  );
}
