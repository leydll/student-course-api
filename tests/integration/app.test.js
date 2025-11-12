const request = require('supertest')
const app = require('../../src/app')
const storage = require('../../src/services/storage')

describe('Student-Course API integration', () => {
    beforeEach(() => {
        require('../../src/services/storage').reset()
        require('../../src/services/storage').seed()
    })

    test('GET /students should return seeded students', async () => {
        const res = await request(app).get('/students')
        expect(res.statusCode).toBe(200)
        expect(res.body.students.length).toBe(3)
        expect(res.body.students[0].name).toBe('Alice')
    })

    test('POST /students should create a new student', async () => {
        const res = await request(app)
            .post('/students')
            .send({ name: 'David', email: 'david@example.com' })
        expect(res.statusCode).toBe(201)
        expect(res.body.name).toBe('David')
    })

    test('POST /students should not allow duplicate email', async () => {
        const res = await request(app)
            .post('/students')
            .send({ name: 'Eve', email: 'alice@example.com' })
        expect(res.statusCode).toBe(400)
    })

    test('DELETE /courses/:id should delete a course even if students are enrolled', async () => {
        const courses = await request(app).get('/courses')
        const courseId = courses.body.courses[0].id
        await request(app).post(`/courses/${courseId}/students/1`)
        const res = await request(app).delete(`/courses/${courseId}`)
        expect(res.statusCode).toBe(400)
    })

    test('POST /students should not allow dupllicate registrations', async () => {
        const res = await request(app)
            .post('/students')
            .send({ name: 'Alice', email: 'alice@example.com' })
        expect(res.statusCode).toBe(400)
    })

    test('PUT /students/:id returns 404 if student not found', async () => {
        const res = await request(app)
            .put('/students/999')
            .send({ name: 'NoOne' })
        expect(res.statusCode).toBe(404)
    })

    test('GET /courses should return all courses', async () => {
        const res = await request(app).get('/courses')
        expect(res.statusCode).toBe(200)
        expect(res.body.courses.length).toBeGreaterThan(0)
    })

    test('GET /courses/:id should return a course', async () => {
        const course = storage.list('courses')[0]
        const res = await request(app).get(`/courses/${course.id}`)
        expect(res.statusCode).toBe(200)
    })

    test('GET /courses/:id should return 404 for non-existing course', async () => {
        const res = await request(app).get('/courses/999')
        expect(res.statusCode).toBe(404)
    })

    test('POST /courses should fail without title', async () => {
        const res = await request(app)
            .post('/courses')
            .send({ teacher: 'Mr. Knight' })

        expect(res.statusCode).toBe(400)
        expect(res.body.error).toBe('title and teacher required')
    })

    test('POST /courses should fail without teacher', async () => {
        const res = await request(app)
            .post('/courses')
            .send({ title: 'Physics' })

        expect(res.statusCode).toBe(400)
        expect(res.body.error).toBe('title and teacher required')
    })

    test('DELETE /courses/:courseId/students/:studentId should unenroll a student', async () => {
        const course = storage.list('courses')[0]
        const student = storage.list('students')[0]
        storage.enroll(student.id, course.id)
        const res = await request(app).delete(
            `/courses/${course.id}/students/${student.id}`
        )
        expect(res.statusCode).toBe(204)
    })

    test('DELETE /courses/:id should return 404 if course not found', async () => {
        const res = await request(app).delete('/courses/999')
        expect(res.statusCode).toBe(404)
    })

    test('DELETE /courses/:id should return 400 if course has students enrolled', async () => {
        const course = storage.list('courses')[0]
        storage.enroll(1, course.id)
        const res = await request(app).delete(`/courses/${course.id}`)
        expect(res.statusCode).toBe(400)
        expect(res.body.error).toBe(
            'Cannot delete course: students are enrolled'
        )
    })

    test('POST /courses should create a new course', async () => {
        const res = await request(app)
            .post('/courses')
            .send({ title: 'French', teacher: 'Ms. Dubois' })
        expect(res.statusCode).toBe(201)
        expect(res.body.title).toBe('French')
    })

    test('PUT /courses/:id should update title and teacher successfully', async () => {
        const course = storage.list('courses')[0]

        const res = await request(app)
            .put(`/courses/${course.id}`)
            .send({ title: 'Updated Title', teacher: 'Updated Teacher' })

        expect(res.statusCode).toBe(200)
        expect(res.body.title).toBe('Updated Title')
        expect(res.body.teacher).toBe('Updated Teacher')
    })

    test('PUT /courses/:id should update only title', async () => {
        const course = storage.list('courses')[0]

        const res = await request(app)
            .put(`/courses/${course.id}`)
            .send({ title: 'Only Title Updated' })

        expect(res.statusCode).toBe(200)
        expect(res.body.title).toBe('Only Title Updated')
        expect(res.body.teacher).toBe(course.teacher)
    })

    test('PUT /courses/:id should return 404 if course does not exist', async () => {
        const res = await request(app)
            .put('/courses/999')
            .send({ title: 'New Title' })
        expect(res.statusCode).toBe(404)
        expect(res.body.error).toBe('Course not found')
    })

    test('PUT /students/:id update an email and name for a student', async () => {
        const res = await request(app)
            .put('/students/1')
            .send({ name: 'Alicia', email: 'alicia@example.com' })
        expect(res.statusCode).toBe(200)
        expect(res.body.name).toBe('Alicia')
        expect(res.body.email).toBe('alicia@example.com')
    })

    test('GET /students/:id retourne 404 si étudiant inexistant', async () => {
        const res = await request(app).get('/students/9999')
        expect(res.statusCode).toBe(404)
    })
})

describe('App error', () => {
    test('should return 404 for unknown route', async () => {
        const res = await request(app).get('/unknown')
        expect(res.statusCode).toBe(404)
        expect(res.body.error).toBe('Not Found')
    })
})
