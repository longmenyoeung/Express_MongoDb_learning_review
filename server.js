const express = require('express');
const router = require('./src/routes/index');
const app = express();
const morgan = require('morgan');
const helmet  =require('helmet');
const { connectionToDb, client } = require('./src/config/db');

//PORT 
const PORT = 3000

//middleware
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(morgan('combined')); //use it check requast 
app.use(helmet()); // make it more security



connectionToDb();
const db = client.db("learndb");
const users = db.collection("users");


app.post('/users', async (req,res) => {
    const {name, email, age} = req.body;
    try {
        const result = await users.insertOne({
            name : name,
            email : email,
            age: age,
            createdAt: new Date()
        });

        res.json(result)

    } catch (error) {
        // console.log('Insert error', error)
        throw error
    }
});
app.get('/users', async (req, res) => {
    try {
        const result = await users.find({}).toArray();
        if(result.length ===0 ){
            return res.json({
                msg: 'User not'
            });
        }
        console.log(result);
    } catch (error) {
        throw error
    }
});
app.get('/users/:email', async (req, res) => {
    try {
        const email = req.params.email;
        const user = await users.findOne({email:email});

        if(!user){
            return res.status(404).json({
                message: 'User not found.'
            });
        }

        return res.json(user);

    } catch (error) {
        throw error
    }
})


// app.get('/', (req, res) => {
//     res.json({message :'home page'});
// });

//Req params.id
// app.get('/users/:userId', (req, res) => {
//     const userId = req.params.userId;

//     res.json({userId});
// });

//multiple params
// app.get('/users/:userId/posts/:postId', (req, res) => {
//     const {userId, postId} = req.params;

//     res.json({userId, postId});
// });

//Query Strings ==> use it for Filtering, storing, pagination and search
// app.get('/products', (req, res) => {
//     const {category, minPrice, maxPrice, sort} = req.query;

//     res.json({
//         category,
//         minPrice,
//         maxPrice,
//         sort,
//         message : "Filtered products"
//     });

// } );

//Requast body
// app.get('/products', (req, res) => {
//     const {name, price} = req.body;
//     res.json({name, price});
// });

app.use('/api', router);


app.get('/api/grades', (req, res) => {
    throw Error("Not found")
});
//5. Error-Handling Middleware ===
// Special middleware with 4 parameters:
app.use((err, req, res, next) =>{
    console.error(err.stack);
    res.status(500).json({
        error: 'Something went wrong'
    });
});
// ===============================

app.listen(PORT,() => {
    console.log(`Server running on port :${PORT}`);
});