const request = require('supertest')
const app = require('../../src/app')
const storage = require('../../src/services/storage')

describe('Students API', () => {
    beforeEach(() => {
        storage.reset()
        storage.seed()
    })
    test('GET /students should return seeded students', async () => {
        const res = await request(app).get('/students')
        expect(res.statusCode).toBe(200)
        expect(res.body.students.length).toBe(3)
        expect(res.body.students[0].name).toBe('Alice')
    })

    test('GET /students/:id should return 404 if student not found', async () => {
        const res = await request(app).get('/students/9999')
        expect(res.statusCode).toBe(404)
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

    test('PUT /students/:id should update name and email', async () => {
        const res = await request(app)
            .put('/students/1')
            .send({ name: 'Alicia', email: 'alicia@example.com' })
        expect(res.statusCode).toBe(200)
        expect(res.body.name).toBe('Alicia')
        expect(res.body.email).toBe('alicia@example.com')
    })
})

describe('Courses API', () => {
    beforeEach(() => {
        storage.reset()
        storage.seed()
    })
    test('GET /courses should return all courses', async () => {
        const res = await request(app).get('/courses')
        expect(res.statusCode).toBe(200)
    })

    test('GET /courses/:id should return a specific course', async () => {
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

    test('POST /courses should create a new course', async () => {
        const res = await request(app)
            .post('/courses')
            .send({ title: 'French', teacher: 'Ms. Dubois' })
        expect(res.statusCode).toBe(201)
        expect(res.body.title).toBe('French')
    })

    test('PUT /courses/:id should update title and teacher', async () => {
        const course = storage.list('courses')[0]
        const res = await request(app)
            .put(`/courses/${course.id}`)
            .send({ title: 'Updated Title', teacher: 'Updated Teacher' })
        expect(res.statusCode).toBe(200)
        expect(res.body.title).toBe('Updated Title')
        expect(res.body.teacher).toBe('Updated Teacher')
    })

    test('PUT /courses/:id should return 404 if not found', async () => {
        const res = await request(app)
            .put('/courses/999')
            .send({ title: 'New Title' })
        expect(res.statusCode).toBe(404)
        expect(res.body.error).toBe('Course not found')
    })

    test('DELETE /courses/:id should return 404 if course not found', async () => {
        const res = await request(app).delete('/courses/999')
        expect(res.statusCode).toBe(404)
    })

    test('DELETE /courses/:id should return 400 if students enrolled', async () => {
        const course = storage.list('courses')[0]
        storage.enroll(1, course.id)
        const res = await request(app).delete(`/courses/${course.id}`)
        expect(res.statusCode).toBe(400)
    })
})

describe('Enrollments API', () => {
    beforeEach(() => {
        storage.reset()
        storage.seed()
    })
    test('POST /courses/:courseId/students/:studentId should enroll a student', async () => {
        const course = storage.list('courses')[0]
        const student = storage.list('students')[1]
        const res = await request(app).post(
            `/courses/${course.id}/students/${student.id}`
        )
        expect(res.statusCode).toBe(201)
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
})

describe('App errors', () => {
    beforeEach(() => {
        storage.reset()
        storage.seed()
    })
    test('should return 404 for unknown route', async () => {
        const res = await request(app).get('/unknown')
        expect(res.statusCode).toBe(404)
        expect(res.body.error).toBe('Not Found')
    })
})
