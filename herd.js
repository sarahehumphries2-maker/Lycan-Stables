// Shared Lycan Stables Breeding Herd (auto-climbs unlimited generations via sire & dam!)
const herd = [
  // Stallions (M)
  { id: "001",
    name: "Diego",    
    gender: "M", 
    breed: "Kladruber",       
    img: "Diego.png",
    gallery: ["Diego.png"], 
    sire: "", 
    dam: "",
    brand: "{LS}",
    personality: "Attached",
    height: "16.2 hh",
    stage: "Adult", 
    bonding: "4",
    handling: "Elite",
    acceleration: "1+4/5/7",
    speed: "1+4/5/7",
    availability: "❌",
    coat: "Rare Wild Caught",
    },
  { id: "002",
    name: "Shadow", 
    gender: "M", 
    breed: "Friesian", 
    img: "Shadow.png",
    gallery: ["Shadow.png", "Shadow(stats).png", "Shadow(2).png", "Shadow(3).png"],
    sire: "", 
    dam: "",
    personality: "Attached",
    origin: "Wild Caught",
    brand: "{LS}",
    height: "17.2 hh",
    stage: "Adult", 
    bonding: "4",
    handling: "Elite",
    acceleration: "1+3/4/6",
    speed: "1+3/4/6",
    availability: "✅",
    coat: "Stable Coat"
  },
  { id: "003",
    name: "Spot", 
    gender: "M", 
    breed: "Appaloosa", 
    img: "Spot.png",
    gallery: ["Spot.png", "Spot(stats).png"], 
    sire: "", 
    dam: "",
    personality: "Green",
    origin: "Wild Caught",
    brand: "{LS}",
    height: "15 hh",
    stage: "Adult",
    bonding: "4",
    handling: "Elite",
    acceleration: "1+5/6/7",
    speed: "1+5/6/7",
    customPrice: "Sold for $1905",
    availability: "💸",
    coat: "Stable Coat"
  },
  { id:"004",
    name: "Pizza", 
    gender: "M", 
    breed: "Lipizzaner",  
    img: "Pizza.png", 
    gallery: ["Pizza.png", "Pizza(stats).png"],          
    sire: "",       
    dam: "", 
    personality: "Green",
    origin: "Wild Caught",
    brand: "{LS}",
    height: "15 hh",
    stage: "Adult",
    bonding: "4",
    handling: "Elite",
    acceleration: "2+3/5/7",
    speed: "1+5/6/7",
    availability: "✅",
    coat: "Stable Coat"
  },
  { id: "005",
    name: "Boo",      
    gender: "M", 
    breed: "Nokota",       
    img: "Boo.png",
    gallery: ["Boo.png", "Boo(stats).png", "Boo (Spin).png"],           
    sire: "001",  
    dam: "013", 
    personality: "Eager",
    origin: "Bred",
    brand: "{LS}",
    height: "15 hh",
    stage: "Adult",
    bonding: "4",
    handling: "Elite",
    acceleration: "1+4/5/6",
    speed: "1+4/5/6",
    availability: "❌",
    coat: "Unique Bred Coat"
  },
  { id: "006",
    name: "Oreo",     
    gender: "M", 
    breed: "Murgese",        
    img: "Oreo.png",
    gallery: ["Oreo.png"],           
    sire: "001",  
    dam: "016", 
    stage: "Adult",
    personality: "Attached",
    height: "15.1 hh",
    brand: "{LS}",
    origin: "Bred",
    bonding: "2",
    acceleration: "2+2/7/7",
    speed: "3+1/7/7",
    availability: "❌",
    coat: "Unique Bred Coat"
  },
  {  id: "007",
     name: "Sterling",
     gender: "M", 
     breed: "Appaloosa",      
     img: "Sterling.png",
     gallery: ["Sterling.png"],           
     sire: "003",   
     dam: "018",
     stage: "Adult",
     personality: "Green",
     height: "15 hh",
     brand: "{LS}",
     origin: "Bred",
     handling: "Heavy",
     bonding: "3", 
     acceleration: "1+0/6/7",
     speed: "1+0/6/7",
     availability: "❌",
     coat: "Stable Coat"
    },
    { id: "008",
     name: "Maverick",
     gender: "M", 
     breed: "Mustang",      
     img: "Maverick(1).png",
     gallery: ["Maverick(1).png", "Maverick(2).png", "Maverick(3).png"],           
     sire: "",   
     dam: "",
     stage: "Adult",
     personality: "Reserved",
     height: "14 hh",
     brand: "{LS}",
     origin: "Wild Caught",
     bonding: "2", 
     acceleration: "1+0/7/7",
     speed: "2+0/7/7",
     availability: "❌",
     coat: "Stable Coat"
    },
    { id:"009",
     name: "Rusty",
     gender: "M", 
     breed: "Tennessee Walker",      
     img: "Rusty(1).png",
     gallery: ["Rusty(1).png", "Rusty(2).png"],           
     sire: "",   
     dam: "",
     stage: "Adult",
     personality: "Reserved",
     height: "15 hh",
     brand: "{LS}",
     origin: "Wild Caught",
     bonding: "1", 
     handling: "Heavy",
     acceleration: "1+0/5/7",
     speed: "1+0/5/7",
     availability: "❌",
     coat: "Stable Coat"
    },
    { id: "010",
      name: "Speckles",
     gender: "M", 
     breed: "Knabstrupper",      
     img: "Speckles.png", 
     gallery: ["Speckles.png"],          
     sire: "",   
     dam: "",
     stage: "Adult",
     personality: "Cow Horse",
     height: "16 hh",
     brand: "{LS}",
     origin: "Wild Caught",
     bonding: "3", 
     handling: "Heavy",
     acceleration: "2+0/7/7",
     speed: "1+0/6/7",
     availability: "❌",
     coat: "Rare Wild Caught"
    },
    { id: "011",
      name: "Yeti",
     gender: "M", 
     breed: "Andalusian",      
     img: "Yeti.png",
     gallery: ["Yeti.png"],           
     sire: "",   
     dam: "",
     stage: "Adult",
     personality: "Green",
     height: "15 hh",
     brand: "{LS}",
     origin: "Wild Caught",
     handling: "Heavy",
     bonding: "3", 
     acceleration: "1+0/6/7",
     speed: "2+0/5/7",
     availability: "❌",
     coat: "Stable Coat"
    },
    { id: "012",
      name: "Zebra",
     gender: "M", 
     breed: "Mustang",      
     img: "Zebra.png",
     gallery: ["Zebra,png"],           
     sire: "",   
     dam: "",
     stage: "Adult",
     personality: "Showman",
     height: "14 hh",
     handling: "Heavy",
     brand: "{LS}",
     origin: "Wild Caught",
     bonding: "2", 
     acceleration: "1+0/7/7",
     speed: "2+0/7/7",
     availability: "❌",
     coat: "Stable Coat"
    },

  // Mares (F)
  { id: "013",
    name: "Silver",   
    gender: "F", 
    breed: "Nokota",       
    img: "Silver(2).png",
    gallery: ["Silver(2).png", "Silver(stats).png", "Silver(1).png", "Silver(3).png"],           
    sire: "",       
    dam: "",
    personality: "Eager",
    height: "14.2 hh",
    brand: "{LS}",
    origin: "Wild Caught",
    bonding: "4",
    acceleration: "1+4/5/6",
    speed: "1+4/5/6",
    handling: "Elite",
    availability: "✅",
    coat: "Stable Coat"
  },
  { id: "014",
    name: "Calancie",
    gender: "F",
    brand: "N/A",
    breed: "Knabstrupper",
    img: "Calancie.png",
    gallery: ["Calancie.png"],
    sire: "",
    dam: "",
    origin: "Friend's Horse (Borrowed(Wild Caught))",
    active: false,
    personality: "Reserved",
    bonding: "0",
    acceleration: "1+0/6/7",
    speed: "2+0/7/7",
    handling: "Heavy",
    height: "16 hh",
    stage: "Adult",
    availability: "❌",
    coat: "Rare Wild Caught"
  },
  { id: "015",
    name: "Musket",   
    gender: "F", 
    breed: "Nokota",  
    brand: "{LS}",     
    img: "Musket.png", 
    gallery: ["Musket.png", "Musket(stats).png"],          
    sire: "",       
    dam: "", 
    origin: "Wild Caught",
    personality: "Showman",
    height: "14.2 hh",
    stage: "Adult",
    bonding: "4",
    handling: "Elite",
    speed: "1+4/5/6",
    acceleration: "1+4/5/6",
    availability: "✅",
    coat: "Stable Coat"
   },
  { id: "016",
    name: "Banshee",  
    brand: "{LS}",
    gender: "F", 
    breed: "Murgese",        
    img: "Banshee.png",
    gallery: ["Banshee.png", "Banshee(stats).png"],           
    sire: "",       
    dam: "", 
    origin: "Wild Caught",
    personality: "Attached",
    height: "15 hh",
    stage: "Adult",
    bonding: "4",
    handling: "Elite",
    speed: "3+4/7/7",
    acceleration: "2+5/7/7",
    availability: "❌",
    coat: "Rare Wild Caught"
  },
  { id: "017",
    name: "Cherry",   
    gender: "F", 
    breed: "Ardennes", 
    brand: "{LS}", 
    img: "Cherry.png",
    gallery: ["Cherry.png", "Cherry(stats).png"],           
    sire: "",       
    dam: "",
    origin: "Wild Caught",
    personality: "Eager",
    height: "16 hh",
    stage: "Adult",
    bonding: "4",
    handling: "Elite",
    speed: "1+2/3/5",
    acceleration: "1+2/3/5",
    availability: "✅",
    coat: "Rare Wild Caught"
  },
  { id: "018",
    name: "Shimmer",  
    gender: "F", 
    breed: "Breton",
    brand: "{LS}",      
    img: "Shimmer.png", 
    gallery: ["Shimmer.png", "Shimmer(stats).png"],          
    sire: "",       
    dam: "",
    origin: "Wild Caught",
    personality: "Attached",
    height: "16 hh",
    stage: "Adult",
    bonding: "4",
    handling: "Elite",
    speed: "1+2/3/5",
    acceleration: "1+2/3/5",
    availability: "✅",
    coat: "Stable Coat"
  },
  { id:"019",
    name: "Nutmeg",   
    gender: "F", 
    breed: "Suffolk Punch",
    brand: "{LS}",  
    img: "Nutmeg.png",  
    gallery: ["Nutmeg.png"],         
    sire: "",       
    dam: "",
    origin: "Wild Caught",
    personality: "Warden",
    height: "15.3 hh",
    stage: "Adult",
    bonding: "0",
    handling: "Heavy",
    speed: "1+0/4/6",
    acceleration: "1+0/4/6",
    availability: "❌",
    coat: "Rare Wild Caught"
  },
  { id: "020",
    name: "Luna",    
    gender: "F", 
    breed: "Friesian", 
    brand: "{LS}",      
    img: "Luna.png", 
    gallery: ["Luna.png", "Luna(stats).png"],          
    sire: "",       
    dam: "",
    origin: "Wild Caught",
    personality: "Green",
    height: "17.2 hh",
    stage: "Adult",
    bonding: "4",
    handling: "Elite",
    speed: "1+3/4/6",
    acceleration: "1+3/4/6",
    customPrice: "Sold for $1200",
    availability: "💸",
    coat: "Stable Coat"
  },
  { id: "021",
    name: "Biscoff",  
    gender: "F", 
    breed: "Kentucky Saddler",  
    img: "Biscoff.png", 
    brand: "{LS}",
    gallery: ["Biscoff.png", "Biscoff(stats).png"],          
    sire: "",       
    dam: "",
    origin: "Wild Caught",
    personality: "Warden",
    height: "15.3 hh",
    stage: "Adult",
    bonding: "4",
    handling: "Elite",
    speed: "1+4/5/7",
    acceleration: "1+3/4/6",
    customPrice: "Sold for $1540",
    availability: "💸",
    coat: "Stable Coat" 
  },
  { id: "022",
    name: "Casper",   
    gender: "F", 
    breed: "Nokota", 
    brand: "{LS}",      
    img: "Casper.png", 
    gallery: ["Casper.png", "Casper(stats).png"],          
    sire: "031",  
    dam: "015",
    origin: "Bred",
    personality: "Cow Horse",
    height: "14.3 hh",
    stage: "Adult",
    bonding: "4",
    handling: "Elite",
    speed: "1+4/5/6",
    acceleration: "1+4/5/6",
    availability: "❌",
    coat: "Unique Bred Coat" 
  },
  { id: "023",
    name: "Nugget",   
    gender: "F", 
    breed: "Lipizzaner",
    brand: "{LS}",     
    img: "Nugget(1).png",
    gallery: ["Nugget(1).png", "Nugget(2).png"],           
    sire: "004",  
    dam: "017",
    origin: "Bred",
    personality: "Eager",
    height: "15.2 hh",
    stage: "Adult",
    bonding: "1",
    handling: "Heavy",
    speed: "1+0/6/7",
    acceleration: "2+0/5/7",
    availability: "❌",
    coat: "Unique Bred Coat"
  },
  { id: "024",
    name: "Shade",    
    gender: "F", 
    breed: "Friesian", 
    brand: "{LS}",      
    img: "Shade(1).png",  
    gallery: ["Shade(1).png"],         
    sire: "002", 
    dam: "020",
    origin: "Bred",
    personality: "Attached",
    height: "17.2 hh",
    stage: "Adult",
    bonding: "3",
    handling: "Heavy",
    speed: "1+0/4/6",
    acceleration: "1+1/4/6",
    availability: "❌",
    coat: "Unique Bred Coat"    
  },
  { id: "025",
    name: "Dusty",
     gender: "F", 
     breed: "Mule",      
     img: "Dusty.png",
     gallery: ["Dusty.png", "Dusty(stats).png"],           
     sire: "",   
     dam: "",
     stage: "Adult",
     personality: "Warden",
     height: "12 hh",
     brand: "{LS}",
     origin: "Wild Caught",
     active: false,
     bonding: "4", 
     handling: "Elite",
     acceleration: "1+1/2/5",
     speed: "1+1/2/5",
     availability: "✅",
     coat: "Stable Coat"
  },

  // Youngsters (change gender to "M" or "F" once known!)
  { id: "026",
    name: "Phantom",  
    gender: "M", 
    breed: "Nokota", 
    brand: "{LS}",    
    img: "Phantom(Fav).png",
    gallery: ["Phantom(Fav).png", "Phantom(1).png", "Phantom(2).png"],           
    sire: "005",    
    dam: "022",
    origin: "Cow Horse",
    personality: "Attached",
    height: "15 hh",
    stage: "Adult",
    bonding: "2",
    handling: "Heavy",
    speed: "1+0/5/6",
    acceleration: "1+1/5/6",
    availability: "❌", 
    coat: "Unique Bred Coat"
  },
  { id: "027",
    name: "Onyx",    
    gender: "M", 
    breed: "Friesian",
    brand: "{LS}", 
    img: "Onyx(1).png",
    gallery: ["Onyx(1),png"],         
    sire: "002", 
    dam: "019",
    origin: "Bred",
    personality: "Cow Horse",
    height: "16 hh",
    stage: "Adult",
    bonding: "2",
    handling: "Heavy",
    speed: "1+0/4/6",
    acceleration: "1+0/4/6",
    availability: "❌",
    coat: "Stable Coat"
  },
  { id: "028",
    name: "Venus",
    gender: "F",
    breed: "Knabstrupper",
    brand: "{LS}",
    origin: "Bred",
    sire: "010",
    dam: "014",
    personality: "Cow Horse",
    height: "16 hh",
    stage: "Adult",
    bonding: "0",
    handling: "Heavy",
    speed: "2+0/7/7",
    acceleration: "1+0/7/7",
    availability: "❌",
    img: "Venus.png",
    gallery: ["Venus.png"],
    coat: "Stable Coat ((Appaloosa) Tint Changed)"
  },
  { id: "029",
    name: "Diablo",
    gender: "M",
    breed: "Mustang",
    brand: "{LS}",
    origin: "Bred",
    sire: "012",
    dam: "016",
    personality: "Showman",
    height: "14.3 hh",
    bonding: "2",
    handling: "Standard",
    speed: "2+0/7/7",
    acceleration: "1+2/7/7",
    availability: "❌",
    img: "Diablo.png",
    gallery: ["Diablo.png", "Diablo(2).png"],
    stage: "Adult",
    coat: "Unique Bred Coat"
  },
  { id: "030",
    name: "Crumble",
    gender: "M",
    breed: "Knabstrupper",
    brand: "{LS}",
    origin: "Bred",
    sire: "010",
    dam: "021",
    personality: "Cow Horse",
    height: "16 hh",
    stage:"Adult",
    bonding: "1",
    handling: "Heavy",
    speed: "2+0/7/7",
    acceleration: "1+0/6/7",
    availability: "❌",
    img: "Crumble.png",
    gallery: ["Crumble.png", "Crumble(stats).png"],
    coat: "Unique Bred Coat"
  },

  // Sold / Reference-Only Ancestors (hidden from dropdown, kept so future generations still trace them!)
  { id: "031",
    name: "Ghost",    
    gender: "M", 
    breed: "Ardennes",       
    img: "Untitled design.png",           
    sire: "",       
    dam: "", 
    active: false,
    brand: "{LS}",
    origin: "Wild Caught",
    personality: "Cow Horse",
    height: "16 hh",
    bonding: "4",
    handling: "Elite",
    speed: "1+2/3/5",
    acceleration: "1+2/3/5",
    customPrice: "Sold to Stable for $770",
    availability: "💸",
    coat: "Rare Wild Caught (Fleabitten)"
  },
  { id: "032",
    name: "Cookie",
    breed: "Friesian",
    brand: "{LS}",
    gender: "F",
    origin: "Wild Caught",
    sire: "",
    dam: "",
    personality: "Vigilant",
    height: "17.2 hh",
    stage: "Adult",
    // active: false, // Uncomment ONLY to hide from Breeding dropdown (e.g., Mules or borrowed horses/horses no longer being bred)
    bonding: "1",
    handling: "Heavy",
    speed: "1+3/4/6",
    acceleration: "1+3/4/6",
    availability: "❌",
    img: "Cookie(2).png",
    gallery: ["Cookie(2).png", "Cookie(stats).png", "Cookie.png"],
    coat: "Rare Wild Caught" 
  },
  { id: "033",
    name: "Misty",
    breed: "Friesian",
    brand: "{LS}",
    gender: "F",
    origin: "Wild Caught",
    sire: "",
    dam: "",
    personality: "Warden",
    height: "17.2 hh",
    stage: "Adult",
    // active: false, // Uncomment ONLY to hide from Breeding dropdown (e.g., Mules or borrowed horses/horses no longer being bred)
    bonding: "0",
    handling: "Heavy",
    speed: "1+0/4/6",
    acceleration: "1+0/4/6",
    availability: "❌",
    img: "Misty.png",
    gallery: ["Misty.png", "Misty(1).png", "Misty(2).png", "Misty(3).png", "Misty(4).png"],
    coat: "Rare Wild Caught" 
  },
  { id: "034",
    name: "Sylvia Pine",
    breed: "Irish Draught",
    brand: "{LS}",
    gender: "F",
    origin: "Wild Caught",
    sire: "",
    dam: "",
    personality: "Warden",
    height: "18 hh",
    stage: "Adult",
    // active: false, // Uncomment ONLY to hide from Breeding dropdown (e.g., Mules or borrowed horses/horses no longer being bred)
    bonding: "0",
    handling: "Heavy",
    speed: "1+0/5/6",
    acceleration: "1+0/5/6",
    availability: "❌",
    img: "SylviaPine.png",
    gallery: ["SylviaPine.png"],
    coat: "" 
  },
  { id: "035",
    name: "Maple",
    breed: "Friesian",
    brand: "{LS}",
    gender: "F",
    origin: "Wild Caught",
    sire: "",
    dam: "",
    personality: "Vigilant",
    height: "17.2 hh",
    stage: "Adult",
    // active: false, // Uncomment ONLY to hide from Breeding dropdown (e.g., Mules or borrowed horses/horses no longer being bred)
    bonding: "4",
    handling: "Heavy",
    speed: "1+0/4/6",
    acceleration: "1+0/4/6",
    availability: "❌", 
    img: "Maple(1).png",
    gallery: ["Maple(1).png", "Maple(2).png"],
    coat: "Rare Wild Caught" 
  },
  { id: "036",
    name: "Kodiak",
    breed: "Irish Draught",
    brand: "{LS}",
    gender: "M",
    origin: "Bred",
    sire: "027",
    dam: "034",
    personality: "Cow Horse",
    height: "18 hh",
    stage: "Adult",
    // active: false, // Uncomment ONLY to hide from Breeding dropdown (e.g., Mules or borrowed horses/horses no longer being bred)
    bonding: "4",
    handling: "Elite",
    speed: "1+4/5/6",
    acceleration: "1+4/5/6",
    availability: "❌",
    img: "Kodiak(4).png",
    gallery: ["Kodiak(4).png", "Kodiack(4).png", "Kodiak(1).png", 
      "Kodiack(2).png", "Kodiak(2).png", "Kodiack(3).png", 
      "Kodiack(4).png", "Kodiak(3).png", "Kodiack(5).png"],
    coat: "Unique Bred Coat" 
  },
  { id: "037",
    name: "Coco",
    breed: "Friesian",
    brand: "{LS}",
    gender: "M",
    origin: "Wild Caught",
    sire: "",
    dam: "",
    personality: "",
    height: "17.2 hh",
    stage: "Adult",
    // active: false, // Uncomment ONLY to hide from Breeding dropdown (e.g., Mules or borrowed horses/horses no longer being bred)
    bonding: "4",
    handling: "Elite",
    speed: "1+3/4/6",
    acceleration: "1+3/4/6",
    availability: "❌",
    img: "Coco(1).png",
    gallery: ["Coco(1).png", "Coco(stats).png", "Coco(2).png", "Coco(3).png", "Coco(4).png"],
    coat: "Stable Coat" 
  },
  { id: "038",
    name: "Domino",
    breed: "Lipizzaner",
    brand: "{LS}",
    gender: "M",
    origin: "Wild Caught",
    sire: "",
    dam: "",
    personality: "Reserved",
    height: "15 hh",
    stage: "Adult",
    // active: false, // Uncomment ONLY to hide from Breeding dropdown (e.g., Mules or borrowed horses/horses no longer being bred)
    bonding: "4",
    handling: "Elite",
    speed: "1+5/6/7",
    acceleration: "2+3/5/7",
    availability: "❌",
    img: "Domino(5).png",
    gallery: ["Domino(5).png", "Domino(1).png", "Domino(4).png"],
    coat: "Rare Wild Caught" 
  },
  { id: "039",
    name: "Pebble",
    breed: "Lipizzaner",
    brand: "{LS}",
    gender: "M",
    origin: "Bred",
    sire: "038",
    dam: "023",
    personality: "Reserved",
    height: "15",
    stage: "Adult",
    // active: false, // Uncomment ONLY to hide from Breeding dropdown (e.g., Mules or borrowed horses/horses no longer being bred)
    bonding: "0",
    handling: "Heavy",
    speed: "1+0/6/7",
    acceleration: "2+0/5/7",
    availability: "❌",
    img: "Pebble.png",
    gallery: ["Pebble.png"],
    coat: "Unique Bred Coat"
  },
  { id: "040",
    name: "Dipper",
    breed: "Mustang",
    brand: "{LS}",
    gender: "M",
    origin: "Wild Caught",
    sire: "",
    dam: "",
    personality: "Showman",
    height: "14 hh",
    stage: "Adult",
    // active: false, // Uncomment ONLY to hide from Breeding dropdown (e.g., Mules or borrowed horses/horses no longer being bred)
    bonding: "4",
    handling: "Elite",
    speed: "2+5/7/7",
    acceleration: "1+6/7/7",
    availability: "❌",
    img: "Dipper(5).png",
    gallery: ["Dipper(5).png", "Dipper(2).png", "Dipper(3).png", "Dipper(4).png"],
    coat: "Stable Coat" 
  },
  { id: "041",
    name: "Brookie",
    breed: "Friesian",
    brand: "{LS}",
    gender: "F",
    origin: "Bred",
    sire: "037",
    dam: "024",
    personality: "Attached",
    height: "17.2 hh",
    stage: "Adult",
    // active: false, // Uncomment ONLY to hide from Breeding dropdown (e.g., Mules or borrowed horses/horses no longer being bred)
    bonding: "4",
    handling: "Elite",
    speed: "1+3/4/6",
    acceleration: "1+3/4/6",
    availability: "❌",
    img: "Brookie(2).png",
    gallery: ["Brookie(2).png", "Brookie(stats).png", "Brookie(1).png"],
    coat: "Unique Bred Coat", 
  },
  { id: "042",
    name: "Storm",
    breed: "Hungarian Halfbred",
    brand: "{LS}",
    gender: "M",
    origin: "Wild Caught",
    sire: "",
    dam: "",
    personality: "Eager",
    height: "17 hh",
    stage: "Adult",
    // active: false, // Uncomment ONLY to hide from Breeding dropdown (e.g., Mules or borrowed horses/horses no longer being bred)
    bonding: "3",
    handling: "Heavy",
    speed: "3+0/5/7",
    acceleration: "1+0/5/7",
    availability: "❌",
    img: "Storm(2).png",
    gallery: ["Storm(2).png", "Storm(1).png", "Storm(3).png"], 
    coat: "Stable Coat"
  },
  { id: "043",
    name: "Echo",
    breed: "Nokota",
    brand: "{LS}",
    gender: "",
    origin: "Bred",
    sire: "005",
    dam: "022",
    personality: "",
    height: "",
    stage: "Adult",
    // active: false, // Uncomment ONLY to hide from Breeding dropdown (e.g., Mules or borrowed horses/horses no longer being bred)
    bonding: "4",
    handling: "Race",
    speed: "1+4/5/6",
    acceleration: "1+4/5/6",
    availability: "❌",
    img: "Echo(5).png", 
    gallery: ["Echo(5).png", "Echo(2).png", "Echo(3).png", 
      "Echo(1).png", "Echo(4).png", "Echo(6).png"],
    coat: "Unique Bred Coat"
  },
  { id: "044",
    name: "Patches",
    breed: "Azteca",
    brand: "{LS}",
    gender: "M",
    origin: "Wild Caught",
    sire: "",
    dam: "",
    personality: "Green",
    height: "15 hh",
    stage: "Adult",
    // active: false, // Uncomment ONLY to hide from Breeding dropdown (e.g., Mules or borrowed horses/horses no longer being bred)
    bonding: "0",
    handling: "Standard",
    speed: "3+0/7/8",
    acceleration: "2+0/7/8",
    availability: "❌", 
    img: "Patches(2).png", 
    gallery: ["Patches(2).png", "Patches(1).png", "Patches(3).png", 
      "Patches(4).png"],
    coat: "Stable Coat"
  },
  { id: "045",
    name: "Strawberry",
    breed: "Ardennes",
    brand: "{LS}",
    gender: "M",
    origin: "Bred",
    sire: "003",
    dam: "017",
    personality: "Eager",
    height: "15.1 hh",
    stage: "Adult",
    // active: false, // Uncomment ONLY to hide from Breeding dropdown (e.g., Mules or borrowed horses/horses no longer being bred)
    bonding: "3",
    handling: "Race",
    speed: "1+2/4/5",
    acceleration: "1+2/3/5",
    availability: "❌",
    img: "Strawberry(3).png", 
    gallery: ["Strawberry(3).png", "Strawberry(1).png", 
      "Strawberry(2).png", "Strawberry(4).png", "Strawberry(5).png", "Strawberry(6).png"],
    coat: "Unique Bred Coat"
  },
  { id: "046",
    name: "Ember",
    breed: "Clydesdale",
    brand: "{LS}",
    gender: "F",
    origin: "Custom Stable Bought",
    sire: "",
    dam: "",
    personality: "Reserved",
    height: "18 hh",
    stage: "Adult",
    // active: false, // Uncomment ONLY to hide from Breeding dropdown (e.g., Mules or borrowed horses/horses no longer being bred)
    bonding: "3",
    handling: "Heavy",
    speed: "2+0/5/6",
    acceleration: "1+0/4/5",
    availability: "❌",
    img: "Ember(6).png", 
    gallery: ["Ember(6).png", "Ember(2).png", "Ember(3).png", 
      "Ember(4).png", "Ember(7).png", "Ember(8).png", 
      "Ember(9).png", "Ember(10).png"],
    coat: "Custom Made Coat"
  },
  { id: "047",
    name: "Nyx",
    breed: "",
    brand: "{LS}",
    gender: "F",
    origin: "Bred",
    sire: "029",
    dam: "046",
    personality: "",
    height: "",
    stage: "Foal",
    // active: false, // Uncomment ONLY to hide from Breeding dropdown (e.g., Mules or borrowed horses/horses no longer being bred)
    bonding: "",
    handling: "",
    speed: "",
    acceleration: "",
    availability: "❌",
    img: "", 
    gallery: ["", ""],
    coat: "Unique Bred Coat"
  },
  { id: "048",
    name: "Kipper",
    breed: "Lipizzaner",
    brand: "{LS}",
    gender: "F",
    origin: "Wild Caught",
    sire: "",
    dam: "",
    personality: "",
    height: "15 hh",
    stage: "Foal",
    // active: false, // Uncomment ONLY to hide from Breeding dropdown (e.g., Mules or borrowed horses/horses no longer being bred)
    bonding: "0",
    handling: "Heavy",
    speed: "",
    acceleration: "",
    availability: "❌", 
    img: "Kipper(2).png", 
    gallery: ["Kipper(2).png", "Kipper(stats).png", "Kipper(1).png", 
      "Kipper(3).png", "Kipper(4).png"],
    coat: "Rare Wild Caught"
  },
  {
    id: "049",
    name: "Bramble",
    breed: "",
    brand: "{LS}",
    gender: "M",
    origin: "Bred",
    sire: "045",
    dam: "016",
    personality: "",
    height: "15hh",
    stage: "Foal",
    bonding: "0",
    handling: "Heavy",
    speed: "",
    acceleration: "",
    availability: "❌",
    img: "",
    gallery: [],
    coat: "Unique Bred Coat"
  },
   { id: "050",
    name: "Nyx",
    breed: "American Quarter Horse",
    brand: "{LS}",
    gender: "F",
    origin: "Wild Caught",
    sire: "",
    dam: "",
    personality: "",
    height: "",
    stage: "Adult",
    // active: false, // Uncomment ONLY to hide from Breeding dropdown (e.g., Mules or borrowed horses/horses no longer being bred)
    bonding: "0",
    handling: "",
    speed: "",
    acceleration: "",
    availability: "❌", 
    img: "", 
    gallery: ["", ""],
    coat: "Stable Coat"
  },
   { id: "051",
    name: "Cedar",
    breed: "American Quarter Horse",
    brand: "{LS}",
    gender: "F",
    origin: "Wild Caught",
    sire: "",
    dam: "",
    personality: "",
    height: "",
    stage: "Adult",
    // active: false, // Uncomment ONLY to hide from Breeding dropdown (e.g., Mules or borrowed horses/horses no longer being bred)
    bonding: "0",
    handling: "",
    speed: "",
    acceleration: "",
    availability: "❌",
    img: "", 
    gallery: ["", ""],
    coat: "Rare Wild Caught"
  },
  { id: "052",
    name: "Ghost",
    breed: "Akhal-Teke",
    brand: "{LS}",
    gender: "M",
    origin: "Wild Caught",
    sire: "",
    dam: "",
    personality: "",
    height: "",
    stage: "Adult",
    // active: false, // Uncomment ONLY to hide from Breeding dropdown (e.g., Mules or borrowed horses/horses no longer being bred)
    bonding: "0",
    handling: "",
    speed: "",
    acceleration: "",
    availability: "❌", 
    img: "", 
    gallery: ["", ""],
    coat: "Rare Wild Caught"
  },  
  { id: "053",
    name: "Goin' for Gilded",
    breed: "Missouri Fox Trotter",
    brand: "{ToD}",
    gender: "F",
    origin: "Bred",
    sire: "",
    dam: "",
    personality: "Attached",
    height: "17.2 hh",
    stage: "Adult",
    // active: false, // Uncomment ONLY to hide from Breeding dropdown (e.g., Mules or borrowed horses/horses no longer being bred)
    bonding: "4",
    handling: "Elite",
    speed: "3+4/7/7",
    acceleration: "1+6/7/7",
    availability: "❌",
    img: "", 
    gallery: ["", ""],
    coat: "Unique Bred Coat" 
  },
  { id: "054",
    name: "Ares",
    breed: "Kladruber x Missouri Fox Trotter",
    brand: "{LS}",
    gender: "M",
    origin: "Bred",
    sire: "001",
    dam: "053",
    personality: "Attached",
    height: "",
    stage: "Foal",
    // active: false, // Uncomment ONLY to hide from Breeding dropdown (e.g., Mules or borrowed horses/horses no longer being bred)
    bonding: "",
    handling: "",
    speed: "",
    acceleration: "",
    availability: "❌",
    img: "", 
    gallery: ["", ""],
    coat: "Unique Bred Coat"
  },
  { id: "055",
    name: "Mahogany",
    breed: "American Quarter Horse",
    brand: "{LS}",
    gender: "F",
    origin: "Bred", 
    sire: "056",
    dam: "050",
    personality: "",
    height: "",
    stage: "Foal",
    // active: false, // Uncomment ONLY to hide from Breeding dropdown (e.g., Mules or borrowed horses/horses no longer being bred)
    bonding: "",
    handling: "",
    speed: "",
    acceleration: "",
    availability: "❌", 
    img: "", 
    gallery: ["", ""],
    coat: "Unique Bred Coat"
  },
  { id: "056",
    name: "Spruce",
    breed: "American Quarter Horse",
    brand: "{LS}",
    gender: "M",
    origin: "Wild Caught",
    sire: "",
    dam: "",
    personality: "",
    height: "",
    stage: "Adult",
    // active: false, // Uncomment ONLY to hide from Breeding dropdown (e.g., Mules or borrowed horses/horses no longer being bred)
    bonding: "",
    handling: "",
    speed: "",
    acceleration: "",
    availability: "❌", 
    img: "", 
    gallery: ["", ""],
    coat: "Rare Wild Caught"
  },
  { id: "057",
    name: "Redwood",
    breed: "American Quarter Horse",
    brand: "{LS}",
    gender: "F",
    origin: "Bred",
    sire: "056",
    dam: "051",
    personality: "",
    height: "",
    stage: "Foal",
    // active: false, // Uncomment ONLY to hide from Breeding dropdown (e.g., Mules or borrowed horses/horses no longer being bred)
    bonding: "",
    handling: "",
    speed: "",
    acceleration: "",
    availability: "❌", 
    img: "", 
    gallery: ["", ""],
    coat: "Unique Bred Coat"
  },
  { id: "058",
    name: "Eclipse",
    breed: "",
    brand: "{LS}",
    gender: "",
    origin: "Bred",
    sire: "036",
    dam: "028",
    personality: "",
    height: "",
    stage: "Foal",
    // active: false, // Uncomment ONLY to hide from Breeding dropdown (e.g., Mules or borrowed horses/horses no longer being bred)
    bonding: "",
    handling: "",
    speed: "",
    acceleration: "",
    availability: "❌", 
    img: "", 
    gallery: ["", ""],
    coat: "Unique Bred Coat" 
  },
  { id: "059",
    name: "Cinder",
    breed: "Mustang",
    brand: "{LS}",
    gender: "F",
    origin: "Bred",
    sire: "008",
    dam: "046",
    personality: "Reserved",
    height: "17.3 hh",
    stage: "Foal",
    // active: false, // Uncomment ONLY to hide from Breeding dropdown (e.g., Mules or borrowed horses/horses no longer being bred)
    bonding: "",
    handling: "",
    speed: "",
    acceleration: "",
    availability: "❌", 
    img: "", 
    gallery: ["", ""],
    coat: "Unique Bred Coat"
  },
  { id: "060",
    name: "-SA- Vesuvius",
    breed: "Thoroughbred",
    brand: "{GM}",
    gender: "M",
    origin: "Bred",
    sire: "",
    dam: "",
    personality: "Eager",
    height: "18 hh",
    stage: "Adult",
    bonding: "4",
    handling: "Elite",
    speed: "/7/8",
    acceleration: "/7/8",
    availability: "❌",
    img: "",
    gallery: [],
    coat: "Unique Bred Coat"
  },
  { id: "061",
    name: "Mocha",
    breed: "Murgese",
    brand: "{LS}",
    gender: "F",
    origin: "Wild Caught",
    sire: "",
    dam: "",
    personality: "Eager",
    height: "15 hh",
    stage: "Adult",
    bonding: "0",
    handling: "Standard",
    speed: "/7/7",
    acceleration: "/7/7",
    availability: "❌",
    img: "",
    gallery: [],
    coat: "Rare Wild Caught"
  },

  // Planned / Upcoming Nursery Foals (fill in breed, gender & stats once born!)
  { id: "062",
    name: "Pompeii",
    breed: "",
    brand: "{LS}",
    gender: "",
    origin: "Bred",
    sire: "060", // Vesuvius
    dam: "046",  // Ember
    personality: "",
    height: "",
    stage: "Foal",
    bonding: "0",
    handling: "Heavy",
    speed: "",
    acceleration: "",
    availability: "❌",
    img: "",
    gallery: [],
    coat: "Unique Bred Coat"
  },
  { id: "063",
    name: "Ignis",
    breed: "",
    brand: "{LS}",
    gender: "",
    origin: "Bred",
    sire: "060", // Vesuvius
    dam: "022",  // Casper
    personality: "",
    height: "",
    stage: "Foal",
    bonding: "0",
    handling: "Heavy",
    speed: "",
    acceleration: "",
    availability: "❌",
    img: "",
    gallery: [],
    coat: "Unique Bred Coat"
  },
  { id: "064",
    name: "Glimmer",
    breed: "",
    brand: "{LS}",
    gender: "",
    origin: "Bred",
    sire: "060", // Vesuvius
    dam: "053",  // {ToD} Goin' for Gilded
    personality: "",
    height: "",
    stage: "Foal",
    bonding: "0",
    handling: "Heavy",
    speed: "",
    acceleration: "",
    availability: "❌",
    img: "",
    gallery: [],
    coat: "Unique Bred Coat"
  },
  { id: "065",
    name: "Fleck",
    breed: "",
    brand: "{LS}",
    gender: "",
    origin: "Bred",
    sire: "060", // Vesuvius
    dam: "048",  // Kipper
    personality: "",
    height: "",
    stage: "Foal",
    bonding: "0",
    handling: "Heavy",
    speed: "",
    acceleration: "",
    availability: "❌",
    img: "",
    gallery: [],
    coat: "Unique Bred Coat"
  },
  { id: "066",
    name: "Zephyr",
    breed: "",
    brand: "{LS}",
    gender: "",
    origin: "Bred",
    sire: "042", // Storm
    dam: "061",  // Mocha
    personality: "",
    height: "",
    stage: "Foal",
    bonding: "0",
    handling: "Heavy",
    speed: "",
    acceleration: "",
    availability: "❌",
    img: "",
    gallery: [],
    coat: "Unique Bred Coat"
  },
  { id: "067",
    name: "Timber",
    breed: "",
    brand: "{LS}",
    gender: "",
    origin: "Bred",
    sire: "042", // Storm
    dam: "034",  // Sylvia Pine
    personality: "",
    height: "",
    stage: "Foal",
    bonding: "0",
    handling: "Heavy",
    speed: "",
    acceleration: "",
    availability: "❌",
    img: "",
    gallery: [],
    coat: "Unique Bred Coat"
  },
  { id: "068",
    name: "Flurry",
    breed: "",
    brand: "{LS}",
    gender: "",
    origin: "Bred",
    sire: "011", // Yeti
    dam: "032",  // Cookie
    personality: "",
    height: "",
    stage: "Foal",
    bonding: "0",
    handling: "Heavy",
    speed: "",
    acceleration: "",
    availability: "❌",
    img: "",
    gallery: [],
    coat: "Unique Bred Coat"
  },
  { id: "069",
    name: "Copper",
    breed: "",
    brand: "{LS}",
    gender: "",
    origin: "Bred",
    sire: "009", // Rusty
    dam: "033",  // Misty
    personality: "",
    height: "",
    stage: "Foal",
    bonding: "0",
    handling: "Heavy",
    speed: "",
    acceleration: "",
    availability: "❌",
    img: "",
    gallery: [],
    coat: "Unique Bred Coat"
  },
  { id: "070",
    name: "Amber",
    breed: "",
    brand: "{LS}",
    gender: "",
    origin: "Bred",
    sire: "036", // Kodiak
    dam: "023",  // Nugget
    personality: "",
    height: "",
    stage: "Foal",
    bonding: "0",
    handling: "Heavy",
    speed: "",
    acceleration: "",
    availability: "❌",
    img: "",
    gallery: [],
    coat: "Unique Bred Coat"
  },
  { id: "071",
    name: "Mirage",
    breed: "",
    brand: "{LS}",
    gender: "",
    origin: "Bred",
    sire: "044", // Patches
    dam: "052",  // Ghost
    personality: "",
    height: "",
    stage: "Foal",
    bonding: "0",
    handling: "Heavy",
    speed: "",
    acceleration: "",
    availability: "❌",
    img: "",
    gallery: [],
    coat: "Unique Bred Coat"
  },
  { id: "072",
    name: "Ripple",
    breed: "",
    brand: "{LS}",
    gender: "",
    origin: "Bred",
    sire: "006", // Oreo
    dam: "041",  // Brookie
    personality: "",
    height: "",
    stage: "Foal",
    bonding: "0",
    handling: "Heavy",
    speed: "",
    acceleration: "",
    availability: "❌",
    img: "",
    gallery: [],
    coat: "Unique Bred Coat"
  }
];




