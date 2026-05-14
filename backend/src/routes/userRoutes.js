import express from 'express';
import { createUser, getUsers, getUserById, updateUserById, deleteUserById, testUser, userDetails } from '../controllers/userController.js';
import { loginUser, logoutUser } from '../controllers/loginController.js';
import { verifyToken } from '../middleware/verifyToken.js';

const userRoutes = express.Router();

userRoutes.get('/test', testUser);
userRoutes.post('/register', createUser);
userRoutes.post('/login', loginUser);
userRoutes.get('/logout', logoutUser);

// fetch user details
userRoutes.get('/user-details', verifyToken, userDetails);
userRoutes.get('/users', getUsers);
userRoutes.get('/users/:id', getUserById);
userRoutes.put('/users/:id', updateUserById);
userRoutes.delete('/users/:id', deleteUserById);

export default userRoutes;
