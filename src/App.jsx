import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import HomePage from './pages/Home/Home'
import AboutPage from './pages/About/About'
import LecturersPage from './pages/Lecturers/Lecturers'
import LecturerDetailPage from './pages/LecturerDetail/LecturerDetailPage'
import Partners from './pages/Partners/Partners'
import Reviews from './pages/Reviews/Reviews'
import Login from './pages/Login/Login'
import NotFound from './pages/NotFound/NotFound'
import './App.css'

export default function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/lecturers" element={<LecturersPage />} />
                <Route path="/lecturers/:id" element={<LecturerDetailPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/partners" element={<Partners />} />
                <Route path="/reviews" element={<Reviews />} />
                <Route path="/login" element={<Login />} />
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    )
}
