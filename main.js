// Navbar toggle
let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
    navbar.classList.toggle('active');
};

window.onscroll = () => {
    navbar.classList.remove('active');
};

// Dark mode toggle
let darkmode = document.querySelector('#darkmode');

if (localStorage.getItem('darkMode') === 'enabled') {
    document.body.classList.add('active');
    darkmode.classList.replace('fa-moon', 'fa-sun');
}

darkmode.onclick = () => {
    if (darkmode.classList.contains('fa-moon')) {
        darkmode.classList.replace('fa-moon', 'fa-sun');
        document.body.classList.add('active');
        localStorage.setItem('darkMode', 'enabled');
    } else {
        darkmode.classList.replace('fa-sun', 'fa-moon');
        document.body.classList.remove('active');
        localStorage.setItem('darkMode', 'disabled');
    }
};


const products = [
    { name: "AudioBliss", price: "$12.00", img: "images/img6.png" },
    { name: "VibeMax", price: "$13.00", img: "images/pngwing.com (43).png" },
    { name: "EcoBass", price: "$14.00", img: "images/pngwing.com (39).png" },
    { name: "AudioBliss", price: "$12.00", img: "images/pngwing.com (47).png" },
    { name: "PowerBeat", price: "$13.00", img: "images/img1.png" },
    { name: "EliteAudio", price: "$12.00", img: "images/pngwing.com (35).png" },
    { name: "StudioPro", price: "$15.00", img: "images/pngwing.com (45).png" },
    { name: "JazzyBeats", price: "$13.00", img: "images/pngwing.com (37).png" }
];


let sbProducts = document.querySelector("#sbProducts");
let sbTotal = document.querySelector("#sbTotal");
let cards = document.querySelectorAll(".box");
let sb = document.querySelector("#productSidebar");
let sbClose = document.querySelector("#sbClose");


function addProduct(index){
    let product = products[index];

    let prodDiv = document.createElement("div");
    prodDiv.classList.add("product-info");
    prodDiv.innerHTML = `
        <img src="${product.img}" alt="${product.name}">
        <div class="text">
            <h2>${product.name}</h2>
            <p>${product.price}</p>
        </div>
        <span class="remove-product">×</span>
    `;

    sbProducts.appendChild(prodDiv);
    sb.style.transform = "translateX(0)";
    updateTotal();

    prodDiv.querySelector(".remove-product").addEventListener("click", () => {
        prodDiv.remove();
        updateTotal();
    });
}


cards.forEach((card, index) => {
  
    card.addEventListener('click', (e) => {
       
        if(e.target.classList.contains("remove-product")) return;
        addProduct(index);
    });

    
    card.querySelector(".fa-cart-shopping").addEventListener('click', (e) => {
        e.stopPropagation(); 
        addProduct(index);
    });
});

sbClose.addEventListener('click', () => {
    sb.style.transform = "translateX(100%)";
});


function updateTotal() {
    let total = 0;
    let items = document.querySelectorAll('#sbProducts .product-info');

    items.forEach(item => {
        let priceText = item.querySelector("p").textContent.replace("$", "");
        total += parseFloat(priceText);
    });

    sbTotal.textContent = `Total: $${total.toFixed(2)}`;

 
    if(items.length === 0){
        sb.style.transform = "translateX(100%)";
    }
}

/*form*/ 

  const form = document.getElementById('contactForm');
  const successMessage = form.querySelector('.success-message');

  form.addEventListener('submit', async function(e) {
    e.preventDefault(); 

    const formData = new FormData(form);
    
    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: formData,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        successMessage.style.display = 'block'; 
        form.reset(); 
      } else {
        alert('Oops! There was a problem submitting your form.');
      }
    } catch (error) {
      alert('Oops! There was a problem submitting your form.');
    }
  });


