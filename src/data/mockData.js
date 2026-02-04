// Mock Data for Lúmino Educational Platform
// This data structure is designed to be easily migrated to a backend

export const courses = [
    {
        id: '1',
        title: 'Biología: El Estudio de la Vida',
        description: 'Explora los fundamentos de la biología, desde las células hasta los ecosistemas.',
        icon: '🧬',
        professorId: 'prof1',
        professorName: 'Dr. María García',
        lessonsCount: 5,
        createdAt: '2024-01-15'
    },
    {
        id: '2',
        title: 'Matemáticas Fundamentales',
        description: 'Domina los conceptos básicos de álgebra, geometría y cálculo.',
        icon: '📐',
        professorId: 'prof1',
        professorName: 'Dr. María García',
        lessonsCount: 8,
        createdAt: '2024-01-10'
    },
    {
        id: '3',
        title: 'Historia del Arte',
        description: 'Un viaje a través de las épocas artísticas más importantes de la humanidad.',
        icon: '🎨',
        professorId: 'prof2',
        professorName: 'Prof. Carlos Ruiz',
        lessonsCount: 6,
        createdAt: '2024-01-20'
    },
    {
        id: '4',
        title: 'Introducción a la Programación',
        description: 'Aprende los fundamentos de la programación con JavaScript.',
        icon: '💻',
        professorId: 'prof2',
        professorName: 'Prof. Carlos Ruiz',
        lessonsCount: 10,
        createdAt: '2024-01-05'
    }
]

export const lessons = {
    '1': [
        {
            id: 'l1-1',
            courseId: '1',
            title: 'El estudio de la vida revela temas unificadores',
            order: 1,
            duration: '10 min',
            slides: [
                {
                    type: 'text',
                    title: 'The study of life reveals unifying themes',
                    content: [
                        'Un animal se mueve, responde, mantiene su cuerpo funcionando.',
                        'Una planta crece, se ajusta a la luz, produce su propio alimento.',
                        'Una célula realiza reacciones precisas, una tras otra.',
                        'Una roca no hace nada de eso.',
                        'Una máquina solo actúa si alguien la enciende.',
                        'La diferencia no está en la forma ni en el tamaño, sino en lo que ocurre internamente.'
                    ]
                },
                {
                    type: 'text-image',
                    content: [
                        'Ahora imagina esa misma vida, pero vista desde muy lejos.',
                        'Todo el planeta, eso es la biosfera.',
                        'Si te acercas un poco más, aparecen ecosistemas.',
                        'Dentro de ellos, comunidades.',
                        'Dentro de las comunidades, poblaciones.',
                        'Luego organismos individuales.',
                        'Sigues acercándote: ves órganos, tejidos, células, orgánulos, moléculas.',
                        'Cuanto más organizada está la materia, más cosas puede hacer.'
                    ],
                    image: {
                        title: 'Imagen sugerida:',
                        description: 'Diagrama simple de niveles de organización biológica, de biosfera a moléculas'
                    }
                },
                {
                    type: 'text-image',
                    content: [
                        'Una molécula sola no puede hacer mucho.',
                        'Pero muchas moléculas organizadas de una forma específica forman una célula.',
                        'Esa organización permite funciones nuevas: crecer, responder, dividirse, mantenerse estable.',
                        'No es solo cuestión de tamaño.',
                        'Es cuestión de cómo encajan las partes.'
                    ],
                    image: {
                        title: 'Imagen sugerida:',
                        description: 'Propiedades de la vida'
                    }
                },
                {
                    type: 'quiz',
                    question: '¿Por qué una célula puede realizar funciones que una molécula aislada no puede?',
                    options: [
                        'Porque tiene más energía',
                        'Porque está organizada de una forma específica',
                        'Porque es más grande'
                    ],
                    correctIndex: 1
                }
            ]
        },
        {
            id: 'l1-2',
            courseId: '1',
            title: 'Las células son la unidad básica de la vida',
            order: 2,
            duration: '8 min',
            slides: [
                {
                    type: 'text',
                    title: 'Las células: unidades fundamentales',
                    content: [
                        'Todos los seres vivos están formados por células.',
                        'Una célula es la unidad más pequeña que puede realizar todas las funciones de la vida.',
                        'Existen dos tipos principales: procariotas y eucariotas.',
                        'Las células procariotas no tienen núcleo definido.',
                        'Las células eucariotas tienen un núcleo que contiene el material genético.'
                    ]
                },
                {
                    type: 'quiz',
                    question: '¿Cuál es la diferencia principal entre células procariotas y eucariotas?',
                    options: [
                        'El tamaño de la célula',
                        'La presencia de un núcleo definido',
                        'El tipo de alimento que consumen'
                    ],
                    correctIndex: 1
                }
            ]
        },
        {
            id: 'l1-3',
            courseId: '1',
            title: 'El ADN como instrucción genética',
            order: 3,
            duration: '12 min',
            slides: [
                {
                    type: 'text',
                    title: 'El código de la vida',
                    content: [
                        'El ADN es una molécula que contiene las instrucciones para construir y mantener un organismo.',
                        'Está formado por una secuencia de nucleótidos: A, T, G y C.',
                        'La secuencia específica determina las características del organismo.',
                        'El ADN se replica para pasar la información genética a las nuevas células.'
                    ]
                }
            ]
        },
        {
            id: 'l1-4',
            courseId: '1',
            title: 'Energía y metabolismo',
            order: 4,
            duration: '10 min',
            slides: [
                {
                    type: 'text',
                    title: 'La energía en los seres vivos',
                    content: [
                        'Todos los seres vivos necesitan energía para funcionar.',
                        'Las plantas obtienen energía del sol mediante la fotosíntesis.',
                        'Los animales obtienen energía consumiendo otros organismos.',
                        'El metabolismo es el conjunto de reacciones químicas que transforman la energía.'
                    ]
                }
            ]
        },
        {
            id: 'l1-5',
            courseId: '1',
            title: 'Ecosistemas y biodiversidad',
            order: 5,
            duration: '15 min',
            slides: [
                {
                    type: 'text',
                    title: 'La vida en comunidad',
                    content: [
                        'Los ecosistemas son comunidades de organismos que interactúan entre sí y con su ambiente.',
                        'La biodiversidad se refiere a la variedad de vida en un ecosistema.',
                        'Cada especie tiene un rol importante en el equilibrio del ecosistema.',
                        'La pérdida de biodiversidad puede tener consecuencias graves para todo el sistema.'
                    ]
                }
            ]
        }
    ],
    '2': [
        {
            id: 'l2-1',
            courseId: '2',
            title: 'Números y operaciones básicas',
            order: 1,
            duration: '15 min',
            slides: [
                {
                    type: 'text',
                    title: 'El mundo de los números',
                    content: [
                        'Los números son herramientas fundamentales para describir el mundo.',
                        'Existen diferentes tipos: naturales, enteros, racionales e irracionales.',
                        'Las operaciones básicas son: suma, resta, multiplicación y división.',
                        'Estas operaciones tienen propiedades importantes como la conmutatividad y asociatividad.'
                    ]
                }
            ]
        }
    ],
    '3': [
        {
            id: 'l3-1',
            courseId: '3',
            title: 'El arte prehistórico',
            order: 1,
            duration: '12 min',
            slides: [
                {
                    type: 'text',
                    title: 'Los primeros artistas',
                    content: [
                        'El arte prehistórico representa las primeras expresiones artísticas de la humanidad.',
                        'Las pinturas rupestres de Altamira y Lascaux muestran animales y escenas de caza.',
                        'Estas obras tenían probablemente significados rituales o mágicos.',
                        'El arte prehistórico nos conecta con nuestros ancestros más lejanos.'
                    ]
                }
            ]
        }
    ],
    '4': [
        {
            id: 'l4-1',
            courseId: '4',
            title: 'Variables y tipos de datos',
            order: 1,
            duration: '20 min',
            slides: [
                {
                    type: 'text',
                    title: '¿Qué es una variable?',
                    content: [
                        'Una variable es un contenedor para almacenar datos.',
                        'En JavaScript, usamos let, const y var para declarar variables.',
                        'Los tipos de datos básicos son: string, number, boolean, null y undefined.',
                        'Elegir el tipo correcto es importante para el funcionamiento del programa.'
                    ]
                },
                {
                    type: 'quiz',
                    question: '¿Cuál es la forma recomendada de declarar una variable que no cambiará?',
                    options: [
                        'var',
                        'let',
                        'const'
                    ],
                    correctIndex: 2
                }
            ]
        }
    ]
}

