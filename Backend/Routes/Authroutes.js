import express from 'express';
import { login, Logout, register } from '../Controllers/Authcontrol.js';

const Router = express.Router();

Router.post('/register', register);
Router.post('/login', login);
Router.post('/logout', Logout);

export default Router;