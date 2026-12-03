// Shared Lycan Stables Breeding Herd (auto-climbs unlimited generations via sire & dam!)
const herd = [
  // Stallions (M)
  { name: "Diego",    gender: "M", breed: "Kladruber",       img: "20261201_090801.jpg", sire: "",       dam: "" },
  { name: "Shadow",   gender: "M", breed: "Friesian",       img: "20261202_200952.jpg",           sire: "",       dam: "" },
  { name: "Spot",     gender: "M", breed: "Appaloosa",      img: "20261201_090807.jpg",           sire: "",       dam: "" },
  { name: "Pizza",    gender: "M", breed: "Lipizzaner",  img: "20261201_090753.jpg",           sire: "",       dam: "" },
  { name: "Boo",      gender: "M", breed: "Nokota",       img: "20261202_200834.jpg",           sire: "Diego",  dam: "Silver" },
  { name: "Oreo",     gender: "M", breed: "Murgese",        img: "20261202_213857.jpg",           sire: "Diego",  dam: "Banshee" },
  { name: "Sterling", gender: "M", breed: "Appaloosa",      img: "20261202_213753.jpg",           sire: "Spot",   dam: "Shimmer" },

  // Mares (F)
  { name: "Silver",   gender: "F", breed: "Nokota",       img: "20261203_092249.jpg",           sire: "",       dam: "" },
  { name: "Musket",   gender: "F", breed: "Nokota",       img: "20261202_200920.jpg",           sire: "",       dam: "" },
  { name: "Banshee",  gender: "F", breed: "Murgese",        img: "20261201_090732.jpg",           sire: "",       dam: "" },
  { name: "Cherry",   gender: "F", breed: "Ardennes",  img: "20261201_090745.jpg",           sire: "",       dam: "" },
  { name: "Shimmer",  gender: "F", breed: "Breton",      img: "20261202_200744.jpg",           sire: "",       dam: "" },
  { name: "Nutmeg",   gender: "F", breed: "Suffolk Punch",  img: "20261203_092206.jpg",           sire: "",       dam: "" },
  { name: "Luna",     gender: "F", breed: "Friesian",       img: "20261202_200914.jpg",           sire: "",       dam: "" },
  { name: "Biscoff",  gender: "F", breed: "Kentucky Saddler",  img: "20261202_200815.jpg",           sire: "",       dam: "" },
  { name: "Casper",   gender: "F", breed: "Nokota",       img: "20261202_200842.jpg",           sire: "Ghost",  dam: "Musket" },
  { name: "Nugget",   gender: "F", breed: "Lipizzaner",     img: "20261202_213833.jpg",           sire: "Pizza",  dam: "Cherry" },
  { name: "Shade",    gender: "F", breed: "Friesian",       img: "20261202_213720.jpg",           sire: "Shadow", dam: "Luna" },

  // Youngsters (change gender to "M" or "F" once known!)
  { name: "Phantom",  gender: "TBD", breed: "Nokota",     img: "Untitled design.png",           sire: "Boo",    dam: "Casper" },
  { name: "Ember",    gender: "TBD", breed: "TBD", img: "Untitled design.png",         sire: "Shadow", dam: "Nutmeg" },

  // Sold / Reference-Only Ancestors (hidden from dropdown, kept so future generations still trace them!)
  { name: "Ghost",    gender: "M", breed: "Ardennes",       img: "Untitled design.png",           sire: "",       dam: "", active: false }
];
