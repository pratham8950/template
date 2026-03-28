fetch('https://dummyjson.com/products')
  .then(response => response.json())
  .then(data => {
    console.log(data, 'data');

    const container = document.getElementById('data-container');

    // clear old data (optional)
    container.innerHTML = '';

    data.products.forEach((product, index) => {
      const row = document.createElement('tr');

      row.innerHTML = `
        <td>${index + 1}</td>
        <td>${product.title}</td>
        <td>${product.stock}</td>
        <td>${product.brand}</td>
        <td>${product.category}</td>
        <td>$${product.price}</td>
      `;

      container.appendChild(row);
    });
  })
  .catch(error => console.error('Error:', error));