const express = require('express')
const app = express()
const PORT = 5001
const mongoose = require('mongoose')
const Book = require('./models/Books')

mongoose.connect('mongodb://127.0.0.1:27017/knowledge')
    .then(()=> console.log("Db connected successfully"))

// middleware
app.use(express.json())

app.get("/",(req,res)=>{
    res.json({message : "I love making apps"})
})

app.get("/books", async (req,res)=>{
    try {
    const books = await Book.find()
    return res.status(200).json(books)
    } catch (error) {
        return res.status(500).json({message : "failed to fetch books"})
        
    }
})

app.get("/books/:id", async (req,res)=>{
    try {
        const book = await Book.findById(req.params.id)
        if(!book) return res.status(404).json({message : "Book not found"})
            return res.json(book)
    } catch (error) {
        return res.status(500).json({message : "Failed to fetch book"})
    }
})

app.post("/books",async (req,res)=>{
    const {title,author,year} = req.body
    try {
    const newBook =  new Book({title,author,year})
    await newBook.save()
     return res.status(201).json(newBook)
    } catch (error){
        return res.status(500).json({ message : "failed to add book"})
    }
})


app.put("/books/:id", async (req,res)=>{
    const {title,author,year} = req.body
    try {
    const updatedBook = await Book.findByIdAndUpdate(
        req.params.id, { title,author,year},
        {new : true}
    )
    if (!updatedBook) return res.status(404).json({ message : "Book not found"})
    // console.log(req.params.id)
    return res.send (updatedBook)
} catch (error){
    return res.status(500).json({ message : "failed to update book"})
}
})

app.delete("/books/:id",async(req,res)=>{
    try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id)
    if(!deletedBook) return res.status(404).json({message : "Book not found"})
     return res.json({message : "deleted book"})
    }catch(error){
        return res.status(500).json({message:"failed to delete book"})
    }

})
app.listen(PORT,()=>{
    console.log(`Welcome to App Testing`)
})