const express = require('express');
const bodyParser = require('body-parser');
const hostController = require('../controllers/hostController');

const hostRouter = express.Router();
hostRouter.use(bodyParser.urlencoded({ extended: false }));

hostRouter.get("/add-home", hostController.getAddHome);
hostRouter.post("/add-home", hostController.postAddHome);

hostRouter.get("/edit-home/:homeId", hostController.getEditHome);
hostRouter.post("/edit-home", hostController.postEditHome);
hostRouter.get("/homes", hostController.getHostHomes);
hostRouter.get("/homes/:homeId", hostController.getHostHomeDetails);


module.exports = hostRouter;
