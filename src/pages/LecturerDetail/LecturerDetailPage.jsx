import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { lecturersData } from '../../data/lecturers'
import LecturerDetails from '../../components/LecturerDetails/LecturerDetails'
import NotFound from '../NotFound/NotFound'
import '../Lecturers/Lecturers.css'

export default function LecturerDetailPage() {
    const { id } = useParams()
    const { state } = useLocation()
    const navigate = useNavigate()
    const lecturer = lecturersData.find(item => String(item.id) === id)

    if (!lecturer) return <NotFound lecturerMissing />

    function backToList() {
        if (state?.fromList) navigate(-1)
        else navigate('/lecturers', { replace: true })
    }

    return (
        <main className="lecturers-page">
            <button className="back-btn" onClick={backToList}>← Назад к списку</button>
            <LecturerDetails key={lecturer.id} lecturer={lecturer} />
        </main>
    )
}
