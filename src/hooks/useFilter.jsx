import { useState, useMemo } from "react";

export default function useFilter(items = [], keys = ["name"]) {
  const [query, setQuery] = useState("");
  const [filterFn, setFilterFn] = useState(null);

  const filteredItems = useMemo(() => {
    if (!items || items.length === 0) return [];

    // 1. ถ้ามี filter function
    if (filterFn && typeof filterFn === "function") {
      return items.filter(filterFn);
    }

    // 2. ถ้ามี string query (และไม่ใช่ "all")
    if (query && query !== "" && query !== "all") {
      const lower = query.toString().toLowerCase();
      return items.filter(item =>
        keys.some(key => {
          const value = item?.[key];
          return value !== undefined && value.toString().toLowerCase().includes(lower);
        })
      );
    }

    // 3. แสดงทั้งหมด
    return items;
  }, [items, keys, query, filterFn]);

  return { query, setQuery, filteredItems, setFilterFn };
}