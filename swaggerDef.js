module.exports = {
    openapi: '3.0.0',
    info: {
        title: 'StudentCourseAPI',
        version: '1.0.0',
        description: 'API pédagogique pour gérer étudiants et cours (no DB)',
    },
    tags: [
        { name: 'Courses', description: 'Gestion des cours' },
        { name: 'Students', description: 'Gestion des étudiants' },
        {
            name: 'Enrollments',
            description:
                'Gestion des inscriptions entre étudiants et les cours',
        },
    ],
}
