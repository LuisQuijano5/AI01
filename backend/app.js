const express = require('express');
const cors = require('cors'); // Import the cors package
const { runLogic } = require('./logic');

const app = express();
const port = 3000;

app.use(express.json());
app.use(cors()); // Use the cors middleware

app.get('/run-logic', (req, res) => {
    const result = runLogic();
    res.json({ result: result });
});

app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});