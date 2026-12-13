"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import { useSession } from "@/lib/auth-client";
import {
  addFavorite,
  getFavoriteIds,
  removeFavorite,
} from "@/services/favorite.service";

interface FavoritesContextValue {
  canFavorite: boolean; // logged-out user বা customer
  isLoggedIn: boolean;
  ready: boolean;
  isFavorite: (itemId: string) => boolean;
  toggleFavorite: (itemId: string) => Promise<void>;
}

const FavoritesContext = createContext<FavoritesContextValue>({
  canFavorite: false,
  isLoggedIn: false,
  ready: false,
  isFavorite: () => false,
  toggleFavorite: async () => {},
});

export const useFavorites = () => useContext(FavoritesContext);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const { data: session } = useSession();

  const isLoggedIn = Boolean(session);
  const isCustomer = session?.user?.role === "customer";
  const userId = session?.user?.id;

  const [ids, setIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!isCustomer) {
      setIds([]);
      setReady(false);
      return;
    }

    let ignore = false;

    getFavoriteIds()
      .then((result) => {
        if (!ignore) {
          setIds(result);
          setReady(true);
        }
      })
      .catch(() => {
        // Heart এর অবস্থা না এলেও site চলবে
      });

    return () => {
      ignore = true;
    };
  }, [isCustomer, userId]);

  const isFavorite = useCallback(
    (itemId: string) => ids.includes(itemId),
    [ids],
  );

  const toggleFavorite = useCallback(
    async (itemId: string) => {
      const wasFavorite = ids.includes(itemId);

      // সাথে সাথে UI বদলাও, ব্যর্থ হলে ফেরত
      setIds((prev) =>
        wasFavorite ? prev.filter((id) => id !== itemId) : [...prev, itemId],
      );

      try {
        if (wasFavorite) {
          await removeFavorite(itemId);
          toast.success("Removed from favorites.");
        } else {
          await addFavorite(itemId);
          toast.success("Added to favorites.");
        }
      } catch (error) {
        setIds((prev) =>
          wasFavorite ? [...prev, itemId] : prev.filter((id) => id !== itemId),
        );
        toast.error(
          error instanceof Error ? error.message : "Something went wrong.",
        );
      }
    },
    [ids],
  );

  const value = useMemo(
    () => ({
      canFavorite: !isLoggedIn || isCustomer,
      isLoggedIn,
      ready,
      isFavorite,
      toggleFavorite,
    }),
    [isLoggedIn, isCustomer, ready, isFavorite, toggleFavorite],
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}
