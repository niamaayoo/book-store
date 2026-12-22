
import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },

    author: {
        type: String,
        required: true,
        trim: true
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    published_date: {
        type: Date,
        default: Date.now
    },

    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category"
    }
});

const Book = mongoose.model("Book", bookSchema);

export default Book;
