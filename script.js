// ================= MENU DATA =================
const menuItemsData = [
    { name: "Chocolate Cake", img: "media/menuImg1.jpg", cutPrice: "$50.00", newPrice: "$30.00", rating: "⭐⭐⭐⭐⭐", discount: "40% Off" },
    { name: "Vanilla Sponge Cake", img: "media/menuImg2.jpg", cutPrice: "$45.00", newPrice: "$28.00", rating: "⭐⭐⭐⭐", discount: "35% Off" },
    { name: "Red Velvet Cake", img: "media/menuImg3.jpeg", cutPrice: "$60.00", newPrice: "$38.00", rating: "⭐⭐⭐⭐⭐", discount: "37% Off" },
    { name: "Black Forest Cake", img: "media/menuImg4.jpeg", cutPrice: "$55.00", newPrice: "$32.00", rating: "⭐⭐⭐⭐", discount: "42% Off" },
    { name: "Pineapple Cake", img: "media/menuImg5.jpeg", cutPrice: "$48.00", newPrice: "$29.00", rating: "⭐⭐⭐⭐", discount: "39% Off" },
    { name: "Blueberry Muffin", img: "media/menuImg6.jpeg", cutPrice: "$25.00", newPrice: "$15.00", rating: "⭐⭐⭐⭐⭐", discount: "40% Off" },
    { name: "Chocolate Cupcake", img: "media/menuImg7.jpeg", cutPrice: "$22.00", newPrice: "$14.00", rating: "⭐⭐⭐⭐", discount: "36% Off" },
    { name: "Strawberry Cupcake", img: "media/menuImg8.jpeg", cutPrice: "$22.00", newPrice: "$13.00", rating: "⭐⭐⭐⭐", discount: "41% Off" },
    { name: "Oreo Cupcake", img: "media/menuImg9.jpeg", cutPrice: "$24.00", newPrice: "$16.00", rating: "⭐⭐⭐⭐⭐", discount: "33% Off" },
    { name: "Sticky Bun", img: "media/menuImg10.jpeg", cutPrice: "$18.00", newPrice: "$12.00", rating: "⭐⭐⭐⭐", discount: "34% Off" },
    { name: "Chicken Patties", img: "media/menuImg11.jpeg", cutPrice: "$20.00", newPrice: "$14.00", rating: "⭐⭐⭐⭐", discount: "30% Off" },
    { name: "Mini Pizza", img: "media/menuImg12.jpeg", cutPrice: "$30.00", newPrice: "$20.00", rating: "⭐⭐⭐⭐⭐", discount: "33% Off" },
    { name: "Fudge Brownie", img: "media/menuImg13.jpeg", cutPrice: "$26.00", newPrice: "$18.00", rating: "⭐⭐⭐⭐", discount: "31% Off" },
    { name: "Chocolate Chip Cookie", img: "media/menuImg14.jpeg", cutPrice: "$15.00", newPrice: "$10.00", rating: "⭐⭐⭐⭐", discount: "33% Off" },
    { name: "Dry Cake Rusk", img: "media/menuImg15.jpeg", cutPrice: "$12.00", newPrice: "$8.00", rating: "⭐⭐⭐⭐", discount: "35% Off" },
    { name: "Mini Donuts", img: "media/menuImg16.jpeg", cutPrice: "$20.00", newPrice: "$14.00", rating: "⭐⭐⭐⭐⭐", discount: "30% Off" },
    { name: "Caramel Fudge Cake", img: "media/menuImg17.jpeg", cutPrice: "$58.00", newPrice: "$40.00", rating: "⭐⭐⭐⭐⭐", discount: "31% Off" },
    { name: "Butterscotch Cake", img: "media/menuImg18.jpeg", cutPrice: "$50.00", newPrice: "$35.00", rating: "⭐⭐⭐⭐", discount: "30% Off" },
    { name: "KitKat Cake", img: "media/menuImg19.jpeg", cutPrice: "$65.00", newPrice: "$45.00", rating: "⭐⭐⭐⭐⭐", discount: "31% Off" },
    { name: "Ferrero Rocher Cake", img: "media/menuImg20.jpeg", cutPrice: "$75.00", newPrice: "$52.00", rating: "⭐⭐⭐⭐⭐", discount: "31% Off" },
    { name: "Coffee Mocha Cake", img: "media/menuImg21.jpeg", cutPrice: "$55.00", newPrice: "$38.00", rating: "⭐⭐⭐⭐", discount: "31% Off" },
    { name: "Mango Delight Cake", img: "media/menuImg22.jpeg", cutPrice: "$52.00", newPrice: "$36.00", rating: "⭐⭐⭐⭐", discount: "31% Off" },
    { name: "Pistachio Cream Cake", img: "media/menuImg23.jpeg", cutPrice: "$60.00", newPrice: "$42.00", rating: "⭐⭐⭐⭐⭐", discount: "30% Off" },
    { name: "Hazelnut Crunch Cake", img: "media/menuImg24.jpeg", cutPrice: "$62.00", newPrice: "$43.00", rating: "⭐⭐⭐⭐", discount: "31% Off" },
    { name: "Strawberry Cheesecake", img: "media/menuImg25.jpeg", cutPrice: "$68.00", newPrice: "$48.00", rating: "⭐⭐⭐⭐⭐", discount: "29% Off" },
    { name: "Blueberry Cheesecake", img: "media/menuImg26.jpeg", cutPrice: "$70.00", newPrice: "$49.00", rating: "⭐⭐⭐⭐⭐", discount: "30% Off" },
    { name: "Lotus Biscoff Cake", img: "media/menuImg27.jpeg", cutPrice: "$72.00", newPrice: "$50.00", rating: "⭐⭐⭐⭐⭐", discount: "31% Off" },
    { name: "Milky Malt Cake", img: "media/menuImg28.jpeg", cutPrice: "$54.00", newPrice: "$37.00", rating: "⭐⭐⭐⭐", discount: "31% Off" },
    { name: "Beef Patties", img: "media/menuImg29.jpeg", cutPrice: "$22.00", newPrice: "$16.00", rating: "⭐⭐⭐⭐", discount: "27% Off" },
    { name: "Vegetable Patties", img: "media/menuImg30.jpeg", cutPrice: "$18.00", newPrice: "$13.00", rating: "⭐⭐⭐⭐", discount: "28% Off" },
    { name: "Cheese Patties", img: "media/menuImg31.jpeg", cutPrice: "$24.00", newPrice: "$17.00", rating: "⭐⭐⭐⭐⭐", discount: "29% Off" },
    { name: "Pizza Patties", img: "media/menuImg32.jpeg", cutPrice: "$26.00", newPrice: "$18.00", rating: "⭐⭐⭐⭐", discount: "31% Off" },
    { name: "Spicy Chicken Patties", img: "media/menuImg33.jpeg", cutPrice: "$25.00", newPrice: "$17.00", rating: "⭐⭐⭐⭐⭐", discount: "32% Off" },
    { name: "Plain Nimco Mix", img: "media/menuImg34.jpeg", cutPrice: "$10.00", newPrice: "$7.00", rating: "⭐⭐⭐⭐", discount: "30% Off" },
    { name: "Spicy Nimco Mix", img: "media/menuImg35.jpg", cutPrice: "$12.00", newPrice: "$8.00", rating: "⭐⭐⭐⭐⭐", discount: "33% Off" },
    { name: "Daal Moong", img: "media/menuImg36.jpg", cutPrice: "$8.00", newPrice: "$6.00", rating: "⭐⭐⭐⭐", discount: "25% Off" },
    { name: "Dal Moth", img: "media/menuImg37.jpg", cutPrice: "$9.00", newPrice: "$6.00", rating: "⭐⭐⭐⭐", discount: "33% Off" },
    { name: "Masala Peanuts", img: "media/menuImg38.jpg", cutPrice: "$7.00", newPrice: "$5.00", rating: "⭐⭐⭐⭐", discount: "29% Off" },
    { name: "Salted Peanuts", img: "media/menuImg39.jpg", cutPrice: "$6.00", newPrice: "$4.00", rating: "⭐⭐⭐⭐", discount: "33% Off" },
    { name: "Cornflakes Mix", img: "media/menuImg40.jpeg", cutPrice: "$11.00", newPrice: "$8.00", rating: "⭐⭐⭐⭐", discount: "27% Off" },
    { name: "Roasted Peanuts", img: "media/menuImg41.jpg", cutPrice: "$8.00", newPrice: "$6.00", rating: "⭐⭐⭐⭐⭐", discount: "25% Off" },
    { name: "Salty Potato Sticks", img: "media/menuImg42.jpg", cutPrice: "$9.00", newPrice: "$6.00", rating: "⭐⭐⭐⭐", discount: "33% Off" },
    { name: "Black Pepper Potato Sticks", img: "media/menuImg43.jpg", cutPrice: "$13.00", newPrice: "$9.00", rating: "⭐⭐⭐⭐⭐", discount: "31% Off" },
    { name: "Spicy Potato Sticks", img: "media/menuImg44.jpg", cutPrice: "$8.00", newPrice: "$6.00", rating: "⭐⭐⭐⭐", discount: "25% Off" },
    { name: "Potato Crisps", img: "media/menuImg45.jpg", cutPrice: "$12.00", newPrice: "$9.00", rating: "⭐⭐⭐⭐", discount: "25% Off" },
    { name: "Potato Crinkles Spicy", img: "media/menuImg46.jpg", cutPrice: "$10.00", newPrice: "$7.00", rating: "⭐⭐⭐⭐", discount: "30% Off" },
    { name: "Potato Crisps Spicy", img: "media/menuImg47.jpg", cutPrice: "$15.00", newPrice: "$11.00", rating: "⭐⭐⭐⭐⭐", discount: "27% Off" },
    { name: "Moong Dal Papad", img: "media/menuImg48.jpg", cutPrice: "$9.00", newPrice: "$6.00", rating: "⭐⭐⭐⭐", discount: "33% Off" },
    { name: "Rice Papad", img: "media/menuImg49.jpg", cutPrice: "$7.00", newPrice: "$5.00", rating: "⭐⭐⭐⭐", discount: "29% Off" },
    { name: "Gulab Jamun", img: "media/menuImg50.jpeg", cutPrice: "$20.00", newPrice: "$15.00", rating: "⭐⭐⭐⭐⭐", discount: "25% Off" },
    { name: "Rasgulla", img: "media/menuImg51.jpeg", cutPrice: "$18.00", newPrice: "$13.00", rating: "⭐⭐⭐⭐", discount: "28% Off" },
    { name: "Barfi", img: "media/menuImg52.jpeg", cutPrice: "$25.00", newPrice: "$18.00", rating: "⭐⭐⭐⭐⭐", discount: "28% Off" }
    // Commented...
    // {name:"Kaju Katli",img:"media/menuImg53.jpeg",cutPrice:"$40.00",newPrice:"$30.00",rating:"⭐⭐⭐⭐⭐",discount:"25% Off"},
    // {name:"Motichoor Ladoo",img:"media/menuImg54.jpeg",cutPrice:"$22.00",newPrice:"$16.00",rating:"⭐⭐⭐⭐",discount:"27% Off"},
    // {name:"Besan Ladoo",img:"media/menuImg55.jpeg",cutPrice:"$20.00",newPrice:"$14.00",rating:"⭐⭐⭐⭐",discount:"30% Off"},
    // {name:"Milk Cake",img:"media/menuImg56.jpeg",cutPrice:"$28.00",newPrice:"$20.00",rating:"⭐⭐⭐⭐⭐",discount:"29% Off"},
    // {name:"Cham Cham",img:"media/menuImg57.jpeg",cutPrice:"$24.00",newPrice:"$18.00",rating:"⭐⭐⭐⭐",discount:"25% Off"},
    // {name:"Kalakand",img:"media/menuImg58.jpeg",cutPrice:"$30.00",newPrice:"$22.00",rating:"⭐⭐⭐⭐⭐",discount:"27% Off"},
    // {name:"Jalebi",img:"media/menuImg59.jpeg",cutPrice:"$15.00",newPrice:"$11.00",rating:"⭐⭐⭐⭐",discount:"27% Off"},
    // {name:"Imarti",img:"media/menuImg60.jpeg",cutPrice:"$18.00",newPrice:"$13.00",rating:"⭐⭐⭐⭐",discount:"28% Off"},
    // {name:"Balushahi",img:"media/menuImg61.jpeg",cutPrice:"$22.00",newPrice:"$16.00",rating:"⭐⭐⭐⭐",discount:"27% Off"},
    // {name:"Peda",img:"media/menuImg62.jpeg",cutPrice:"$20.00",newPrice:"$15.00",rating:"⭐⭐⭐⭐⭐",discount:"25% Off"},
    // {name:"Soan Papdi",img:"media/menuImg63.jpeg",cutPrice:"$16.00",newPrice:"$12.00",rating:"⭐⭐⭐⭐",discount:"25% Off"},
    // {name:"Gajar Halwa",img:"media/menuImg64.jpeg",cutPrice:"$26.00",newPrice:"$19.00",rating:"⭐⭐⭐⭐⭐",discount:"27% Off"},
    // {name:"Badam Halwa",img:"media/menuImg65.jpeg",cutPrice:"$35.00",newPrice:"$26.00",rating:"⭐⭐⭐⭐⭐",discount:"26% Off"},
    // {name:"Coconut Barfi",img:"media/menuImg66.jpeg",cutPrice:"$24.00",newPrice:"$18.00",rating:"⭐⭐⭐⭐",discount:"25% Off"},
    // {name:"Anjeer Barfi",img:"media/menuImg67.jpeg",cutPrice:"$38.00",newPrice:"$28.00",rating:"⭐⭐⭐⭐⭐",discount:"26% Off"},
    // {name:"Patisa",img:"media/menuImg68.jpeg",cutPrice:"$22.00",newPrice:"$16.00",rating:"⭐⭐⭐⭐",discount:"27% Off"},
    // {name:"Khoya Barfi",img:"media/menuImg69.jpeg",cutPrice:"$28.00",newPrice:"$21.00",rating:"⭐⭐⭐⭐",discount:"25% Off"},
    // {name:"Chocolate Barfi",img:"media/menuImg70.jpeg",cutPrice:"$30.00",newPrice:"$22.00",rating:"⭐⭐⭐⭐⭐",discount:"27% Off"},
    // {name:"Dry Fruit Ladoo",img:"media/menuImg71.jpeg",cutPrice:"$36.00",newPrice:"$27.00",rating:"⭐⭐⭐⭐⭐",discount:"25% Off"},
    // {name:"Rabri",img:"media/menuImg72.jpeg",cutPrice:"$25.00",newPrice:"$18.00",rating:"⭐⭐⭐⭐",discount:"28% Off"},
    // {name:"French Fries",img:"media/menuImg73.jpeg",cutPrice:"$12.00",newPrice:"$9.00",rating:"⭐⭐⭐⭐",discount:"25% Off"},
    // {name:"Onion Rings",img:"media/menuImg74.jpeg",cutPrice:"$14.00",newPrice:"$10.00",rating:"⭐⭐⭐⭐",discount:"29% Off"},
    // {name:"Chicken Nuggets",img:"media/menuImg75.jpeg",cutPrice:"$20.00",newPrice:"$15.00",rating:"⭐⭐⭐⭐⭐",discount:"25% Off"},
    // {name:"Zinger Strips",img:"media/menuImg76.jpeg",cutPrice:"$24.00",newPrice:"$18.00",rating:"⭐⭐⭐⭐⭐",discount:"25% Off"},
    // {name:"Samosa",img:"media/menuImg77.jpeg",cutPrice:"$10.00",newPrice:"$7.00",rating:"⭐⭐⭐⭐",discount:"30% Off"},
    // {name:"Spring Rolls",img:"media/menuImg78.jpeg",cutPrice:"$18.00",newPrice:"$13.00",rating:"⭐⭐⭐⭐",discount:"28% Off"},
    // {name:"Chicken Wings",img:"media/menuImg79.jpeg",cutPrice:"$28.00",newPrice:"$21.00",rating:"⭐⭐⭐⭐⭐",discount:"25% Off"},
    // {name:"Mozzarella Sticks",img:"media/menuImg80.jpeg",cutPrice:"$22.00",newPrice:"$16.00",rating:"⭐⭐⭐⭐",discount:"27% Off"},
    // {name:"Fish Fingers",img:"media/menuImg81.jpeg",cutPrice:"$26.00",newPrice:"$19.00",rating:"⭐⭐⭐⭐",discount:"27% Off"},
    // {name:"Shami Kebab",img:"media/menuImg82.jpeg",cutPrice:"$18.00",newPrice:"$13.00",rating:"⭐⭐⭐⭐",discount:"28% Off"},
    // {name:"Pakora Mix",img:"media/menuImg83.jpeg",cutPrice:"$15.00",newPrice:"$11.00",rating:"⭐⭐⭐⭐",discount:"27% Off"},
    // {name:"Cheese Balls",img:"media/menuImg84.jpeg",cutPrice:"$20.00",newPrice:"$15.00",rating:"⭐⭐⭐⭐⭐",discount:"25% Off"},
    // {name:"Butter Cookies",img:"media/menuImg85.jpeg",cutPrice:"$14.00",newPrice:"$10.00",rating:"⭐⭐⭐⭐",discount:"29% Off"},
    // {name:"Chocolate Biscuits",img:"media/menuImg86.jpeg",cutPrice:"$16.00",newPrice:"$12.00",rating:"⭐⭐⭐⭐",discount:"25% Off"},
    // {name:"Oatmeal Cookies",img:"media/menuImg87.jpeg",cutPrice:"$18.00",newPrice:"$13.00",rating:"⭐⭐⭐⭐⭐",discount:"28% Off"},
    // {name:"Coconut Biscuits",img:"media/menuImg88.jpeg",cutPrice:"$15.00",newPrice:"$11.00",rating:"⭐⭐⭐⭐",discount:"27% Off"},
    // {name:"Almond Cookies",img:"media/menuImg89.jpeg",cutPrice:"$20.00",newPrice:"$15.00",rating:"⭐⭐⭐⭐⭐",discount:"25% Off"},
    // {name:"Jeera Biscuits",img:"media/menuImg90.jpeg",cutPrice:"$12.00",newPrice:"$9.00",rating:"⭐⭐⭐⭐",discount:"25% Off"},
    // {name:"Cashew Cookies",img:"media/menuImg91.jpeg",cutPrice:"$22.00",newPrice:"$16.00",rating:"⭐⭐⭐⭐⭐",discount:"27% Off"},
    // {name:"Pistachio Biscuits",img:"media/menuImg92.jpeg",cutPrice:"$24.00",newPrice:"$18.00",rating:"⭐⭐⭐⭐⭐",discount:"25% Off"}
];

