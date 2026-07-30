const MENU_CATEGORIES = [
  {
    "id": "breakfast",
    "name": "Breakfast & Quick Bites",
    "tagline": "Pav, parathas, toast, bhajji and hot breakfast plates.",
    "items": [
      {
        "name": "Bhajji / Vada / Mirchi Pav",
        "desc": "Mixed and suka options",
        "price": 69,
        "veg": true
      },
      {
        "name": "Aloo Paratha",
        "desc": "Served homestyle",
        "price": 79,
        "veg": true
      },
      {
        "name": "Poori Bhajji",
        "desc": "3 pieces with bhajji",
        "price": 89,
        "veg": true
      },
      {
        "name": "Chapati Bhajji",
        "desc": "Chapati with bhajji",
        "price": 89,
        "veg": true
      },
      {
        "name": "Veg Sandwich",
        "desc": "Fresh vegetarian sandwich",
        "price": 59,
        "veg": true
      },
      {
        "name": "Veg Toast",
        "desc": "Toasted vegetarian sandwich",
        "price": 69,
        "veg": true
      },
      {
        "name": "Bread Butter Toast",
        "desc": "Golden bread butter toast",
        "price": 49,
        "veg": true
      },
      {
        "name": "Fruit Salad Full Bowl",
        "desc": "Fresh fruit bowl",
        "price": 129,
        "veg": true
      },
      {
        "name": "Mirchi",
        "desc": "Spicy mirchi snack",
        "price": 49,
        "veg": true
      },
      {
        "name": "Kappa / Potato Bajji",
        "desc": "Crispy bajji portion",
        "price": 89,
        "veg": true
      },
      {
        "name": "French Fries",
        "desc": "Classic fries",
        "price": 89,
        "veg": true
      },
      {
        "name": "Bhajji",
        "desc": "Hot bhajji portion",
        "price": 49,
        "veg": true
      },
      {
        "name": "Plain Papad",
        "desc": "Crisp papad",
        "price": 10,
        "veg": true
      },
      {
        "name": "Chicken Sandwich Toast",
        "desc": "Toasted chicken sandwich",
        "price": 89,
        "veg": false
      },
      {
        "name": "Egg Burji with 2 Chapati",
        "desc": "Egg bhurji meal",
        "price": 99,
        "veg": false
      },
      {
        "name": "Chicken Masala with 2 Chapati",
        "desc": "Chicken masala meal",
        "price": 179,
        "veg": false
      },
      {
        "name": "Bread Omelette",
        "desc": "Classic bread omelette",
        "price": 59,
        "veg": false
      },
      {
        "name": "Omelette Masala Double Egg",
        "desc": "Double egg masala omelette",
        "price": 49,
        "veg": false
      },
      {
        "name": "Boiled Egg",
        "desc": "Simple boiled egg",
        "price": 29,
        "veg": false
      },
      {
        "name": "Butter Chapati",
        "desc": "Fresh butter chapati",
        "price": 30,
        "veg": true
      },
      {
        "name": "Veg Patties",
        "desc": "Crispy veg patties",
        "price": 25,
        "veg": true
      },
      {
        "name": "Egg Patties",
        "desc": "Crispy egg patties",
        "price": 30,
        "veg": false
      },
      {
        "name": "Chicken Patties",
        "desc": "Crispy chicken patties",
        "price": 40,
        "veg": false
      },
      {
        "name": "Veg Rolls",
        "desc": "Fresh veg rolls",
        "price": 40,
        "veg": true
      },
      {
        "name": "Samosa 2 Pieces",
        "desc": "Hot samosas",
        "price": 40,
        "veg": true
      }
    ]
  },
  {
    "id": "beverages",
    "name": "Beverages",
    "tagline": "Tea, coffee, fresh juice and cool drinks.",
    "items": [
      {
        "name": "Tea",
        "desc": "Fresh hot tea",
        "price": 20,
        "veg": true
      },
      {
        "name": "Coffee",
        "desc": "Hot coffee",
        "price": 30,
        "veg": true
      },
      {
        "name": "Lemon Ginger Tea",
        "desc": "Hot lemon ginger tea",
        "price": 30,
        "veg": true
      },
      {
        "name": "Black Coffee",
        "desc": "Hot black coffee",
        "price": 30,
        "veg": true
      },
      {
        "name": "Cold Coffee",
        "desc": "Chilled coffee",
        "price": 89,
        "veg": true
      },
      {
        "name": "Fresh Juice",
        "desc": "No sugar added: watermelon, pineapple, mausambi, orange, papaya, apple, banana",
        "price": 99,
        "veg": true
      },
      {
        "name": "Lime Soda",
        "desc": "Sweet / salt",
        "price": 40,
        "veg": true
      },
      {
        "name": "Butter Milk",
        "desc": "Refreshing chaas",
        "price": 49,
        "veg": true
      },
      {
        "name": "Sweet Lassi",
        "desc": "Sweet yoghurt drink",
        "price": 69,
        "veg": true
      },
      {
        "name": "Pepsi / Coke / Thumbs Up Can",
        "desc": "Soft drink can",
        "price": 50,
        "veg": true
      },
      {
        "name": "Water 500ml",
        "desc": "Mineral water bottle",
        "price": 15,
        "veg": true
      },
      {
        "name": "Water 1L",
        "desc": "Mineral water bottle",
        "price": 25,
        "veg": true
      }
    ]
  },
  {
    "id": "starters",
    "name": "Starters & Fry Specials",
    "tagline": "Crispy, spicy and made for sharing before the main meal.",
    "items": [
      {
        "name": "Veg Manchurian",
        "desc": "Indo-Chinese favourite",
        "price": 229,
        "veg": true
      },
      {
        "name": "Paneer 65",
        "desc": "Spicy fried paneer",
        "price": 249,
        "veg": true
      },
      {
        "name": "Veg 65",
        "desc": "Crispy vegetable starter",
        "price": 229,
        "veg": true
      },
      {
        "name": "Veg Crispy",
        "desc": "Crunchy tossed vegetables",
        "price": 229,
        "veg": true
      },
      {
        "name": "French Fries Peri Peri",
        "desc": "Peri peri fries",
        "price": 139,
        "veg": true
      },
      {
        "name": "Masala Papad",
        "desc": "Crisp papad with masala topping",
        "price": 89,
        "veg": true
      },
      {
        "name": "Paneer Tikka",
        "desc": "Tandoori-style paneer",
        "price": 249,
        "veg": true
      },
      {
        "name": "Mushroom Tikka",
        "desc": "Spiced mushroom tikka",
        "price": 249,
        "veg": true
      },
      {
        "name": "Chilli Potato",
        "desc": "Spicy potato starter",
        "price": 229,
        "veg": true
      },
      {
        "name": "Mix Pakoda",
        "desc": "Mixed pakoda plate",
        "price": 229,
        "veg": true
      },
      {
        "name": "Veg Kebab",
        "desc": "Vegetarian kebab starter",
        "price": 229,
        "veg": true
      },
      {
        "name": "Chilli Chicken",
        "desc": "Spicy Indo-Chinese chicken",
        "price": 249,
        "veg": false
      },
      {
        "name": "Chicken 65 / Kebab",
        "desc": "Crispy chicken starter",
        "price": 249,
        "veg": false
      },
      {
        "name": "Crispy Honey Chicken",
        "desc": "Sweet-spicy crispy chicken",
        "price": 289,
        "veg": false
      },
      {
        "name": "Crispy Chicken",
        "desc": "Crisp fried chicken",
        "price": 249,
        "veg": false
      },
      {
        "name": "Ghee Roast Chicken",
        "desc": "Rich ghee roast chicken",
        "price": 289,
        "veg": false
      },
      {
        "name": "Pepper Chicken",
        "desc": "Peppery chicken starter",
        "price": 249,
        "veg": false
      },
      {
        "name": "Prawns Rava Fry",
        "desc": "Rava fried prawns",
        "price": 449,
        "veg": false
      },
      {
        "name": "Prawns Masala Fry",
        "desc": "Masala fried prawns",
        "price": 449,
        "veg": false
      },
      {
        "name": "Prawns 65",
        "desc": "Spicy prawns 65",
        "price": 449,
        "veg": false
      },
      {
        "name": "Mutton Sukha",
        "desc": "Dry mutton preparation",
        "price": 499,
        "veg": false
      },
      {
        "name": "Mutton 65",
        "desc": "Spicy mutton starter",
        "price": 499,
        "veg": false
      },
      {
        "name": "Fish Fry Bangda 1pc",
        "desc": "Bangda fish fry",
        "price": 129,
        "veg": false
      },
      {
        "name": "Fish Fry Lepo 2pc",
        "desc": "Lepo fish fry",
        "price": 129,
        "veg": false
      },
      {
        "name": "Kingfish Fry 1pc",
        "desc": "Kingfish fry",
        "price": 189,
        "veg": false
      },
      {
        "name": "Kingfish Fry 2pc",
        "desc": "Kingfish fry",
        "price": 349,
        "veg": false
      },
      {
        "name": "Kingfish Fry 4pc",
        "desc": "Kingfish fry",
        "price": 629,
        "veg": false
      },
      {
        "name": "Chonak Fry 1pc",
        "desc": "Chonak fish fry",
        "price": 149,
        "veg": false
      },
      {
        "name": "Chonak Fry 2pc",
        "desc": "Chonak fish fry",
        "price": 269,
        "veg": false
      },
      {
        "name": "Chonak Fry 4pc",
        "desc": "Chonak fish fry",
        "price": 499,
        "veg": false
      },
      {
        "name": "Modso Fry 1pc",
        "desc": "Modso fish fry",
        "price": 149,
        "veg": false
      },
      {
        "name": "Modso Fry 2pc",
        "desc": "Modso fish fry",
        "price": 269,
        "veg": false
      },
      {
        "name": "Modso Fry 4pc",
        "desc": "Modso fish fry",
        "price": 499,
        "veg": false
      },
      {
        "name": "Pomfret Fish Fry 1pc",
        "desc": "Pomfret fish fry",
        "price": 599,
        "veg": false
      },
      {
        "name": "Chicken Spring Rolls",
        "desc": "Crispy spring rolls",
        "price": 180,
        "veg": false
      }
    ]
  },
  {
    "id": "main-course",
    "name": "Main Course Curries",
    "tagline": "Veg, chicken, mutton, fish and prawns gravies with rich homestyle flavour.",
    "items": [
      {
        "name": "Dal Tadka",
        "desc": "Yellow dal with tadka",
        "price": 229,
        "veg": true
      },
      {
        "name": "Paneer Masala",
        "desc": "Paneer in masala gravy",
        "price": 249,
        "veg": true
      },
      {
        "name": "Paneer Tikka Masala",
        "desc": "Smoky paneer gravy",
        "price": 249,
        "veg": true
      },
      {
        "name": "Paneer Matter",
        "desc": "Paneer with green peas",
        "price": 249,
        "veg": true
      },
      {
        "name": "Shahi Paneer",
        "desc": "Creamy paneer curry",
        "price": 249,
        "veg": true
      },
      {
        "name": "Paneer Pasanda",
        "desc": "Rich paneer preparation",
        "price": 249,
        "veg": true
      },
      {
        "name": "Paneer Butter Masala",
        "desc": "Creamy tomato butter gravy",
        "price": 249,
        "veg": true
      },
      {
        "name": "Aloo Bendi",
        "desc": "Potato and bhindi masala",
        "price": 249,
        "veg": true
      },
      {
        "name": "Aloo Matter",
        "desc": "Potato and peas curry",
        "price": 229,
        "veg": true
      },
      {
        "name": "Aloo Tikka Masala",
        "desc": "Spiced potato gravy",
        "price": 229,
        "veg": true
      },
      {
        "name": "Aloo Gobi Masala",
        "desc": "Potato cauliflower curry",
        "price": 229,
        "veg": true
      },
      {
        "name": "Mix Veg",
        "desc": "Mixed vegetable curry",
        "price": 249,
        "veg": true
      },
      {
        "name": "Veg Kolhapuri",
        "desc": "Spicy Kolhapuri gravy",
        "price": 249,
        "veg": true
      },
      {
        "name": "Chicken Masala",
        "desc": "Chicken masala gravy",
        "price": 259,
        "veg": false
      },
      {
        "name": "Mutton Masala",
        "desc": "Mutton masala gravy",
        "price": 499,
        "veg": false
      },
      {
        "name": "Chicken Hyderabadi",
        "desc": "Hyderabadi chicken gravy",
        "price": 259,
        "veg": false
      },
      {
        "name": "Mutton Hyderabadi",
        "desc": "Hyderabadi mutton gravy",
        "price": 499,
        "veg": false
      },
      {
        "name": "Chicken Kolhapuri",
        "desc": "Spicy Kolhapuri chicken",
        "price": 259,
        "veg": false
      },
      {
        "name": "Mutton Kolhapuri",
        "desc": "Spicy Kolhapuri mutton",
        "price": 499,
        "veg": false
      },
      {
        "name": "Chicken Maguli",
        "desc": "Chicken Maguli gravy",
        "price": 259,
        "veg": false
      },
      {
        "name": "Mutton Maguli",
        "desc": "Mutton Maguli gravy",
        "price": 499,
        "veg": false
      },
      {
        "name": "Chicken Butter Masala",
        "desc": "Butter masala chicken gravy",
        "price": 259,
        "veg": false
      },
      {
        "name": "Mutton Butter Masala",
        "desc": "Butter masala mutton gravy",
        "price": 499,
        "veg": false
      },
      {
        "name": "Chicken Tikka Masala",
        "desc": "Chicken tikka masala gravy",
        "price": 259,
        "veg": false
      },
      {
        "name": "Mutton Tikka Masala",
        "desc": "Mutton tikka masala gravy",
        "price": 499,
        "veg": false
      },
      {
        "name": "Chicken Sukha",
        "desc": "Dry chicken masala",
        "price": 259,
        "veg": false
      },
      {
        "name": "Mutton Sukha Main Course",
        "desc": "Dry mutton masala",
        "price": 499,
        "veg": false
      },
      {
        "name": "Chicken Handi",
        "desc": "Handi-style chicken gravy",
        "price": 259,
        "veg": false
      },
      {
        "name": "Mutton Handi",
        "desc": "Handi-style mutton gravy",
        "price": 499,
        "veg": false
      },
      {
        "name": "Mutton Sakuti",
        "desc": "Goan-style mutton curry",
        "price": 499,
        "veg": false
      },
      {
        "name": "Mutton Gosh",
        "desc": "Rich mutton gravy",
        "price": 499,
        "veg": false
      },
      {
        "name": "Fish Gravy Kingfish / Modso / Chonak",
        "desc": "Fresh fish gravy",
        "price": 459,
        "veg": false
      },
      {
        "name": "Fish Gravy Bangda / Lepo",
        "desc": "Local fish gravy",
        "price": 299,
        "veg": false
      },
      {
        "name": "Prawns Masala",
        "desc": "Prawns in masala gravy",
        "price": 499,
        "veg": false
      },
      {
        "name": "Egg Masala",
        "desc": "Egg masala gravy",
        "price": 199,
        "veg": false
      },
      {
        "name": "Rasam",
        "desc": "Traditional spicy soup",
        "price": 50,
        "veg": true
      }
    ]
  },
  {
    "id": "lunch-thalis",
    "name": "Lunch Menu & Thalis",
    "tagline": "Complete plates with rice, chapati, curries, pickle, salad and seafood options.",
    "items": [
      {
        "name": "Veg Thali",
        "desc": "Rice, chapati, 3 veg curries, papad, pickle and salad",
        "price": 169,
        "veg": true
      },
      {
        "name": "Andhra Veg Thali",
        "desc": "Rice, chapati, karam podi, 3 veg curries, rasam, sambar, curd, papad and pickle",
        "price": 259,
        "veg": true
      },
      {
        "name": "Dal Kichadi",
        "desc": "With papad, pickle and salad",
        "price": 169,
        "veg": true
      },
      {
        "name": "Dal Chapati / Rice",
        "desc": "Simple dal meal",
        "price": 99,
        "veg": true
      },
      {
        "name": "Curd Rice",
        "desc": "Cool comfort bowl",
        "price": 99,
        "veg": true
      },
      {
        "name": "Chapati",
        "desc": "Single chapati",
        "price": 20,
        "veg": true
      },
      {
        "name": "Chicken Thali",
        "desc": "Rice, chapati, chicken masala, sol kadhi, kismur/egg fry, veg curry, pickle and salad",
        "price": 189,
        "veg": false
      },
      {
        "name": "Andhra Chicken Thali",
        "desc": "Rice, chapati, karam podi, chicken gravy, chicken fry, egg fry, 2 veg curries, sambar, rasam, curd, papad and pickle",
        "price": 349,
        "veg": false
      },
      {
        "name": "Fish Thali Lepo / Bangda",
        "desc": "Rice, chapati, fish rava/tawa fry, sol kadhi, kismur/egg fry, veg curry, pickle and salad",
        "price": 189,
        "veg": false
      },
      {
        "name": "Fish Thali Chonak / Modso",
        "desc": "Rice, chapati, fish rava/tawa fry, sol kadhi, kismur/egg fry, veg curry, pickle and salad",
        "price": 299,
        "veg": false
      },
      {
        "name": "Fish Thali Kingfish",
        "desc": "Rice, chapati, kingfish rava/tawa fry, sol kadhi, kismur/egg fry, veg curry, pickle and salad",
        "price": 349,
        "veg": false
      },
      {
        "name": "Fish Thali Pomfret",
        "desc": "Rice, chapati, pomfret rava/tawa fry, sol kadhi, kismur/egg fry, veg curry, pickle and salad",
        "price": 749,
        "veg": false
      },
      {
        "name": "Prawns Thali",
        "desc": "Rice, chapati, prawns rava/tawa fry, sol kadhi, kismur/egg fry, veg curry, pickle and salad",
        "price": 399,
        "veg": false
      },
      {
        "name": "Mutton Thali",
        "desc": "Rice, chapati, mutton gravy, sol kadhi, egg fry, veg curry, pickle and salad",
        "price": 449,
        "veg": false
      }
    ]
  },
  {
    "id": "biryani-rice",
    "name": "Biryani & Rice",
    "tagline": "Filling biryani plates, rice dishes and seafood rice options.",
    "items": [
      {
        "name": "Veg Biryani",
        "desc": "Vegetarian biryani",
        "price": 199,
        "veg": true
      },
      {
        "name": "Paneer Biryani",
        "desc": "Paneer biryani",
        "price": 229,
        "veg": true
      },
      {
        "name": "Jeera Rice",
        "desc": "Fragrant cumin rice",
        "price": 109,
        "veg": true
      },
      {
        "name": "Ghee Rice",
        "desc": "Fragrant ghee rice",
        "price": 129,
        "veg": true
      },
      {
        "name": "Plain Rice",
        "desc": "Steamed rice",
        "price": 79,
        "veg": true
      },
      {
        "name": "Sambar Rice",
        "desc": "Comforting sambar rice",
        "price": 119,
        "veg": true
      },
      {
        "name": "Masala Rice",
        "desc": "Spiced masala rice",
        "price": 149,
        "veg": true
      },
      {
        "name": "Chicken Biryani Full",
        "desc": "Full portion chicken biryani",
        "price": 239,
        "veg": false
      },
      {
        "name": "Chicken Biryani Half",
        "desc": "Half portion chicken biryani",
        "price": 169,
        "veg": false
      },
      {
        "name": "Mutton Biryani",
        "desc": "Mutton biryani",
        "price": 499,
        "veg": false
      },
      {
        "name": "Prawns Biryani",
        "desc": "Prawns biryani",
        "price": 449,
        "veg": false
      },
      {
        "name": "Fish Fry Biryani",
        "desc": "Biryani with fish fry",
        "price": 349,
        "veg": false
      },
      {
        "name": "Egg Biryani",
        "desc": "Egg biryani",
        "price": 180,
        "veg": false
      }
    ]
  },
  {
    "id": "chinese",
    "name": "Chinese",
    "tagline": "Fried rice and hakka noodles in veg, egg, chicken and seafood options.",
    "items": [
      {
        "name": "Veg Fried Rice",
        "desc": "Veg fried rice",
        "price": 199,
        "veg": true
      },
      {
        "name": "Szechwan Veg Fried Rice",
        "desc": "Spicy Szechwan veg fried rice",
        "price": 239,
        "veg": true
      },
      {
        "name": "Veg Hakka Noodles",
        "desc": "Veg hakka noodles",
        "price": 229,
        "veg": true
      },
      {
        "name": "Szechwan Veg Hakka Noodles",
        "desc": "Spicy Szechwan veg noodles",
        "price": 249,
        "veg": true
      },
      {
        "name": "Chicken Fried Rice",
        "desc": "Chicken fried rice",
        "price": 249,
        "veg": false
      },
      {
        "name": "Szechwan Chicken Fried Rice",
        "desc": "Spicy Szechwan chicken fried rice",
        "price": 259,
        "veg": false
      },
      {
        "name": "Chicken Hakka Noodles",
        "desc": "Chicken hakka noodles",
        "price": 259,
        "veg": false
      },
      {
        "name": "Szechwan Chicken Hakka Noodles",
        "desc": "Spicy Szechwan chicken noodles",
        "price": 269,
        "veg": false
      },
      {
        "name": "Egg Fried Rice",
        "desc": "Egg fried rice",
        "price": 229,
        "veg": false
      },
      {
        "name": "Szechwan Egg Fried Rice",
        "desc": "Spicy Szechwan egg fried rice",
        "price": 249,
        "veg": false
      },
      {
        "name": "Egg Hakka Noodles",
        "desc": "Egg hakka noodles",
        "price": 259,
        "veg": false
      },
      {
        "name": "Szechwan Egg Hakka Noodles",
        "desc": "Spicy Szechwan egg noodles",
        "price": 269,
        "veg": false
      },
      {
        "name": "Sea Food Hakka Noodles",
        "desc": "Seafood hakka noodles",
        "price": 399,
        "veg": false
      },
      {
        "name": "Sea Food Fried Rice",
        "desc": "Seafood fried rice",
        "price": 359,
        "veg": false
      }
    ]
  }
];

