const express=require('express')
const {register,login}=require('../controllers/userController')
const auth=require('../middlewares/UserMiddleware')
const router=express.Router();

router.post('/register' , register)

router.get('/register' ,auth,(req,res) => {
    res.send( "user is register")
})
router.post('/login',login)

module.exports=router;