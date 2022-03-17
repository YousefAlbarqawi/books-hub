const express = require("express")
const session = require("express-session")
const passport = require("passport")
const LocalStrategy = require("passport-local")
const catchAsync = require("./utils/catchAsync")
const cors = require('cors');
require('dotenv').config();

const app = express()

const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/booksHub');
const User = require("./modules/User")
const Book = require("./modules/Book")

app.use(cors())
app.use(express.urlencoded({extended: false}))
app.use(express.json())
app.use(session({secret: process.env.SECRET, resave: true, saveUninitialized: false,}))

app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()))
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

const isLoggedIn = async (req, res, next) => {
    if(req.isAuthenticated()) {
        next()
    } else {
        res.redirect("/login")
    }
}

app.get("/api/books", catchAsync(async (req, res, next) => {
    const books = await Book.find({}).populate("auth")
    res.json({books: books})
}))

app.post("/api/book/new", isLoggedIn, catchAsync(async (req, res, next) => {
    const {bookName, bookContent} = req.body
    const book = new Book({bookName, bookContent})
    book.auth = req.user
    req.user.books.push(book)
    await book.save()
    await req.user.save()
    res.redirect("/")
}))

app.get("/api/book/delete/:id",isLoggedIn, catchAsync(async (req, res, next) => {
    const {id} = req.params
    await Book.findByIdAndDelete(id)
    res.redirect("/")
}))

app.get("/api/book/edit/:id", isLoggedIn, catchAsync(async (req, res, next) => {
    const {id} = req.params
    const book = await Book.findById(id)
    res.json({url: `/book/edit/${book._id}?bookName=${book.bookName}&bookContent=${book.bookContent}`})
}))

app.post("/api/book/edit/:id", isLoggedIn, catchAsync(async (req, res, next) => {
    const { updatedBookContent} = req.body
    const {id} = req.params
    const updatedBook = await Book.findByIdAndUpdate(id, {bookContent: updatedBookContent})
    res.redirect('/')
}))

app.get("/api/book/addToFav/:id", isLoggedIn, catchAsync( async (req, res, next) => {
    const { id } = req.params
    const book = await Book.findById(id)
    const populatedBooks = await req.user.populate("favBooks")
    populatedBooks.favBooks.map(async (b) => {
        if(book.bookName === b.bookName) {
            res.redirect("/")
        } else {
            req.user.favBooks.push(book)
            await req.user.save()
            res.redirect("/")
        }
    })
}))

app.get("/api/book/removeFromFav/:id", isLoggedIn, catchAsync(async (req, res, next) => {
    const { id } = req.params
    const book = await Book.findById(id)
    const populatedBooks = await req.user.populate("favBooks")
    populatedBooks.favBooks.map(async (b) => {
        if(b.bookName === book.bookName) {
            populatedBooks.favBooks.filter((bk) => {
                bk.bookName !== book.bookName
            })
        }
    })
    res.redirect("/book/fav")
}))

app.get("/api/book/:id", catchAsync(async (req, res, next) => {
    const {id} = req.params
    const book = await Book.findById(id)
    res.json({book})
}))

app.get("/api/books/fav", catchAsync(async (req, res, next) => {
    const favBooks = await req.user.populate("favBooks")
    res.json({books: favBooks.favBooks})
}))

app.get("/api/mybooks", isLoggedIn, catchAsync(async (req, res, next) => {
    const populatedBooks = await req.user.populate("books")
    if(populatedBooks.books.length === 0) {
        res.json({noBooks: true})
    }
    res.json({books: populatedBooks.books})
}))

app.get("/api/userInfo", isLoggedIn, (req, res) => {
    const user = req.user
    res.json({user})
})

app.post("/api/register", catchAsync(async (req, res, next) => {
    const {username, email, password} = req.body
    const user = new User({email, username})
    const newUser = await User.register(user, password)
    const defaultFavBook = await Book.findOne({bookName: "Welcome by the dev"})
    req.login(newUser, function(err) {
            if (err) {
                console.log(err);
            }
        }
    );
    newUser.favBooks.push(defaultFavBook)
    await newUser.save()
    res.redirect("/")
}))

app.post("/api/login", passport.authenticate('local', { failureRedirect: '/login' }), (req, res) => {
    res.redirect("/")
})


app.get("/api/logout",isLoggedIn, (req, res) => {
    req.logOut()
    res.redirect("/")
})

app.post("/api/isLoggedIn", (req, res) => {
    if(req.isAuthenticated()) {
        res.json({isLoggedIn: true})
    } else {
        res.json({isLoggedIn: false})
    }
})

app.use((err, req, res, next) => {
    res.send(err)
})

const port = process.env.PORT || 5000;

app.listen(port, () => {
    console.log("working on port 5000")
})