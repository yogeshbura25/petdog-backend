const express = require('express');
const petController = require('../Controller/petController');
const { authMiddleware, isAdmin } = require('../middleware/auth');

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Pet:
 *       type: object
 *       required: [name, species, age, description]
 *       properties:
 *         name: { type: string }
 *         species: { type: string }
 *         breed: { type: string }
 *         age: { type: number }
 *         gender: { type: string }
 *         description: { type: string }
 *         imageUrl: { type: string }
 *         isAdopted: { type: boolean }
 */

/**
 * @swagger
 * /api/pets:
 *   get:
 *     summary: Get all pets
 *     tags: [Pets]
 *     responses:
 *       200:
 *         description: List of pets
 */
router.get('/', petController.getAllPets);

/**
 * @swagger
 * /api/pets/{id}:
 *   get:
 *     summary: Get a pet by ID
 *     tags: [Pets]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Pet details }
 *       404: { description: Pet not found }
 */
router.get('/:id', petController.getPetById);

/**
 * @swagger
 * /api/pets:
 *   post:
 *     summary: Create a new pet (Admin only)
 *     tags: [Pets]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/Pet' }
 *     responses:
 *       201: { description: Pet created }
 *       403: { description: Forbidden }
 */
router.post('/', authMiddleware, isAdmin, petController.createPet);

/**
 * @swagger
 * /api/pets/{id}:
 *   put:
 *     summary: Update a pet (Admin only)
 *     tags: [Pets]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/Pet' }
 *     responses:
 *       200: { description: Pet updated }
 *       404: { description: Pet not found }
 */
router.put('/:id', authMiddleware, isAdmin, petController.updatePet);

/**
 * @swagger
 * /api/pets/{id}:
 *   delete:
 *     summary: Delete a pet (Admin only)
 *     tags: [Pets]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Pet deleted }
 *       404: { description: Pet not found }
 */
router.delete('/:id', authMiddleware, isAdmin, petController.deletePet);

module.exports = router;


