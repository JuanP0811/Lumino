import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { courses, getCourseProgress } from '../../data/mockData'

function StudentDashboard() {
    const { user } = useAuth()

    return (
        <div className="page">
            <div className="container">
                <div className="page-header animate-fade-in">
                    <h1 className="page-title">¡Hola, {user?.name}! 👋</h1>
                    <p className="page-subtitle">Continúa aprendiendo donde lo dejaste</p>
                </div>

                <div className="grid grid-3">
                    {courses.map((course, index) => {
                        const progress = getCourseProgress(user?.id, course.id)

                        return (
                            <Link
                                to={`/curso/${course.id}`}
                                key={course.id}
                                className="course-card animate-fade-in"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="course-card-image">
                                    {course.icon}
                                </div>
                                <div className="course-card-body">
                                    <h3 className="course-card-title">{course.title}</h3>
                                    <p className="course-card-desc">{course.description}</p>
                                    <div className="course-card-meta">
                                        <span className="course-card-lessons">
                                            {course.lessonsCount} lecciones
                                        </span>
                                        <div className="course-card-progress">
                                            <div className="course-card-progress-bar">
                                                <div
                                                    className="course-card-progress-fill"
                                                    style={{ width: `${progress.percentage}%` }}
                                                ></div>
                                            </div>
                                            <span>{progress.percentage}%</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default StudentDashboard
