import { memo } from 'react'
import { Link } from 'react-router-dom'
import './LecturerCard.css'

function LecturerCard({ lecturer, onPreview }) {
    if (import.meta.env.DEV) {
        console.log('Рендер карточки: ' + lecturer.name)
    }

    return (
        <article className="lecturer-card">
            <Link className="lecturer-link" to={'/lecturers/' + lecturer.id} state={{ fromList: true }}>
                <div className="lecturer-photo-wrapper">
                    <img src={lecturer.photo} alt="" className="lecturer-photo" />
                </div>
                <div className="lecturer-info">
                    <h3>{lecturer.name}</h3>
                    <p className="lecturer-degree">Учёная степень: {lecturer.degree}</p>
                    <p className="lecturer-subject">{lecturer.disciplines[0].title}</p>
                    <span className="lecturer-btn">Подробнее</span>
                </div>
            </Link>
            <button type="button" className="quick-view" onClick={() => onPreview(lecturer)}>
                Быстрый просмотр
            </button>
        </article>
    )
}

export default memo(LecturerCard)
