import React from 'react';
import { FaSearch } from 'react-icons/fa';

type Props = {
  title: string;
  hint?: string;
};

const EmptyState: React.FC<Props> = ({ title, hint }) => {
  return (
    <div className="py-[70px] text-center">
      <span className="flex items-center justify-center w-[74px] h-[74px] mx-auto rounded-full bg-[#f8f4ec]">
        <FaSearch className="text-[26px] text-amber-700" />
      </span>
      <h3 className="mt-[22px] font-serif text-[26px] font-semibold text-slate-900">{title}</h3>
      {hint && <p className="mt-2.5 text-[15px] text-slate-500">{hint}</p>}
    </div>
  );
};

export default EmptyState;