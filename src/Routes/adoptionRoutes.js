const express = require('express');
const adoptionController = require('../Controller/adoptionController');
const { authMiddleware, isAdmin } = require('../middleware/auth');

const router = express.Router();

/**
 * @swagger
 * /api/adoptions:
 *   post:
 *     summary: Apply for pet adoption
 *     tags: [Adoptions]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [petId, contactInfo]
 *             properties:
 *               petId: { type: string }
 *               contactInfo: { type: string }
 *               message: { type: string }
 *     responses:
 *       201: { description: Application submitted }
 *       400: { description: Bad request }
 */
router.post('/', authMiddleware, adoptionController.applyForAdoption);

/**
 * @swagger
 * /api/adoptions/my:
 *   get:
 *     summary: Get my adoption applications
 *     tags: [Adoptions]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200: { description: List of my applications }
 */
router.get('/my', authMiddleware, adoptionController.getUserApplications);

/**
 * @swagger
 * /api/adoptions:
 *   get:
 *     summary: Get all adoption applications (Admin only)
 *     tags: [Adoptions]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200: { description: List of all applications }
 */
router.get('/', authMiddleware, isAdmin, adoptionController.getAllApplications);

/**
 * @swagger
 * /api/adoptions/{id}:
 *   put:
 *     summary: Update application status (Admin only)
 *     tags: [Adoptions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status: { type: string, enum: [Pending, Approved, Rejected] }
 *     responses:
 *       200: { description: Status updated }
 *       404: { description: Application not found }
 */
router.put('/:id', authMiddleware, isAdmin, adoptionController.updateApplicationStatus);

module.exports = router;

