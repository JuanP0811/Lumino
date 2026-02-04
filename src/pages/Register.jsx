import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Register() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [role, setRole] = useState('student')
    const [error, setError] = useState('')
    const { register } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()
        setError('')

        if (!name || !email || !password || !confirmPassword) {
            setError('Por favor completa todos los campos')
            return
        }

        if (password !== confirmPassword) {
            setError('Las contraseñas no coinciden')
            return
        }

        if (password.length < 6) {
            setError('La contraseña debe tener al menos 6 caracteres')
            return
        }

        const result = register(name, email, password, role)
        if (result.success) {
            navigate(role === 'student' ? '/cursos' : '/profesor')
        } else {
            setError('Error al crear la cuenta')
        }
    }

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-header">
                    <h1 className="auth-logo">Lúmino<span>.</span></h1>
                    <p className="auth-subtitle">Crea tu cuenta gratuita</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="role">Me registro como...</label>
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
                        <label htmlFor="name">Nombre completo</label>
                        <input
                            type="text"
                            id="name"
                            className="input"
                            placeholder="Tu nombre"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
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
                            placeholder="Mínimo 6 caracteres"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="confirmPassword">Confirmar contraseña</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            className="input"
                            placeholder="Repite tu contraseña"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                    </div>

                    {error && (
                        <p style={{ color: 'var(--error)', fontSize: 'var(--font-size-sm)' }}>
                            {error}
                        </p>
                    )}

                    <button type="submit" className="btn btn-primary btn-full btn-lg">
                        Crear Cuenta
                    </button>
                </form>

                <div className="auth-footer">
                    ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
                </div>
            </div>
        </div>
    )
}

export default Register
