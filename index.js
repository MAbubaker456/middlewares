const express = require("express");
const app = express();

let reqCount = 0;

function rateLimiter(req, res, next) {
  reqCount++;

  if (reqCount < 6) {
    next();
  } else {
    res.json("limit reached ");
  }
}

function authentication(req, res, next) {
  let token = req.headers.authentication;
  if (token == "mohammed") {
    next();
  } else {
    res.json("invalid token");
  }
}

function loggerMiddleWare(req, res, next) {
  console.log(`request type ${req.method}`);
  console.log(`request route ${req.url}`);
  console.log(`request time ${new Date().toISOString()}`);
  next();
}

app.use(loggerMiddleWare);
app.use(authentication);
app.use(rateLimiter);

app.get("/calculater/:operation/:a/:b", (req, res) => {
  const { operation, a, b } = req.params;
  let result;
  switch (operation) {
    case "add":
      result = parseFloat(a) + parseFloat(b);
      break;
    case "sub":
      result = parseFloat(a) - parseFloat(b);
      break;
    case "mul":
      result = parseFloat(a) * parseFloat(b);
      break;
    case "div":
      result = parseFloat(a) / parseFloat(b);
      break;
    default:
      result = "invalid operator";
  }
  res.json(result).status(200);
});

const port = 8080;
app.listen(port, () => {
  console.log("The server is up and listening on port ", port);
});
