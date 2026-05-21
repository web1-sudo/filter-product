function displayProducts(data){

    const container =
    document.getElementById(
    "productContainer"
    );

    container.innerHTML = "";

    if(data.length === 0){
        container.innerHTML =
        "<h2>No Products Found</h2>";
        return;
    }

    data.forEach(product => {

        container.innerHTML += `

        <div class="product-card">

            <img src="${product.image}"
            alt="${product.name}">

            <h3>${product.name}</h3>

            <p>
            Brand:
            ${product.brand}
            </p>

            <p>
            Rating:
            ${product.currentRating || "-"}
            </p>

            <p>
            Curve:
            ${product.curveType || "-"}
            </p>

            <p>
            Pole:
            ${product.poles || "-"}
            </p>

        </div>
        `;
    });
}

displayProducts(products);