// ================= PRODUCT DATABASE =================
const products = [
    { id: 1, name: "Chocolate Cake", image: "media/menuImg1.jpg", oldPrice: "$50.00", newPrice: "$30.00", description: "Rich, moist chocolate cake layered with creamy chocolate frosting. Perfect for celebrations and chocolate lovers.", features: [{ title: "Moist Texture", text: "Soft and fluffy chocolate sponge." }, { title: "Chocolate Frosting", text: "Smooth and creamy chocolate layers." }] },
    { id: 2, name: "Vanilla Sponge Cake", image: "media/menuImg2.jpg", oldPrice: "$45.00", newPrice: "$28.00", description: "Light and airy vanilla sponge cake with a delicate aroma and soft crumb.", features: [{ title: "Classic Vanilla", text: "Premium vanilla flavor." }, { title: "Soft Sponge", text: "Fluffy and moist texture." }] },
    { id: 3, name: "Red Velvet Cake", image: "media/menuImg3.jpeg", oldPrice: "$60.00", newPrice: "$38.00", description: "Vibrant red cake with a hint of cocoa, layered with rich cream cheese frosting.", features: [{ title: "Velvety Crumb", text: "Soft texture with mild cocoa." }, { title: "Cream Cheese Frosting", text: "Tangy and smooth topping." }] },
    { id: 4, name: "Black Forest Cake", image: "media/menuImg4.jpeg", oldPrice: "$55.00", newPrice: "$32.00", description: "Chocolate sponge layered with whipped cream and cherries.", features: [{ title: "Chocolate Layers", text: "Rich chocolate sponge." }, { title: "Cherry Filling", text: "Fresh cherries and cream." }] },
    { id: 5, name: "Pineapple Cake", image: "media/menuImg5.jpeg", oldPrice: "$48.00", newPrice: "$29.00", description: "Refreshing pineapple cake with soft sponge and whipped cream.", features: [{ title: "Tropical Flavor", text: "Real pineapple taste." }, { title: "Light Cream", text: "Smooth whipped topping." }] },
    { id: 6, name: "Blueberry Muffin", image: "media/menuImg6.jpeg", oldPrice: "$25.00", newPrice: "$15.00", description: "Soft muffin bursting with juicy blueberries.", features: [{ title: "Fresh Blueberries", text: "Naturally sweet berries." }, { title: "Moist Crumb", text: "Soft baked texture." }] },
    { id: 7, name: "Chocolate Cupcake", image: "media/menuImg7.jpeg", oldPrice: "$22.00", newPrice: "$14.00", description: "Rich chocolate cupcake topped with creamy frosting.", features: [{ title: "Chocolate Flavor", text: "Deep cocoa taste." }, { title: "Creamy Frosting", text: "Smooth chocolate topping." }] },
    { id: 8, name: "Strawberry Cupcake", image: "media/menuImg8.jpeg", oldPrice: "$22.00", newPrice: "$13.00", description: "Light cupcake infused with sweet strawberry flavor.", features: [{ title: "Strawberry Essence", text: "Fresh fruity taste." }, { title: "Soft Base", text: "Fluffy baked cupcake." }] },
    { id: 9, name: "Oreo Cupcake", image: "media/menuImg9.jpeg", oldPrice: "$24.00", newPrice: "$16.00", description: "Chocolate cupcake blended with Oreo cookie crunch.", features: [{ title: "Cookie Crunch", text: "Crushed Oreo pieces." }, { title: "Creamy Frosting", text: "Smooth topping finish." }] },
    { id: 10, name: "Sticky Bun", image: "media/menuImg10.jpeg", oldPrice: "$18.00", newPrice: "$12.00", description: "Soft bun coated in sweet caramel glaze.", features: [{ title: "Caramel Coating", text: "Sweet sticky glaze." }, { title: "Soft Dough", text: "Fluffy interior." }] },
    { id: 11, name: "Chicken Patties", image: "media/menuImg11.jpeg", oldPrice: "$20.00", newPrice: "$14.00", description: "Flaky pastry filled with seasoned chicken.", features: [{ title: "Flaky Crust", text: "Golden crispy layers." }, { title: "Savory Filling", text: "Spiced chicken mix." }] },
    { id: 12, name: "Mini Pizza", image: "media/menuImg12.jpeg", oldPrice: "$30.00", newPrice: "$20.00", description: "Bite-sized pizza topped with cheese and sauce.", features: [{ title: "Cheesy Topping", text: "Melted mozzarella." }, { title: "Soft Base", text: "Crispy yet soft crust." }] },
    { id: 13, name: "Fudge Brownie", image: "media/menuImg13.jpeg", oldPrice: "$26.00", newPrice: "$18.00", description: "Dense chocolate brownie with gooey center.", features: [{ title: "Fudgy Center", text: "Soft and rich inside." }, { title: "Chocolate Taste", text: "Intense cocoa flavor." }] },
    { id: 14, name: "Chocolate Chip Cookie", image: "media/menuImg14.jpeg", oldPrice: "$15.00", newPrice: "$10.00", description: "Classic cookie loaded with chocolate chips.", features: [{ title: "Crispy Edges", text: "Golden baked texture." }, { title: "Chewy Center", text: "Soft chocolate filling." }] },
    { id: 15, name: "Dry Cake Rusk", image: "media/menuImg15.jpeg", oldPrice: "$12.00", newPrice: "$8.00", description: "Twice-baked crunchy cake slices perfect with tea.", features: [{ title: "Crunchy Texture", text: "Perfect tea-time snack." }, { title: "Light Sweetness", text: "Balanced flavor." }] },
    { id: 16, name: "Mini Donuts", image: "media/menuImg16.jpeg", oldPrice: "$20.00", newPrice: "$14.00", description: "Soft bite-sized donuts lightly glazed.", features: [{ title: "Soft & Sweet", text: "Fluffy dough texture." }, { title: "Light Glaze", text: "Delicate sugary coating." }] },
    { id: 17, name: "Caramel Fudge Cake", image: "media/menuImg17.jpeg", oldPrice: "$58.00", newPrice: "$40.00", description: "Rich cake layered with caramel and fudge frosting.", features: [{ title: "Caramel Layer", text: "Sweet buttery taste." }, { title: "Fudge Frosting", text: "Thick chocolate topping." }] },
    { id: 18, name: "Butterscotch Cake", image: "media/menuImg18.jpeg", oldPrice: "$50.00", newPrice: "$35.00", description: "Moist cake with creamy butterscotch flavor.", features: [{ title: "Butterscotch Cream", text: "Sweet caramel notes." }, { title: "Soft Layers", text: "Tender baked sponge." }] },
    { id: 19, name: "KitKat Cake", image: "media/menuImg19.jpeg", oldPrice: "$65.00", newPrice: "$45.00", description: "Chocolate cake decorated with KitKat bars.", features: [{ title: "Chocolate Layers", text: "Rich cocoa sponge." }, { title: "KitKat Topping", text: "Crunchy chocolate bars." }] },
    { id: 20, name: "Ferrero Rocher Cake", image: "media/menuImg20.jpeg", oldPrice: "$75.00", newPrice: "$52.00", description: "Premium cake inspired by Ferrero Rocher flavor.", features: [{ title: "Hazelnut Cream", text: "Nutty chocolate taste." }, { title: "Luxury Finish", text: "Ferrero-style decoration." }] },
    { id: 21, name: "Coffee Mocha Cake", image: "media/menuImg21.jpeg", oldPrice: "$55.00", newPrice: "$38.00", description: "Blend of coffee and chocolate flavors in soft cake.", features: [{ title: "Mocha Flavor", text: "Coffee infused sponge." }, { title: "Creamy Frosting", text: "Smooth mocha topping." }] },
    { id: 22, name: "Mango Delight Cake", image: "media/menuImg22.jpeg", oldPrice: "$52.00", newPrice: "$36.00", description: "Fresh mango flavored creamy cake.", features: [{ title: "Mango Pulp", text: "Real mango flavor." }, { title: "Smooth Cream", text: "Light whipped topping." }] },
    { id: 23, name: "Pistachio Cream Cake", image: "media/menuImg23.jpeg", oldPrice: "$60.00", newPrice: "$42.00", description: "Creamy pistachio flavored layered cake.", features: [{ title: "Nutty Flavor", text: "Rich pistachio cream." }, { title: "Soft Sponge", text: "Light airy layers." }] },
    { id: 24, name: "Hazelnut Crunch Cake", image: "media/menuImg24.jpeg", oldPrice: "$62.00", newPrice: "$43.00", description: "Chocolate cake with crunchy hazelnut topping.", features: [{ title: "Crunchy Nuts", text: "Roasted hazelnuts." }, { title: "Chocolate Base", text: "Rich sponge cake." }] },
    { id: 25, name: "Strawberry Cheesecake", image: "media/menuImg25.jpeg", oldPrice: "$68.00", newPrice: "$48.00", description: "Creamy cheesecake topped with strawberry glaze.", features: [{ title: "Cream Cheese Base", text: "Rich and smooth." }, { title: "Strawberry Topping", text: "Sweet fruity layer." }] },
    { id: 26, name: "Blueberry Cheesecake", image: "media/menuImg26.jpeg", oldPrice: "$70.00", newPrice: "$49.00", description: "Cheesecake layered with blueberry compote.", features: [{ title: "Blueberry Layer", text: "Sweet tangy topping." }, { title: "Creamy Texture", text: "Smooth baked base." }] },
    { id: 27, name: "Lotus Biscoff Cake", image: "media/menuImg27.jpeg", oldPrice: "$72.00", newPrice: "$50.00", description: "Cake infused with Lotus Biscoff flavor.", features: [{ title: "Biscoff Spread", text: "Caramelized biscuit taste." }, { title: "Creamy Frosting", text: "Smooth and sweet." }] },
    { id: 28, name: "Milky Malt Cake", image: "media/menuImg28.jpeg", oldPrice: "$54.00", newPrice: "$37.00", description: "Soft cake blended with malt and milk flavor.", features: [{ title: "Malt Flavor", text: "Rich milky sweetness." }, { title: "Light Texture", text: "Fluffy baked sponge." }] },
    { id: 29, name: "Beef Patties", image: "media/menuImg29.jpeg", oldPrice: "$22.00", newPrice: "$16.00", description: "Flaky pastry filled with seasoned minced beef.", features: [{ title: "Flaky Crust", text: "Golden layered pastry." }, { title: "Savory Beef Filling", text: "Spiced minced beef inside." }] },
    { id: 30, name: "Vegetable Patties", image: "media/menuImg30.jpeg", oldPrice: "$18.00", newPrice: "$13.00", description: "Crispy pastry stuffed with mixed vegetables.", features: [{ title: "Veggie Mix", text: "Seasoned mixed vegetables." }, { title: "Crispy Layers", text: "Light and flaky crust." }] },
    { id: 31, name: "Cheese Patties", image: "media/menuImg31.jpeg", oldPrice: "$24.00", newPrice: "$17.00", description: "Golden puff pastry filled with melted cheese.", features: [{ title: "Cheesy Center", text: "Rich melted cheese filling." }, { title: "Flaky Texture", text: "Crisp pastry shell." }] },
    { id: 32, name: "Pizza Patties", image: "media/menuImg32.jpeg", oldPrice: "$26.00", newPrice: "$18.00", description: "Pastry stuffed with pizza-style sauce and cheese.", features: [{ title: "Pizza Flavor", text: "Tomato sauce and herbs." }, { title: "Cheese Filling", text: "Stretchy melted cheese." }] },
    { id: 33, name: "Spicy Chicken Patties", image: "media/menuImg33.jpeg", oldPrice: "$25.00", newPrice: "$17.00", description: "Crispy pastry filled with spicy chicken mixture.", features: [{ title: "Spicy Filling", text: "Hot and flavorful chicken." }, { title: "Golden Crust", text: "Perfectly baked layers." }] },
    { id: 34, name: "Plain Nimco Mix", image: "media/menuImg34.jpeg", oldPrice: "$10.00", newPrice: "$7.00", description: "Crunchy traditional snack mix with mild seasoning.", features: [{ title: "Crispy Mix", text: "Variety of crunchy bites." }, { title: "Lightly Salted", text: "Balanced mild flavor." }] },
    { id: 35, name: "Spicy Nimco Mix", image: "media/menuImg35.jpg", oldPrice: "$12.00", newPrice: "$8.00", description: "Crunchy nimco mix with bold spicy seasoning.", features: [{ title: "Spicy Flavor", text: "Hot and tangy seasoning." }, { title: "Crunchy Texture", text: "Crisp snack mix." }] },
    { id: 36, name: "Daal Moong", image: "media/menuImg36.jpg", oldPrice: "$8.00", newPrice: "$6.00", description: "Crispy fried moong lentils with light seasoning.", features: [{ title: "Crunchy Lentils", text: "Perfect tea-time snack." }, { title: "Light Spice", text: "Mild salted taste." }] },
    { id: 37, name: "Dal Moth", image: "media/menuImg37.jpg", oldPrice: "$9.00", newPrice: "$6.00", description: "Spicy crunchy lentil mix snack.", features: [{ title: "Spiced Mix", text: "Traditional savory flavor." }, { title: "Crisp Texture", text: "Crunchy and light." }] },
    { id: 38, name: "Masala Peanuts", image: "media/menuImg38.jpg", oldPrice: "$7.00", newPrice: "$5.00", description: "Peanuts coated in flavorful masala spices.", features: [{ title: "Bold Masala", text: "Spicy seasoning blend." }, { title: "Crunchy Peanuts", text: "Roasted to perfection." }] },
    { id: 39, name: "Salted Peanuts", image: "media/menuImg39.jpg", oldPrice: "$6.00", newPrice: "$4.00", description: "Classic salted roasted peanuts.", features: [{ title: "Simple & Classic", text: "Lightly salted taste." }, { title: "Crunchy Bite", text: "Fresh roasted peanuts." }] },
    { id: 40, name: "Cornflakes Mix", image: "media/menuImg40.jpeg", oldPrice: "$11.00", newPrice: "$8.00", description: "Crunchy cornflakes blended with savory spices.", features: [{ title: "Corn Crunch", text: "Crispy cornflakes base." }, { title: "Savory Seasoning", text: "Lightly spiced mix." }] },
    { id: 41, name: "Roasted Peanuts", image: "media/menuImg41.jpg", oldPrice: "$8.00", newPrice: "$6.00", description: "Fresh dry-roasted peanuts with natural flavor.", features: [{ title: "Roasted Fresh", text: "Natural peanut taste." }, { title: "Healthy Snack", text: "High-protein option." }] },
    { id: 42, name: "Salty Potato Sticks", image: "media/menuImg42.jpg", oldPrice: "$9.00", newPrice: "$6.00", description: "Thin crispy salted potato sticks.", features: [{ title: "Crispy Texture", text: "Crunchy thin slices." }, { title: "Light Salt", text: "Classic salted flavor." }] },
    { id: 43, name: "Black Pepper Potato Sticks", image: "media/menuImg43.jpg", oldPrice: "$13.00", newPrice: "$9.00", description: "Potato sticks seasoned with black pepper.", features: [{ title: "Pepper Kick", text: "Bold black pepper taste." }, { title: "Crunchy Cut", text: "Thin crispy sticks." }] },
    { id: 44, name: "Spicy Potato Sticks", image: "media/menuImg44.jpg", oldPrice: "$8.00", newPrice: "$6.00", description: "Crispy potato sticks with spicy seasoning.", features: [{ title: "Spicy Flavor", text: "Hot masala taste." }, { title: "Crunchy Snack", text: "Perfect party snack." }] },
    { id: 45, name: "Potato Crisps", image: "media/menuImg45.jpg", oldPrice: "$12.00", newPrice: "$9.00", description: "Thin sliced crispy potato chips.", features: [{ title: "Thin & Crispy", text: "Light crunchy slices." }, { title: "Classic Flavor", text: "Perfectly salted." }] },
    { id: 46, name: "Potato Crinkles Spicy", image: "media/menuImg46.jpg", oldPrice: "$10.00", newPrice: "$7.00", description: "Crinkle-cut spicy potato chips.", features: [{ title: "Crinkle Cut", text: "Thick ridged slices." }, { title: "Spicy Taste", text: "Hot seasoning blend." }] },
    { id: 47, name: "Potato Crisps Spicy", image: "media/menuImg47.jpg", oldPrice: "$15.00", newPrice: "$11.00", description: "Extra crispy chips with spicy flavor.", features: [{ title: "Extra Crunch", text: "Crispier texture." }, { title: "Spicy Kick", text: "Bold seasoning." }] },
    { id: 48, name: "Moong Dal Papad", image: "media/menuImg48.jpg", oldPrice: "$9.00", newPrice: "$6.00", description: "Thin crispy papad made from moong dal.", features: [{ title: "Traditional Taste", text: "Authentic lentil papad." }, { title: "Crispy & Light", text: "Perfect with meals." }] },
    { id: 49, name: "Rice Papad", image: "media/menuImg49.jpg", oldPrice: "$7.00", newPrice: "$5.00", description: "Crunchy papad made from rice flour.", features: [{ title: "Rice Base", text: "Light and crispy." }, { title: "Mild Flavor", text: "Perfect snack or side." }] },
    { id: 50, name: "Gulab Jamun", image: "media/menuImg50.jpeg", oldPrice: "$20.00", newPrice: "$15.00", description: "Soft milk-based sweet soaked in sugar syrup.", features: [{ title: "Soft & Juicy", text: "Melt-in-mouth texture." }, { title: "Sweet Syrup", text: "Rich sugar syrup soak." }] },
    { id: 51, name: "Rasgulla", image: "media/menuImg51.jpeg", oldPrice: "$18.00", newPrice: "$13.00", description: "Spongy cottage cheese balls soaked in syrup.", features: [{ title: "Spongy Texture", text: "Soft and airy sweet." }, { title: "Sweet Syrup", text: "Light sugar sweetness." }] },
    { id: 52, name: "Barfi", image: "media/menuImg52.jpeg", oldPrice: "$25.00", newPrice: "$18.00", description: "Traditional milk-based sweet cut into squares.", features: [{ title: "Milk Richness", text: "Dense and sweet." }, { title: "Classic Dessert", text: "Traditional festive sweet." }] }
    // Commented... (But check names and other data in this list.)
    // {id:53,name:"Chicken Burger",image:"media/menuImg53.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Chicken Burgers feature tender, well-seasoned chicken patties with fresh veggies and sauces in a soft bun. They are filling, flavorful, and ideal for lunch or snack.",features:[{title:"Tender Chicken:",text:"Juicy, spiced chicken patty."},{title:"Fresh & Crisp:",text:"Vegetables and sauces for balance."}]},
    // {id:54,name:"Double Cheese Burger",image:"media/menuImg54.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Double Cheese Burgers have two layers of juicy patties with melted cheese, fresh veggies, and sauces. They are indulgent, filling, and perfect for cheese lovers.",features:[{title:"Double Patties:",text:"Extra meaty goodness."},{title:"Extra Cheese:",text:"Layered melted cheese for richness."}]},
    // {id:55,name:"French Fries",image:"media/menuImg55.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"French Fries are golden, crispy, and perfectly salted potato strips. Ideal as a snack or side, they are crunchy on the outside and soft on the inside.",features:[{title:"Crispy Texture:",text:"Golden exterior with soft interior."},{title:"Perfectly Seasoned:",text:"Lightly salted for taste."}]},
    // {id:56,name:"Onion Rings",image:"media/menuImg56.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Onion Rings are crispy, golden-brown rings of onion coated in batter. Perfect as a snack or side, they are crunchy, flavorful, and irresistible.",features:[{title:"Crispy Batter:",text:"Golden, crunchy coating."},{title:"Sweet Onions:",text:"Soft, flavorful onion inside."}]},
    // {id:57,name:"Chicken Nuggets",image:"media/menuImg57.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Chicken Nuggets are bite-sized pieces of tender chicken coated in a crispy batter. Ideal for snacks or meals, they are savory, crunchy, and easy to enjoy.",features:[{title:"Crispy Exterior:",text:"Golden, crunchy coating."},{title:"Juicy Chicken:",text:"Tender, flavorful meat inside."}]},
    // {id:58,name:"Mozzarella Sticks",image:"media/menuImg58.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Mozzarella Sticks are crispy, golden fried cheese sticks. Perfect as a snack or appetizer, they offer gooey, melted cheese inside a crunchy coating.",features:[{title:"Gooey Cheese:",text:"Soft, melted mozzarella inside."},{title:"Crispy Coating:",text:"Golden, crunchy exterior."}]},
    // {id:59,name:"Veg Spring Roll",image:"media/menuImg59.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Veg Spring Rolls are crispy, golden rolls filled with a mix of seasoned vegetables. Perfect as appetizers or snacks, they are crunchy, light, and flavorful.",features:[{title:"Crispy Exterior:",text:"Thin, crunchy wrapper."},{title:"Savory Veggies:",text:"Spiced vegetable filling."}]},
    // {id:60,name:"Chicken Spring Roll",image:"media/menuImg60.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Chicken Spring Rolls are golden, crispy rolls stuffed with seasoned chicken and vegetables. Perfect as appetizers or snacks, they are crunchy, flavorful, and satisfying.",features:[{title:"Crispy Wrapper:",text:"Golden, crunchy exterior."},{title:"Seasoned Chicken Filling:",text:"Tender chicken with spices and veggies."}]},
    // {id:61,name:"Chocolate Milkshake",image:"media/menuImg61.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Chocolate Milkshakes are creamy, sweet beverages made with chocolate syrup and milk. Perfect for a dessert drink or refreshment, they are smooth and indulgent.",features:[{title:"Rich Chocolate:",text:"Intense cocoa flavor for chocolate lovers."},{title:"Creamy Texture:",text:"Smooth, thick, and satisfying."}]},
    // {id:62,name:"Vanilla Milkshake",image:"media/menuImg62.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Vanilla Milkshakes are sweet, creamy beverages made with vanilla ice cream and milk. Ideal for a refreshing treat, they are smooth, thick, and delicious.",features:[{title:"Classic Vanilla:",text:"Sweet, aromatic flavor."},{title:"Smooth & Creamy:",text:"Thick, indulgent texture."}]},
    // {id:63,name:"Strawberry Milkshake",image:"media/menuImg63.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Strawberry Milkshakes are fruity, creamy beverages made with fresh strawberries, ice cream, and milk. Perfect for a refreshing and sweet treat.",features:[{title:"Fresh Strawberries:",text:"Natural fruity flavor."},{title:"Creamy & Sweet:",text:"Smooth, indulgent texture."}]},
    // {id:64,name:"Cold Coffee",image:"media/menuImg64.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Cold Coffee is a chilled, refreshing coffee drink made with brewed coffee, milk, and ice. Perfect for a morning boost or afternoon refreshment.",features:[{title:"Refreshing & Cool:",text:"Perfect iced beverage."},{title:"Rich Coffee Flavor:",text:"Bold, aromatic taste."}]},
    // {id:65,name:"Lemonade",image:"media/menuImg65.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Lemonade is a light, refreshing drink made with fresh lemon juice, water, and sugar. Ideal for hot days, it is tangy, sweet, and revitalizing.",features:[{title:"Tangy & Sweet:",text:"Balanced citrus flavor."},{title:"Refreshing:",text:"Cool and revitalizing."}]},
    // {id:66,name:"Orange Juice",image:"media/menuImg66.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Orange Juice is freshly squeezed or prepared juice from ripe oranges. Perfect for breakfast or a vitamin boost, it is sweet, tangy, and fresh.",features:[{title:"Fresh & Natural:",text:"Made from ripe oranges."},{title:"Vitamin C Rich:",text:"Healthy and revitalizing."}]},
    // {id:67,name:"Apple Juice",image:"media/menuImg67.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Apple Juice is sweet, refreshing juice made from fresh apples. Ideal for a healthy drink, it is light, flavorful, and naturally sweet.",features:[{title:"Natural Sweetness:",text:"Made from fresh apples."},{title:"Refreshing Drink:",text:"Light and invigorating."}]},
    // {id:68,name:"Mango Juice",image:"media/menuImg68.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Mango Juice is a tropical, sweet beverage made from ripe mangoes. Perfect for a fruity refreshment, it is rich, smooth, and aromatic.",features:[{title:"Tropical Flavor:",text:"Sweet, ripe mango taste."},{title:"Smooth & Refreshing:",text:"Thick, satisfying texture."}]},
    // {id:69,name:"Masala Tea",image:"media/menuImg69.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Masala Tea is spiced tea made with black tea, milk, sugar, and aromatic spices. Perfect for warming up, it is flavorful, fragrant, and comforting.",features:[{title:"Aromatic Spices:",text:"Cinnamon, cardamom, and ginger blend."},{title:"Warm & Comforting:",text:"Rich, soothing beverage."}]},
    // {id:70,name:"Green Tea",image:"media/menuImg70.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Green Tea is a light, healthy tea made from unfermented tea leaves. Ideal for relaxation and wellness, it has subtle flavor and antioxidant benefits.",features:[{title:"Light & Subtle:",text:"Delicate, fresh taste."},{title:"Healthy Drink:",text:"Rich in antioxidants."}]},
    // {id:71,name:"Black Tea",image:"media/menuImg71.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Black Tea is a robust, full-bodied tea made from fully fermented tea leaves. Perfect for mornings or afternoon tea, it is strong, flavorful, and energizing.",features:[{title:"Bold Flavor:",text:"Rich and robust taste."},{title:"Energizing:",text:"Boosts alertness and focus."}]},
    // {id:72,name:"Coffee",image:"media/menuImg72.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Coffee is a hot, aromatic beverage made from brewed coffee beans. Ideal for a morning pick-me-up or afternoon break, it is rich, bold, and invigorating.",features:[{title:"Rich & Aromatic:",text:"Full-bodied coffee flavor."},{title:"Energy Boost:",text:"Stimulates and refreshes."}]},
    // {id:73,name:"Espresso",image:"media/menuImg73.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Espresso is a concentrated coffee beverage made by forcing hot water through finely-ground coffee. Perfect for a strong coffee hit, it is bold, intense, and rich.",features:[{title:"Strong & Intense:",text:"Highly concentrated coffee flavor."},{title:"Quick Boost:",text:"Small yet energizing shot."}]},
    // {id:74,name:"Cappuccino",image:"media/menuImg74.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Cappuccino is a coffee drink with espresso, steamed milk, and milk foam. Ideal for a rich and frothy coffee experience, it is smooth, balanced, and satisfying.",features:[{title:"Frothy & Creamy:",text:"Steamed milk foam atop espresso."},{title:"Balanced Taste:",text:"Mild coffee flavor with creaminess."}]},
    // {id:75,name:"Latte",image:"media/menuImg75.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Latte is a coffee beverage made with espresso and plenty of steamed milk. Perfect for a smooth, creamy coffee, it is mild, rich, and comforting.",features:[{title:"Smooth & Creamy:",text:"Soft, rich coffee drink."},{title:"Mild Coffee Flavor:",text:"Gentle taste for easy sipping."}]},
    // {id:76,name:"Mocha",image:"media/menuImg76.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Mocha is a coffee drink combining espresso, steamed milk, and chocolate syrup. Ideal for chocolate and coffee lovers, it is rich, sweet, and indulgent.",features:[{title:"Chocolate & Coffee:",text:"Perfect blend of cocoa and espresso."},{title:"Creamy Texture:",text:"Smooth, satisfying drink."}]},
    // {id:77,name:"Iced Coffee",image:"media/menuImg77.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Iced Coffee is chilled coffee served with ice cubes and optional milk or syrup. Perfect for a refreshing caffeine fix, it is cold, flavorful, and invigorating.",features:[{title:"Cold & Refreshing:",text:"Iced beverage for hot days."},{title:"Rich Coffee Taste:",text:"Bold coffee flavor even chilled."}]},
    // {id:78,name:"Smoothie",image:"media/menuImg78.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Smoothies are thick, blended drinks made with fruits, yogurt, and sometimes vegetables. Perfect for a healthy snack, they are creamy, flavorful, and nutritious.",features:[{title:"Fruity & Creamy:",text:"Blended fruits with yogurt."},{title:"Healthy Snack:",text:"Rich in vitamins and minerals."}]},
    // {id:79,name:"Milk",image:"media/menuImg79.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Milk is a classic, nutritious beverage rich in calcium and protein. Perfect for drinking plain or with cereals and desserts, it is smooth and wholesome.",features:[{title:"Nutritious:",text:"Rich in calcium and protein."},{title:"Versatile Drink:",text:"Pairs well with many foods."}]},
    // {id:80,name:"Butter",image:"media/menuImg80.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Butter is a creamy, fatty dairy product used in cooking, baking, and spreading. It adds rich flavor, smooth texture, and indulgence to dishes.",features:[{title:"Rich Flavor:",text:"Enhances taste of foods."},{title:"Smooth Texture:",text:"Soft and creamy consistency."}]},
    // {id:81,name:"Cheese",image:"media/menuImg81.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Cheese is a dairy product made from milk, with various textures and flavors. Perfect for cooking, snacking, or toppings, it adds savory taste and richness.",features:[{title:"Savory & Rich:",text:"Varieties provide unique flavors."},{title:"Versatile Use:",text:"Great for cooking or snacking."}]},
    // {id:82,name:"Eggs",image:"media/menuImg82.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Eggs are nutrient-rich protein sources used in cooking and baking. Ideal for breakfast or recipes, they are versatile, healthy, and filling.",features:[{title:"Protein-Rich:",text:"High-quality, nutrient-dense protein."},{title:"Versatile Ingredient:",text:"Used in many dishes and baking."}]},
    // {id:83,name:"Bread",image:"media/menuImg83.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Bread is a staple baked product made from flour, water, and yeast. Perfect for sandwiches, toast, or sides, it is soft, fluffy, and satisfying.",features:[{title:"Soft & Fluffy:",text:"Tender texture for easy eating."},{title:"Staple Food:",text:"Essential in many meals."}]},
    // {id:84,name:"Butter Toast",image:"media/menuImg84.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Butter Toast is slices of bread toasted and spread with creamy butter. Ideal for breakfast or snacks, it is crisp, buttery, and comforting.",features:[{title:"Crispy & Buttery:",text:"Golden toasted bread with rich butter."},{title:"Simple & Delicious:",text:"Quick and satisfying snack."}]},
    // {id:85,name:"Jam Toast",image:"media/menuImg85.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Jam Toast is toasted bread spread with fruit jam. Perfect for breakfast or light snack, it is sweet, fruity, and easy to prepare.",features:[{title:"Sweet & Fruity:",text:"Topped with flavorful jam."},{title:"Crispy & Light:",text:"Golden toast with soft jam layer."}]},
    // {id:86,name:"Veg Sandwich",image:"media/menuImg86.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Veg Sandwiches are made with fresh vegetables, spreads, and soft bread slices. Perfect for a healthy snack or lunch, they are crunchy, fresh, and satisfying.",features:[{title:"Fresh Vegetables:",text:"Crisp, nutritious ingredients."},{title:"Soft Bread:",text:"Tender and fluffy slices."}]},
    // {id:87,name:"Cheese Sandwich",image:"media/menuImg87.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Cheese Sandwiches are made with melted cheese between slices of bread. Ideal for snacks or light meals, they are gooey, savory, and comforting.",features:[{title:"Melted Cheese:",text:"Creamy, rich interior."},{title:"Soft Bread:",text:"Tender and fluffy slices."}]},
    // {id:88,name:"Chicken Sandwich",image:"media/menuImg88.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Chicken Sandwiches are made with grilled or fried chicken, fresh vegetables, and sauces in soft bread. Perfect for a filling snack or meal, they are flavorful and satisfying.",features:[{title:"Tender Chicken:",text:"Juicy, seasoned meat."},{title:"Fresh Veggies & Sauce:",text:"Crisp vegetables with tasty condiments."}]},
    // {id:89,name:"Club Sandwich",image:"media/menuImg89.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Club Sandwiches are multi-layered sandwiches with meat, vegetables, and spreads. Ideal for a hearty snack or lunch, they are rich, filling, and flavorful.",features:[{title:"Layered Ingredients:",text:"Multiple layers of meat, cheese, and veggies."},{title:"Hearty & Filling:",text:"Satisfying, substantial meal."}]},
    // {id:90,name:"Grilled Sandwich",image:"media/menuImg90.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Grilled Sandwiches are toasted sandwiches with melted fillings. Perfect for snacks or light meals, they are warm, crispy, and flavorful.",features:[{title:"Toasted & Crispy:",text:"Golden exterior with warm fillings."},{title:"Melted Filling:",text:"Soft, flavorful interior."}]},
    // {id:91,name:"Paneer Sandwich",image:"media/menuImg91.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Paneer Sandwiches are made with soft bread and spiced paneer filling. Perfect for a vegetarian snack, they are creamy, flavorful, and satisfying.",features:[{title:"Spiced Paneer:",text:"Rich, flavorful Indian cottage cheese."},{title:"Soft Bread:",text:"Tender, fluffy slices."}]},
    // {id:92,name:"Chocolate Sandwich",image:"media/menuImg92.jpeg",oldPrice:"$50.00",newPrice:"$30.00",description:"Chocolate Sandwiches are sweet sandwiches with chocolate spread or filling. Perfect for dessert or snack, they are creamy, indulgent, and delicious.",features:[{title:"Chocolate Filling:",text:"Rich, sweet chocolate inside."},{title:"Soft Bread:",text:"Tender slices complement the filling."}]},
]


