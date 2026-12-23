const usermodel = require('../model/user.model');
const JWT= require("jsonwebtoken");
const bcrypt= require("bcryptjs")


async function registerUser(req,res) {

    const {username, email,password,role="user" } = (req.body);

    const isUserAleradyExists = await usermodel.findOne({

        $or: [
            {username},
            {email}
        ]
    })

    if(isUserAleradyExists){
       return res.status(409).json({
        message: 'user alerdy exists'
       })
    }

    const hash = await bcrypt.hash(password, 10)

    const user = await usermodel.create({
        username,
        email,
        password: hash,
        role
    })


    const token = JWT.sign({
        id: user._id,
        role: user.role,
    }, process.env.JWT_SECRET)

    res.cookie("token", token)


    res.status(201).json({
        message: " user register sucessfully",
        user:{
            id: user._id,
            username: user.username,
            eamil: user.eamil,
            role: user.role,
        }
    })

    }
    
module.exports= {registerUser}