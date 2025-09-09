import main from '../configs/gemini.js'
import imagekit from '../configs/imageKit.js'
import Blog from '../models/blog.js'
import comment from '../models/comment.js'

export const addBlog = async (req, res) => {
  try {
    const { title, subTitle, description, category, isPublished } = JSON.parse(req.body.blog)
    const imageFile = req.file

    // Check if all fields are present
    if (!title || !subTitle || !description || !category || isPublished === undefined) {
      return res.json({ success: false, message: "Missing required fields" })
    }

    // Upload Image to ImageKit directly from buffer
    const response = await imagekit.upload({
      file: imageFile.buffer.toString("base64"), //  use buffer for memoryStorage
      fileName: imageFile.originalname,
      folder: "/blogs"
    })

    // Optimize through imagekit URL transformation
    const optimizedImageUrl = imagekit.url({
      path: response.filePath,
      transformation: [
        { quality: "auto" },
        { format: "webp" },
        { width: "1280" }
      ]
    })

    // Save all data in the database
    await Blog.create({
      title,
      subTitle,
      description,
      category,
      image: optimizedImageUrl,
      isPublished
    })

    res.json({ success: true, message: "Blog added successfully" })
  } catch (error) {
    res.json({ success: false, message: error.message })
  }
}
// Display all the blogs
export const getAllBlogs = async (req,res)=>{
    try {
        const blogs = await Blog.find({isPublished:true})
        res.json({success:true,blogs})
    } catch (error) {
        res.json({success:true,message:error.message})
    }
}

// Display specific blog with the given id
export const getBlogById =async (req,res)=>{
    try {
        const {blogId} = req.params
        const blog = await Blog.findById(blogId)
        if(!blog){
            return res.json({success:false, message:"Blog not found"})
        }
        res.json({success:true, blog})
    } catch (error) {
        res.json({success:false, message:error.message})
    }
}

// Delete the blog
export const deleteBlogById =async (req,res)=>{
    try {
        const {_id} = req.body

        await Blog.findByIdAndDelete(_id)

        // Delete all the comments when the blog is deleted
        await comment.deleteMany({blog:_id})
       
        res.json({success:true, message:"Blog deleted successfully"})
    } catch (error) {
        res.json({success:false, message:error.message})
    }
}
 

// For Publish and unpublish the blog
export const togglePublish = async (req,res)=>{
    try {
        const {_id} = req.body
        const blog = await Blog.findById(_id)
        blog.isPublished = !blog.isPublished
        await blog.save()
        res.json({success:true, message:'Blog status updated'})
    } catch (error){
        res.json({success:false, message:error.message})
    }
}

// For displaying the comment
export const addcomment = async (req,res)=>{
    try {
        const {blog, name, content} = req.body 
        await comment.create({blog, name, content})
        res.json({success:true, message:'Comment added for review'})
    } catch (error) {
        res.json({success:false, message:error.message})
    }
}

// Gives the comment data for individual blog
export const getBlogComments = async (req,res)=>{
    try {
        const {blogId} = req.body
        const comments = await comment.find({blog:blogId, isApproved:true}).sort({createdAt:-1})
        res.json({success:true, comments})
    } catch (error) {
        res.json({success:false, message:error.message})
    }
}

// Generate the generate contant with genai
export const generateContent = async (req,res)=>{
    try {
       const {prompt} = req.body 
       const content = await main(prompt + 'Generate a blog content for this topic in simple text format')
       res.json({success:true, content})
    } catch (error) {
        res.json({success:false, message:error.message})
    }
}


