import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Check localStorage for existing session
        const storedUser = localStorage.getItem('lumino_user')
        if (storedUser) {
            setUser(JSON.parse(storedUser))
        }
        setLoading(false)
    }, [])

    const login = (email, password, role) => {
        // Simulate login - in production this would call an API
        const userData = {
            id: Date.now().toString(),
            email,
            name: email.split('@')[0],
            role, // 'student' or 'professor'
            createdAt: new Date().toISOString()
        }

        setUser(userData)
        localStorage.setItem('lumino_user', JSON.stringify(userData))
        return { success: true, user: userData }
    }

    const register = (name, email, password, role) => {
        // Simulate registration
        const userData = {
            id: Date.now().toString(),
            email,
            name,
            role,
            createdAt: new Date().toISOString()
        }

        setUser(userData)
        localStorage.setItem('lumino_user', JSON.stringify(userData))
        return { success: true, user: userData }
    }

    const logout = () => {
        setUser(null)
        localStorage.removeItem('lumino_user')
    }

    const value = {
        user,
        isAuthenticated: !!user,
        loading,
        login,
        register,
        logout
    }

    if (loading) {
        return (
            <div className="auth-page">
                <div className="auth-card" style={{ textAlign: 'center' }}>
                    <div className="auth-logo">Lúmino<span>.</span></div>
                    <p className="text-gray">Cargando...</p>
                </div>
            </div>
        )
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}
