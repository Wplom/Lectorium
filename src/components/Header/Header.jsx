import { Link, NavLink } from 'react-router-dom'
import './Header.css'

const navigationItems = [
    { path: '/', title: 'Главная' },
    { path: '/partners', title: 'Партнёры' },
    { path: '/about', title: 'О нас' },
    { path: '/lecturers', title: 'Лекторы' },
    { path: '/reviews', title: 'Отзывы' },
    { path: '/login', title: 'Вход' }
]

export default function Header({ isDarkTheme, toggleTheme }) {
    return (
        <header className="header">
            <Link className="header-logo" to="/">Лекториум</Link>
            <nav className="navigation" aria-label="Основное меню">
                {navigationItems.map(({ path, title }) => (
                    <NavLink key={path} to={path} className="navigation-link">
                        {title}
                    </NavLink>
                ))}
            </nav>
            <button
                className="theme-toggle"
                onClick={toggleTheme}
                aria-label="Переключить тему"
                aria-pressed={isDarkTheme}
            >
                {isDarkTheme ? '☀ Светлая' : '☾ Тёмная'}
            </button>
        </header>
    )
}
