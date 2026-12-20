import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { lecturersData } from '../../data/lecturers'
import LecturerCard from '../../components/LecturerCard/LecturerCard'
import LecturerDetails from '../../components/LecturerDetails/LecturerDetails'
import Modal from '../../components/Modal/Modal'
import SearchFilter from '../../components/SearchFilter/SearchFilter'
import PageHeader from '../../components/PageHeader/PageHeader'
import './Lecturers.css'

export default function LecturersPage() {
    const [params, setParams] = useSearchParams()
    const [preview, setPreview] = useState(null)
    const searchQuery = params.get('q') ?? ''
    const query = searchQuery.trim().toLowerCase()
    const filteredLecturers = lecturersData.filter(lecturer =>
        lecturer.name.toLowerCase().includes(query) ||
        lecturer.disciplines.some(discipline => discipline.title.toLowerCase().includes(query))
    )

    function setSearchQuery(value) {
        setParams(value ? { q: value } : {}, { replace: true })
    }

    return (
        <main className="lecturers-page">
            <PageHeader
                label="Наши преподаватели"
                title="Найдите своего наставника"
                description="Выберите лектора, чтобы узнать подробнее о его программе и тарифах."
            />
            <SearchFilter searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
            <section className="lecturers-grid">
                {filteredLecturers.map(lecturer => (
                    <LecturerCard key={lecturer.id} lecturer={lecturer} onPreview={setPreview} />
                ))}
                {!filteredLecturers.length && (
                    <p className="no-results">По вашему запросу ничего не найдено.</p>
                )}
            </section>
            {preview && (
                <Modal wide title={preview.name} onClose={() => setPreview(null)}>
                    <LecturerDetails lecturer={preview} />
                </Modal>
            )}
        </main>
    )
}
