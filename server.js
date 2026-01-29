const express = require('express');
const app = express();
const port = 3000;

app.get('/profiles', (req, res) => {
    res.status(200).json({
        data: {
            name: "john",
            age: 20
        }
    });
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
