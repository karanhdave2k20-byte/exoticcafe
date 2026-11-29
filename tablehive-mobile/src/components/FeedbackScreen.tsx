import React, { useState } from 'react';
import { Star, MessageSquare, ThumbsUp, Heart, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

interface FeedbackScreenProps {
  tableNumber: number;
  userName: string;
  onSubmitSuccess: () => void;
  onGoToMenu: () => void;
}

const COMPLIMENT_TAGS = [
  'Super Fast Service 🚀',
  'Amazing Coffee ☕',
  'Wood-Fired Pizza 🍕',
  'Great Music & Vibe ✨',
  'Crispy Peri-Peri Fries 🍟',
  'Polite Staff 😊',
];

export const FeedbackScreen: React.FC<FeedbackScreenProps> = ({
  tableNumber,
  userName,
  onSubmitSuccess,
  onGoToMenu,
}) => {
  const [foodRating, setFoodRating] = useState<number>(5);
  const [serviceRating, setServiceRating] = useState<number>(5);
  const [ambianceRating, setAmbianceRating] = useState<number>(5);
  const [selectedTags, setSelectedTags] = useState<string[]>(['Amazing Coffee ☕', 'Great Music & Vibe ✨']);
  const [comments, setComments] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      onSubmitSuccess();
    }, 1000);
  };

  if (submitted) {
    return (
      <div className="pb-28 pt-10 px-4 max-w-md mx-auto text-center space-y-5 animate-in zoom-in-95 duration-200">
        <div className="w-20 h-20 bg-amber-100 text-brand-700 rounded-full flex items-center justify-center mx-auto shadow-inner">
          <Heart className="w-10 h-10 fill-brand-600 stroke-none" />
        </div>

        <div className="space-y-1">
          <span className="text-[10px] font-black uppercase tracking-wider text-brand-700 bg-brand-50 px-3 py-1 rounded-full border border-brand-200">
            Thank You {userName}!
          </span>
          <h2 className="text-xl font-black text-slate-900">Feedback Received ❤️</h2>
          <p className="text-xs text-slate-600 max-w-xs mx-auto leading-relaxed">
            Your review helps our chefs and baristas maintain the highest quality dining experience at Table #{tableNumber}.
          </p>
        </div>

        <div className="p-4 rounded-3xl bg-amber-50 border border-amber-200 text-left text-xs space-y-1">
          <div className="flex items-center gap-1.5 font-bold text-amber-900">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>Bonus Loyalty Reward</span>
          </div>
          <p className="text-[11px] text-amber-800">
            +25 loyalty points credited to your account for sharing your dining thoughts!
          </p>
        </div>

        <button
          onClick={onGoToMenu}
          className="w-full py-3.5 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-xs shadow-md transition-all cursor-pointer"
        >
          Return to Menu
        </button>
      </div>
    );
  }

  const StarRow = ({
    value,
    onChange,
    label,
  }: {
    value: number;
    onChange: (v: number) => void;
    label: string;
  }) => (
    <div className="flex items-center justify-between py-2 border-b border-slate-100 last:border-b-0">
      <span className="text-xs font-bold text-slate-800">{label}</span>
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            className="p-1 hover:scale-125 transition-transform cursor-pointer"
          >
            <Star
              className={`w-5 h-5 ${
                star <= value
                  ? 'text-amber-500 fill-amber-500'
                  : 'text-slate-200 fill-slate-100'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="pb-28 pt-2 px-4 max-w-md mx-auto space-y-4 animate-in fade-in duration-200">
      <div>
        <h2 className="font-black text-base text-slate-900">Dining Experience Review</h2>
        <p className="text-[11px] text-slate-500">How was your session at Table #{tableNumber}?</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Rating Card */}
        <div className="p-4 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-1">
          <StarRow value={foodRating} onChange={setFoodRating} label="Food & Coffee Taste ☕" />
          <StarRow value={serviceRating} onChange={setServiceRating} label="Staff & Kitchen Speed ⚡" />
          <StarRow value={ambianceRating} onChange={setAmbianceRating} label="Café Ambiance & Music 🎵" />
        </div>

        {/* Compliment Chips */}
        <div className="p-4 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-2">
          <label className="text-xs font-black text-slate-900 uppercase tracking-wide block">
            What stood out today?
          </label>
          <div className="flex flex-wrap gap-1.5">
            {COMPLIMENT_TAGS.map((tag) => {
              const isSelected = selectedTags.includes(tag);
              return (
                <button
                  type="button"
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-bold cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-brand-50 border border-brand-300 text-brand-900 shadow-2xs'
                      : 'bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Comments Textarea */}
        <div className="p-4 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-2">
          <label className="text-xs font-black text-slate-900 uppercase tracking-wide block">
            Chef & Barista Notes (Optional)
          </label>
          <textarea
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            placeholder="Tell us what you loved or how we can improve your next visit..."
            rows={3}
            className="w-full text-xs p-3 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20 text-slate-900 resize-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-brand-600 to-amber-700 hover:from-brand-700 hover:to-amber-800 text-white font-black text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-98 disabled:opacity-50"
        >
          {isSubmitting ? (
            <span>Recording Review...</span>
          ) : (
            <>
              <span>Submit Review & Claim Points</span>
              <Sparkles className="w-4 h-4 text-amber-300" />
            </>
          )}
        </button>
      </form>
    </div>
  );
};
