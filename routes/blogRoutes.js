const express=require('express');
const { addBlog, getBlogById, deleteBlog } = require('../controllers/blogController');
const auth=require('../middlewares/UserMiddleware')

const router=express.Router()

router.post('/',auth , addBlog)
router.get('/:id' ,auth,getBlogById)
router.delete('/:id',auth, deleteBlog)


module.exports=router;