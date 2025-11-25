
const express = require('express');

const homesController=require('../controllers/store-controller')

const storeRouter= express.Router();

storeRouter.get("/",homesController.getIndex)
storeRouter.get("/bookings",homesController.getBookings)
storeRouter.get("/favourite-list",homesController.getFavouriteList)
storeRouter.get("/homes",homesController.getHomes)

storeRouter.get("/homes/:homeId",homesController.getHomeDetails)
module.exports=storeRouter;

