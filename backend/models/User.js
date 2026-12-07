import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Cum ti cheama'],
      trim: true,
      minlength: [2, 'Hai ca nu te striga nimenea asa, macar 2 caractere rog seriozitate'],
      maxlength: [50, 'Da n-am nevoie de toate prenumele man, maxim 50 caractere']
    },
    email: {
      type: String,
      required: [true, 'Email n-ai?'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Alt email']
    },
    phone: {
      type: String,
      required: [true, 'Da si mie numaru tau'],
      unique: true,
      trim: true,
      match: [/^\+?[\d\s\-()]{7,20}$/, 'Nu merge, e numar de Anglia?']
    },
    password: {
      type: String,
      required: [true, 'Ne trebuie o parola boss'],
      minlength: [8, 'Macar 8 caractere'],
      select: false 
    }
  },
  {
    timestamps: true 
  }
);


userSchema.pre('save', async function () {

  if (!this.isModified('password')) return;

  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
});


userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.model('User', userSchema);