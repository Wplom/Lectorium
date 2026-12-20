import { Link } from 'react-router-dom'
import PageHeader from '../../components/PageHeader/PageHeader'

export default function NotFound({ lecturerMissing = false }) {
    return (
        <main className="lecturers-page">
            <PageHeader label="Ошибка 404" title={lecturerMissing ? 'Лектор не найден' : 'Страница не найдена'} />
            <Link className="primary-button" to={lecturerMissing ? '/lecturers' : '/'}>
                {lecturerMissing ? 'К списку лекторов' : 'На главную'}
            </Link>
        </main>
    )
}
