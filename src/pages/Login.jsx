import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [role, setRole] = useState('student')
    const [error, setError] = useState('')
    const { login } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()
        setError('')

        if (!email || !password) {
            setError('Por favor completa todos los campos')
            return
        }

        const result = login(email, password, role)
        if (result.success) {
            navigate(role === 'student' ? '/cursos' : '/profesor')
        } else {
            setError('Error al iniciar sesión')
        }
    }

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-header">
                    <h1 className="auth-logo">Lúmino<span>.</span></h1>
                    <p className="auth-subtitle">Plataforma de aprendizaje interactivo</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="role">Soy un...</label>
                        <div className="role-selector">
                            <div
                                className={`role-option ${role === 'student' ? 'selected' : ''}`}
                                onClick={() => setRole('student')}
                            >
                                <div className="role-option-icon">📚</div>
                                <div className="role-option-label">Estudiante</div>
                            </div>
                            <div
                                className={`role-option ${role === 'professor' ? 'selected' : ''}`}
                                onClick={() => setRole('professor')}
                            >
                                <div className="role-option-icon">👨‍🏫</div>
                                <div className="role-option-label">Profesor</div>
                            </div>
                        </div>
                    </div>

                    <div className="input-group">
                        <label htmlFor="email">Correo electrónico</label>
                        <input
                            type="email"
                            id="email"
                            className="input"
                            placeholder="tu@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="password">Contraseña</label>
                        <input
                            type="password"
                            id="password"
                            className="input"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    {error && (
                        <p style={{ color: 'var(--error)', fontSize: 'var(--font-size-sm)' }}>
                            {error}
                        </p>
                    )}

                    <button type="submit" className="btn btn-primary btn-full btn-lg">
                        Iniciar Sesión
                    </button>
                </form>

                <div className="auth-footer">
                    ¿No tienes cuenta? <Link to="/registro">Regístrate</Link>
                </div>
            </div>
        </div>
    )
}

export default Login
