import express from "express";

const app = express();

app.use(express.json());

const users = [{id:1,name:"senthil",password:"senthil@1234"}];

app.use((req, res, next) => 
{
  if (req.method === 'POST' || req.method === 'PUT') 
    {
    console.log('Request ', req.body);
    next();
    } 
  else 
    {
    res.status(405).send('method not Allowed');
    }
});

app.post('/users', (req, res) => {
  const { name, password } = req.body;

  if (!name || !password) 
 {
    return res.status(400).json({ error: 'Invalid credientails' });
 }

  const user = { id: users.length + 1, name, password };
  users.push(user);
  res.json({ message:{name ,password} });
});

app.get('/user', (req, res) => 
{
  res.json({ users });
});


app.use((err, req, res, next) => 
{
  console.error('Error:', err.message);
  res.status(500).send('Server Error');
});

app.listen(8000, () => {
  console.log('Server running on port 8000');
});
