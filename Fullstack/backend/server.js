import express from 'express'
const app = express();

const port = process.env.PORT || 4000;

app.get('/', (req, res) => {
  res.send('server is reddy')
})

// get a list of 5 jokes
app.get('/api/jokes', (req, res) => {
  const jokes = [
    {
      id:1,
      title:'A joke',
      content:'This is a joke'
    },
    {
      id:2,
      title:'B joke',
      content:'This is b joke'
    },
    {
      id:3,
      title:'C joke',
      content:'This is c joke'
    },
    {
      id:4,
      title:'D joke',
      content:'This is d joke'
    },
    {
      id:5,
      title:'E joke',
      content:'This is e joke'
    }
  ];
  res.send(jokes)
})

app.listen(port, () => {
  console.log(`app is running on server${port}`)
})