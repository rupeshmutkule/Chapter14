exports.getAddHome = (req, res, next) => {
   res.render('host/homeadd', { pagetitle: 'Add Home', currentPage: 'homeadd' });
};
const Home = require('../models/home');




exports.postAddHome = (req, res, next) => {
   console.log('House name is : ', req.body);
   const { houseName, location, price, ratings, photoUrl } = req.body
   const home = new Home(houseName, location, price, ratings, photoUrl);
   home.save();
   res.render('host/home-added', { pagetitle: 'Home Added', currentPage: 'home-added' });
}

exports.getHostHomes= (req, res, next) => {
   const registeredHomes = Home.fetchAll(
      (registeredHomes) => res.render('host/host-home-list', 
          { registeredHomes: registeredHomes, 
            pagetitle: 'Host Home List', 
            currentPage: 'host-home-list' }));

   //res.sendFile(path.join(rootdir,'views','home.html'));
}





