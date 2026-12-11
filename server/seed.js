// Product data and photos come from the free demo API dummyjson.com
const categories = {
  'smartphones': 'Smartphones', 'laptops': 'Laptops', 'mobile-accessories': 'Mobile Accessories',
  'mens-shoes': "Men's Shoes", 'mens-watches': "Men's Watches", 'womens-bags': "Women's Bags",
  'furniture': 'Furniture', 'kitchen-accessories': 'Kitchen',
};

export default async function getProducts() {
  const groups = await Promise.all(Object.entries(categories).map(async ([slug, category]) => {
    const res = await fetch(`https://dummyjson.com/products/category/${slug}`);
    if (!res.ok) throw new Error('Could not download products from dummyjson.com');
    const { products } = await res.json();
    return products
      .sort((a, b) => b.images.length - a.images.length) // most photos first
      .slice(0, 8)
      .map((p, i) => ({
        name: p.title, category, description: p.description,
        price: Math.round(p.price * 90), // rough rupee price for the demo
        images: p.images, featured: i === 0,
      }));
  }));
  return groups.flat();
}
