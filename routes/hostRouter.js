
const express=require('express');
const hostRouter=express.Router();

const homeController = require('../controllers/host-controller');

hostRouter.get('/add-home',homeController.getAddHome)

hostRouter.post('/add-home',homeController.postAddHome)

hostRouter.get('/host-home-list',homeController.getHostHomes)


module.exports=hostRouter