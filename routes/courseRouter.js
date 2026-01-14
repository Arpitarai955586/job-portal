const express=require("express");
const { addCourse, getCourseById, deleteCourse } = require("../controllers/courseController");
const auth=require('../middlewares/UserMiddleware');


const router=express.Router()
router.post('/',auth,addCourse)
router.get('/:id',auth,getCourseById)
router.delete('/:id',auth,deleteCourse)

module.exports=router;