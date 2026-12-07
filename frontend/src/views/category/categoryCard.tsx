import React from 'react';
import { Link } from 'react-router-dom';
import type { Category } from '../../types';

type Props = { category: Category };

const CategoryCard: React.FC<Props> = ({ category }) => {
  return (
    <Link
      to={`/categories/${encodeURIComponent(category.name)}`}
      className="flex flex-col items-center text-center p-[18px_12px] md:p-5 lg:p-[26px] rounded-[18px] md:rounded-[20px] border-[1.5px] border-slate-100 bg-white hover:border-amber-600 hover:bg-[#fdfbf7] transition-colors"
    >
      <span className="flex items-center justify-center self-center shrink-0 overflow-hidden w-[72px] h-[72px] md:w-[96px] md:h-[96px] lg:w-[110px] lg:h-[110px] rounded-full bg-[#f8f4ec]">
        <img src={category.thumbnail} alt={category.name} className="w-full h-full object-cover" />
      </span>
      <span className="mt-3 md:mt-5 text-[17px] md:text-xl lg:text-[22px] font-semibold text-slate-900">{category.name}</span>
      <span className="hidden md:line-clamp-2 mt-3 text-sm leading-relaxed text-slate-500">{category.description}</span>
    </Link>
  );
};

export default CategoryCard;