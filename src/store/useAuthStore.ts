import { create } from 'zustand'
import { persist } from 'zustand/middleware'


interface User {
  id: string
  email: string
  name: string
}

interface AuthState {
  user: User | null
  token: string | null
  refreshToken: string | null

  setAuth: (user: User, token: string, refreshToken: string) => void
  updateToken: (token: string, refreshToken: string) => void
  logout: () => void
  isLoggedIn: () => boolean
}



// function parseJwt(token: string) {
//   try {
//     return JSON.parse(atob(token.split('.')[1]))
//   } catch {
//     return null
//   }
// }

const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      refreshToken: null,

      
updateToken: (token: string, refreshToken: string) =>
  set((state) => ({
    ...state,
    token,
    refreshToken,
  })),

      

      setAuth: (user, token, refreshToken) =>
        set({ user, token, refreshToken }),

      logout: () =>
        set({ user: null, token: null, refreshToken: null }),

      // isLoggedIn: () => !!get().token,
      isLoggedIn: () => {
        !!get().token;
        const token = get().token;
        // console.log('cek Token:', token);
        return !!token;
      }, 
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        refreshToken: state.refreshToken,
      }),
    }
  ),

  
)

export default useAuthStore

