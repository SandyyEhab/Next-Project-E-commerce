export default async function CategoriesPage() {
  const res = await fetch("https://ecommerce.routemisr.com/api/v1/categories", {
    cache: "no-store", 
  });
  const data = await res.json();

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6">
      {data.data.map((category: any) => (
        <div
          key={category._id}
          className="bg-white rounded-lg shadow p-4 text-center hover:shadow-lg transition"
        >
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-32 object-contain mb-2"
          />
          <h2 className="text-lg font-medium">{category.name}</h2>
        </div>
      ))}
    </div>
  );
}
