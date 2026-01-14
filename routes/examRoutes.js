const express=require('express')
const {addExam, getExamById, deleteExam}=require('../controllers/examController')
const auth=require('../middlewares/UserMiddleware')
const router=express.Router()

router.post('/', auth,addExam)
router.get('/:id',auth,getExamById)
router.delete('/:id' ,auth,deleteExam)

module.exports=router;