
const express = require("express");
const app = express();
const session = require("express-session");

const { checkLogin, byPassLogin } = require("./middleware");


app.use(session({
     secret: "my_session_secret",
    resave: true,
    saveUninitialized: false,
    name: "sessionId",
}));

// EJS configuration
app.set("view engine", "ejs");

// Middleware to read form data
app.use(express.urlencoded({ extended: true }));

// Home page
app.get("/", checkLogin, (req, res) => {
    res.render("home");
});

// Login page
app.get("/login", byPassLogin, (req, res) => {
    
    console.log(req.session.user)
    res.render("login", {
        error: null
    });
});

// Login form submission
app.post("/login", (req, res) => {

    const { username, password } = req.body;

    // Check credentials
    if (username === "admin" && password === "admin") {

        req.session.user = {id:1, username: "admin", name : 'John Doe '};
        res.redirect('/');

    } else {

        // Show error message
        return res.status(401).render("login", {
            error: "Wrong credentials. Please try again."
        });

    }

});

// Start server
app.listen(3000, () => {
    console.log("Server has started at http://localhost:3000");
});
