import mongoose from "mongoose";
const { Schema } = mongoose;

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        trim: true,
        required: [true, 'Tgre sa ai un nume'],
        minlength: [2, 'macar 2 caractere boss'],
    },
    mail: {
        type: String,
        trim: true,
        required: [true, 'Email, boss'],
        lowercase: true, 
        unique: true,
    },
    password: {
        type: String,
        required: [true, 'Ai nev de parola'],
        minlength: [8, 'Macar 8 caractere'],
        select: false,
    },
    phone: {
        type: String,
        required: [true, 'Numar de telf'],
        unique: true,
    },
},
{
    timestamps: true,
}
);