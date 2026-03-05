import { create } from "zustand";


type State = {
    theme: string
    setTheme: (theme: string) => void
}



export const useTheme = create<State>((set) => ({
    theme: localStorage.getItem('theme') || 'light',
    setTheme: (theme) => {
        const html = document.querySelector('html');
        html?.setAttribute('data-theme', theme);
        set({ theme })
    }
}))


useTheme.subscribe((state) => {

    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('theme', state.theme)
})