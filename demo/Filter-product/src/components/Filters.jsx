export default function Filters({
  selectedFilters,
  setSelectedFilters
}) {

  const handleTypeChange = (type) => {

    let updatedTypes = [...selectedFilters.type];

    if (updatedTypes.includes(type)) {
      updatedTypes = updatedTypes.filter(
        (t) => t !== type
      );
    } else {
      updatedTypes.push(type);
    }

    setSelectedFilters({
      ...selectedFilters,
      type: updatedTypes
    });
  };

  return (
    <div style={{ marginBottom: "20px" }}>

      <h3>Filter By Type</h3>

      <label>
        <input
          type="checkbox"
          onChange={() => handleTypeChange("AC")}
        />
        AC
      </label>

      <br />

      <label>
        <input
          type="checkbox"
          onChange={() => handleTypeChange("Cooler")}
        />
        Cooler
      </label>

    </div>
  );
}