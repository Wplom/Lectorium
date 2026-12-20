import { useState } from 'react'
import Modal from '../Modal/Modal'

export default function BookingModal({ lecturer, onClose }) {
    const [booking, setBooking] = useState(null)
    const [error, setError] = useState('')

    function handleSubmit(event) {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        const contact = data.get('contact').trim()
        const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        const phone = /^\+?\d{7,15}$/
        if (!data.get('name').trim()) {
            setError('Введите имя.')
        } else if (!email.test(contact) && !phone.test(contact.replace(/[\s()-]/g, ''))) {
            setError('Укажите телефон с кодом города или адрес электронной почты.')
        } else {
            setBooking({ course: data.get('course'), tariff: data.get('tariff') })
        }
    }

    return (
        <Modal title="Запись на занятие" onClose={onClose}>
            {booking ? (
                <div className="booking-form" role="status">
                    <h2>Заявка заполнена</h2>
                    <p>{lecturer.name}</p>
                    <p>{booking.course}</p>
                    <p>{booking.tariff}</p>
                    <p>Это учебная форма. Данные не отправляются на сервер.</p>
                    <button className="primary-button" onClick={onClose} autoFocus>Готово</button>
                </div>
            ) : (
                <form className="booking-form" onSubmit={handleSubmit} onChange={() => setError('')}>
                    <h2>Запись на занятие</h2>
                    <p>{lecturer.name}</p>
                    <label>
                        Дисциплина
                        <select name="course">
                            {lecturer.disciplines.map(({ title }) => <option key={title}>{title}</option>)}
                        </select>
                    </label>
                    <label>
                        Тариф
                        <select name="tariff">
                            {lecturer.tariffs.map(({ type, price }) => (
                                <option key={type}>{price} — {type}</option>
                            ))}
                        </select>
                    </label>
                    <label>
                        Ваше имя
                        <input name="name" autoComplete="name" placeholder="Иван Иванов" required />
                    </label>
                    <label>
                        Телефон или email
                        <input name="contact" placeholder="+7 (999) 123-45-67" required />
                    </label>
                    {error && <p className="booking-error" role="alert">{error}</p>}
                    <small>Учебная форма без отправки данных на сервер.</small>
                    <button type="submit" className="primary-button">Записаться</button>
                </form>
            )}
        </Modal>
    )
}
