const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World! Welcome to EC2 Enviroment')
})

app.listen(port, () => {
  console.log(`Backend runing on port ${port},http://localhost:${port}`)
})
