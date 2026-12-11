import { useState } from 'react';

export const usePagination = (items, pageSize = 12) => {
  const [visibleCount, setVisibleCount] = useState(pageSize);
  const visible = items.slice(0, visibleCount);
  const hasMore = visibleCount < items.length;
  const loadMore = () => setVisibleCount((c) => c + pageSize);
  const reset = () => setVisibleCount(pageSize);
  return { visible, hasMore, loadMore, reset };
};
