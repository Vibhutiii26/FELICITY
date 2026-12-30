import { Link } from "react-router-dom";
import { ArrowRight, Compass, Flower2, GraduationCap, Heart, Moon, Users, type LucideIcon } from "lucide-react";
import type { Category, CategoryId } from "@/data/types";
import { Sparkle } from "@/components/ui/Decor";

export const CATEGORY_ICONS: Record<CategoryId, LucideIcon> = {
  love: Heart,
  career: GraduationCap,
  self: Flower2,
  life: Compass,
  spiritual: Moon,
  friendships: Users,
};

const TINTS: Record<CategoryId, string> = {
  love: "from-[#F1E2EE] to-[#E8DDF1]",
  career: "from-[#EFE8D6] to-[#E8DDF1]",
  self: "from-[#E8DDF1] to-[#DCCDEB]",
  life: "from-[#E4E0F2] to-[#EFE8D6]",
  spiritual: "from-[#DCCDEB] to-[#E8DDF1]",
  friendships: "from-[#EFE8D6] to-[#E1D5EE]",
};

export function CategoryCard({ category }: { category: Category }) {
  const Icon = CATEGORY_ICONS[category.id];
  return (
    <article className="card-surface group relative flex h-full flex-col overflow-hidden p-6 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-18px_rgba(141,122,158,0.55)]">
      <div className={`relative mb-5 flex h-20 w-20 items-center justify-center rounded-[1.4rem] bg-gradient-to-br ${TINTS[category.id]}`}>
        <Icon size={34} strokeWidth={1.5} className="text-lav-500" aria-hidden="true" />
        <Sparkle size={14} className="absolute -right-1 -top-1" />
        <Sparkle size={9} className="absolute -bottom-1 left-1" color="#B9A5D0" />
      </div>
      <h3 className="text-[1.65rem]">{category.name}</h3>
      <p className="mt-2 flex-1 text-[0.95rem] text-ink-soft">{category.blurb}</p>
      <Link
        to={`/reading?category=${category.id}`}
        className="btn btn-ghost btn-sm mt-5 w-fit"
        aria-label={`Explore ${category.name} readings`}
      >
        Explore <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
      </Link>
    </article>
  );
}
