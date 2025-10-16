const fs = require("fs");
const path = require("path");
const rootDir = require("../utils/pathUtil");
const favouriteDataPath = path.join(rootDir, "data", "favourite.json");

// ensure file exists
if (!fs.existsSync(favouriteDataPath)) fs.writeFileSync(favouriteDataPath, "[]");

module.exports = class Favourite {

  static addToFavourite(homeId, callback) {
    Favourite.getFavourites((favourites) => {
      if (!homeId) return callback("Invalid home ID");

      if (favourites.includes(homeId)) {
        return callback("Home already favourite");
      }

      favourites.push(homeId);
      fs.writeFile(favouriteDataPath, JSON.stringify(favourites), (err) => {
        callback(err ? "Error writing file" : null);
      });
    });
  }

  static getFavourites(callback) {
    fs.readFile(favouriteDataPath, (err, data) => {
      if (err) return callback([]);
      try {
        callback(JSON.parse(data));
      } catch {
        callback([]);
      }
    });
  }

};
