export function filterProducts(products, selectedFilters) {
  return products.filter((product) => {

    const matchType =
      selectedFilters.type.length === 0 ||
      selectedFilters.type.includes(product.type);

    const matchDoor =
      selectedFilters.door.length === 0 ||
      selectedFilters.door.includes(product.door);

    const matchPower =
      selectedFilters.power.length === 0 ||
      selectedFilters.power.includes(product.power);

    const matchFeatures =
      selectedFilters.features.length === 0 ||
      selectedFilters.features.every((feature) =>
        product.features.includes(feature)
      );

    return (
      matchType &&
      matchDoor &&
      matchPower &&
      matchFeatures
    );
  });
}