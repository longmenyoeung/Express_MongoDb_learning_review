exports.validateUser = (req, res, next) => {
    
    const {name, email, pass} = req.body;

    if(!name || !email) {
        res.status(400).json({
            error: 'Name and email are required.'
        });
    }

    //validation passed
    next();
}