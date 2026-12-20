import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-brand">
                    <h2>Лекториум</h2>
                    <p>Платформа для поиска профессиональных лекторов и организации обучения.</p>
                </div>
                
                <div className="footer-links">
                    <h3>Навигация</h3>
                    <Link to="/">Главная</Link>
                    <Link to="/lecturers">Лекторы</Link>
                    <Link to="/reviews">Отзывы</Link>
                    <Link to="/about">О нас</Link>
                </div>

                <div className="footer-contacts">
                    <h3>Контакты</h3>
                    <p>info@lectorium.ru</p>
                    <p>+7 (999) 123-45-67</p>
                    <p>Москва, ул. Образцовая, 10</p>
                </div>
            </div>
            
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Лекториум. Все права защищены.</p>
            </div>
        </footer>
    )
}

export default Footer
