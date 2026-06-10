let currentPage = 1;

const productsPerPage = 6;

let filteredData = products;

// DISPLAY PRODUCTS

function displayProducts(data) {
  filteredData = data;

  const container = document.getElementById("productContainer");

  container.innerHTML = "";

  // PAGINATION LOGIC

  const start = (currentPage - 1) * productsPerPage;

  const end = start + productsPerPage;

  const paginatedProducts = data.slice(start, end);

  // NO PRODUCTS

  if (paginatedProducts.length === 0) {
    container.innerHTML = "<h2>No Products Found</h2>";

    return;
  }

  // SHOW PRODUCTS

  paginatedProducts.forEach((product) => {
    container.innerHTML += `

        <div class="product-card">

            <img src="${product.image}"
            alt="${product.name}">

            <h4>${product.name}</h4>

            <p>
            Brand:
            ${product.brand}
            </p>

            <p>
            Rating:
            ${product.currentRating}
            </p>

            <p>
            Curve:
            ${product.curveType}
            </p>

            <p>
            Pole:
            ${product.poles}
            </p>

        </div>
        `;
  });

  // SHOW PAGINATION

  setupPagination(data);
}

// PAGINATION BUTTONS

function setupPagination(data) {
  const pagination = document.getElementById("pagination");

  pagination.innerHTML = "";

  const pageCount = Math.ceil(data.length / productsPerPage);

  for (let i = 1; i <= pageCount; i++) {
    const button = document.createElement("button");

    button.innerText = i;

    button.classList.add("page-btn");

    // ACTIVE PAGE

    if (i === currentPage) {
      button.classList.add("active-page");
    }

    // CLICK EVENT

    button.addEventListener(
      "click",

      () => {
        currentPage = i;

        displayProducts(filteredData);
      },
    );

    pagination.appendChild(button);
  }
}

// INITIAL LOAD

displayProducts(products);
