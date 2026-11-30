"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useSearch } from "./SearchContext";

export const preloadSearchModal = () => {
  void import("./SearchModal");
};

const DynamicSearchModal = dynamic(() => import("./SearchModal"), {
  ssr: false,
});

export default function LazySearchModal() {
  const { isOpen } = useSearch();
  const [hasOpened, setHasOpened] = useState(isOpen);

  useEffect(() => {
    if (isOpen) {
      setHasOpened(true);
    }
  }, [isOpen]);

  if (!hasOpened && !isOpen) {
    return null;
  }

  return <DynamicSearchModal />;
}
