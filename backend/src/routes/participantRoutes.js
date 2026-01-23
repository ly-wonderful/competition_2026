import express from 'express';
import * as participantController from '../controllers/participantController.js';

const router = express.Router();

// GET /api/entities/participant - List all participants
router.get('/', participantController.listParticipants);

// GET /api/entities/participant/:id - Get single participant
router.get('/:id', participantController.getParticipant);

// POST /api/entities/participant - Create participant
router.post('/', participantController.createParticipant);

// PUT /api/entities/participant/:id - Update participant
router.put('/:id', participantController.updateParticipant);

// DELETE /api/entities/participant/:id - Delete participant
router.delete('/:id', participantController.deleteParticipant);

export default router;
