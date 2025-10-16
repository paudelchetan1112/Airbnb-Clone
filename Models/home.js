const fs = require('fs');
const path = require('path');
const rootDir = require('../utils/pathUtil');

const homeDataPath = path.join(rootDir, 'data', 'home.json');

module.exports = class Home {
  constructor(ownerName, email, phone, homeTitle, address, price, guests, rooms, description, available, imageUrl, rating) {
    this.ownerName = ownerName;
    this.email = email;
    this.phone = phone;
    this.homeTitle = homeTitle;
    this.address = address;
    this.price = price;
    this.guests = guests;
    this.rooms = rooms;
    this.description = description;
    this.available = available;
    this.imageUrl = imageUrl;
    this.rating = rating;
    this.createdAt = new Date();
  }

save(callback) {
  Home.fetchAll((homes) => {
    if (this.homeId) {
      // Update existing home
      homes = homes.map(h => h.homeId === this.homeId ? this : h);
    } else {
      // Add new home
      this.homeId = Math.random().toString();
      homes.push(this);
    }

    fs.writeFile(homeDataPath, JSON.stringify(homes), err => {
      if (err) console.log("Error writing file:", err);
      else console.log("Home saved successfully");

      if (callback) callback(); // call callback after saving
    });
  });
}




  static fetchAll(callback) {
    fs.readFile(homeDataPath, (err, data) => {
      callback(!err ? JSON.parse(data) : []);
    });
  }

  static findById(homeId, callback) {
    this.fetchAll(homes => {
      const home = homes.find(h => h.homeId === homeId);
      callback(home);
    });
  }
};
