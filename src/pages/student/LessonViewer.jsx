import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { getCourseLessons, saveStudentProgress } from '../../data/mockData'
import ContentCard from '../../components/ContentCard'
import QuizCard from '../../components/QuizCard'

function LessonViewer() {
    const { courseId, lessonId } = useParams()
    const { user } = useAuth()
    const navigate = useNavigate()

    const [currentSlide, setCurrentSlide] = useState(0)
    const [lesson, setLesson] = useState(null)

    useEffect(() => {
        const lessons = getCourseLessons(courseId)
        const foundLesson = lessons.find(l => l.id === lessonId)
        setLesson(foundLesson)
    }, [courseId, lessonId])

    if (!lesson) {
        return (
            <div className="lesson-viewer">
                <div className="lesson-card">
                    <div className="lesson-card-body" style={{ textAlign: 'center', padding: '3rem' }}>
                        <p>Cargando lección...</p>
                    </div>
                </div>
            </div>
        )
    }

    const slides = lesson.slides || []
    const totalSlides = slides.length

    const handleContinue = () => {
        if (currentSlide < totalSlides - 1) {
            setCurrentSlide(prev => prev + 1)
            // Save progress
            saveStudentProgress(user?.id, courseId, lessonId, currentSlide + 1, false)
        } else {
            // Lesson completed
            saveStudentProgress(user?.id, courseId, lessonId, totalSlides, true)
            navigate(`/curso/${courseId}`)
        }
    }

    const handleClose = () => {
        // Save current progress before leaving
        saveStudentProgress(user?.id, courseId, lessonId, currentSlide, false)
        navigate(`/curso/${courseId}`)
    }

    const currentSlideData = slides[currentSlide]

    if (!currentSlideData) {
        return (
            <div className="lesson-viewer">
                <div className="lesson-card">
                    <div className="lesson-card-body" style={{ textAlign: 'center', padding: '3rem' }}>
                        <h2 className="lesson-title">Lección vacía</h2>
                        <p className="text-gray">Esta lección no tiene contenido aún.</p>
                        <button className="btn btn-primary" onClick={handleClose} style={{ marginTop: '1rem' }}>
                            Volver al curso
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="lesson-viewer">
            {currentSlideData.type === 'quiz' ? (
                <QuizCard
                    slide={currentSlideData}
                    progress={currentSlide}
                    totalSlides={totalSlides}
                    onContinue={handleContinue}
                    onClose={handleClose}
                />
            ) : (
                <ContentCard
                    slide={currentSlideData}
                    progress={currentSlide}
                    totalSlides={totalSlides}
                    onContinue={handleContinue}
                    onClose={handleClose}
                />
            )}
        </div>
    )
}

export default LessonViewer
