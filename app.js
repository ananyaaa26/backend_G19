const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Welcome to ec2 environment')
})

app.listen(port, () => {
  console.log(`backend is running on port ${port}`)
})
