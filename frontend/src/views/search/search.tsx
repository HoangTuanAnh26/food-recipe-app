// import React, { useEffect, useState } from 'react';
// import { useSearchParams } from 'react-router-dom';
// import { useAppDispatch, useAppSelector } from '../../app/hooks';
// import { fetchSearch } from '../../features/search/searchThunks';
// import { selectSearch } from '../../features/search/searchSelectors';
// import EmptyState from '../../components/states/EmptyState';
// import LoadingState from '../../components/states/LoadingState';
// import ErrorState from '../../components/states/ErrorState';

// // View TEST: chỉ in dữ liệu thô để kiểm tra api → thunk → slice → selector.
// const Search: React.FC = () => {
//     const [searchParams, setSearchParams] = useSearchParams();
//     const q = searchParams.get('q') ?? '';
//     const [input, setInput] = useState(q);
//     const dispatch = useAppDispatch();
//     const { items, status, error } = useAppSelector((state) => selectSearch(state, q));
//     const byQuery = useAppSelector((state) => state.search.byQuery);

//     useEffect(() => {
//         if (q) dispatch(fetchSearch(q));
//     }, [dispatch, q]);

//     const renderContent = () => {
//         // 1. Chưa có từ khóa trên URL
//         if (!q) {
//             return (
//                 <EmptyState
//                     title="Search for a recipe"
//                     hint="TODO: gợi ý ngắn bằng tiếng Anh, ví dụ nhập tên món..."
//                 />
//             );
//         }

//         // 2. Đang tải (hoặc vừa có q nhưng chưa kịp dispatch)
//         if (status === 'loading' || status === 'idle') {
//             return <LoadingState />;
//         }

//         // 3. Gọi API thất bại
//         if (status === 'failed') {
//             return (
//                 <ErrorState
//                     onRetry={() => {
//                         // TODO: dispatch lại fetchSearch với q
//                     }}
//                 />
//             );
//         }

//         // 4. Thành công nhưng không có kết quả
//         if (items.length === 0) {
//             return (
//                 <EmptyState
//                     title={`No results for "${q}"`}
//                     hint="TODO: gợi ý thử từ khóa khác..."
//                 />
//             );
//         }

//         return (
//             // <div className="p-6 space-y-2 text-sm">
//             //     <form
//             //         onSubmit={(e) => {
//             //             e.preventDefault();
//             //             setSearchParams({ q: input });
//             //         }}
//             //         className="flex gap-2"
//             //     >
//             //         <input
//             //             value={input}
//             //             onChange={(e) => setInput(e.target.value)}
//             //             className="border rounded px-2 py-1"
//             //             placeholder="chicken"
//             //         />
//             //         <button type="submit" className="border rounded px-3 py-1">Search</button>
//             //     </form>

//             // </div>

//             <section>
//                 {/* TODO: Heading `Results for “${q}”` + số lượng `${items.length} recipes` (gợi ý: xử lý số ít/nhiều recipe/recipes) */}

//                 <ul>
//                     {items.map((meal) => (
//                         <li key={meal.id}>
//                             {/* TODO: Bọc bằng <Link to={`/recipe/${meal.id}`}> và render ảnh, tên, country/rating, icon mũi tên */}
//                         </li>
//                     ))}
//                 </ul>
//             </section>
//         );
//     };

//     export default Search;
