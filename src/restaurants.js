export const restaurants = [
  { id: 1, name: "Kakinada Biryani House", rating: 4.5, time: 35, price: "₹200 for two", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500", type: "Biryani, South Indian", veg: false,
    menu: [
      { id: 101, name: "Chicken Biryani", price: 220, desc: "Spicy dum biryani with raita", veg: false },
      { id: 102, name: "Mutton Biryani", price: 320, desc: "Premium mutton dum biryani", veg: false },
      { id: 103, name: "Veg Biryani", price: 150, desc: "Fresh veg dum biryani", veg: true }
    ]},
  { id: 2, name: "Shannu Tiffins", rating: 4.2, time: 18, price: "₹100 for two", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500", type: "Tiffins, South Indian", veg: true,
    menu: [
      { id: 201, name: "Idli (4pcs)", price: 40, desc: "Soft idli with sambar", veg: true },
      { id: 202, name: "Masala Dosa", price: 60, desc: "Crispy dosa with potato masala", veg: true },
      { id: 203, name: "Poori", price: 50, desc: "Poori with potato curry", veg: true }
    ]},
  { id: 3, name: "Pizza Point Kakinada", rating: 4.4, time: 28, price: "₹300 for two", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500", type: "Pizza, Fast Food", veg: false,
    menu: [
      { id: 301, name: "Chicken Pizza", price: 299, desc: "Cheesy chicken pizza", veg: false },
      { id: 302, name: "Veg Pizza", price: 199, desc: "Loaded veg pizza", veg: true },
      { id: 303, name: "Garlic Bread", price: 99, desc: "Crispy garlic bread", veg: true }
    ]},
  { id: 4, name: "Babai Hotel", rating: 4.6, time: 25, price: "₹150 for two", image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500", type: "Meals, South Indian", veg: false,
    menu: [
      { id: 401, name: "Chicken Curry Meal", price: 180, desc: "Meals + chicken curry", veg: false },
      { id: 402, name: "Veg Meals", price: 100, desc: "Full veg meals", veg: true },
      { id: 403, name: "Fish Fry", price: 160, desc: "Crispy fish fry", veg: false }
    ]},
  { id: 5, name: "Subhadra Restaurant", rating: 4.3, time: 30, price: "₹250 for two", image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500", type: "North Indian, Chinese", veg: false,
    menu: [
      { id: 501, name: "Butter Chicken", price: 260, desc: "Creamy butter chicken", veg: false },
      { id: 502, name: "Paneer Butter Masala", price: 200, desc: "Paneer in creamy gravy", veg: true },
      { id: 503, name: "Hakka Noodles", price: 140, desc: "Veg hakka noodles", veg: true }
    ]},
  { id: 6, name: "Paradise Biryani", rating: 4.7, time: 40, price: "₹300 for two", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500", type: "Biryani, Hyderabadi", veg: false,
    menu: [
      { id: 601, name: "Hyderabadi Chicken Biryani", price: 280, desc: "Authentic Hyderabadi style", veg: false },
      { id: 602, name: "Family Pack Biryani", price: 599, desc: "Serves 4 people", veg: false },
      { id: 603, name: "Chicken 65", price: 180, desc: "Spicy chicken 65", veg: false }
    ]},
  { id: 7, name: "Sri Annapurna", rating: 4.1, time: 20, price: "₹120 for two", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500", type: "Veg, South Indian", veg: true,
    menu: [
      { id: 701, name: "Ghee Dosa", price: 70, desc: "Crispy ghee dosa", veg: true },
      { id: 702, name: "Pesarattu", price: 60, desc: "Moong dal dosa", veg: true },
      { id: 703, name: "Filter Coffee", price: 25, desc: "Hot filter coffee", veg: true }
    ]},
  { id: 8, name: "Burger King Kakinada", rating: 4.0, time: 22, price: "₹250 for two", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500", type: "Burger, Fast Food", veg: false,
    menu: [
      { id: 801, name: "Chicken Whopper", price: 199, desc: "Flame grilled burger", veg: false },
      { id: 802, name: "Veg Burger", price: 99, desc: "Crispy veg patty", veg: true },
      { id: 803, name: "French Fries", price: 89, desc: "Crispy fries", veg: true }
    ]},
  { id: 9, name: "Kakinada Sea Foods", rating: 4.8, time: 45, price: "₹400 for two", image: "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=500", type: "Sea Food, Coastal", veg: false,
    menu: [
      { id: 901, name: "Prawns Biryani", price: 350, desc: "Fresh prawns biryani", veg: false },
      { id: 902, name: "Fish Curry", price: 280, desc: "Andhra fish curry", veg: false },
      { id: 903, name: "Crab Fry", price: 400, desc: "Spicy crab fry", veg: false }
    ]},
  { id: 10, name: "Shannu Ice Creams", rating: 4.5, time: 15, price: "₹150 for two", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500", type: "Desserts, Ice Cream", veg: true,
    menu: [
      { id: 1001, name: "Chocolate Sundae", price: 120, desc: "Choco ice cream sundae", veg: true },
      { id: 1002, name: "Butterscotch", price: 100, desc: "Butterscotch ice cream", veg: true },
      { id: 1003, name: "Falooda", price: 140, desc: "Royal falooda", veg: true }
    ]}
];