function ProductsCard({ name, description, price, image }) {
  return (
     <article
      className="rounded-lg bg-white p-2
                 shadow-sm transition-shadow
                 hover:shadow-md"
    >
      <img
        src={image}
        alt={name}
        className="h-52 w-full rounded-md object-cover"
      />

      <div className="p-4">
        <h3 className="text-lg font-bold">{name}</h3>

        <p className="mt-2 text-gray-600">{description}</p>

        <p className="font-semibold text-[#800020]">฿{price}</p>

      </div>
    </article>
  )
}

export default ProductsCard