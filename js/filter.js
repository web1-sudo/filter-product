let activeType = "all";


// BUTTON FILTER

const filterButtons =
document.querySelectorAll(
'.filter-btn'
);

filterButtons.forEach(button => {

    button.addEventListener(
    'click',

    () => {

        filterButtons.forEach(btn => {

            btn.classList.remove(
            'active'
            );

        });

        button.classList.add(
        'active'
        );

        activeType =
        button.getAttribute(
        'data-filter'
        );

        filterProducts();

    });

});



// CHECKBOX FILTER

const checkboxes =
document.querySelectorAll(
'input[type="checkbox"]'
);

checkboxes.forEach(box => {

    box.addEventListener(
    'change',
    filterProducts
    );

});



// MAIN FILTER FUNCTION

function filterProducts(){

    // CURRENT RATING

    const ratings =
    [...document.querySelectorAll(
    '.rating:checked'
    )].map(el => el.value);


    // CURVE TYPE

    const curves =
    [...document.querySelectorAll(
    '.curve:checked'
    )].map(el => el.value);


    // POLE TYPE

    const poles =
    [...document.querySelectorAll(
    '.pole:checked'
    )].map(el => el.value);



    // FILTER PRODUCTS

    const filteredProducts =
    products.filter(product => {

        // BUTTON FILTER

        const typeMatch =

        activeType === "all" ||

        product.type === activeType;



        // CURRENT RATING FILTER

        const ratingMatch =

        ratings.length === 0 ||

        ratings.includes(
        product.currentRating
        );



        // CURVE FILTER

        const curveMatch =

        curves.length === 0 ||

        curves.includes(
        product.curveType
        );



        // POLE FILTER

        const poleMatch =

        poles.length === 0 ||

        poles.includes(
        product.poles
        );



        return (

            typeMatch &&
            ratingMatch &&
            curveMatch &&
            poleMatch

        );

    });

    displayProducts(
    filteredProducts
    );

}