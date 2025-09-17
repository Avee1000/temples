const routes = require('express').Router();
const temple = require('./temple');
const db = require('../models');
const Temple = db.temples;

routes.use('/temples', temple);
// routes.use('/', require('../swagger'));
routes.use(
  '/',
 async (req, res) => {
   const temples = await Temple.find({});
     res.setHeader('Content-Type', 'application/json');
     res.status(200).json(temples);
  }
);

module.exports = routes;