// ================= NAVBAR TOGGLE =================
let burger = document.getElementById("burger");
let navLinks = document.querySelector(".navLinks");

if (burger) {
    burger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

// ================= HELPER FUNCTIONS =================
function openSame(page) {
    window.location.href = page;
}

function openBlank(page) {
    window.open(page, "_blank");
}

// ================= NAVBAR GLOBAL FIX =================
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        let text = this.textContent.trim().toLowerCase();

        // HOME sections (same tab)
        if (text.includes("home")) {
            openSame("index.html#hero");
        }
        else if (text.includes("about")) {
            openSame("index.html#about");
        }
        else if (text.includes("product")) {
            openSame("index.html#product");
        }
        else if (text.includes("service")) {
            openSame("index.html#services");
        }

        // OTHER PAGES (blank tab)
        else if (text.includes("contact")) {
            openBlank("indexC.html");
        }
    });
});

// ================= NAVBAR BUTTONS =================
document.querySelectorAll(".navBtn button, .mobileBtn").forEach(btn => {
    btn.addEventListener("click", () => {
        openBlank("indexM.html");
    });
});

// ================= HERO SECTION =================
let heroBtns = document.querySelectorAll("#hero button");

if (heroBtns.length >= 2) {
    // Order Now → Contact (blank)
    heroBtns[0].addEventListener("click", () => {
        openBlank("indexC.html");
    });

    // View Menu → Menu (blank)
    heroBtns[1].addEventListener("click", () => {
        openBlank("indexM.html");
    });
}

