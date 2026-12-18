"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { CompareItem } from "@/lib/types";

interface CompareContextType {
  items: CompareItem[];
  addItem: (item: CompareItem) => void;
  removeItem: (id: string) => void;
  clearItems: () => void;
  isInCompare: (id: string) => boolean;
  isQuoteModalOpen: boolean;
  openQuoteModal: (modelId?: string, modelTitle?: string) => void;
  closeQuoteModal: () => void;
  quoteTarget: { modelId?: string; modelTitle?: string };
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CompareItem[]>([]);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [quoteTarget, setQuoteTarget] = useState<{ modelId?: string; modelTitle?: string }>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem("dg_compare_items");
      if (saved) {
        setItems(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
  }, []);

  const saveItems = (newItems: CompareItem[]) => {
    setItems(newItems);
    try {
      localStorage.setItem("dg_compare_items", JSON.stringify(newItems));
    } catch {
      // ignore
    }
  };

  const addItem = (item: CompareItem) => {
    if (items.find((i) => i.id === item.id)) return;
    if (items.length >= 3) {
      alert("You can compare up to 3 models at a time. Please remove one first.");
      return;
    }
    const updated = [...items, item];
    saveItems(updated);
  };

  const removeItem = (id: string) => {
    const updated = items.filter((i) => i.id !== id);
    saveItems(updated);
  };

  const clearItems = () => {
    saveItems([]);
  };

  const isInCompare = (id: string) => {
    return items.some((i) => i.id === id);
  };

  const openQuoteModal = (modelId?: string, modelTitle?: string) => {
    setQuoteTarget({ modelId, modelTitle });
    setIsQuoteModalOpen(true);
  };

  const closeQuoteModal = () => {
    setIsQuoteModalOpen(false);
    setQuoteTarget({});
  };

  return (
    <CompareContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        clearItems,
        isInCompare,
        isQuoteModalOpen,
        openQuoteModal,
        closeQuoteModal,
        quoteTarget,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error("useCompare must be used within a CompareProvider");
  }
  return context;
}
