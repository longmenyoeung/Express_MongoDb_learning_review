const express = require('express');
const { logger, validator } = require('../middleware');
const { validateUser } = require('../validator/user.validator');
const usersRouter = express.Router();


//GET /api/users
usersRouter.get('/',logger, (req, res) => {
    res.json({message: 'Get all users'});
});

//Create /api/users
usersRouter.post('/',logger,validateUser, (req, res) => {
    const {name, email, pass} = req.body;

    res.json({
        message: 'User created',
        user: {
            name,
            email,
            pass
        }
    });
    
});

module.exports = usersRouter;