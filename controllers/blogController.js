const Blog=require('../models/blog')

// add the blog

exports.addBlog=async(req,res)=>{
    try{
        const blog=await Blog.create({
            ...req.body,
           created_by: req.user.id
        })
        if(!blog){
            return res.status(400).json({message:"blog is undefine"})
        }
        res.status(200).json({message:"addblog successful"})
    }
    catch (err){
        res.status(500).json({error:err.message})
    }

}

// update the blog
exports.getBlogById=async(req,res)=>{
    try{
        const blog=await Blog.findById(req.params.id)
        if(!blog){
            return res.status(403).json({message:"unauthorized"})
        }
        const updateBlog=await Blog.findByIdAndUpdate(req.params.id,req.body,
            {new:true,runValidators:true}
        )
        res.status(200).json({message:"blog Successful",updateBlog})
    }
    catch(err){
        res.status(500).json({error:err.message})
    }
}

// delete the blog
exports.deleteBlog=async(req,res)=>{
    try{
        const blog=await Blog.findById(req.params.id)
        if(!blog){
            return res.status(403).json({message:"blogs are not found"})
        }
        await Blog.findByIdAndDelete(req.params.id)
          res.status(200).json({message:"delete Successful"})
    }
    catch (err){
        res.status(403).json({error:err.message})
    }
}