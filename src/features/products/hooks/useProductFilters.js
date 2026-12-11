import { useState } from 'react';

const defaultFilters = {
  search: '',
  categoryId: '',
  maxPrice: null,
  prescriptionOnly: null,
  sort: 'popularity',
  page: 1,
  pageSize: 12,
};

export default function useProductFilters(initial = {}) {
  const [filters, setFilters] = useState({ ...defaultFilters, ...initial });

  const update = (patch) => setFilters((f) => ({ ...f, page: 1, ...patch }));
  const setPage = (page) => setFilters((f) => ({ ...f, page }));
  const reset = () => setFilters({ ...defaultFilters });

  return { filters, update, setPage, reset };
}
