"use client";

import Link from "next/link";
import Image from "next/image";
import { Clock, BarChart2, Users } from "lucide-react";
import Badge from "./Badge";
import StarRating from "./StarRating";
import { formatPrice, type CategoryColor } from "@/lib/utils";

interface CourseCardProps {
  id: string;
  title: string;
  slug: string;
  categorySlug: string;
  categoryName: string;
  categoryColor: CategoryColor;
  price: number;
  discountPrice?: number | null;
  level: string;
  duration: string;
  thumbnail?: string | null;
  shortDesc: string;
  instructorName: string;
  rating?: number;
  enrollmentCount?: number;
}

export default function CourseCard({
  title,
  slug,
  categorySlug,
  categoryName,
  categoryColor,
  price,
  discountPrice,
  level,
  duration,
  thumbnail,
  shortDesc,
  instructorName,
  rating = 4.5,
  enrollmentCount = 0,
}: CourseCardProps) {
  return (
    <Link href={`/courses/${categorySlug}/${slug}`} className="group block">
      <div className="glass rounded-2xl overflow-hidden transition-all duration-300 hover:border-brand-500/30 hover:shadow-glow-sm hover:-translate-y-1 h-full flex flex-col">
        {/* Thumbnail */}
        <div className="relative aspect-video bg-dark-600 overflow-hidden">
          {thumbnail ? (
            <Image src={thumbnail} alt={title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
          ) : (
            <div className="absolute inset-0 bg-brand-gradient opacity-20 flex items-center justify-center">
              <span className="text-5xl font-black text-white/10">{title[0]}</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent" />
          <div className="absolute top-3 left-3">
            <Badge color={categoryColor}>{categoryName}</Badge>
          </div>
          {discountPrice && (
            <div className="absolute top-3 right-3 bg-rose-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
              {Math.round(((price - discountPrice) / price) * 100)}% OFF
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          <h3 className="font-bold text-white text-sm leading-snug line-clamp-2 group-hover:text-brand-500 transition-colors">
            {title}
          </h3>
          <p className="text-white/40 text-xs mt-1.5 line-clamp-2 leading-relaxed">{shortDesc}</p>

          <div className="mt-3 flex items-center gap-3 text-xs text-white/40">
            <span className="flex items-center gap-1"><Clock size={11} />{duration}</span>
            <span className="flex items-center gap-1"><BarChart2 size={11} />{level}</span>
            {enrollmentCount > 0 && (
              <span className="flex items-center gap-1"><Users size={11} />{enrollmentCount.toLocaleString()}</span>
            )}
          </div>

          <div className="mt-2.5">
            <StarRating rating={rating} showCount={enrollmentCount > 0} count={enrollmentCount} />
          </div>

          <div className="mt-auto pt-4 flex items-end justify-between">
            <p className="text-xs text-white/40">by {instructorName}</p>
            <div className="text-right">
              {discountPrice ? (
                <>
                  <p className="text-white font-bold text-base">{formatPrice(discountPrice)}</p>
                  <p className="text-white/30 text-xs line-through">{formatPrice(price)}</p>
                </>
              ) : (
                <p className="text-white font-bold text-base">{formatPrice(price)}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
