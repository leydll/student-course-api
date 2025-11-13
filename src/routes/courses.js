const express = require('express')

const {
    listCourses,
    getCourse,
    createCourse,
    deleteCourse,
    updateCourse,
} = require('../controllers/coursesController')

const router = express.Router()

router.get('/', listCourses)
router.get('/:id', getCourse)
router.post('/', createCourse)
router.delete('/:id', deleteCourse)

/**
 * @swagger
 * /courses/{courseId}/students/{studentId}:
 *   post:
 *     summary: Inscrire un étudiant à un cours
 *     tags:
 *       - Enrollments
 *     parameters:
 *       - name: courseId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du cours
 *       - name: studentId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de l'étudiant
 *     responses:
 *       201:
 *         description: Inscription réussie
 *       400:
 *         description: Erreur (cours/étudiant non trouvé, déjà inscrit, cours plein)
 */
router.post('/:courseId/students/:studentId', (req, res) => {
    const result = require('../services/storage').enroll(
        req.params.studentId,
        req.params.courseId
    )
    if (result.error) return res.status(400).json({ error: result.error })
    return res.status(201).json({ success: true })
})

/**
 * @swagger
 * /courses/{courseId}/students/{studentId}:
 *   delete:
 *     summary: Désinscrire un étudiant d'un cours
 *     tags:
 *       - Enrollments
 *     parameters:
 *       - name: courseId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du cours
 *       - name: studentId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de l'étudiant
 *     responses:
 *       204:
 *         description: Désinscription réussie
 *       404:
 *         description: Inscription non trouvée
 */
router.delete('/:courseId/students/:studentId', (req, res) => {
    const result = require('../services/storage').unenroll(
        req.params.studentId,
        req.params.courseId
    )
    if (result.error) return res.status(404).json({ error: result.error })
    return res.status(204).send()
})

router.put('/:id', updateCourse)

module.exports = router