/* =========================================================
   COPY-PASTE TEMPLATE FOR NEW HORSES (IGNORED BY WEBSITE)
   Copy everything between { and }, and paste inside herd = [
   =========================================================
  { id: "",
    name: "",
    breed: "",
    brand: "{LS}",
    gender: "M" or "F",
    origin: "Bred" or "Wild Caught",
    sire: "",
    dam: "",
    personality: "",
    height: "",
    stage: "Adult" or "Foal",
    // active: false, // Uncomment ONLY to hide from Breeding dropdown (e.g., Mules or borrowed horses/horses no longer being bred)
    bonding: "",
    handling: "",
    speed: "",
    acceleration: "",
    availability: "❌", "✅" "⏳" "💸",
    img: "", 
    gallery: ["", ""],
    coat: "Stable Coat" or "Unique Bred Coat" or "Rare Wild Caught"
  },
========================================================= */


// =========================================================
// LYCAN STABLES AUTOMATIC PRICE CALCULATOR
// Fill in your exact numbers below—everything else updates automatically!
// =========================================================

const BREED_BASE_PRICES = {
  "Akhal-Teke": 5000,
  "American Paint Horse": 1500,
  "American Quarter Horse": 4000,
  "American Saddlebred": 3800,
  "American Standardbred": 1500,
  "Andalusian": 1200,
  "Appaloosa": 1300,
  "Arabian": 4000,
  "Ardennes": 800,
  "Azteca": 5000,
  "Belgian": 800,
  "Breton": 800,
  "Campolina": 5000,
  "Clydesdale": 2500,
  "Criollo": 3500,
  "Donkey": 300,
  "Dutch Warmblood": 4000,
  "Friesian": 950,
  "Hanoverian": 3500,
  "Holsteiner": 3800,
  "Hungarian Halfbred": 1500,
  "Irish Cob": 1100,
  "Irish Draught": 1200,
  "Kentucky Saddler": 1000,
  "Kladruber": 1200,
  "Knabstrupper": 3400,
  "Lipizzaner": 1600,
  "Marwari": 4400,
  "Missouri Fox Trotter": 4000,
  "Morgan": 800,
  "Mule": 150,
  "Murgese": 5000,
  "Mustang": 3000,
  "Nokota": 1100,
  "Norfolk Roadster": 1300,
  "Norwegian Fjord": 2000,
  "Paso Fino": 5000,
  "Percheron": 2500,
  "Pintabian": 4200,
  "Shetland Pony": 1500,
  "Shire": 800,
  "Spotted Donkey": 300,
  "Suffolk Punch": 800,
  "Tennessee Walker": 1100,
  "Thoroughbred": 4000,
  "Turkoman": 4000,
  "Welsh Section D": 1100
};

