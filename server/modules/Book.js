const express = require("express");
const mongoose = require("mongoose");
mongoose.connect('mongodb://localhost:27017/booksHub');
const { Schema } = mongoose
const User = require("./User") 

const bookSchema = new Schema({
    bookName: {
        type: String,
        required: true,
        unique: true
    },
    bookContent: {
        type: String,
        required: true
    },
    auth: {type: Schema.Types.ObjectId, ref: "User", required: true}
})

module.exports = mongoose.model("Book", bookSchema)