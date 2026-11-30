import express from 'express';

const app = express();
<<<<<<< HEAD
let PORT = 3200;

//Authentication middleware
app.use((req, res, next) => {
  console.log('Authentication middleware called');
  next();
});

app.use('/lib2', (req, res, next) => {
  console.log('Book recommendation');
  next();
});

app.use('/lib3', (req, res, next) => {
  console.log('Special access to research paper from professors and seniors');
  next();
});

app.get('/lib2', (req, res) => {
  res.send('<h1>Library 2 entered</h1>');
});

app.get('/lib3', (req, res) => {
  res.send('<h1>Library 3 entered</h1>');
});

// Middleware
const welcomeMiddleware = (req, res, next) => {
  req.user = 'Guest';
  next();
};

// Welcome route
app.get('/welcome', welcomeMiddleware, (req, res) => {
  res.send(`<h1>Welcome, ${req.user}!</h1>`);
});

app.listen(PORT, () => {
  console.log('Server is running');
=======

app.use((req, res, next) => {
  console.log('Output from middleware1');
  next();
});

app.use((req, res, next) => {
  console.log('Output from middleware2');
  next();
});

app.use(express.json());

app.get('/', (req, res) => {
  res.send('<h1>Hello to node.js</h1>');
});

app.get('/api/users', (req, res) => {
  res.send([
    { id: 1, name: 'Shruti' },
    { id: 2, name: 'Rahul' },
  ]);
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
>>>>>>> 23339665256209de1291414f36a928fd05422c18
});
