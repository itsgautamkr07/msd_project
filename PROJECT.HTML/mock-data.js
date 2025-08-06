const inventory = [
  { name: 'Milk', expiry: '2025-08-10' },
  { name: 'Eggs', expiry: '2025-08-15' },
  { name: 'Yogurt', expiry: '2025-08-07' }
];

const recipes = [
  { name: 'Omelette', ingredients: ['Eggs', 'Salt', 'Pepper'] },
  { name: 'Milkshake', ingredients: ['Milk', 'Banana', 'Honey'] }
];

function loadInventory() {
  const table = document.createElement('table');
  table.innerHTML = `<tr><th>Item</th><th>Expiry</th><th>Status</th></tr>`;

  inventory.forEach(item => {
    const status = getStatus(item.expiry);
    const row = `<tr>
      <td>${item.name}</td>
      <td>${item.expiry}</td>
      <td style="color: ${status.color}">${status.label}</td>
    </tr>`;
    table.innerHTML += row;
  });

  document.getElementById('inventorySection').appendChild(table);
}

function loadRecipes() {
  const ul = document.createElement('ul');
  recipes.forEach(recipe => {
    const li = document.createElement('li');
    li.textContent = recipe.name;
    ul.appendChild(li);
  });
  document.getElementById('recipeSection').appendChild(ul);
}

function getStatus(expiry) {
  const today = new Date();
  const expDate = new Date(expiry);
  const diff = (expDate - today) / (1000 * 60 * 60 * 24);

  if (diff < 0) return { label: 'Expired', color: 'red' };
  if (diff <= 3) return { label: 'Expiring Soon', color: 'orange' };
  return { label: 'Fresh', color: 'green' };
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('inventorySection')) loadInventory();
  if (document.getElementById('recipeSection')) loadRecipes();
});
