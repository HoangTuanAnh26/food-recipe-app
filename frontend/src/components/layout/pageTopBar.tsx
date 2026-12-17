import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaChevronLeft, FaSearch } from 'react-icons/fa';

type Props = {
    title: string;
    backTo?: string;        // có → hiện nút ←; không có → trang tab chính (Favorites, Profile)
    tabletBack?: boolean;   // false → nút ← chỉ hiện trên mobile (trang Category)
    mobileSearch?: boolean; // true → mobile cũng hiện 🔍 (tablet luôn hiện)
    hideOnMobile?: boolean; // true → ẩn cả thanh trên mobile (trang Recipe Detail: ảnh tràn viền có nút riêng)
};

const PageTopBar: React.FC<Props> = ({ title, backTo, tabletBack = true, mobileSearch = false, hideOnMobile = false }) => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const location = useLocation();

    // Mở link trực tiếp (không có trang trước) → location.key === 'default'
    const goBack = () => {
        if (location.key === 'default' && backTo) navigate(backTo);
        else navigate(-1);
    };

    return (
        <div
            className={`xl:hidden ${hideOnMobile ? 'hidden md:flex' : 'flex'} items-center gap-1 md:gap-2 rail:gap-3.5
                h-14 md:h-16 rail:h-[76px]
                ${backTo ? 'px-2' : 'px-4'} md:px-10
                bg-white border-b border-slate-100 sticky top-0 z-40`}
        >
            {backTo && (
                <button
                    type="button"
                    onClick={goBack}
                    aria-label={t('nav.back')}
                    className={`${tabletBack ? 'flex' : 'flex md:hidden'} items-center justify-center w-11 h-11 shrink-0 md:-ml-4 text-lg text-slate-900`}
                >
                    <FaChevronLeft />
                </button>
            )}

            {/* <p> chứ không phải <h1>: trang đã có h1 riêng */}
            <p className="flex-1 min-w-0 truncate text-slate-900
                text-[17px] font-extrabold tracking-[-0.02em]
                md:text-[21px] md:tracking-[-0.03em]
                rail:font-serif rail:text-[26px] rail:font-semibold rail:tracking-normal">
                {title}
            </p>

            {/* Icon 🔍: mobile (nếu mobileSearch) + tablet dọc */}
            <Link
                to="/search"
                aria-label={t('nav.search')}
                className={`${mobileSearch ? 'flex' : 'hidden md:flex'} rail:hidden items-center justify-center w-11 h-11 shrink-0 md:-mr-3 text-[19px] text-slate-900`}
            >
                <FaSearch />
            </Link>

            {/* Ô search dạng viên thuốc: tablet ngang (≥ 900px) */}
            <Link
                to="/search"
                className="hidden rail:flex items-center gap-2.5 w-[280px] h-11 px-[18px] shrink-0 rounded-full border-[1.5px] border-[#f1e9db] bg-[#fdfbf7] text-sm text-stone-400"
            >
                <FaSearch className="text-base" />
                <span>{t('nav.searchPlaceholder')}</span>
            </Link>
        </div>
    );
};

export default PageTopBar;