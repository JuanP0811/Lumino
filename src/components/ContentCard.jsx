function ContentCard({
    slide,
    progress,
    totalSlides,
    onContinue,
    onClose
}) {
    const progressPercent = ((progress + 1) / totalSlides) * 100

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
                {slide.title && (
                    <h2 className="lesson-title">{slide.title}</h2>
                )}

                <div className="lesson-text">
                    {slide.content && slide.content.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                    ))}
                </div>

                {/* Image placeholder if present */}
                {slide.image && (
                    <div className="lesson-image-placeholder">
                        <p className="lesson-image-placeholder-title">{slide.image.title}</p>
                        <p className="lesson-image-placeholder-desc">{slide.image.description}</p>
                    </div>
                )}
            </div>

            {/* Footer with continue button */}
            <div className="lesson-card-footer">
                <button className="btn btn-primary btn-full" onClick={onContinue}>
                    Continuar
                </button>
            </div>
        </div>
    )
}

export default ContentCard