const PRICING_CONFIG = {
  // Origin add-ons (matches horse.origin)
  origin: {
    "Wild Caught": 150,
    "Custom Stable Bought": 200,
    "Bred": 250
  },

  // Extra coat rarity bump (optional—leave at 0 if origin already covers it)
  coatRarity: {
    rare: 100,
    custom: 150,
    unique: 200
  },

  // Wild-Caught bonding add-on by level (1 to 4)
  wildBonding: {
    1: 50,
    2: 80,
    3: 115,
    4: 150
  },

  // Homebred / Custom bonding add-on by level (1 to 4)
  bredBonding: {
    1: 20,
    2: 40,
    3: 60,
    4: 75
  },

  // Handling tier add-on (matches horse.handling or horse.handing)
  handling: {
    "Heavy": 0,
    "Standard": 30,
    "Race": 60,
    "Elite": 90
  },

  // Speed & Acceleration yellow bar pricing (+25 per bar, +115 per 5-bar bundle)
  perYellowBar: 30,
  fiveBarBundlePrice: 140
};

function countYellowBars(statStr) {
  if (!statStr) return 0;
  // Extracts the "+X" trained/inherited yellow bars from strings like "1+3/4/5"
  const match = String(statStr).match(/^\d+\+(\d+)\//);
  return match ? parseInt(match[1], 10) : 0;
}

function calculateHorsePrice(horse) {
  // If you ever manually set customPrice: "$999" on a special horse, it respects that override
  if (horse.customPrice) return horse.customPrice;

  let total = 0;

  // 1. Breed Base Price (supports crossbreeds like "Friesian x Nokota" by averaging or taking first)
  const breedText = String(horse.breed || '').trim();
  if (BREED_BASE_PRICES[breedText] !== undefined) {
    total += BREED_BASE_PRICES[breedText];
  } else if (breedText.includes('x') || breedText.includes('×')) {
    const parts = breedText.split(/\s*[x×]\s*/i);
    const p1 = BREED_BASE_PRICES[parts[0]?.trim()] || 0;
    const p2 = BREED_BASE_PRICES[parts[1]?.trim()] || 0;
    total += Math.round((p1 + p2) / 2);
  }

  // 2. Origin Add-On
  const originText = String(horse.origin || '').toLowerCase();
  if (originText.includes('wild')) {
    total += PRICING_CONFIG.origin["Wild Caught"];
  } else if (originText.includes('custom')) {
    total += PRICING_CONFIG.origin["Custom Stable Bought"];
  } else if (originText.includes('bred') || originText.includes('homebred')) {
    total += PRICING_CONFIG.origin["Bred"];
  }

  // 3. Optional Coat Rarity Bump
  const coatText = String(horse.coat || '').toLowerCase();
  if (coatText.includes('unique')) {
    total += PRICING_CONFIG.coatRarity.unique;
  } else if (coatText.includes('custom')) {
    total += PRICING_CONFIG.coatRarity.custom;
  } else if (coatText.includes('rare')) {
    total += PRICING_CONFIG.coatRarity.rare;
  }
  

  // 4. Bonding Level Add-On
  const bondLevel = parseInt(String(horse.bonding || '0'), 10) || 0;
  if (bondLevel > 0) {
    const isWild = originText.includes('wild');
    const table = isWild ? PRICING_CONFIG.wildBonding : PRICING_CONFIG.bredBonding;
    total += table[Math.min(bondLevel, 4)] || 0;
  }

  // 5. Handling Tier Add-On
  const handlingText = String(horse.handling || horse.handing || '').trim();
  if (PRICING_CONFIG.handling[handlingText] !== undefined) {
    total += PRICING_CONFIG.handling[handlingText];
  }

  // 6. Yellow Stat Bars (Speed + Acceleration combined)
  const totalYellow = countYellowBars(horse.speed) + countYellowBars(horse.acceleration);
  const bundles = Math.floor(totalYellow / 5);
  const remainder = totalYellow % 5;
  total += (bundles * PRICING_CONFIG.fiveBarBundlePrice) + (remainder * PRICING_CONFIG.perYellowBar);

  return `$${total}`;
}
// Automatically applies calculated prices to every horse in herd.js on page load!
if (typeof herd !== 'undefined' && Array.isArray(herd)) {
  herd.forEach(horse => {
    horse.price = calculateHorsePrice(horse);
  });
}

// ==========================================
// ACCESSIBLE EXPANDABLE PEDIGREE & OFFSPRING
// ==========================================

let currentPedigreeHorseId = null;
let currentMaxGen = 2;

document.addEventListener("DOMContentLoaded", () => {
  // 1. Inject matching Dark + Orange Bracket CSS automatically
  if (!document.getElementById("pedigree-system-styles")) {
    const styleTag = document.createElement("style");
    styleTag.id = "pedigree-system-styles";
    styleTag.textContent = `
      /* Fix washed-out button inside your existing Ember/Horse modal */
      .view-pedigree-btn {
        margin-top: 1rem;
        padding: 0.6rem 1.2rem;
        background: #232323;
        color: #ff7b29;
        border: 1px solid #ff7b29;
        border-radius: 6px;
        font-weight: 700;
        font-size: 0.85rem;
        letter-spacing: 0.5px;
        text-transform: uppercase;
        cursor: pointer;
        transition: all 0.15s ease;
      }
      .view-pedigree-btn:hover,
      .view-pedigree-btn:focus-visible {
        background: #ff7b29;
        color: #111111;
      }

      /* Fullscreen Popup Overlay */
      .pedigree-modal {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.85);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 99999;
        padding: 1rem;
      }
      .pedigree-modal[hidden] {
        display: none !important;
      }
      .pedigree-modal-content {
        background: #141414;
        color: #f4f4f4;
        border: 2px solid #ff7b29;
        border-radius: 12px;
        max-width: 95vw;
        max-height: 90vh;
        width: 1050px;
        padding: 1.5rem;
        overflow-y: auto;
        box-shadow: 0 15px 40px rgba(0, 0, 0, 0.85);
      }
      .pedigree-modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-bottom: 1px solid #2e2e2e;
        padding-bottom: 0.75rem;
      }
      .pedigree-modal-header h2 {
        margin: 0;
        color: #ff7b29;
        font-size: 1.35rem;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }
      .pedigree-close-btn {
        background: #222;
        border: 1px solid #444;
        color: #fff;
        font-size: 1.4rem;
        width: 34px;
        height: 34px;
        border-radius: 6px;
        cursor: pointer;
        line-height: 1;
      }
      .pedigree-close-btn:hover {
        border-color: #ff7b29;
        color: #ff7b29;
      }
      .pedigree-hint {
        font-size: 0.85rem;
        color: #aaaaaa;
        margin: 0.6rem 0 1.2rem;
      }

      /* Side-by-Side Bracket Layout */
      .pedigree-container {
        display: flex;
        overflow-x: auto;
        padding: 0.5rem 0 1rem;
      }
      .pedigree-branch {
        display: flex;
        align-items: center;
        gap: 1.5rem;
      }
      .pedigree-parents {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 0.9rem;
        border-left: 2px solid #3a3a3a;
        padding-left: 1.5rem;
        position: relative;
      }

      /* Individual Horse Cards matching your dark theme */
      .pedigree-card,
      .pedigree-node-box {
        display: flex;
        flex-direction: column;
        text-align: left;
        background: #1e1e1e;
        color: #ffffff;
        border: 1px solid #383838;
        border-left: 4px solid #5c9ce6; /* Blue accent for Sire line */
        border-radius: 6px;
        padding: 0.65rem 0.9rem;
        min-width: 205px;
        flex-shrink: 0;
        transition: transform 0.15s ease, border-color 0.15s ease, background 0.15s ease;
      }
      .pedigree-card {
        cursor: pointer;
      }
      .pedigree-card.dam-side,
      .pedigree-node-box.dam-side {
        border-left-color: #e06c9f; /* Pink/Rose accent for Dam line */
      }
      .pedigree-card.root-subject {
        border-left-color: #ff7b29; /* Orange accent for main horse */
        background: #24201d;
      }
      .pedigree-card:hover,
      .pedigree-card:focus-visible {
        background: #2a2a2a;
        border-color: #ff7b29;
        transform: translateY(-2px);
        outline: none;
      }

      /* Role Labels (SIRE, DAM, SIRE'S SIRE, etc.) */
      .pedigree-role-label {
        font-size: 0.68rem;
        font-weight: 800;
        letter-spacing: 0.8px;
        text-transform: uppercase;
        color: #ff7b29;
        margin-bottom: 0.25rem;
      }
      .pedigree-card strong {
        font-size: 0.95rem;
        color: #ffffff;
      }
      .pedigree-card span {
        font-size: 0.78rem;
        color: #b0b0b0;
        margin-top: 0.2rem;
      }
      .pedigree-node-box.unknown {
        background: #181818;
        border-style: dashed;
        border-color: #333;
        color: #777;
      }
      .pedigree-node-box.unknown strong {
        color: #888;
        font-size: 0.9rem;
      }

      /* Expand / Collapse Buttons */
      .pedigree-controls {
        display: flex;
        flex-wrap: wrap;
        gap: 0.75rem;
        margin-top: 1rem;
      }
      .pedigree-expand-btn {
        background: #ff7b29;
        color: #111111;
        border: none;
        border-radius: 6px;
        padding: 0.55rem 1.1rem;
        font-size: 0.85rem;
        font-weight: 700;
        cursor: pointer;
      }
      .pedigree-expand-btn:hover {
        background: #ff944d;
      }
      .pedigree-reset-btn {
        background: #222;
        color: #ccc;
        border: 1px solid #444;
        border-radius: 6px;
        padding: 0.55rem 1rem;
        font-size: 0.85rem;
        cursor: pointer;
      }
      .pedigree-reset-btn:hover {
        border-color: #ff7b29;
        color: #fff;
      }

      /* Offspring Pills */
      .pedigree-offspring {
        margin-top: 1.25rem;
        padding-top: 1rem;
        border-top: 1px solid #2e2e2e;
      }
      .pedigree-offspring h3 {
        font-size: 0.9rem;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        color: #ff7b29;
        margin: 0 0 0.6rem;
      }
      .offspring-list {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
      }
      .offspring-pill {
        background: #1e1e1e;
        color: #fff;
        border: 1px solid #3c3c3c;
        border-radius: 20px;
        padding: 0.4rem 0.9rem;
        font-size: 0.82rem;
        cursor: pointer;
      }
      .offspring-pill:hover {
        border-color: #ff7b29;
        background: #292421;
      }
      .offspring-pill span {
        color: #aaa;
      }
    `;
    document.head.appendChild(styleTag);
  }

  // 2. Inject Modal HTML
  if (!document.getElementById("pedigree-modal")) {
    const modalHTML = `
      <div id="pedigree-modal" class="pedigree-modal" role="dialog" aria-modal="true" aria-labelledby="pedigree-modal-title" hidden>
        <div class="pedigree-modal-content">
          <div class="pedigree-modal-header">
            <h2 id="pedigree-modal-title">Horse Lineage</h2>
            <button type="button" class="pedigree-close-btn" onclick="closePedigreeModal()" aria-label="Close pedigree">&times;</button>
          </div>
          <p class="pedigree-hint">Top branches = Sire line (blue) • Bottom branches = Dam line (pink). Click any horse to focus on their bloodline.</p>
          <div id="pedigree-tree-container" class="pedigree-container" role="tree"></div>
          <div id="pedigree-controls" class="pedigree-controls"></div>
          <div id="pedigree-offspring-container" class="pedigree-offspring"></div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML("beforeend", modalHTML);
  }
});

function formatHorseTitle(horse) {
  return `${horse.brand ? horse.brand + ' ' : ''}${horse.name}`;
}

function openHorsePedigree(horseId, maxGen = 2) {
  currentPedigreeHorseId = horseId;
  currentMaxGen = maxGen;

  const modal = document.getElementById("pedigree-modal");
  const container = document.getElementById("pedigree-tree-container");
  const controls = document.getElementById("pedigree-controls");
  const offspringContainer = document.getElementById("pedigree-offspring-container");
  const title = document.getElementById("pedigree-modal-title");

  const rootHorse = herd.find(h => String(h.id) === String(horseId));
  if (!rootHorse) return;

  title.textContent = `${formatHorseTitle(rootHorse)} — Pedigree (${maxGen} Gen)`;

  const treeState = { hasDeeperAncestors: false };
  container.innerHTML = buildPedigreeTree(horseId, 1, maxGen, treeState, "HORSE", "root");

  let controlsHTML = "";
  if (treeState.hasDeeperAncestors) {
    controlsHTML += `
      <button type="button" class="pedigree-expand-btn" onclick="expandPedigreeDepth()">
        + Expand Pedigree (Show Generation ${maxGen + 1})
      </button>
    `;
  }
  if (maxGen > 2) {
    controlsHTML += `
      <button type="button" class="pedigree-reset-btn" onclick="openHorsePedigree('${horseId}', 2)">
        Collapse to 2 Generations
      </button>
    `;
  }
  controls.innerHTML = controlsHTML;

  const offspring = herd.filter(
    h => String(h.sire) === String(horseId) || String(h.dam) === String(horseId)
  );

  if (offspring.length > 0) {
    offspringContainer.innerHTML = `
      <h3>Offspring (${offspring.length})</h3>
      <div class="offspring-list">
        ${offspring.map(foal => `
          <button type="button" class="offspring-pill" onclick="openHorsePedigree('${foal.id}', 2)">
            ${formatHorseTitle(foal)} <span>(${foal.gender || ''} • ${foal.breed || ''})</span>
          </button>
        `).join("")}
      </div>
    `;
  } else {
    offspringContainer.innerHTML = "";
  }

  modal.hidden = false;
  modal.querySelector(".pedigree-close-btn").focus();
}

function expandPedigreeDepth() {
  if (currentPedigreeHorseId) {
openHorsePedigree(currentPedigreeHorseId, currentMaxGen + 1);
}
}
function closePedigreeModal() {
const modal = document.getElementById("pedigree-modal");
if (modal) modal.hidden = true;
}
document.addEventListener("keydown", (e) => {
if (e.key === "Escape") closePedigreeModal();
});
window.addEventListener("click", (e) => {
const modal = document.getElementById("pedigree-modal");
if (e.target === modal) closePedigreeModal();
});
function buildPedigreeTree(horseId, currentGen = 1, maxGen = 2, treeState = { hasDeeperAncestors: false }, roleLabel = "HORSE", lineType = "root") {
  const sideClass = lineType === "dam" ? "dam-side" : lineType === "root" ? "root-subject" : "sire-side";

  if (!horseId) {
    return '<div class="pedigree-node-box unknown ' + sideClass + '" role="treeitem">' +
             '<span class="pedigree-role-label">' + roleLabel + '</span>' +
             '<strong>Unknown</strong>' +
           '</div>';
  }

  const horse = herd.find(h => String(h.id) === String(horseId));

  if (!horse) {
    return '<div class="pedigree-node-box ' + sideClass + '" role="treeitem">' +
             '<span class="pedigree-role-label">' + roleLabel + '</span>' +
             '<strong>' + horseId + '</strong>' +
             '<span>Outside Bloodline</span>' +
           '</div>';
  }

  if (currentGen === maxGen && (horse.sire || horse.dam)) {
    treeState.hasDeeperAncestors = true;
  }

  const nextSireLabel = currentGen === 1 ? "SIRE" : currentGen === 2 ? roleLabel + "'S SIRE" : "GEN " + (currentGen + 1) + " • SIRE";
  const nextDamLabel  = currentGen === 1 ? "DAM"  : currentGen === 2 ? roleLabel + "'S DAM"  : "GEN " + (currentGen + 1) + " • DAM";

  const sireHTML = currentGen < maxGen ? buildPedigreeTree(horse.sire, currentGen + 1, maxGen, treeState, nextSireLabel, "sire") : "";
  const damHTML  = currentGen < maxGen ? buildPedigreeTree(horse.dam,  currentGen + 1, maxGen, treeState, nextDamLabel,  "dam")  : "";

  const breedOrigin = (horse.breed || '') + (horse.origin ? ' • ' + horse.origin : '');
  const parentsBlock = currentGen < maxGen
    ? '<div class="pedigree-parents" role="group">' +
        '<div class="pedigree-line">' + sireHTML + '</div>' +
        '<div class="pedigree-line">' + damHTML + '</div>' +
      '</div>'
    : '';

  return '<div class="pedigree-branch" role="treeitem" aria-expanded="' + (currentGen < maxGen) + '">' +
           '<button type="button" class="pedigree-card ' + sideClass + '" ' +
                   'onclick="openHorsePedigree(\'' + horse.id + '\', 2)" ' +
                   'aria-label="Inspect ' + formatHorseTitle(horse) + '">' +
             '<span class="pedigree-role-label">' + roleLabel + '</span>' +
             '<strong>' + formatHorseTitle(horse) + '</strong>' +
             '<span>' + breedOrigin + '</span>' +
           '</button>' +
           parentsBlock +
         '</div>';
}