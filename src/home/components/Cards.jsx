import { Link } from "react-router-dom"
import { useGetMenuQuery } from "../../store/ApiFetch/AppFetch"
const Cards = () => {
  const { data } = useGetMenuQuery()

  const recomendedItems = data?.menuData
    ?.flatMap(category => category.items)
    ?.filter(item => item.recomended === true)
    ?.slice(0, 4)


  return (
    <>
      <div className="cards flex justify-center gap-5">
        {
          recomendedItems?.map(item => {
            return (
              <Link key={item.id} to="/menu">
                <div className="card flex flex-col justify-center items-center rounded-4xl w-[316px] shadow p-3">
                  <img loading="lazy" className="rounded-4xl" src={item.url} alt="img" />
                  <div className="card-body text-left">
                    <h2 className="font-bold uppercase mb-2">{item.title}</h2>
                    <p className="line-clamp-2 mb-3">
                      {item.info}
                    </p>
                  </div>
                  <button className="bg-[#e4002b] text-white py-2 px-3 rounded-3xl w-full">{item.price} uzs</button>
                </div>
              </Link>
            )
          })
        }
      </div>
      <div className="btn-wrapper flex justify-center mt-20 mb-10">
        <Link to="/menu">
          <button className="bg-[#e4002b] text-white py-3 px-5 uppercase cursor-pointer rounded-3xl">barcha takliflarni korish</button>
        </Link>
      </div>
    </>
  )
}

export default Cards