// ================= PRODUCTS SECTION =================
let viewAllBtn = document.querySelector("#product .pdRight button");
if (viewAllBtn) {
    viewAllBtn.addEventListener("click", () => {
        openBlank("indexM.html");
    });
}

// ================= GENERAL 2 =================
let watchBtn = document.querySelector(".g2iBtn1 button");
if (watchBtn) {
    watchBtn.addEventListener("click", () => {
        openSame("index.html");
    });
}

let readBtn = document.querySelector(".g2iBtn2 button");
if (readBtn) {
    readBtn.addEventListener("click", () => {
        openSame("index.html#about");
    });
}

// ================= ABOUT & HOW WORK =================
document.querySelectorAll(".contactBtn").forEach(btn => {
    btn.addEventListener("click", () => {
        openBlank("indexC.html");
    });
});

// ================= SERVICES =================
document.querySelectorAll(".sbCard a").forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        openBlank("indexC.html");
    });
});

// ================= FEATURES =================
let learnMoreBtn = document.querySelector("#features button");
if (learnMoreBtn) {
    learnMoreBtn.addEventListener("click", () => {
        openBlank("indexC.html");
    });
}

// ================= GALLERY =================
let galleryBtn = document.querySelector("#gallery button");
if (galleryBtn) {
    galleryBtn.addEventListener("click", () => {
        openBlank("indexM.html");
    });
}

