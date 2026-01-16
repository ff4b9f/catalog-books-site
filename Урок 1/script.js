const products = [
  {
    id: 1,
    title: "Gravity Falls: Journal 3",
    price: 50.00,
    inStock: true,
    description: "Features all the pages of Journal 3 seen in the show, along with new content.",
    isTop: true,
    author: "Rob Renzetti, Alex Hirsch",
    genre: "Mystery",
    ageRating: "8+",
    image: "jr3.jpg"
  },
  {
    id: 2,
    title: "The Book of Bill",
    price: 26.99,
    inStock: false,
    description: "For all of you still living in the world of Gravity Falls, Alex Hirsch has brought back his most nefarious of villains – Bill. The Book of Bill is Bill's chance to tell his story, from his evil origin to an interactive array of puzzles and ciphers, all brought to you by the mastermind himself.",
    isTop: false,
    author: "Hyperion Avenue Books",
    genre: "Sci-Fi",
    ageRating: "13+",
    image: "bill.jfif"
  },
  {
    id: 3,
    title: "Gravity Falls: Dipper's and Mabel's Guide To Mystery and Nonstop Fun!",
    price: 5.31,
    inStock: true,
    description: "Tips and tricks from Dipper on handling supernatural phenomena, code-cracking secrets, and humorous activities and journal entries in the style of the show's characters.",
    isTop: false,
    author: "Rob Renzetti, Shane Houghton,Stephanie Ramirez",
    genre: "Juvenile fiction",
    ageRating: "8+",
    image: "fun.jfif"
  },
  {
    id: 4,
    title: "The Nigtmare Before Christmas",
    price: 15.98,
    inStock: true,
    description: "The story of Jack Skellington, who grows bored of Halloween and tries to take over Christmas, causing magical and chaotic consequences in both worlds..",
    isTop: false,
    author: "Megan Shepherd",
    genre: "Young Adult Fiction",
    ageRating: "8+",
    image: "night.png"
  },
  {
    id: 5,
    title: "Frankenweenie: A Graphic Novel",
    price: 9.99,
    inStock: true,
    description: "A graphic adaptation of Victor Frankenstein’s story, where he brings his beloved dog Sparky back to life and deals with the unexpected fallout of his experiment",
    isTop: false,
    author: "Tim Burton",
    genre: "Graphic Novel",
    ageRating: "10+",
    image: "frank.png"
  },
  {
    id: 6,
    title: "Five Nights at Freddy’s: The Silver Eyes",
    price: 13.95 ,
    inStock: true,
    description: "Ten years after the tragedies at Freddy Fazbear’s Pizza, Charlie and her friends return to the abandoned restaurant and uncover the dark secrets behind the animatronics.",
    isTop: false,
    author: "Scott Cawthon and Kira Breed-Risley",
    genre: "horror",
    ageRating: "12+",
    image: "fred.png"
  },
  {
    id: 7,
    title: "Five Nights at Freddy's: The Twisted Ones",
    price: 11.25 ,
    inStock: true,
    description: "As mysterious murders appear around her school, Charlie discovers strange, twisted animatronics and is pulled back into the horrors connected to her past.",
    isTop: false,
    author: "Scott Cawthon and Kira Breed-Risley",
    genre: "horror",
    ageRating: "12+",
    image: "twisted.jfif"
  },
  {
    id: 8,
    title: "Diary of a Wimpy Kid",
    price: 5.21,
    inStock: false,
    description: "Greg Heffley chronicles his attempts to survive middle school and become popular, facing hilarious everyday problems and embarrassing situations.",
    isTop: false,
    author: "Jeff Kinney",
    genre: "Young Adult Fiction",
    ageRating: "8+",
    image: "diary1.jfif"
  },
  {
    id: 9,
    title: "Diary of a Wimpy Kid: Rodrick rules",
    price: 5.21,
    inStock: true,
    description: "Greg’s older brother Rodrick knows a humiliating secret and uses it against him, leading to chaos as Greg tries to deal with school, family, and rivalry.",
    isTop: false,
    author: "Jeff Kinney",
    genre: "Young Adult Fiction",
    ageRating: "8+",
    image: "diary2.jfif"
  },
  {
    id: 10,
    title: "Diary of a Wimpy Kid: The Last Straw",
    price: 5.21,
    inStock: true,
    description: "Greg’s father tries to “toughen him up” with sports and activities, and Greg must find a way to avoid being sent to military school.",
    isTop: false,
    author: "Jeff Kinney",
    genre: "Young Adult Fiction",
    ageRating: "8+",
    image: "diary3.jfif"
  }
];

