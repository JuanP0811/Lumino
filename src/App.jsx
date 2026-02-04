import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'

// Pages
import Login from './pages/Login'
import Register from './pages/Register'
import StudentDashboard from './pages/student/Dashboard'
import CourseDetail from './pages/student/CourseDetail'
import LessonViewer from './pages/student/LessonViewer'
import ProfessorDashboard from './pages/professor/Dashboard'
import CourseEditor from './pages/professor/CourseEditor'
import LessonEditor from './pages/professor/LessonEditor'

// Components
import Navbar from './components/Navbar'

// Protected Route Component
function ProtectedRoute({ children, allowedRole }) {
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to={user.role === 'student' ? '/cursos' : '/profesor'} replace />
  }

  return children
}

// Layout with Navbar
function Layout({ children }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  )
}

function AppRoutes() {
  const { isAuthenticated, user } = useAuth()

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={
        isAuthenticated ?
          <Navigate to={user.role === 'student' ? '/cursos' : '/profesor'} replace /> :
          <Login />
      } />
      <Route path="/registro" element={
        isAuthenticated ?
          <Navigate to={user.role === 'student' ? '/cursos' : '/profesor'} replace /> :
          <Register />
      } />

      {/* Student Routes */}
      <Route path="/cursos" element={
        <ProtectedRoute allowedRole="student">
          <Layout><StudentDashboard /></Layout>
        </ProtectedRoute>
      } />
      <Route path="/curso/:courseId" element={
        <ProtectedRoute allowedRole="student">
          <Layout><CourseDetail /></Layout>
        </ProtectedRoute>
      } />
      <Route path="/curso/:courseId/leccion/:lessonId" element={
        <ProtectedRoute allowedRole="student">
          <LessonViewer />
        </ProtectedRoute>
      } />

      {/* Professor Routes */}
      <Route path="/profesor" element={
        <ProtectedRoute allowedRole="professor">
          <Layout><ProfessorDashboard /></Layout>
        </ProtectedRoute>
      } />
      <Route path="/profesor/curso/nuevo" element={
        <ProtectedRoute allowedRole="professor">
          <Layout><CourseEditor /></Layout>
        </ProtectedRoute>
      } />
      <Route path="/profesor/curso/:courseId" element={
        <ProtectedRoute allowedRole="professor">
          <Layout><CourseEditor /></Layout>
        </ProtectedRoute>
      } />
      <Route path="/profesor/curso/:courseId/leccion/:lessonId" element={
        <ProtectedRoute allowedRole="professor">
          <Layout><LessonEditor /></Layout>
        </ProtectedRoute>
      } />
      <Route path="/profesor/curso/:courseId/leccion/nueva" element={
        <ProtectedRoute allowedRole="professor">
          <Layout><LessonEditor /></Layout>
        </ProtectedRoute>
      } />

      {/* Default Redirect */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
