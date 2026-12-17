import { useEffect } from 'react'
import assets from '../assets/assets'
import type { Theme } from '../types'

type ThemeToggleBtnProps = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

const ThemeToggleBtn = ({ theme, setTheme }: ThemeToggleBtnProps) => {
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  const isDark = theme === 'dark'

  return (
    <button
      type='button'
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <img
        src={isDark ? assets.sun_icon : assets.moon_icon}
        alt=''
        className='size-8.5 p-1.5 border border-gray-500 rounded-full'
      />
    </button>
  )
}

export default ThemeToggleBtn