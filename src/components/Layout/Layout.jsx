import { useLayoutEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from '../Header/Header'
import Footer from '../Footer/Footer'

export default function Layout() {
    const [isDarkTheme, setDarkTheme] = useState(false)
    const { pathname } = useLocation()

    useLayoutEffect(() => {
        document.body.classList.toggle('dark-theme', isDarkTheme)
        return () => document.body.classList.remove('dark-theme')
    }, [isDarkTheme])

    useLayoutEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' })
    }, [pathname])

    return (
        <div className="app">
            <Header
                isDarkTheme={isDarkTheme}
                toggleTheme={() => setDarkTheme(value => !value)}
            />
            <Outlet />
            <Footer />
        </div>
    )
}
