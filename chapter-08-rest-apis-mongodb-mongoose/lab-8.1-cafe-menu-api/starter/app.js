// Alex's Cafe Menu API: CSIS 3380 Module 8 lab
// Name: ____________________   Student ID: ____________
const express = require('express');
const menu = require('./menu');

const app = express();

// TODO 1: add the middleware that reads JSON request bodies into req.body

// ------------------------------------------------------------ the plan
// GET    /              welcome message (JSON)
// GET    /menu          READ all items (optional ?category=coffee)
// GET    /menu/special  READ one random item: today's special
// GET    /menu/:id      READ one item
// POST   /menu          CREATE an item
// PUT    /menu/:id      UPDATE (edit) an item
// DELETE /menu/:id      DELETE an item

// TODO 2: GET /

// TODO 3: GET /menu (with the ?category= filter)

// TODO 4: GET /menu/special   (think about where this route has to go!)

// TODO 5: GET /menu/:id

// TODO 6: POST /menu

// TODO 7: PUT /menu/:id

// TODO 8: DELETE /menu/:id

// TODO 9: the 404 middleware and the error handler

app.listen(3000, () => console.log("Cafe Menu API listening on http://localhost:3000"));
