import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getCourseLessons, saveLesson } from '../../data/mockData'

function LessonEditor() {
    const { courseId, lessonId } = useParams()
    const navigate = useNavigate()
    const isNew = !lessonId || lessonId === 'nueva'

    const [lesson, setLesson] = useState({
        id: '',
        courseId: courseId,
        title: '',
        order: 1,
        duration: '5 min',
        slides: []
    })

    const [currentSlideIndex, setCurrentSlideIndex] = useState(0)

    useEffect(() => {
        if (!isNew && lessonId) {
            const lessons = getCourseLessons(courseId)
            const found = lessons.find(l => l.id === lessonId)
            if (found) {
                setLesson(found)
            }
        } else {
            // Set order for new lesson
            const lessons = getCourseLessons(courseId)
            setLesson(prev => ({ ...prev, order: lessons.length + 1 }))
        }
    }, [courseId, lessonId, isNew])

    const handleSave = () => {
        if (!lesson.title.trim()) {
            alert('Por favor ingresa un título para la lección')
            return
        }

        const lessonToSave = {
            ...lesson,
            id: lesson.id || `lesson_${Date.now()}`,
            courseId
        }

        saveLesson(courseId, lessonToSave)
        navigate(`/profesor/curso/${courseId}`)
    }

    const addSlide = (type) => {
        let newSlide = { type }

        if (type === 'text') {
            newSlide = {
                type: 'text',
                title: '',
                content: ['']
            }
        } else if (type === 'text-image') {
            newSlide = {
                type: 'text-image',
                content: [''],
                image: {
                    title: 'Imagen sugerida:',
                    description: ''
                }
            }
        } else if (type === 'quiz') {
            newSlide = {
                type: 'quiz',
                question: '',
                options: ['', '', ''],
                correctIndex: 0
            }
        }

        setLesson(prev => ({
            ...prev,
            slides: [...prev.slides, newSlide]
        }))
        setCurrentSlideIndex(lesson.slides.length)
    }

    const updateSlide = (index, updates) => {
        setLesson(prev => ({
            ...prev,
            slides: prev.slides.map((slide, i) =>
                i === index ? { ...slide, ...updates } : slide
            )
        }))
    }

    const removeSlide = (index) => {
        setLesson(prev => ({
            ...prev,
            slides: prev.slides.filter((_, i) => i !== index)
        }))
        if (currentSlideIndex >= lesson.slides.length - 1) {
            setCurrentSlideIndex(Math.max(0, lesson.slides.length - 2))
        }
    }

    const currentSlide = lesson.slides[currentSlideIndex]

    return (
        <div className="page">
            <div className="container" style={{ maxWidth: '900px' }}>
                {/* Back button */}
                <button
                    onClick={() => navigate(`/profesor/curso/${courseId}`)}
                    className="btn btn-secondary animate-fade-in"
                    style={{ marginBottom: '1.5rem' }}
                >
                    ← Volver al curso
                </button>

                <div className="grid" style={{ gridTemplateColumns: '1fr 350px', gap: '1.5rem' }}>
                    {/* Left: Editor */}
                    <div className="animate-fade-in">
                        <div className="card">
                            <div className="card-body">
                                <h1 className="page-title" style={{ marginBottom: '1.5rem' }}>
                                    {isNew ? 'Nueva Lección' : 'Editar Lección'}
                                </h1>

                                <div className="flex flex-col gap-4">
                                    <div className="input-group">
                                        <label htmlFor="title">Título de la lección</label>
                                        <input
                                            type="text"
                                            id="title"
                                            className="input"
                                            placeholder="Ej: Introducción al tema"
                                            value={lesson.title}
                                            onChange={(e) => setLesson({ ...lesson, title: e.target.value })}
                                        />
                                    </div>

                                    <div className="flex gap-4">
                                        <div className="input-group" style={{ flex: 1 }}>
                                            <label htmlFor="order">Orden</label>
                                            <input
                                                type="number"
                                                id="order"
                                                className="input"
                                                min="1"
                                                value={lesson.order}
                                                onChange={(e) => setLesson({ ...lesson, order: parseInt(e.target.value) || 1 })}
                                            />
                                        </div>
                                        <div className="input-group" style={{ flex: 1 }}>
                                            <label htmlFor="duration">Duración</label>
                                            <input
                                                type="text"
                                                id="duration"
                                                className="input"
                                                placeholder="5 min"
                                                value={lesson.duration}
                                                onChange={(e) => setLesson({ ...lesson, duration: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Slides Editor */}
                        <div className="card" style={{ marginTop: '1rem' }}>
                            <div className="card-body">
                                <div className="flex justify-between items-center" style={{ marginBottom: '1rem' }}>
                                    <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: '600' }}>
                                        Contenido ({lesson.slides.length} slides)
                                    </h2>
                                </div>

                                {/* Add slide buttons */}
                                <div className="flex gap-2" style={{ marginBottom: '1rem', flexWrap: 'wrap' }}>
                                    <button
                                        className="btn btn-outline"
                                        onClick={() => addSlide('text')}
                                    >
                                        + Texto
                                    </button>
                                    <button
                                        className="btn btn-outline"
                                        onClick={() => addSlide('text-image')}
                                    >
                                        + Texto + Imagen
                                    </button>
                                    <button
                                        className="btn btn-outline"
                                        onClick={() => addSlide('quiz')}
                                    >
                                        + Quiz
                                    </button>
                                </div>

                                {/* Slide tabs */}
                                {lesson.slides.length > 0 && (
                                    <div className="flex gap-2" style={{ marginBottom: '1rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                                        {lesson.slides.map((slide, index) => (
                                            <button
                                                key={index}
                                                onClick={() => setCurrentSlideIndex(index)}
                                                style={{
                                                    padding: '0.5rem 1rem',
                                                    borderRadius: 'var(--radius)',
                                                    border: currentSlideIndex === index ? '2px solid var(--primary)' : '2px solid var(--gray-200)',
                                                    background: currentSlideIndex === index ? 'var(--primary-bg)' : 'white',
                                                    cursor: 'pointer',
                                                    whiteSpace: 'nowrap',
                                                    fontSize: 'var(--font-size-sm)'
                                                }}
                                            >
                                                {index + 1}. {slide.type === 'quiz' ? 'Quiz' : 'Texto'}
                                            </button>
                                        ))}
                                    </div>
                                )}

                                {/* Current slide editor */}
                                {currentSlide && (
                                    <div style={{
                                        border: '1px solid var(--gray-200)',
                                        borderRadius: 'var(--radius)',
                                        padding: '1rem'
                                    }}>
                                        <div className="flex justify-between items-center" style={{ marginBottom: '1rem' }}>
                                            <span className="badge badge-primary">
                                                {currentSlide.type === 'text' ? 'Texto' :
                                                    currentSlide.type === 'text-image' ? 'Texto + Imagen' : 'Quiz'}
                                            </span>
                                            <button
                                                className="btn btn-outline"
                                                onClick={() => removeSlide(currentSlideIndex)}
                                                style={{ color: 'var(--error)', padding: '0.25rem 0.75rem' }}
                                            >
                                                Eliminar
                                            </button>
                                        </div>

                                        {/* Text slide editor */}
                                        {(currentSlide.type === 'text' || currentSlide.type === 'text-image') && (
                                            <div className="flex flex-col gap-4">
                                                <div className="input-group">
                                                    <label>Título (opcional)</label>
                                                    <input
                                                        type="text"
                                                        className="input"
                                                        placeholder="Título del slide"
                                                        value={currentSlide.title || ''}
                                                        onChange={(e) => updateSlide(currentSlideIndex, { title: e.target.value })}
                                                    />
                                                </div>
                                                <div className="input-group">
                                                    <label>Contenido (un párrafo por línea)</label>
                                                    <textarea
                                                        className="input"
                                                        rows={5}
                                                        placeholder="Escribe el contenido..."
                                                        value={currentSlide.content?.join('\n') || ''}
                                                        onChange={(e) => updateSlide(currentSlideIndex, {
                                                            content: e.target.value.split('\n')
                                                        })}
                                                        style={{ resize: 'vertical' }}
                                                    />
                                                </div>
                                                {currentSlide.type === 'text-image' && (
                                                    <div className="input-group">
                                                        <label>Descripción de la imagen sugerida</label>
                                                        <input
                                                            type="text"
                                                            className="input"
                                                            placeholder="Describe la imagen que debería aparecer"
                                                            value={currentSlide.image?.description || ''}
                                                            onChange={(e) => updateSlide(currentSlideIndex, {
                                                                image: {
                                                                    title: 'Imagen sugerida:',
                                                                    description: e.target.value
                                                                }
                                                            })}
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        {/* Quiz slide editor */}
                                        {currentSlide.type === 'quiz' && (
                                            <div className="flex flex-col gap-4">
                                                <div className="input-group">
                                                    <label>Pregunta</label>
                                                    <textarea
                                                        className="input"
                                                        rows={2}
                                                        placeholder="Escribe la pregunta..."
                                                        value={currentSlide.question || ''}
                                                        onChange={(e) => updateSlide(currentSlideIndex, { question: e.target.value })}
                                                    />
                                                </div>
                                                <div className="input-group">
                                                    <label>Opciones de respuesta</label>
                                                    {currentSlide.options?.map((option, optIndex) => (
                                                        <div key={optIndex} className="flex gap-2 items-center" style={{ marginBottom: '0.5rem' }}>
                                                            <input
                                                                type="radio"
                                                                name="correctAnswer"
                                                                checked={currentSlide.correctIndex === optIndex}
                                                                onChange={() => updateSlide(currentSlideIndex, { correctIndex: optIndex })}
                                                            />
                                                            <input
                                                                type="text"
                                                                className="input"
                                                                placeholder={`Opción ${optIndex + 1}`}
                                                                value={option}
                                                                onChange={(e) => {
                                                                    const newOptions = [...currentSlide.options]
                                                                    newOptions[optIndex] = e.target.value
                                                                    updateSlide(currentSlideIndex, { options: newOptions })
                                                                }}
                                                                style={{ flex: 1 }}
                                                            />
                                                        </div>
                                                    ))}
                                                    <p className="text-sm text-gray" style={{ marginTop: '0.5rem' }}>
                                                        Selecciona el radio button de la respuesta correcta
                                                    </p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {lesson.slides.length === 0 && (
                                    <div className="empty-state" style={{ padding: '2rem' }}>
                                        <p className="text-gray">Agrega slides usando los botones de arriba</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Save button */}
                        <button
                            className="btn btn-success btn-lg btn-full"
                            onClick={handleSave}
                            style={{ marginTop: '1rem' }}
                        >
                            {isNew ? 'Crear Lección' : 'Guardar Cambios'}
                        </button>
                    </div>

                    {/* Right: Preview */}
                    <div className="animate-fade-in" style={{ animationDelay: '100ms' }}>
                        <div style={{
                            position: 'sticky',
                            top: '100px',
                            background: 'var(--gray-100)',
                            borderRadius: 'var(--radius-lg)',
                            padding: '1rem',
                            minHeight: '400px'
                        }}>
                            <h3 style={{
                                fontSize: 'var(--font-size-sm)',
                                fontWeight: '600',
                                marginBottom: '1rem',
                                textAlign: 'center',
                                color: 'var(--gray-500)'
                            }}>
                                Vista Previa
                            </h3>

                            {currentSlide ? (
                                <div className="lesson-card" style={{ maxWidth: '100%', margin: '0 auto' }}>
                                    <div className="lesson-card-header">
                                        <button className="lesson-close-btn" disabled>
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                                <line x1="6" y1="6" x2="18" y2="18"></line>
                                            </svg>
                                        </button>
                                        <div className="lesson-progress">
                                            <div
                                                className="lesson-progress-fill"
                                                style={{ width: `${((currentSlideIndex + 1) / lesson.slides.length) * 100}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                    <div className="lesson-card-body" style={{ fontSize: 'var(--font-size-sm)' }}>
                                        {currentSlide.title && (
                                            <h2 className="lesson-title" style={{ fontSize: 'var(--font-size-base)' }}>
                                                {currentSlide.title}
                                            </h2>
                                        )}
                                        {currentSlide.type !== 'quiz' && (
                                            <div className="lesson-text">
                                                {currentSlide.content?.map((p, i) => (
                                                    <p key={i}>{p || '...'}</p>
                                                ))}
                                            </div>
                                        )}
                                        {currentSlide.type === 'text-image' && currentSlide.image?.description && (
                                            <div className="lesson-image-placeholder" style={{ padding: '1rem' }}>
                                                <p className="lesson-image-placeholder-title" style={{ fontSize: 'var(--font-size-xs)' }}>
                                                    {currentSlide.image.title}
                                                </p>
                                                <p className="lesson-image-placeholder-desc" style={{ fontSize: 'var(--font-size-xs)' }}>
                                                    {currentSlide.image.description}
                                                </p>
                                            </div>
                                        )}
                                        {currentSlide.type === 'quiz' && (
                                            <>
                                                <p className="quiz-question" style={{ fontSize: 'var(--font-size-sm)' }}>
                                                    {currentSlide.question || 'Pregunta...'}
                                                </p>
                                                <div className="quiz-options">
                                                    {currentSlide.options?.map((opt, i) => (
                                                        <div
                                                            key={i}
                                                            className={`quiz-option ${i === currentSlide.correctIndex ? 'selected' : ''}`}
                                                            style={{ padding: '0.5rem', fontSize: 'var(--font-size-xs)' }}
                                                        >
                                                            {opt || `Opción ${i + 1}`}
                                                        </div>
                                                    ))}
                                                </div>
                                            </>
                                        )}
                                    </div>
                                    <div className="lesson-card-footer">
                                        <button className="btn btn-primary btn-full" disabled style={{ fontSize: 'var(--font-size-sm)' }}>
                                            {currentSlide.type === 'quiz' ? 'Comprobar' : 'Continuar'}
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center text-gray" style={{ paddingTop: '4rem' }}>
                                    Agrega un slide para ver la vista previa
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LessonEditor
