'use client'

import { Moon } from "lucide-react"
import Sun from "../../common/icons/sun"
import { useTheme } from "../context/use-theme-storage"
import clsx from "clsx"
import { useEffect } from "react"

export const SwitchTheme = () => {
  const { setTheme, theme: t } = useTheme()
  const theme = (t || 'light') as 'light' | 'dark'

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [])
  return (
    <div
      className={clsx(
        'p-2 w-24 rounded-full flex items-center',
        theme === 'dark' ? 'bg-[# 051724]' : 'bg-[#FFEC70]'
      )}
    >
      <div
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        className={clsx(
          'w-11 h-11 rounded-full flex items-center justify-center cursor-pointer',
          'transition-transform duration-300 ease-in-out',
          theme === 'dark' ? 'translate-x-9 bg-[#86CAFF]' : 'translate-x-0 bg-[#FFFDED]'
        )}
      >
        {theme === 'light' ? <Sun fontSize={20} /> : <Moon size={20} fill="#fff" stroke="#fff" />}
      </div>
    </div>
  )
}