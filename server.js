import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'

const app = express()
const port = process.env.PORT || 5001

app.use(cors())
app.use(express.json())

const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/technova-it'

const projectSchema = new mongoose.Schema({
    name: String,
    email: String,
    company: String,
    projectType: String,
    details: String,
    createdAt: { type: Date, default: Date.now },
})

const Project = mongoose.model('Project', projectSchema)
app.post('/api/projects', async (req, res) => {

    console.log("Received data:", req.body);

    try {

        const project = new Project(req.body);

        await project.save();

        res.status(201).json({
            message:"Your project details have been received successfully."
        });

    } catch(error){

        console.error("SAVE ERROR:", error);

        res.status(500).json({
            message:"Unable to save your project details right now."
        });

    }

})
app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' })
})

const startServer = async () => {
    try {
        await mongoose.connect(mongoUri)
        console.log('MongoDB connected')
    } catch (error) {
        console.error('MongoDB connection failed:', error.message)
    }

    app.listen(port, () => {
        console.log(`Server running on port ${port}`)
    })
}

startServer().catch((error) => {
    console.error('Server startup failed:', error)
    process.exit(1)
})
