import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useGetMenuQuery } from "../store/ApiFetch/AppFetch"
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons"
import { useState } from "react";

const ProducCard = () => {
  const { data } = useGetMenuQuery()
  const [search, setSearch] = useState("")


  const allItems = data?.menuData?.flatMap(category => category.items) || [];
  const filteredItems = allItems.filter(item =>item.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <main className="py-10">
      <div className="container mx-auto px-4">

        {/* search input */}
        <div className="relative w-full">
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-300 rounded-full px-4 py-3 pl-10 focus:outline-none focus:ring-2 focus:ring-red-500 shadow"
          />
          <FontAwesomeIcon className="absolute left-3 top-4.5 w-5 h-5 text-gray-400" icon={faMagnifyingGlass} />
        </div>

      <h1 className="text-center my-5 font-bold text-2xl">bizning maxsulotlar</h1>
          {/* Category items */}
          <div className="flex flex-wrap justify-center gap-5">
            {filteredItems.map((item, idx) => (
              <div key={idx} className="card flex items-center  gap-3 p-4 w-[565px] rounded-4xl shadow">
                <img loading="lazy" className="w-[125px] h-[125px]" src={item.url} alt={item.title} />
                <div className="card-right">
                  <h2 className="mb-2 font-bold">{item.title}</h2>
                  <p className="line-clamp-2 mb-2">{item.info}</p>
                  <button className="bg-[#e4002b] text-white py-2 px-8 rounded-3xl">{item.price} uzs</button>
                </div>
              </div>
            ))}
            {filteredItems.length === 0 && <p className="text-center w-full mt-5">No results found</p>}
          </div>
        </div>
    </main>
  )
}

export default ProducCard
