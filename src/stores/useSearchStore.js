import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useSearchStore = create(
  persist(
    (set) => ({
      // 검색 및 필터 상태
      appliedSelected: { sido: "", sgg: "", road: "" },
      appliedKeyword: "",
      isOnlyFav: false,
      
      // 즐겨찾기 상태
      favorites: [],

      // Actions
      setSearch: (selected, keyword) => set({ 
        appliedSelected: selected, 
        appliedKeyword: keyword 
      }),
      
      setIsOnlyFav: (val) => set({ isOnlyFav: val }),
      
      toggleFavorite: (id) => set((state) => ({
        favorites: state.favorites.includes(id)
          ? state.favorites.filter((favId) => favId !== id)
          : [...state.favorites, id],
      })),

      resetSearch: () => set({
        appliedSelected: { sido: "", sgg: "", road: "" },
        appliedKeyword: "",
        isOnlyFav: false,
      }),
    }),
    {
      name: 'apt-management-storage', // 로컬스토리지 키 이름
    }
  )
)