const express = require('express')
const app = express()
const port = process.env.PORT || 3000
const cors = require('cors')
require('dotenv').config()
//middle ware 
app.use(express.json())
app.use(cors())


app.get('/', (req, res) => {
    res.send('Surver UP ')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
