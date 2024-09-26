export const test = async () => {
  try {
    const response = await fetch("https://dummyjson.com/products");
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const result = await response.json();
    return result; // Return the fetched data
  } catch (error) {
    console.error("Error fetching data:", error);
    throw error; // Throw the error to handle it in the component if needed
  }
};
