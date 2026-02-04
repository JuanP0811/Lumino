import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { courses as mockCourses, getProfessorCourses, getCourseLessons } from '../../data/mockData'

function ProfessorDashboard() {
    const { user } = useAuth()
    const [courses, setCourses] = useState([])

    useEffect(() => {
        // Get professor's own courses from localStorage and combine with mock courses they own
        const ownCourses = getProfessorCourses(user?.id)
        const mockOwnCourses = mockCourses.filter(c => c.professorId === 'prof1' || c.professorId === 'prof2')

        // Combine but avoid duplicates
        const allCourses = [...ownCourses]
        mockOwnCourses.forEach(mc => {
            if (!allCourses.find(c => c.id === mc.id)) {
                allCourses.push(mc)
            }
        })

        setCourses(allCourses)
    }, [user?.id])

    return (
        <div className="page">
            <div className="container">
                <div className="page-header animate-fade-in">
                    <div className="flex justify-between items-center">
                        <div>
                            <h1 className="page-title">Dashboard del Profesor</h1>
                            <p className="page-subtitle">Gestiona tus cursos y contenido</p>
                        </div>
                        <Link to="/profesor/curso/nuevo" className="btn btn-success btn-lg">
                            + Crear Nuevo Curso
                        </Link>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-3" style={{ marginBottom: '2rem' }}>
                    <div className="card animate-fade-in" style={{ animationDelay: '100ms' }}>
                        <div className="card-body" style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--primary)' }}>
                                {courses.length}
                            </div>
                            <div className="text-gray">Cursos Creados</div>
                        </div>
                    </div>
                    <div className="card animate-fade-in" style={{ animationDelay: '200ms' }}>
                        <div className="card-body" style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--accent)' }}>
                                {courses.reduce((acc, c) => acc + (c.lessonsCount || 0), 0)}
                            </div>
                            <div className="text-gray">Lecciones Totales</div>
                        </div>
                    </div>
                    <div className="card animate-fade-in" style={{ animationDelay: '300ms' }}>
                        <div className="card-body" style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--info)' }}>
                                --
                            </div>
                            <div className="text-gray">Estudiantes Activos</div>
                        </div>
                    </div>
                </div>

                {/* Courses list */}
                <h2 style={{ fontSize: 'var(--font-size-xl)', fontWeight: '600', marginBottom: '1rem' }}>
                    Mis Cursos
                </h2>

                {courses.length === 0 ? (
                    <div className="empty-state card">
                        <div className="card-body">
                            <div className="empty-state-icon">📚</div>
                            <h3 className="empty-state-title">No tienes cursos aún</h3>
                            <p className="empty-state-desc">Crea tu primer curso para comenzar a enseñar.</p>
                            <Link to="/profesor/curso/nuevo" className="btn btn-primary">
                                Crear mi primer curso
                            </Link>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-2">
                        {courses.map((course, index) => {
                            const lessons = getCourseLessons(course.id)

                            return (
                                <div
                                    key={course.id}
                                    className="card animate-fade-in"
                                    style={{ animationDelay: `${index * 100}ms` }}
                                >
                                    <div style={{
                                        height: '100px',
                                        background: 'var(--bg-gradient)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '3rem'
                                    }}>
                                        {course.icon || '📖'}
                                    </div>
                                    <div className="card-body">
                                        <h3 style={{
                                            fontSize: 'var(--font-size-lg)',
                                            fontWeight: '600',
                                            marginBottom: '0.5rem'
                                        }}>
                                            {course.title}
                                        </h3>
                                        <p className="text-gray text-sm" style={{ marginBottom: '1rem' }}>
                                            {course.description}
                                        </p>
                                        <div className="flex items-center justify-between">
                                            <span className="badge badge-gray">
                                                {lessons.length} lecciones
                                            </span>
                                            <Link
                                                to={`/profesor/curso/${course.id}`}
                                                className="btn btn-secondary"
                                                style={{ padding: '0.5rem 1rem' }}
                                            >
                                                Editar →
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}
            </div>
        </div>
    )
}

export default ProfessorDashboard
