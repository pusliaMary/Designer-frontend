import { useMemo, useState } from "react";
import {
  useCreatePortfolioMutation,
  useUpdatePortfolioMutation,
  useDeletePortfolioMutation,
  useGetPortfolioQuery,
} from "@/entities/portfolio";

const INITIAL_VISIBLE_COUNT = 9;
const LOAD_MORE_STEP = 9;

export const usePortfolioCards = () => {
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);

  const { data, isLoading, error } = useGetPortfolioQuery({ limit: 100 });

  const cards = useMemo(() => {
    if (Array.isArray(data)) {
      return data;
    }

    if (Array.isArray(data?.items)) {
      return data.items;
    }

    return [];
  }, [data]);

  const [createPortfolio] = useCreatePortfolioMutation();
  const [updatePortfolio] = useUpdatePortfolioMutation();
  const [deletePortfolio] = useDeletePortfolioMutation();

  const visibleCards = useMemo(() => {
    return cards.slice(0, visibleCount);
  }, [cards, visibleCount]);

  const hasMore = cards.length > visibleCount;

  const createCard = async (payload) => {
    return await createPortfolio(payload).unwrap();
  };

  const updateCard = async (id, payload) => {
    return await updatePortfolio({ id, body: payload }).unwrap();
  };

  const deleteCard = async (id) => {
    return await deletePortfolio(id).unwrap();
  };

  const loadMore = () => {
    setVisibleCount((prev) => prev + LOAD_MORE_STEP);
  };

  return {
    cards,
    visibleCards,
    hasMore,
    isLoading,
    error,
    createCard,
    updateCard,
    deleteCard,
    loadMore,
  };
};
