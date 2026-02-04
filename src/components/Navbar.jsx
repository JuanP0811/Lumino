import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    const getInitials = (name) => {
        return name
            .split(' ')
            .map(word => word[0])
            .join('')
            .toUpperCase()
            .slice(0, 2)
    }

    return (
        <nav className="navbar">
            <div className="navbar-content">
                <Link to={user?.role === 'student' ? '/cursos' : '/profesor'} className="navbar-brand">
                    Lúmino<span>.</span>
                </Link>

                <div className="navbar-nav">
                    {user?.role === 'student' && (
                        <Link to="/cursos" className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>
                            Mis Cursos
                        </Link>
                    )}

                    {user?.role === 'professor' && (
                        <>
                            <Link to="/profesor" className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>
                                Dashboard
                            </Link>
                            <Link to="/profesor/curso/nuevo" className="btn btn-success" style={{ padding: '0.5rem 1rem' }}>
                                + Nuevo Curso
                            </Link>
                        </>
                    )}

                    <div className="flex items-center gap-3">
                        <div className="avatar" title={user?.name}>
                            {getInitials(user?.name || 'U')}
                        </div>
                        <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>
                            Salir
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
