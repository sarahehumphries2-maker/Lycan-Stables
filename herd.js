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
    availability: "✅",
    coat: "Stable Coat"
  },
  { id: "021",
    name: "Biscoff",  
    gender: "F", 
    breed: "Kentucky Saddler",  
    img: "Biscoff.png", 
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
    availability: "✅",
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
    gender: "F",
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
    breed: "American Quart Horse",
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
    name: "Test",
    breed: "Irish Draught",
    brand: "{LS}",
    gender: "F",
    origin: "Bred",
    sire: "036",
    dam: "026",
    personality: "",
    height: "18 hh",
    stage: "Adult",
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
    "Standard": 25,
    "Race": 50,
    "Elite": 75
  },

  // Speed & Acceleration yellow bar pricing (+25 per bar, +115 per 5-bar bundle)
  perYellowBar: 25,
  fiveBarBundlePrice: 115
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
  if (!document.getElementById("pedigree-modal")) {
    const modalHTML = `
      <div id="pedigree-modal" class="pedigree-modal" role="dialog" aria-modal="true" aria-labelledby="pedigree-modal-title" hidden>
        <div class="pedigree-modal-content">
          <div class="pedigree-modal-header">
            <h2 id="pedigree-modal-title">Horse Lineage</h2>
            <button type="button" class="pedigree-close-btn" onclick="closePedigreeModal()" aria-label="Close pedigree">&times;</button>
          </div>
          <p class="pedigree-hint">Click any horse card to shift focus, or expand generations below.</p>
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
  container.innerHTML = buildPedigreeTree(horseId, 1, maxGen, treeState);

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

function buildPedigreeTree(horseId, currentGen = 1, maxGen = 2, treeState = { hasDeeperAncestors: false }) {
  if (!horseId) {
    return `<div class="pedigree-node unknown" role="treeitem">Unknown / Foundation</div>`;
  }

  const horse = herd.find(h => String(h.id) === String(horseId));

  if (!horse) {
    return `<div class="pedigree-node external" role="treeitem">${horseId} <span>(Outside Bloodline)</span></div>`;
  }

  if (currentGen === maxGen && (horse.sire || horse.dam)) {
    treeState.hasDeeperAncestors = true;
  }

  const sireHTML = currentGen < maxGen ? buildPedigreeTree(horse.sire, currentGen + 1, maxGen, treeState) : "";
  const damHTML = currentGen < maxGen ? buildPedigreeTree(horse.dam, currentGen + 1, maxGen, treeState) : "";

  return `
    <div class="pedigree-branch" role="treeitem" aria-expanded="${currentGen < maxGen}">
      <button type="button" class="pedigree-card ${horse.gender === 'F' ? 'mare-card' : 'stallion-card'}" 
              onclick="openHorsePedigree('${horse.id}', 2)" 
              aria-label="Inspect ${formatHorseTitle(horse)}, ${horse.breed || ''}">
        <strong>${formatHorseTitle(horse)}</strong>
        <span>${horse.breed || ''} ${horse.origin ? '• ' + horse.origin : ''}</span>
      </button>

      ${currentGen < maxGen ? `
        <div class="pedigree-parents" role="group">
          <div class="pedigree-line sire-line" aria-label="Sire line">${sireHTML}</div>
          <div class="pedigree-line dam-line" aria-label="Dam line">${damHTML}</div>
        </div>
      ` : ''}
    </div>
  `;
}