// ================= MENU PAGE =================
let viewBtn = document.getElementById("viewBtn");
let hiddenItems = document.querySelectorAll(".hidden");

if (viewBtn) {
    viewBtn.addEventListener("click", () => {
        hiddenItems.forEach(item => item.style.display = "grid");
        viewBtn.style.display = "none";
    });
}

// ================= CONTACT PAGE =================
let submitBtn = document.querySelector("#contact button");
if (submitBtn) {
    submitBtn.addEventListener("click", (e) => {
        e.preventDefault();
        openSame("index.html");
    });
}

// ================= MENU PRODUCT PAGE =================
let addToCartBtn = document.querySelector(".productTalks button");
if (addToCartBtn) {
    addToCartBtn.addEventListener("click", () => {
        openSame("indexC.html");
    });
}

// ================= LOAD PRODUCT PAGE =================
if (window.location.pathname.includes("indexMP.html")) {

    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get("id"));

    const product = products.find(p => p.id === id);

    if (product) {

        // Name
        document.querySelector(".mpTop h1").textContent = product.name;

        // Image
        document.querySelector(".mpbLeft img").src = product.image;

        // Prices
        document.querySelector(".pricetags h4").textContent = product.oldPrice;
        document.querySelector(".pricetags h3").textContent = product.newPrice;

        // Description
        document.querySelector(".description p").textContent = product.description;

        // Features List
        const listContainer = document.querySelector(".descLists ul");
        listContainer.innerHTML = "";

        product.features.forEach(feature => {
            listContainer.innerHTML += `
                <li>
                    <h5>${feature.title}</h5>
                    <p>${feature.text}</p>
                </li>
            `;
        });
    }
}

