import mongoose, { mongo } from "mongoose";

const Csvupload = new mongoose.Schema({
    Firstname: { type: String, required: true },
    Phno: { type: Number, required: true },
    Notes: { type: String, required: true },
});

const AgentSchema = new mongoose.Schema({
    agentId: {
        type: Number,
        required: true,
        unique: true
    },
    tasks: [Csvupload]
});

const Csvmodel = mongoose.model('Agent', AgentSchema);
export default Csvmodel;