// Student progress data structure
export const getStudentProgress = (userId) => {
    const key = `lumino_progress_${userId}`
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) : {}
}

export const saveStudentProgress = (userId, courseId, lessonId, slideIndex, completed = false) => {
    const key = `lumino_progress_${userId}`
    const progress = getStudentProgress(userId)

    if (!progress[courseId]) {
        progress[courseId] = {}
    }

    progress[courseId][lessonId] = {
        currentSlide: slideIndex,
        completed,
        lastAccessed: new Date().toISOString()
    }

    localStorage.setItem(key, JSON.stringify(progress))
}

export const getCourseProgress = (userId, courseId) => {
    const progress = getStudentProgress(userId)
    const courseProgress = progress[courseId] || {}
    const courseLessons = lessons[courseId] || []

    const completedLessons = Object.values(courseProgress).filter(p => p.completed).length
    const totalLessons = courseLessons.length

    return {
        completedLessons,
        totalLessons,
        percentage: totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0
    }
}

// Professor course management
export const getProfessorCourses = (professorId) => {
    const key = `lumino_professor_courses_${professorId}`
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) : []
}

export const saveProfessorCourse = (professorId, course) => {
    const key = `lumino_professor_courses_${professorId}`
    const courses = getProfessorCourses(professorId)

    const existingIndex = courses.findIndex(c => c.id === course.id)
    if (existingIndex >= 0) {
        courses[existingIndex] = course
    } else {
        courses.push(course)
    }

    localStorage.setItem(key, JSON.stringify(courses))
    return course
}

export const getCourseLessons = (courseId) => {
    // First check localStorage for professor-created lessons
    const key = `lumino_lessons_${courseId}`
    const stored = localStorage.getItem(key)
    if (stored) {
        return JSON.parse(stored)
    }
    // Fall back to mock data
    return lessons[courseId] || []
}

export const saveLesson = (courseId, lesson) => {
    const key = `lumino_lessons_${courseId}`
    const courseLessons = getCourseLessons(courseId)

    const existingIndex = courseLessons.findIndex(l => l.id === lesson.id)
    if (existingIndex >= 0) {
        courseLessons[existingIndex] = lesson
    } else {
        courseLessons.push(lesson)
    }

    localStorage.setItem(key, JSON.stringify(courseLessons))
    return lesson
}