// ================= MENU LOGIC =================
const menuProductContainer = document.getElementById("menuProductContainer");
const mViewBtn = document.getElementById("mViewBtn");

let showAllMenuItems = false;

function renderMenuProducts() {
    menuProductContainer.innerHTML = "";

    const itemsToShow = showAllMenuItems
        ? menuItemsData
        : menuItemsData.slice(0, 12);

    itemsToShow.forEach((item, index) => {
        menuProductContainer.innerHTML += `
            <div class="mItem">
                <div class="miTop">
                    <img src="${item.img}" alt="${item.name}">
                    <p>${item.discount}</p>
                </div>
                <div class="miBottom" data-id="${index + 1}">
                    <h2>${item.name}</h2>
                    <h3>${item.rating}</h3>
                    <div class="mibTexts">
                        <p style="text-decoration: line-through;">${item.cutPrice}</p>
                        <h4>${item.newPrice}</h4>
                    </div>
                </div>
            </div>
        `;
    });

    mViewBtn.textContent = showAllMenuItems
        ? "Show Less"
        : "View All Products";

    // Click event after rendering
    document.querySelectorAll(".miBottom").forEach(item => {
        item.addEventListener("click", () => {
            const productId = item.getAttribute("data-id");
            window.open(`indexMP.html?id=${productId}`, "_blank");
        });
    });
}

mViewBtn.addEventListener("click", () => {
    showAllMenuItems = !showAllMenuItems;
    renderMenuProducts();
});

renderMenuProducts();