import React from 'react';
import { useParams } from 'react-router-dom';

const CategoryDetail: React.FC = () => {
  const { name } = useParams<{ name: string }>();

  return (
    <div className="max-w-[1950px] w-full mx-auto px-4 md:px-10 xl:px-40 py-10">
      <h1 className="font-serif text-3xl font-bold">{name}</h1>
    </div>
  );
};

export default CategoryDetail;