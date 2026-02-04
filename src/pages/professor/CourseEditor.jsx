import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
    courses as mockCourses,
    getProfessorCourses,
    saveProfessorCourse,
    getCourseLessons
} from '../../data/mockData'

function CourseEditor() {
    const { courseId } = useParams()
    const { user } = useAuth()
    const navigate = useNavigate()
    const isNew = !courseId || courseId === 'nuevo'

    const [course, setCourse] = useState({
        id: '',
        title: '',
        description: '',
        icon: '📖',
        professorId: user?.id,
        professorName: user?.name,
        lessonsCount: 0,
        createdAt: new Date().toISOString().split('T')[0]
    })
    const [lessons, setLessons] = useState([])
    const [saving, setSaving] = useState(false)

    useEffect(() => {
        if (!isNew && courseId) {
            // Try to find in mock courses first
            let foundCourse = mockCourses.find(c => c.id === courseId)

            // Then check localStorage
            if (!foundCourse) {
                const profCourses = getProfessorCourses(user?.id)
                foundCourse = profCourses.find(c => c.id === courseId)
            }

            if (foundCourse) {
                setCourse(foundCourse)
                setLessons(getCourseLessons(courseId))
            }
        }
    }, [courseId, isNew, user?.id])

    const handleSave = () => {
        if (!course.title.trim()) {
            alert('Por favor ingresa un título para el curso')
            return
        }

        setSaving(true)

        const courseToSave = {
            ...course,
            id: course.id || `course_${Date.now()}`,
            professorId: user?.id,
            professorName: user?.name,
            lessonsCount: lessons.length
        }

        saveProfessorCourse(user?.id, courseToSave)

        setTimeout(() => {
            setSaving(false)
            if (isNew) {
                navigate(`/profesor/curso/${courseToSave.id}`)
            }
        }, 500)
    }

    const emojis = ['📖', '📚', '🧬', '📐', '🎨', '💻', '🔬', '🌍', '📊', '🎵', '⚽', '🧮']

    return (
        <div className="page">
            <div className="container" style={{ maxWidth: '800px' }}>
                {/* Back button */}
                <button
                    onClick={() => navigate('/profesor')}
                    className="btn btn-secondary animate-fade-in"
                    style={{ marginBottom: '1.5rem' }}
                >
                    ← Volver al dashboard
                </button>

                <div className="card animate-fade-in">
                    <div className="card-body">
                        <h1 className="page-title" style={{ marginBottom: '1.5rem' }}>
                            {isNew ? 'Crear Nuevo Curso' : 'Editar Curso'}
                        </h1>

                        <div className="flex flex-col gap-6">
                            {/* Icon selector */}
                            <div className="input-group">
                                <label>Icono del curso</label>
                                <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
                                    {emojis.map(emoji => (
                                        <button
                                            key={emoji}
                                            type="button"
                                            onClick={() => setCourse({ ...course, icon: emoji })}
                                            style={{
                                                width: '48px',
                                                height: '48px',
                                                fontSize: '1.5rem',
                                                border: course.icon === emoji ? '2px solid var(--primary)' : '2px solid var(--gray-200)',
                                                borderRadius: 'var(--radius)',
                                                background: course.icon === emoji ? 'var(--primary-bg)' : 'white',
                                                cursor: 'pointer',
                                                transition: 'all var(--transition)'
                                            }}
                                        >
                                            {emoji}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Title */}
                            <div className="input-group">
                                <label htmlFor="title">Título del curso</label>
                                <input
                                    type="text"
                                    id="title"
                                    className="input"
                                    placeholder="Ej: Introducción a la Biología"
                                    value={course.title}
                                    onChange={(e) => setCourse({ ...course, title: e.target.value })}
                                />
                            </div>

                            {/* Description */}
                            <div className="input-group">
                                <label htmlFor="description">Descripción</label>
                                <textarea
                                    id="description"
                                    className="input"
                                    placeholder="Describe de qué trata tu curso..."
                                    rows={3}
                                    value={course.description}
                                    onChange={(e) => setCourse({ ...course, description: e.target.value })}
                                    style={{ resize: 'vertical' }}
                                />
                            </div>

                            {/* Save button */}
                            <button
                                className="btn btn-success btn-lg"
                                onClick={handleSave}
                                disabled={saving}
                            >
                                {saving ? 'Guardando...' : (isNew ? 'Crear Curso' : 'Guardar Cambios')}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Lessons section - only show for existing courses */}
                {!isNew && (
                    <div className="animate-fade-in" style={{ marginTop: '2rem' }}>
                        <div className="flex justify-between items-center" style={{ marginBottom: '1rem' }}>
                            <h2 style={{ fontSize: 'var(--font-size-xl)', fontWeight: '600' }}>
                                Lecciones ({lessons.length})
                            </h2>
                            <Link
                                to={`/profesor/curso/${courseId}/leccion/nueva`}
                                className="btn btn-primary"
                            >
                                + Agregar Lección
                            </Link>
                        </div>

                        {lessons.length === 0 ? (
                            <div className="card">
                                <div className="card-body empty-state">
                                    <div className="empty-state-icon">📝</div>
                                    <h3 className="empty-state-title">Sin lecciones aún</h3>
                                    <p className="empty-state-desc">Agrega lecciones para que los estudiantes puedan aprender.</p>
                                </div>
                            </div>
                        ) : (
                            <div className="lesson-list">
                                {lessons.map((lesson, index) => (
                                    <Link
                                        to={`/profesor/curso/${courseId}/leccion/${lesson.id}`}
                                        key={lesson.id}
                                        className="lesson-item"
                                        style={{ animationDelay: `${index * 50}ms` }}
                                    >
                                        <div className="lesson-item-number">{lesson.order}</div>
                                        <div className="lesson-item-content">
                                            <div className="lesson-item-title">{lesson.title}</div>
                                            <div className="lesson-item-duration">
                                                {lesson.slides?.length || 0} slides · {lesson.duration}
                                            </div>
                                        </div>
                                        <div className="lesson-item-icon">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                                            </svg>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}

export default CourseEditor
