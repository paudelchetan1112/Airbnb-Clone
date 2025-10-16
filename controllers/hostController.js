const Home = require("../Models/home");

exports.getAddHome = (req, res) => {
  console.log('GET /host/add-home -> rendering add form'); // debugging line
  res.render("host/edit-home", {
    pageTitle: "Add Home",
    currentPage:"add-home",
    editing: false,   // <-- must exist
    home: {}          // <-- helpful to avoid undefined in template
  });
};


exports.postAddHome = (req, res) => {
  const { ownerName, email, phone, homeTitle, address, price, guests, rooms, description, available, imageUrl, rating } = req.body;

  const home = new Home(ownerName, email, phone, homeTitle, address, price, guests, rooms, description, available, imageUrl, rating);
  home.save();

  res.redirect("/host/host-home-list");
};

exports.getEditHome = (req, res) => {
  console.log("came to edit homecd")
  const homeId = req.params.homeId;


  Home.findById(homeId, home => {
    if (!home) return res.redirect("/host/host-home-list");

    res.render("host/edit-home", {
      home,
      pageTitle: "Edit Home",
       editing: true,
       currentPage:"edit-home"
    });
  });
};
exports.postEditHome = (req, res) => {

  const { homeId, ownerName, email, phone, homeTitle, address, price, guests, rooms, description, available, imageUrl, rating } = req.body;

  const home = new Home(ownerName, email, phone, homeTitle, address, price, guests, rooms, description, available, imageUrl, rating);
  home.homeId = homeId; // set old id for updating

  // Redirect after file is written
  home.save(() => {
res.render("host/home-edited", {
    pageTitle: "Add Home",
    currentPage:"home-edited",
});
  });
}
exports.getHostHomes = (req, res) => {
  Home.fetchAll(homes => {
    res.render("host/host-home-list", {
      registeredHomes: homes,
      pageTitle: "Host Homes List", 
      currentPage:"host-homes"
    });
  });
};

exports.getHostHomeDetails=(req,res,next)=>{
  const homeId = req.params.homeId;

  console.log("homeId from params:", homeId);
  Home.findById(homeId, home => {
    if (!home) {
      console.log("Home not found");
      res.redirect("/host/homes");
    } 
    else{
      res.render("host/host-home-details", {
        home: home,
        pageTitle: "Host Home Detail",
        currentPage: "host-homes",
      });
    }
  })

};
