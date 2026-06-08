const express = require("express");
const app = express();
const jwt = require("jsonwebtoken");
app.use(express.json());

const SECRET_KEY = "i love baddies";
let users = [{ username: "ayman pookie boss", password: "old city baddie" }];

const auth = (req, res, next) => {
  const token = req.headers.token;
  const userfound = jwt.verify(token, SECRET_KEY);
  if (userfound.username) {
    req.username = userfound.username;
    next();
  } else {
    res.status(200).json({ msg: "invalid token " });
  }
};

app.post("/signup", (req, res) => {
  const { username, password } = req.body;
  users.push({ username: username, password: password });
  res.status(200).json({ msg: "user signup successfully" });
});

app.post("/signin", (req, res) => {
  const { username, password } = req.body;
  let userfound = null;
  userfound = users.find((u) => {
    if (u.username == username && u.password == password) {
      return true;
    }
  });
  if (userfound) {
    const token = jwt.sign({ username: userfound.username }, SECRET_KEY);
    res
      .status(200)
      .json({ msg: "token generated successfully ", token: token });
  } else {
    res.status(200).json({ msg: "invalid username or password " });
  }
});

app.get("/me", auth, (req, res) => {
  const username = req.username;

  const userobj = users.find((u) => {
    return u.username === username;
  });

  if (!userobj) {
    return res.status(404).json({
      msg: "user not found",
    });
  }

  res.status(200).json({
    msg: "found user",
    username: userobj.username,
    password: userobj.password,
  });
});

const port = 8080;
app.listen(port, () => {
  console.log("The server is up and listening on port ", port);
});
