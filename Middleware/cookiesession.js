import express from "express";
import cookieSession from "cookie-session";

const app = express();

app.use(
  cookieSession({
    name: "cokkiesession",
    keys: ["senthil", "kumar"],
    maxAge: 24 * 60 * 60 * 1000,
  })
);

app.get("/", (req, res) =>
 {
  req.session.views = (req.session.views || 0) + 1;
  res.send(`${req.session.views} views`);
});

app.listen(4000,()=>
{
    console.log("Server is running on port 4000");
});
