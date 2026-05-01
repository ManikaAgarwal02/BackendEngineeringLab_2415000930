const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");

const app = express();


app.use(express.json());
app.use(cookieParser());
app.use(
  session({
    secret: "mySecretKey",
    resave: false,
    saveUninitialized: true,
  })
);


app.get("/", (req, res) => {
  res.send("Welcome to Home Page");
});

app.post("/login", (req, res) => {
  const { username, role } = req.body;

  if (!username || !role) {
    return res.send("Username and role are required");
  }

 
  req.session.username = username;
  req.session.role = role;


  res.cookie("Login", role, { maxAge: 24*60 * 60 * 1000 });

  res.send(`Login successful! Welcome ${username} as ${role}`);
});


app.get("/dashboard", (req, res) => {
  if (!req.session.username) {
    return res.send("Please login first");
  }

  res.send(
    `Welcome ${req.session.username}`
  );
});


app.get("/admin", (req, res) => {
  if (!req.session.username) {
     return res.send("Please login first");
  }

  if (req.session.role !== "admin") {
    return res.send("Access Denied: Admins only");
  }

  res.send(`Welcome Admin ${req.session.username} to Admin Panel`);
});


app.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.send("Logout failed");
    }
    res.clearCookie("Login"); 

    res.send("Logout successful");
  });
});
app.listen(3000);



