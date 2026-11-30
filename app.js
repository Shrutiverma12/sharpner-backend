import express from 'express';

const app = express();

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
});