const REVIEWS = [
  {
    "name": "Subrata Mondal",
    "text": "A true gem for fish lovers. The owner is welcoming, and the food was awesome and healthy.",
    "tag": "Fish lovers"
  },
  {
    "name": "Mohammed Bin",
    "text": "The food quality and quantity for the price is really good. Small cozy café, but the food makes up for it.",
    "tag": "Value"
  },
  {
    "name": "Suthakar M",
    "text": "The rasam was full of flavour and memorable. Pleasant atmosphere with caring and attentive staff.",
    "tag": "Rasam"
  },
  {
    "name": "Prerit Srivastava",
    "text": "The quantity and taste at such a decent price is commendable. The owner is welcoming and humble.",
    "tag": "Taste"
  },
  {
    "name": "Nihar Rathod",
    "text": "Amazing quality and quantity for thali. Prawns Thali recommended. Also try Kingfish.",
    "tag": "Prawns thali"
  },
  {
    "name": "Susan Shee",
    "text": "Wonderful place to have food at a great price. Full value for your money. Awesome biryani.",
    "tag": "Biryani"
  },
  {
    "name": "Rose D’ Souza",
    "text": "Excellent service, extremely tasty food, excellent hygiene and graceful ambience.",
    "tag": "Hygiene"
  },
  {
    "name": "Kumar Komil",
    "text": "We had breakfast, lunch and dinner here for four days. Food quality is awesome and the owner is very nice.",
    "tag": "Daily meals"
  },
  {
    "name": "Vaishnavi Kharat",
    "text": "Affordable prices, really good food quality and taste. Fish thali and kingfish were cool.",
    "tag": "Fish thali"
  }
];

