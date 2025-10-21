import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import "dotenv/config";
import cookieParser from "cookie-parser";
import Router from './Routes/Authroutes.js';
import multer from "multer";
import xlsx from 'xlsx';
import Agent from './Models/Csv.js'

const app = express();
const upload = multer({ dest: 'uploads/' });
const port = process.env.PORT || 3000;
const allowedOrigins = ['http://localhost:5173', 'http://localhost:3000']
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: allowedOrigins, credentials: true }));

//mongodb connection
const connectDB = async () => {
    mongoose.connection.on("connected", () => console.log("mongodb connected"));
    await mongoose.connect(`${process.env.MONGO_URL}/CSTECH`);
}
connectDB();


//Uploading files
app.post('/upload', upload.single('file'), async (req, res) => {
    if (!req.file) {
        return res.status(400).send('No file uploaded.');
    }

    const file = req.file;
    const allowedTypes = ['csv', 'xlsx', 'xls'];
    const fileExtension = file.originalname.split('.').pop().toLowerCase();

    if (!allowedTypes.includes(fileExtension)) {
        return res.status(400).send('Invalid file type. Only CSV, XLSX, and XLS are allowed.');
    }

    try {
        const workbook = xlsx.readFile(file.path);
        const sheetName = workbook.SheetNames[0];
        const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);

        if (data.length === 0) {
            return res.status(400).send('File is empty.');
        }

        const distributedLists = distributeTasks(data);

        // Clear previous data for a fresh upload demonstration
        await Agent.deleteMany({});

        await Promise.all(distributedLists.map((list, index) => {
            const newAgent = new Agent({
                agentId: index + 1,
                tasks: list
            });
            return newAgent.save();
        }));

        res.status(200).json(distributedLists);
    } catch (error) {
        res.status(500).send('Error processing file: ' + error.message);
    }
});

//route
app.get('/agents', async (req, res) => {
    try {
        const agents = await agents.find().sort({ agentId: 1 });
        res.status(200).json(agents);
    } catch (error) {
        res.status(500).send('Error fetching data: ' + error.message);
    }
});

function distributeTasks(data) {
    const numAgents = 5;
    const distributedLists = Array.from({ length: numAgents }, () => []);

    data.forEach((item, index) => {
        const agentIndex = index % numAgents;
        distributedLists[agentIndex].push(item);
    });

    return distributedLists;
}

app.get('/', (req, res) =>
    res.send("Api working")
);

app.use('/api/auth', Router)

//PORT listening
app.listen(port, () => console.log(`server listening at ${port}`))