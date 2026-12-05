import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Flower2, Play } from 'lucide-react';
import { MEDIA_CONFIG } from '../config/mediaConfig';

interface FarewellViewProps {
  isMuted?: boolean;
}

export function FarewellView({ isMuted = false }: FarewellViewProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoNeedsTap, setVideoNeedsTap] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const hasVideo = Boolean(MEDIA_CONFIG.VIDEO_2_URL) && !videoError;

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !hasVideo) return;

    el.muted = isMuted;
    const playPromise = el.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        setVideoNeedsTap(true);
      });
    }
  }, [hasVideo, isMuted]);

  const handleManualPlay = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = false;
    void el.play().then(() => setVideoNeedsTap(false)).catch(() => {});
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-xl mx-auto"
    >
      <div className="glass-romantic rounded-3xl p-7 sm:p-10 text-center space-y-6">
        {hasVideo ? (
          <div className="relative w-full overflow-hidden rounded-2xl border border-pink-200/25 bg-black/50 shadow-xl">
            <video
              ref={videoRef}
              src={MEDIA_CONFIG.VIDEO_2_URL}
              controls
              playsInline
              autoPlay
              muted={isMuted}
              onError={() => setVideoError(true)}
              className="w-full max-h-[400px] object-contain bg-black"
            />
            {videoNeedsTap && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/55 backdrop-blur-xs">
                <button
                  type="button"
                  onClick={handleManualPlay}
                  className="btn-romantic min-h-[48px] rounded-xl px-6 py-3 text-sm font-semibold text-white inline-flex items-center gap-2 cursor-pointer"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>ভিডিওটি চালু করো</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-purple-500/20 border border-pink-200/25 text-pink-200">
            <Flower2 className="h-7 w-7" />
          </div>
        )}

        <h1 className="font-display-serif text-4xl sm:text-5xl font-semibold text-white tracking-wide">
          Thank you
        </h1>

        <div className="space-y-3 text-pink-100/85 text-base sm:text-lg leading-relaxed">
          <p>
            অনিকা, তোমার সৎ উত্তর আর সময় দেওয়ার জন্য মন থেকে কৃতজ্ঞতা।
          </p>
          <p className="text-sm sm:text-base text-pink-200/70">
            তোমার মনের সিদ্ধান্তকে আমি সম্পূর্ণ সম্মান জানাই। সবসময় ভালো থেকো, হাসিখুশি থেকো। এই সেশনটি এখন স্থায়ীভাবে লক করা হয়েছে।
          </p>
        </div>
      </div>
    </motion.div>
  );
}
