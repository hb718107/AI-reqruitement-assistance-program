import express from 'express';
import { getUsers, createUser, deleteUser, authUser } from '../controllers/userController.js';

const router = express.Router();

router.post('/login', authUser);
router.route('/').get(getUsers).post(createUser);
router.route('/:id').delete(deleteUser);

export default router;
