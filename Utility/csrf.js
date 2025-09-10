import express from 'express';
import session from 'express-session';
import Tokens from 'csrf';

const app = express();
const tokens = new Tokens();

app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: 'secretkey',
  resave: false,
  saveUninitialized: true
}));

app.get('/', (req, res) => {
  const secret = tokens.secretSync();
  req.session.csrfSecret = secret;

  const token = tokens.create(secret);

  res.send(`
    <form method="POST" action="/submit">
    
      <input type="hidden" name="csrftoken" value="${token}" />
      <input type="text" name="username" placeholder="Your name" />
      <button type="submit">Submit</button>
    </form>
  `);
 });
app.post("/submit", (req, res) => {
    const token = req.body.csrftoken;
    const secret = req.session.csrfSecret;

    if (!token || !secret) {
        return res.status(400).json({ error: "Missing credienails" });
    }

    const validToken = tokens.verify(secret, token);

    if (!validToken) {
        return res.status(403).json({ error: "Unauthorized user" });
    }

    res.status(201).send("Form submitted successfully");
});

app.listen(8000,()=>
{
    console.log("server is running on port 8000");
})
