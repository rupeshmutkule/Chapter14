const Home = require('../models/home');


exports.getHomes = (req, res, next) => {
   const registeredHomes = Home.fetchAll(
      (registeredHomes) => res.render('store/home-list',
         {
            registeredHomes: registeredHomes,
            pagetitle: 'Home Page',
            currentPage: 'home'
         }));

   //res.sendFile(path.join(rootdir,'views','home.html'));
}
exports.getIndex = (req, res, next) => {
   const registeredHomes = Home.fetchAll(
      (registeredHomes) => res.render('store/index',
         {
            registeredHomes: registeredHomes,
            pagetitle: 'Index Page',
            currentPage: 'index'
         }));

   //res.sendFile(path.join(rootdir,'views','home.html'));
}
exports.getBookings = (req, res, next) => {
   res.render('store/bookings',
      {
         pagetitle: 'My Bookings',
         currentPage: 'bookings'
      })


}
exports.getFavouriteList = (req, res, next) => {
   const registeredHomes = Home.fetchAll(
      (registeredHomes) => res.render('store/favourite-list',
         {
            registeredHomes: registeredHomes,
            pagetitle: 'Favourite Page',
            currentPage: 'favourite'
         }))
}


exports.getHomeDetails = (req, res, next) => {
   const homeId = req.params.homeId;
   console.log("home id is : ", homeId);
   Home.findById(homeId, home=>{
      console.log("home Details is found : ", home);
   }
   )
   
   res.render('store/home-detail',{
            pagetitle: 'Home Detail',
            currentPage: 'home'
         })
}

