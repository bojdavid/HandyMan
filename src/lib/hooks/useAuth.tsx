import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Cookies } from "../utils/cookies";

type User = {
  id: string;
  email: string;// store time of login to add a timeout session on cookies
  loginAt: any 
};

type AuthState = {
  user: User | null;
  token: string | null;
  isAuth: boolean;
  login: (data: { email: string; password: string }) => Promise<void>;
  signUp:(data:{email:string; password:string}) => Promise<void>;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuth: false,

      // Mock login – replace with real API call
      login: async ({ email }) => {
        // simulate API delay
        await new Promise((res) => setTimeout(res, 500));

        // here you'd call your backend and get token + user
        const fakeToken = "fake-jwt-token-123";
        const fakeUser: User = {
          id: "1",
          email,
          loginAt: Date.now(), 
        };

        const userInfo = JSON.stringify(fakeUser)
        Cookies.set("authUser", userInfo, 10)

        set({
          user: fakeUser,
          token: fakeToken,
          isAuth: true,
        });
      },
      signUp: async (data) =>{
            console.log(data);
             // simulate API delay
             await new Promise((res) => setTimeout(res, 500));
             set({
                user: {email:data.email, id:"1", loginAt:Date.now()},
                token: "hahshs",
                isAuth: true,
              });
      },

      logout: () => {
        Cookies.delete("authUser")
        set({
          user: null,
          token: null,
          isAuth: false,
        });
      },
    }),
    {
      name: "auth-storage", // key in localStorage
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuth: state.isAuth, 
      }),
    }
  )
);
