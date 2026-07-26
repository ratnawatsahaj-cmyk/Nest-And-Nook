import React from 'react';
import { Review } from '../types';
import { Star, CheckCircle } from 'lucide-react';

interface ReviewCardProps {
  review: Review;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  return (
    <div className="bg-white dark:bg-[#181b1b] rounded-2xl border border-[#e4e2dd] dark:border-zinc-800 p-5 shadow-sm space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={review.avatar} alt={review.author} className="w-9 h-9 rounded-full object-cover" />
          <div>
            <h4 className="font-semibold text-sm text-[#171919] dark:text-white flex items-center gap-1.5">
              {review.author}
              {review.verifiedRental && (
                <span className="inline-flex items-center text-[10px] text-[#047857] dark:text-[#10B981] bg-[#d4e8ce]/40 px-1.5 py-0.5 rounded font-normal">
                  <CheckCircle className="w-3 h-3 mr-0.5" /> Verified Tenant
                </span>
              )}
            </h4>
            <p className="text-[10px] text-zinc-400">{review.date}</p>
          </div>
        </div>

        <div className="flex items-center text-amber-500">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-3.5 h-3.5 ${
                i < review.rating ? 'fill-current' : 'text-zinc-300 dark:text-zinc-700'
              }`}
            />
          ))}
        </div>
      </div>

      <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed font-sans-body">
        "{review.comment}"
      </p>
    </div>
  );
};
