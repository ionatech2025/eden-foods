import Image from "next/image";

export default function ProductsPage() {
  const products = [
    {
      name: "Activated Charcoal Powder",
      weight: "400g",
      price: "10,000",
      category: "Detox & Digestive Health",
      description: "100% natural activated charcoal powder from coconut shell. Traditionally used for occasional bloating and digestive discomfort.",
      image: "https://images.openai.com/static-rsc-4/ZhkEzS6wgkblhmfa6RQwNaWsANN_EsD0zREtmcAjMg9r2ImGKAwui8C7Fu-JZ4fru_84aWaZZZ9jS6Csc0wDaku9hs6b21F0R1DCT35nUt1rQS9x8N03XZQJgs7mYfxr5Iof6HEQkVNM3IdXk9Wgwjshj57sq_KQLG8yAwbv2jod7If8m7SqO41dg9cxIhBP?purpose=fullsize"
    },
    {
      name: "Moringa Powder",
      weight: "250g",
      price: "10,000",
      category: "Detox & Digestive Health",
      description: "Pure moringa powder packed with nutrients and antioxidants. Great for boosting immunity and energy.",
      image: "https://images.openai.com/static-rsc-4/El376L_Fbnx9_q9xJMsffYBH-otzLtsYR81VdNR9E7F4MHu-_m-XZLm9cA082QyVTxRrbiUbtzRfd99TYdvkj7m-FwhYc3Nb0wBMfEWyeFPYVDyctVP-cYJxitlT6p6hNc5xwz8ObsigfxUSRo9RLzpbjie_TbsqVglJmp_hDXWXw_2LDbMQNpzDQCc6Bu2o?purpose=fullsize"
    },
    {
      name: "Turmeric Powder",
      weight: "250g",
      price: "5,000",
      category: "Herbal Wellness",
      description: "High-quality turmeric powder with active curcumin. Known for its anti-inflammatory properties.",
      image: "https://images.openai.com/static-rsc-4/DIrz9wfl3MZztLncPiatbxM4DPz_K2KYjg2Zbh0qVvIKsEtC1eJ8CUCmTgTjAChM4jtPGdb9WSg2vu7l1CyCCj8exq8aUZ6hdJ8LaODhNtCexlxiaKu7o8s8i7lLSoCLDSQoKuEBeeenc9Bsl6AZ5Pbfsbrcf2Te7HPycu4FxV69x6xStV5bBg4311cZm1my?purpose=fullsize"
    },
    {
      name: "Ginger Powder",
      weight: "250g",
      price: "5,000",
      category: "Herbal Wellness",
      description: "Spicy and aromatic ginger powder. Perfect for tea, cooking, and digestive support.",
      image: "https://images.openai.com/static-rsc-4/pOldHgFxAqaVxF_YsCCWS2aZTGdhA2FAXrK7fcwW3aPEH67jPjfQ_laYg8H7Mt2mwyP7_K6A4THYq_vgF7Fu9acVNK4FC9yvjjS_hy51ulyQQf-ELx544DPrYW5iUsU7ioAB_V14uL7fXmYgKkL0-CUZRB1an6jDKOnJxJZIgbJ_kRVRiF-R9T4ZZ2qHY_Ka?purpose=fullsize"
    },
    {
      name: "Sunflower Oil",
      weight: "1L",
      price: "10,000",
      category: "Natural Oils & Butters",
      description: "Cold-pressed sunflower oil, pure and unrefined. Ideal for healthy cooking.",
      image: "https://images.openai.com/static-rsc-4/YTcZOif9TiydQ6SU_njnFUVtDgXdKFlqMjVTWTqHWw2EJNlfoYS54VlgwKBKW5dQ4YYoFxHXRJlPFqOpyKuBv-KT6y_LWOvb_tWRH5VtcyIhOzzbLClIlUsmW8RoD8-YdHWrgDRdk_gi4yCPPZq1AoE98Ced_iy0H71fK8XUu3fGnCWEAMrTfA0Ofg06Gyh2?purpose=fullsize"
    },
    {
      name: "Castor Oil",
      weight: "1L",
      price: "40,000",
      category: "Natural Oils & Butters",
      description: "Pure castor oil for hair and skin care. Rich in fatty acids and nutrients.",
      image: "https://images.openai.com/static-rsc-4/2O4dhInf71R_733RAibSXB-HFxx-uePtnqRq3gddZUbJlFnzJU3GdkyNqkzCQ313Pffkn39XuFuN9xUXtEt4X1y3T2Um7maiKhxdSiwsFHcBVgnAoGGvHJs4LQcz6KGJZloFf0n8xsmn_e1l7O1CRdpZPFieksDUJFonm8w-kbHSDCOWLWITXGBW-vSsBVBl?purpose=fullsize"
    }
  ];

  return (
    <div className="py-12 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-sm font-semibold text-[#D4A373] tracking-widest uppercase">Catalog</span>
          <h1 className="mt-2 text-3xl lg:text-4xl font-bold text-[#2C5E3B]">Our Products</h1>
          <p className="mt-4 text-lg text-[#5C4D3C]">Discover our range of natural powders and oils, carefully prepared for your wellness.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div key={index} className="bg-white rounded-2xl overflow-hidden border border-[#EADCC6] hover:shadow-xl transition group">
              <div className="relative h-64 overflow-hidden">
                <Image 
                  src={product.image} 
                  alt={product.name} 
                  fill 
                  className="object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute top-4 left-4 bg-[#2C5E3B] text-white text-xs px-3 py-1 rounded-full">
                  {product.category}
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold text-[#2C5E3B]">{product.name}</h3>
                    <p className="text-sm text-[#D4A373] font-medium">{product.weight}</p>
                  </div>
                  <span className="text-lg font-bold text-[#2C5E3B]">{product.price} UGX</span>
                </div>
                <p className="mt-4 text-sm text-[#5C4D3C] leading-relaxed">
                  {product.description}
                </p>
                <div className="mt-6">
                  <a 
                    href={`https://wa.me/256704349251?text=Hello,%20I%20would%20like%20to%20order%20${encodeURIComponent(product.name)}`} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-full bg-[#FDFBF7] text-[#2C5E3B] border border-[#2C5E3B] py-2.5 rounded-full font-medium hover:bg-[#2C5E3B] hover:text-white transition flex items-center justify-center space-x-2"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.480 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.301-.15-.178-.225-.751-.525-.15-.075-.824-.407-.975-.458-.15-.052-.26-.075-.371.075-.111.15-.429.525-.525.637-.096.112-.193.127-.494-.022-.301-.15-1.272-.469-2.419-1.493-.896-.796-1.5-.178-1.78-.178-.282 0-.429-.127-.525-.022-.096-.112-.429-.525-.525-.637-.096-.112-.193-.127-.494-.022" />
                    </svg>
                    <span>Order on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