const DISH_IMAGES = {
  "bhajji-vada-mirchi-pav": "food/Bhajji Pav.jpg",
  "aloo-paratha": "food/Aloo Paratha.jpg",
  "poori-bhajji": "food/Poori Bhajji (3 Pieces).jpg",
  "chapati-bhajji": "food/Bhajji Chapati.jpg",
  "veg-sandwich": "food/Veg Sand.jpeg",
  "veg-toast": "food/Veg Sandwich -toast.jpg",
  "bread-butter-toast": "food/Bread Butter Toast.jpg",
  "fruit-salad-full-bowl": "food/Fruit Salad Full Bowl.jpg",
  "mirchi": "food/Mirchi.jpg",
  "kappa-potato-bajji": "food/potato bajji.jpg",
  "french-fries": "food/French Frys.jpg",
  "bhajji": "food/Bhajji.jpg",
  "plain-papad": "food/Masala Papad.jpg",
  "chicken-sandwich-toast": "food/Veg Sandwich -toast.jpg",
  "egg-burji-with-2-chapati": "food/Egg Burji And 2 Chapati.jpg",
  "chicken-masala-with-2-chapati": "food/Chicken Masala.jpg",
  "bread-omelette": "food/Omelette.jpg",
  "omelette-masala-double-egg": "food/Omelette.jpg",
  "boiled-egg": "food/Omelette.jpg",
  "fresh-juice": "food/Fresh Juice (no Sugar Added).jpg",
  "tea": "food/Tea.jpg",
  "coffee": "food/Coffee.jpg",
  "lemon-ginger-tea": "food/Tea.jpg",
  "black-coffee": "food/Cold Coffee.jpg",
  "cold-coffee": "food/Cold Coffee.jpg",
  "lime-soda": "food/Lime Soda.jpg",
  "butter-milk": "food/Buttermilk.jpg",
  "sweet-lassi": "food/Sweet Lassi.jpg",
  "pepsi-coke-thumbs-up-can": "food/Soft Drinks.jpg",
  "water-500ml": "food/Soft Drinks.jpg",
  "water-1l": "food/Soft Drinks.jpg",
  "veg-manchurian": "food/Veg Manchurian.jpg",
  "paneer-65": "food/Paneer 65.jpg",
  "veg-65": "food/Veg 65.jpg",
  "veg-crispy": "food/Veg Crispy.jpg",
  "french-fries-peri-peri": "food/French Fries - Peri Peri Cheese.png",
  "masala-papad": "food/Masala Papad.jpg",
  "paneer-tikka": "food/Paneer Tikka.jpg",
  "mushroom-tikka": "food/Mushroom Tikka.png",
  "chilli-potato": "food/Mix Veg.jpg",
  "mix-pakoda": "food/Veg Patties.jpg",
  "veg-kebab": "food/Veg 65.jpg",
  "chilli-chicken": "food/Chili Chicken.jpg",
  "chicken-65-kebab": "food/Chicken 65.jpg",
  "crispy-honey-chicken": "food/Chicken Suka.jpg",
  "crispy-chicken": "food/Chicken 65.jpg",
  "ghee-roast-chicken": "food/Pepper Chicken.jpg",
  "pepper-chicken": "food/Pepper Chicken.jpg",
  "prawns-rava-fry": "food/Prawns Fry.jpg",
  "prawns-masala-fry": "food/Prawns Fry.jpg",
  "prawns-65": "food/Prawns 65.JPG",
  "mutton-sukha": "food/Mutton Suka.jpg",
  "mutton-65": "food/Mutton 65.jpg",
  "fish-fry-bangda-1pc": "food/Fish Fry - Bangda.jpg",
  "fish-fry-lepo-2pc": "food/Fish Fry - Lepo.jpg",
  "kingfish-fry-1pc": "food/KingFish Fry 1.jpg",
  "kingfish-fry-2pc": "food/Fish Fry - Kingfish.jpg",
  "kingfish-fry-4pc": "food/Fish Fry - Kingfish.jpg",
  "chonak-fry-1pc": "food/Fish Fry - Modso.jpg",
  "chonak-fry-2pc": "food/Fish Fry - Modso.jpg",
  "chonak-fry-4pc": "food/Fish Fry - Modso.jpg",
  "modso-fry-1pc": "food/Modso Fish Fry.jpg",
  "modso-fry-2pc": "food/Modso Fish Fry.jpg",
  "modso-fry-4pc": "food/Modso Fish Fry.jpg",
  "pomfret-fish-fry-1pc": "food/pomfret-fry.jpg",
  "dal-tadka": "food/Dal Tadka.jpg",
  "paneer-masala": "food/Paneer Masala.jpg",
  "paneer-tikka-masala": "food/Paneer Tikka Masala.jpg",
  "paneer-matter": "food/Paneer Matter.jpg",
  "shahi-paneer": "food/Sahi Paneer.jpg",
  "paneer-pasanda": "food/Paneer Pasanda.jpg",
  "paneer-butter-masala": "food/Paneer Butter Masala.jpg",
  "aloo-bendi": "food/Aloo Bendi.jpg",
  "aloo-matter": "food/Aloo Matar.jpg",
  "aloo-tikka-masala": "food/Aloo Tikka Masala.jpg",
  "aloo-gobi-masala": "food/Aloo Gobi Masala.jpg",
  "mix-veg": "food/Mix Veg.jpg",
  "veg-kolhapuri": "food/Veg Kolhapuri.jpg",
  "chicken-masala": "food/Chicken Masala.jpg",
  "mutton-masala": "food/Mutton Masala.jpg",
  "chicken-hyderabadi": "food/Chicken Hyderabadi.jpg",
  "mutton-hyderabadi": "food/Mutton Hyderabadi.jpg",
  "chicken-kolhapuri": "food/Chicken Kolhapuri.jpg",
  "mutton-kolhapuri": "food/Mutton Kolhapuri.jpg",
  "chicken-maguli": "food/Chicken Maguali.jpg",
  "mutton-maguli": "food/Mutton Maguali.jpg",
  "chicken-butter-masala": "food/Chicken Butter Masala.jpg",
  "mutton-butter-masala": "food/Mutton Masala.jpg",
  "chicken-tikka-masala": "food/Chicken Tikka Masala.jpg",
  "mutton-tikka-masala": "food/Mutton Tikka Masala.jpg",
  "chicken-sukha": "food/Chicken Suka.jpg",
  "mutton-sukha-main-course": "food/Mutton Suka.jpg",
  "chicken-handi": "food/Chicken Handi.jpg",
  "mutton-handi": "food/Mutton Handi.jpg",
  "mutton-sakuti": "food/Mutton Gosh.jpg",
  "mutton-gosh": "food/Mutton Gosh.jpg",
  "fish-gravy-kingfish-modso-chonak": "food/Fish-Curry.jpg",
  "fish-gravy-bangda-lepo": "food/Fish-Curry.jpg",
  "prawns-masala": "food/Prawans Masala.jpg",
  "egg-masala": "food/Egg Biryani.jpg",
  "rasam": "food/Rasam.jpeg",
  "veg-thali": "food/Veg Thali (2).jpg",
  "andhra-veg-thali": "food/Andhra Veg Thali.jpg",
  "dal-kichadi": "food/dal khichdi.jpg",
  "dal-chapati-rice": "food/Dal Chapati Rice.jpg",
  "curd-rice": "food/Curd Rice.jpg",
  "chapati": "food/Chapati.jpg",
  "chicken-thali": "food/Chicken Thali.jpg",
  "andhra-chicken-thali": "food/Andhra Chicken Meals.jpg",
  "fish-thali-lepo-bangda": "food/Bangada Thali.jpg",
  "fish-thali-chonak-modso": "food/Modso Thali.jpg",
  "fish-thali-kingfish": "food/KingFish Thali.jpeg",
  "fish-thali-pomfret": "food/Pomfret Thali.jpg",
  "prawns-thali": "food/Prawans Thali.jpg",
  "mutton-thali": "food/Mutton Thali.jpg",
  "veg-biryani": "food/Veg Biryani.jpg",
  "paneer-biryani": "food/Paneer Biryani.jpg",
  "jeera-rice": "food/Jeera Rice.jpg",
  "ghee-rice": "food/Jeera Rice.jpg",
  "plain-rice": "food/Plain Rice.jpg",
  "sambar-rice": "food/Sambar Rice.jpg",
  "masala-rice": "food/Masala Rice.jpg",
  "chicken-biryani-full": "food/Chicken Biryani.jpg",
  "chicken-biryani-half": "food/Chicken Biryani.jpg",
  "mutton-biryani": "food/Mutton Biryani.jpg",
  "prawns-biryani": "food/Prawns Biryani.jpg",
  "fish-fry-biryani": "food/Fish Fry Biryani.jpg",
  "egg-biryani": "food/Egg Biryani.jpg",
  "veg-fried-rice": "food/Veg Fried Rice (Szechwan).jpg",
  "szechwan-veg-fried-rice": "food/Veg Fried Rice (Szechwan).jpg",
  "veg-hakka-noodles": "food/Veg Hakka Noodles (Szechwan).jpg",
  "szechwan-veg-hakka-noodles": "food/Veg Hakka Noodles (Szechwan).jpg",
  "chicken-fried-rice": "food/Chicken Fried Rice (Szechwan).jpg",
  "szechwan-chicken-fried-rice": "food/Chicken Fried Rice (Szechwan).jpg",
  "chicken-hakka-noodles": "food/Chicken Hakka Noodles (Szechwan).jpg",
  "szechwan-chicken-hakka-noodles": "food/Chicken Hakka Noodles (Szechwan).jpg",
  "egg-fried-rice": "food/Egg Fried Rice (szechwan).jpg",
  "szechwan-egg-fried-rice": "food/Egg Fried Rice (szechwan).jpg",
  "egg-hakka-noodles": "food/Egg Hakka Noodles (szechwan).jpg",
  "szechwan-egg-hakka-noodles": "food/Egg Hakka Noodles (szechwan).jpg",
  "sea-food-hakka-noodles": "food/Veg Hakka Noodles (Szechwan).jpg",
  "sea-food-fried-rice": "food/Veg Fried Rice (Szechwan).jpg",
  "butter-chapati": "food/Butter Chapati.jpg",
  "veg-patties": "food/Veg Patties.jpg",
  "egg-patties": "food/Egg Patties.jpg",
  "chicken-patties": "food/Chicken Patties.jpg",
  "veg-rolls": "food/Veg Rolls.jpg",
  "samosa-2-pieces": "food/Samosa 2 Pieces.jpg",
  "chicken-spring-rolls": "food/Chicken Spring Rolls.jpg"
};

function dishImage(item){
  const id = item.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');
  return DISH_IMAGES[id] || 'food/Mix Veg.jpg';
}
const MENU_PAGE_IMAGES = [
  'TaNaa_Menu_Final_temp_Page_1.png',
  'TaNaa_Menu_Final_temp_Page_2.png',
  'TaNaa_Menu_Final_temp_Page_3.png',
  'TaNaa_Menu_Final_temp_Page_4.png',
  'TaNaa_Menu_Final_temp_Page_5.png'
];