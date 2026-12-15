import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchRecipeDetail } from '../../features/recipeDetail/recipeDetailThunks';
import { selectRecipeDetail } from '../../features/recipeDetail/recipeDetailSelectors';

// View TEST: chỉ in dữ liệu thô để kiểm tra api → thunk → slice → selector.
const RecipeDetail: React.FC = () => {
    const { id = '' } = useParams<{ id: string }>();
    const dispatch = useAppDispatch();
    const { item, status, error } = useAppSelector((state) => selectRecipeDetail(state, id));

    useEffect(() => {
        if (id) dispatch(fetchRecipeDetail(id));
    }, [dispatch, id]);

    return (
        <div className="p-6 space-y-2 text-sm">
            <p>id: {id}</p>
            <p>status: {status}</p>
            <p>error: {error ?? '—'}</p>
            <pre className="bg-slate-100 p-4 rounded overflow-auto">
                {JSON.stringify(item, null, 2)}
            </pre>
        </div>
    );
};

export default RecipeDetail;
