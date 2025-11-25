const registeredHomes = [];
const path = require('path');
const fs = require('fs');
const rootdir = require('../utils/pathUtil');

const homeDataPath = path.join(rootdir, 'data', 'homes.json');

module.exports =class Home{
    constructor(houseName,location,price,ratings,photoUrl){
        this.houseName=houseName; 
        this.location=location;
        this.price=price;
        this.ratings=ratings;
        this.photoUrl=photoUrl;
    }
    save(){
      this.id=Math.random().toString();
      Home.fetchAll((registeredHomes)=>{
        registeredHomes.push(this);
      const homeDataPath = path.join(rootdir, 'data', 'homes.json');
      fs.writeFile(homeDataPath, JSON.stringify(registeredHomes), error => {
          console.log('File writing concluded', error);
        
    })
      })
    }
    static fetchAll(callback){
      fs.readFile(homeDataPath,(err,data)=>{
        if(!err){
         callback (JSON.parse(data));
        }else{
          callback ([]);
        }
        
      })
  
    }

    static findById(homeId,callback){
      this.fetchAll((homes)=>{
       const homeFound= homes.find(home=>home.id===homeId);
        callback(homeFound);
      
      })
      }
  }