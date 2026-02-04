import { useState } from 'react'

function QuizCard({
    slide,
    progress,
    totalSlides,
    onContinue,
    onClose
}) {
    const [selectedOption, setSelectedOption] = useState(null)
    const [hasChecked, setHasChecked] = useState(false)
    const [isCorrect, setIsCorrect] = useState(false)

    const progressPercent = ((progress + 1) / totalSlides) * 100

    const handleCheck = () => {
        if (selectedOption === null) return

        const correct = selectedOption === slide.correctIndex
        setIsCorrect(correct)
        setHasChecked(true)
    }

    const handleContinue = () => {
        // Reset state for next time
        setSelectedOption(null)
        setHasChecked(false)
        setIsCorrect(false)
        onContinue()
    }

    const getOptionClass = (index) => {
        let className = 'quiz-option'

        if (selectedOption === index) {
            className += ' selected'
        }

        if (hasChecked) {
            if (index === slide.correctIndex) {
                className += ' correct'
            } else if (selectedOption === index && !isCorrect) {
                className += ' incorrect'
            }
        }

        return className
    }

    return (
        <div className="lesson-card">
            {/* Header with close button and progress bar */}
            <div className="lesson-card-header">
                <button className="lesson-close-btn" onClick={onClose} aria-label="Cerrar">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
                <div className="lesson-progress">
                    <div
                        className="lesson-progress-fill"
                        style={{ width: `${progressPercent}%` }}
                    ></div>
                </div>
            </div>

            {/* Body content */}
            <div className="lesson-card-body">
                <p className="quiz-question">{slide.question}</p>

                <div className="quiz-options">
                    {slide.options.map((option, index) => (
                        <div
                            key={index}
                            className={getOptionClass(index)}
                            onClick={() => !hasChecked && setSelectedOption(index)}
                            style={{ cursor: hasChecked ? 'default' : 'pointer' }}
                        >
                            <span className="quiz-option-text">{option}</span>
                            {hasChecked && index === slide.correctIndex && (
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--success)" strokeWidth="2">
                                    <polyline points="20 6 9 17 4 12"></polyline>
                                </svg>
                            )}
                            {hasChecked && selectedOption === index && !isCorrect && index !== slide.correctIndex && (
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--error)" strokeWidth="2">
                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                </svg>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Footer with check/continue button */}
            <div className="lesson-card-footer">
                {!hasChecked ? (
                    <button
                        className="btn btn-primary btn-full"
                        onClick={handleCheck}
                        disabled={selectedOption === null}
                        style={{
                            opacity: selectedOption === null ? 0.5 : 1,
                            background: selectedOption === null ? 'var(--gray-300)' : undefined
                        }}
                    >
                        Comprobar
                    </button>
                ) : (
                    <button
                        className="btn btn-success btn-full"
                        onClick={handleContinue}
                    >
                        Continuar
                    </button>
                )}
            </div>
        </div>
    )
}

export default QuizCard