console.log(products);
let cart = [];
const cartInfo = document.getElementById("cart-info");
const productsContainer = document.getElementById("products-container")
const productsTitle = document.getElementById("products-title")
const searchInput = document.getElementById("search-input");
const categoryFilter=document.getElementById("category-filter");
// Зчитування з LocalStorage
 function loadCart(){
	const savedCart = localStorage.getItem("cart"); if (savedCart) {
	        try {
            const parse = JSON.parse(savedCart);
            if (Array.isArray(parse)){
                cart = parse;
            } else {
                cart = [];
            }
        } catch(error) {
            cart = [];
        }
    } else {
        cart = [];
    }
}

function delFromCart() {
    cart = [];
    localStorage.removeItem("cart");
    updateCartCount();
}

// Збереження в LocalStorage
function saveCart(){
	localStorage.setItem("cart", JSON.stringify(cart));
}




//Оновлення числа товарів в кошику
function updateCartCount() {
	cartInfo.textContent = `Товарів у кошику: ${cart.length}`;

}








function renderProducts(productsArray) {
// Функція для показу карток товарів
productsArray.forEach(function(product){
	const card = document.createElement("div");
	card.classList.add("product-card");

	// Створення HTML для картки
	card.innerHTML = `
	  <img src="${product.image}" alt="${product.title}" class="product-image">
		<h3>${product.title}</h3>
		<p class="product-description">${product.description}</p>
		<p class="product-genre">Genre: ${product.genre}</p>
		<p class="product-ageRating">Age rating: ${product.ageRating}</p>
		<p class="product-author">Author: ${product.author}</p>
		<p class="product-price">$${product.price}</p>
		<button class="add-to-card-btn">Add to cart</button>
	`;

	const addButton = card.querySelector(".add-to-card-btn");
	addButton.addEventListener("click", function(){
		cart.push(product.id);
		saveCart();
		updateCartCount();
		console.log(`Поточний список товарів: ${cart}`)
	});

	productsContainer.appendChild(card);
});

}

// Функція для пошуку і фільтрації товарів (карток)
function filterAndRender(){
	const minPrice = document.getElementById("min-price-input").value;
	const resultsInfo = document.getElementById("results-info");
	const searchText = searchInput.value.toLowerCase().trim();
	const selectedCategory = categoryFilter.value;
	//Функція для відфільтрування та відображення товарів
	const filteredProducts = products.filter(function(product){
		const title = product.title.toLowerCase();
		const description = product.description.toLowerCase();
		const matchesText = searchText ==="" || title.includes(searchText) || description.includes(searchText);
		const matchesCategory = selectedCategory === "All" || product.author === selectedCategory;
		const matchesPrice = minPrice === "" || product.price >= Number(minPrice);
//У мене трохи не вийшло, по мінімальній ціні шукається тільки коли я вибираю іншого автора, а потім All
		return matchesText && matchesCategory && matchesPrice;
	});
	productsContainer.innerHTML = "";
	renderProducts(filteredProducts);


	if (filteredProducts.length > 0) {
		resultsInfo.textContent = `Знайдено товарів: ${filteredProducts.length}`;
	} else {
		resultsInfo.textContent = "За вашим запитом товарів не знайдено";
	}


}






loadCart();
updateCartCount();
filterAndRender();
searchInput.addEventListener("input", filterAndRender);
categoryFilter.addEventListener("change", filterAndRender);