const validateProductUpdatePayload = (product) => {
  const requiredFields = ["name", "quantity", "price"];
  const optionalFields = ["image"];
  const allValidFields = [...requiredFields, ...optionalFields];
  const validTypes = {
    name: "string",
    quantity: "number",
    price: "number",
    image: "string",
  };

  const invalidFields = Object.keys(product).filter((field) => {
    return !allValidFields.includes(field);
  });

  //   console.log(`Invalid Fields =${invalidFields}`);
  console.log(invalidFields);

  if (invalidFields.length > 0) {
    console.log("Control reached here!");
    return false;
  }

  const invalidProductTypes = Object.keys(product).filter((field) => {
    console.log(
      `Product Object field: ${typeof product[field]}; Valid Types field: ${
        validTypes[field]
      }`
    );
    return !(typeof product[field] == validTypes[field]);
  });

  console.log(`Invalid Product Types = ${invalidProductTypes}`);
  if (invalidProductTypes.length > 0) {
    return false;
  }

  return true;
};

export default validateProductUpdatePayload;
