const songs = [
  {
    "title": "2WORLDS",
    "artist": "Madge, VALORANT",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/2WORLDS.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/2WORLDS.mp3"
  },
  {
    "title": "Aayi Nai",
    "artist": "Sachin-Jigar, Pawan Singh, Simran Choudhary, Divya Kumar, Amitabh Bhattacharya",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Aayi%20Nai.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Aayi%20Nai.mp3"
  },
  {
    "title": "Anxiety",
    "artist": "Doechii",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Anxiety.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Anxiety.mp3"
  },
  {
    "title": "Badtameez Dil",
    "artist": "Pritam, Benny Dayal, Shefali Alvares",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Badtameez%20Dil.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Badtameez%20Dil.mp3"
  },
  {
    "title": "Bhool Bhulaiyaa 3 - Title Track (feat. Pitbull)",
    "artist": "Pitbull, Diljit Dosanjh, Tanishk Bagchi, Pritam, Neeraj Shridhar, Dhrruv Yogi, Sameer Anjaan",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Bhool%20Bhulaiyaa%203%20-%20Title%20Track%20(feat.%20Pitbull).jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Bhool%20Bhulaiyaa%203%20-%20Title%20Track%20(feat.%20Pitbull).mp3"
  },
  {
    "title": "Big Dawgs",
    "artist": "Hanumankind, Kalmi",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Big%20Dawgs.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Big%20Dawgs.mp3"
  },
  {
    "title": "Blinding Lights",
    "artist": "The Weeknd",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Blinding%20Lights.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Blinding%20Lights.mp3"
  },
  {
    "title": "Brown Rang",
    "artist": "Yo Yo Honey Singh",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Brown%20Rang.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Brown%20Rang.mp3"
  },
  {
    "title": "Bye Bye Bye",
    "artist": "*NSYNC",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Bye%20Bye%20Bye.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Bye%20Bye%20Bye.mp3"
  },
  {
    "title": "Chaleya",
    "artist": "Anirudh Ravichander, Arijit Singh, Shilpa Rao, Kumaar",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Chaleya.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Chaleya.mp3"
  },
  {
    "title": "Chammak Challo",
    "artist": "Vishal-Shekhar, Akon, Hamsika Iyer, Vishal Dadlani, Niranjan Iyengar",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Chammak%20Challo.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Chammak%20Challo.mp3"
  },
  {
    "title": "chess - slowed",
    "artist": "joyful",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/chess%20-%20slowed.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/chess%20-%20slowed.mp3"
  },
  {
    "title": "Choli Ke Peeche (From \"Crew\")",
    "artist": "Diljit Dosanjh, Alka Yagnik, Ila Arun, IP Singh, Akshay & IP",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Choli%20Ke%20Peeche%20(From%20_Crew_).jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Choli%20Ke%20Peeche%20(From%20_Crew_).mp3"
  },
  {
    "title": "Cold (feat. Future)",
    "artist": "Maroon 5, Future",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Cold%20(feat.%20Future).jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Cold%20(feat.%20Future).mp3"
  },
  {
    "title": "Customs",
    "artist": "Connor Price, Harsh Likhari",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Customs.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Customs.mp3"
  },
  {
    "title": "Desi Kalakaar",
    "artist": "Yo Yo Honey Singh",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Desi%20Kalakaar.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Desi%20Kalakaar.mp3"
  },
  {
    "title": "Espresso",
    "artist": "Sabrina Carpenter",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Espresso.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Espresso.mp3"
  },
  {
    "title": "Galti Se Mistake (From \"Jagga Jasoos\")",
    "artist": "Pritam, Arijit Singh, Amit Mishra",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Galti%20Se%20Mistake%20(From%20_Jagga%20Jasoos_).jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Galti%20Se%20Mistake%20(From%20_Jagga%20Jasoos_).mp3"
  },
  {
    "title": "Husn",
    "artist": "Anuv Jain",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Husn.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Husn.mp3"
  },
  {
    "title": "Illuminati - From \"Aavesham\"",
    "artist": "Sushin Shyam, Dabzee, Vinayak Sasikumar",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Illuminati%20-%20From%20_Aavesham_.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Illuminati%20-%20From%20_Aavesham_.mp3"
  },
  {
    "title": "Jalebi Baby",
    "artist": "Tesher",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Jalebi%20Baby.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Jalebi%20Baby.mp3"
  },
  {
    "title": "Kabhi Kabhi Aditi",
    "artist": "Rashid Ali",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Kabhi%20Kabhi%20Aditi.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Kabhi%20Kabhi%20Aditi.mp3"
  },
  {
    "title": "LIFE",
    "artist": "Techno Gamerz Ujjwal, Sez on the Beat, Panther",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/LIFE.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/LIFE.mp3"
  },
  {
    "title": "Magnetic",
    "artist": "ILLIT",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Magnetic.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Magnetic.mp3"
  },
  {
    "title": "Millionaire",
    "artist": "Yo Yo Honey Singh",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Millionaire.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Millionaire.mp3"
  },
  {
    "title": "nadaaniyan",
    "artist": "Akshath",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/nadaaniyan.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/nadaaniyan.mp3"
  },
  {
    "title": "One Dance",
    "artist": "Drake, Wizkid, Kyla",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/One%20Dance.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/One%20Dance.mp3"
  },
  {
    "title": "One Love",
    "artist": "Shubh",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/One%20Love.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/One%20Love.mp3"
  },
  {
    "title": "Paisaa",
    "artist": "Kushal Grumpy",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Paisaa.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Paisaa.mp3"
  },
  {
    "title": "Ransom",
    "artist": "Lil Tecca",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Ransom.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Ransom.mp3"
  },
  {
    "title": "Samjho Na",
    "artist": "Aditya Rikhari",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Samjho%20Na.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Samjho%20Na.mp3"
  },
  {
    "title": "Shinunoga E-Wa",
    "artist": "Fujii Kaze",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Shinunoga%20E-Wa.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Shinunoga%20E-Wa.mp3"
  },
  {
    "title": "Step Back!",
    "artist": "1nonly, SXMPRA",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Step%20Back!.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Step%20Back!.mp3"
  },
  {
    "title": "Sunflower - Spider-Man: Into the Spider-Verse",
    "artist": "Post Malone, Swae Lee",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Sunflower%20-%20Spider-Man_%20Into%20the%20Spider-Verse.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Sunflower%20-%20Spider-Man_%20Into%20the%20Spider-Verse.mp3"
  },
  {
    "title": "Thumkeshwari",
    "artist": "Sachin-Jigar, Rashmeet Kaur, Ash King, Divya Kumar, Amitabh Bhattacharya",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Thumkeshwari.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Thumkeshwari.mp3"
  },
  {
    "title": "Tokyo Drift (Fast & Furious) - From \"The Fast And The Furious: Tokyo Drift\" Soundtrack",
    "artist": "Teriyaki Boyz",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Tokyo%20Drift%20(Fast%20%26%20Furious)%20-%20From%20_The%20Fast%20And%20The%20Furious_%20Tokyo%20Drift_%20Soundtrack.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Tokyo%20Drift%20(Fast%20%26%20Furious)%20-%20From%20_The%20Fast%20And%20The%20Furious_%20Tokyo%20Drift_%20Soundtrack.mp3"
  },
  {
    "title": "Treasure",
    "artist": "Bruno Mars",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Treasure.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Treasure.mp3"
  },
  {
    "title": "Vartmaan",
    "artist": "UNIYAL, Soumya Rawat",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Vartmaan.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Vartmaan.mp3"
  },
  {
    "title": "Victory Anthem",
    "artist": "Khushi TDT, Lash curry, Audiocrackerr",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Victory%20Anthem.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Victory%20Anthem.mp3"
  },
  {
    "title": "Why This Kolaveri Di? - The Soup of Love",
    "artist": "Anirudh Ravichander, Dhanush",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Why%20This%20Kolaveri%20Di_%20-%20The%20Soup%20of%20Love.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Why%20This%20Kolaveri%20Di_%20-%20The%20Soup%20of%20Love.mp3"
  },
  {
    "title": "Work",
    "artist": "Rihanna, Drake",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Work.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Work.mp3"
  },
  {
    "title": "Zaalima",
    "artist": "Arijit Singh, Harshdeep Kaur",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/Zaalima.jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/Zaalima.mp3"
  },
  {
    "title": ">one (greater than one)",
    "artist": "VALORANT, ericdoa",
    "cover": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/covers/_one%20(greater%20than%20one).jpeg",
    "audio": "https://nhqmoekyvvakvhgdzbis.supabase.co/storage/v1/object/public/songs/_one%20(greater%20than%20one).mp3"
  }
];
