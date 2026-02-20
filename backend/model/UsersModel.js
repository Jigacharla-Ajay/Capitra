const mongoose = require('mongoose');
const { Schema } = mongoose;

const userSchema = new Schema({
    
    email: { type: String, required: true, unique: true },
});

const UserModel = mongoose.model('User', userSchema);

module.exports = UserModel;