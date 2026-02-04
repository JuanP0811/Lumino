import { useParams, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { courses, getCourseLessons, getStudentProgress } from '../../data/mockData'

function CourseDetail() {
    const { courseId } = useParams()
    const { user } = useAuth()
    const navigate = useNavigate()

    const course = courses.find(c => c.id === courseId)
    const lessons = getCourseLessons(courseId)
    const progress = getStudentProgress(user?.id)
    const courseProgress = progress[courseId] || {}

    if (!course) {
        return (
            <div className="page">
                <div className="container">
                    <div className="empty-state">
                        <div className="empty-state-icon">📚</div>
                        <h2 className="empty-state-title">Curso no encontrado</h2>
                        <p className="empty-state-desc">El curso que buscas no existe o fue eliminado.</p>
                        <Link to="/cursos" className="btn btn-primary">Volver a cursos</Link>
                    </div>
                </div>
            </div>
        )
    }

    const isLessonCompleted = (lessonId) => {
        return courseProgress[lessonId]?.completed === true
    }

    return (
        <div className="page">
            <div className="container" style={{ maxWidth: '800px' }}>
                {/* Back button */}
                <button
                    onClick={() => navigate('/cursos')}
                    className="btn btn-secondary animate-fade-in"
                    style={{ marginBottom: '1.5rem' }}
                >
                    ← Volver a cursos
                </button>

                {/* Course header */}
                <div className="card animate-fade-in" style={{ marginBottom: '2rem' }}>
                    <div style={{
                        height: '120px',
                        background: 'var(--bg-gradient)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '4rem'
                    }}>
                        {course.icon}
                    </div>
                    <div className="card-body">
                        <h1 className="page-title" style={{ marginBottom: '0.5rem' }}>{course.title}</h1>
                        <p className="text-gray" style={{ marginBottom: '1rem' }}>{course.description}</p>
                        <div className="flex items-center gap-4" style={{ fontSize: 'var(--font-size-sm)' }}>
                            <span className="badge badge-primary">
                                {lessons.length} lecciones
                            </span>
                            <span className="text-gray">
                                Por {course.professorName}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Lessons list */}
                <h2 style={{
                    fontSize: 'var(--font-size-lg)',
                    fontWeight: '600',
                    marginBottom: '1rem'
                }}>
                    Contenido del curso
                </h2>

                <div className="lesson-list">
                    {lessons.length === 0 ? (
                        <div className="empty-state">
                            <div className="empty-state-icon">📝</div>
                            <h3 className="empty-state-title">Sin lecciones aún</h3>
                            <p className="empty-state-desc">Este curso aún no tiene contenido.</p>
                        </div>
                    ) : (
                        lessons.map((lesson, index) => (
                            <Link
                                to={`/curso/${courseId}/leccion/${lesson.id}`}
                                key={lesson.id}
                                className={`lesson-item animate-fade-in ${isLessonCompleted(lesson.id) ? 'completed' : ''}`}
                                style={{ animationDelay: `${index * 50}ms` }}
                            >
                                <div className="lesson-item-number">
                                    {isLessonCompleted(lesson.id) ? '✓' : lesson.order}
                                </div>
                                <div className="lesson-item-content">
                                    <div className="lesson-item-title">{lesson.title}</div>
                                    <div className="lesson-item-duration">{lesson.duration}</div>
                                </div>
                                <div className="lesson-item-icon">
                                    {isLessonCompleted(lesson.id) ? (
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <polyline points="20 6 9 17 4 12"></polyline>
                                        </svg>
                                    ) : (
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <polyline points="9 18 15 12 9 6"></polyline>
                                        </svg>
                                    )}
                                </div>
                            </Link>
                        ))
                    )}
                </div>
            </div>
        </div>
    )
}

export default CourseDetail
