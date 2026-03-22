let cart = [];
let total = 0;

function addItem(name, price) {
    cart.push({ name, price });
    updateCartUI(); 
}

function removeItem(name, price) {
    const index = cart.findIndex(item => item.name === name); 
    if (index > -1) {
        cart.splice(index, 1);
        updateCartUI();
    }
}


function updateCartUI() {
    const list = document.getElementById('cart-list');
    const totalDisp = document.getElementById('total-price');
    
    list.innerHTML = "";
    total = 0;

    cart.forEach((item, i) => {
        let li = document.createElement('li');
        li.innerText = `${i + 1}. ${item.name} --- ₹${item.price}`;
        list.appendChild(li);
        total += item.price;
    });

    totalDisp.innerText = total;
}

function scrollToBooking() {
    document.getElementById('services').scrollIntoView({behavior: 'smooth'});
}

function sendBooking() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;

    if(name && email && phone && cart.length > 0) {
       
        const orderDetails = cart.map(item => `${item.name} (₹${item.price})`).join(", ");

        // EmailJS call (Comment hata kar use karein)
        /*
        emailjs.send("YOUR_SERVICE_ID", "template_js7edsi", {
            user_name: name,
            user_email: email,
            user_phone: phone,
            order: orderDetails,
            total_amount: total
        }).then(() => {
            document.getElementById('success-msg').style.display = 'block';
        });
        */
        
        document.getElementById('success-msg').style.display = 'block';
    } else {
        alert("Please fill all details and add items to cart.");
    }
}