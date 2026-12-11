/*
CHALLENGE: Build a basic Express app using vanilla JavaScript
1. Import Express and create an app instance.
2. Listen on port 8000.
3. When the server starts, log: "Listening on port 8000"
   
You won't need to create any endpoints or routes yet
*/

import express from 'express';

const PORT = 8000;

const app = express();

app.listen(PORT, () => {
    console.log(`Listening on POST ${PORT}`);
});
