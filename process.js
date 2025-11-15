//Step 1 Select All Products
//Log all products

/*const main = document.querySelector('#main')
const section = main.firstElementChild;
console.log(section);

const article = main.nextElementSibling;
console.log();
const products = div.children;
console.log(products);

//Step 2 Convert

const productArray = Array.from(products);

console.log(productArray);

productArray.forEach((p)=>{
    p.addEventListener('click', ()=>{

    })

});*/

// Step 1 — Select all product elements
const products = document.querySelectorAll('.item');
console.log("NodeList:", products);

// Step 2 — Convert NodeList → Array
const productArray = Array.from(products);
console.log("Array:", productArray);

// Step 3 — Add click listener to each product card
/*productArray.forEach((product) => {
    product.addEventListener('click', () => {
        const name = product.dataset.name;
        const price = product.dataset.price;

        console.log("Clicked:", name, "Price:", price);
    });
});*/

document.querySelectorAll('.item').forEach(item => {
  item.addEventListener('click', () => {
    //console.log("Product clicked!");
    const h5 = document.createElement('h5');
    h5.innerText = h5.firstElementChild
                    .firstElementChild
                    .nextElementSibling
                    .firstElementChild
                    .innerText;
    cart.appenChild(h5);

  });
});

//Get Cart

const cart = main
.firstElementChild
.nextElementSibling
.lastElementChild;

console.log(cart)



