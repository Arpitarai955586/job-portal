const express=require('express');
const { addCollege, getCollegeById, deleteCollege } = require('../controllers/collegeController');
const auth=require('../middlewares/UserMiddleware')


const router=express.Router();

router.post('/',auth,addCollege)
router.get('/:id',auth,getCollegeById)
router.delete('/:id',auth,deleteCollege)

module.exports=router;