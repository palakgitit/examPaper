function saveProduct(event) {
    event.preventDefault();

    var id = document.getElementById("ID").value;
    var title = document.getElementById("title").value;
    var price = document.getElementById("price").value;
    var img = document.getElementById("img").value;
    var category = document.getElementById("category").value;

    if (id == "" || title == "" || price == "") {
        alert("ID, Title, and Price are required!");
        return;
    }

    var products = JSON.parse(localStorage.getItem("products"));
    if (!products) {
        products = [];
    }

    var found = false;
    for (var i = 0; i < products.length; i++) {
        if (products[i].id == id) {
            products[i].title = title;
            products[i].price = price;
            products[i].img = img;
            products[i].category = category;
            found = true;
            break;
        }
    }

    if (!found) {
        var newProduct = {
            id: id,
            title: title,
            price: price,
            img: img,
            category: category
        };
        products.push(newProduct);
    }

    localStorage.setItem("products", JSON.stringify(products));

    clearForm();
    displayProducts();
}

function displayProducts() {
    var products = JSON.parse(localStorage.getItem("products"));
    if (!products) {
        products = [];
    }

    var html = "";
    for (var i = 0; i < products.length; i++) {
        var p = products[i];
        html += '<div class="col-md-3 mb-4">';
        html += '  <div class="card">';
        html += '    <img src="' + p.img + '" style="height:180px; object-fit:cover">';
        html += '    <div class="card-body text-center">';
        html += '      <h5>' + p.title + '</h5>';
        html += '      <p>' + p.category + '</p>';
        html += '      <p>₹' + p.price + '</p>';
        html += '      <button onclick="deleteProduct(\'' + p.id + '\')">Delete</button>';
        html += '    </div>';
        html += '  </div>';
        html += '</div>';
    }

    document.getElementById("productDisplay").innerHTML = html;
}


function deleteProduct(id) {
    var products = JSON.parse(localStorage.getItem("products"));
    var newProducts = [];
    for (var i = 0; i < products.length; i++) {
        if (products[i].id != id) {
            newProducts.push(products[i]);
        }
    }
    localStorage.setItem("products", JSON.stringify(newProducts));
    displayProducts();
}

function clearForm() {
    document.getElementById("ID").value = "";
    document.getElementById("title").value = "";
    document.getElementById("price").value = "";
    document.getElementById("img").value = "";
    document.getElementById("category").value = "";
}

var form = document.getElementsByTagName("form")[0];
if (form) {
    form.addEventListener("submit", saveProduct);
}



displayProducts();
