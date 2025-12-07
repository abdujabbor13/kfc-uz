// import { Link } from "react-router-dom"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhoneVolume, faCircleUser, faShoppingCart } from "@fortawesome/free-solid-svg-icons"
import { Link } from "react-router-dom";

const Header = () => {

  return (
    <div className="sticky top-0 z-50 bg-white shadow">
      <div className="container mx-auto px-4">
        <div className="py-2 flex justify-between items-center">
          <h1 className="header-logo">
            <Link to="/">
              <img loading="lazy" width={"85px"} height={"100px"} src="https://kfc.com.uz/admin/files/4279.svg" alt="logo-img" />
            </Link>
          </h1>
          <nav>
            <ul className="flex items-center gap-6">
              <li>
                <Link to="/menu">
                  <button className="px-7 cursor-pointer py-2.5 uppercase font-bold text-[12px] text-amber-50 bg-[#e4002b] rounded-4xl">menu</button>
                </Link>
              </li>
              <li>
                <Link to="/restoran">
                  <button className="uppercase font-bold text-[12px] px-3 py-2.5 text-amber-50 bg-[#e4002b] cursor-pointer rounded-4xl">restoranlar</button>
                </Link>
              </li>
              <li>
                <Link to="/halal">
                  <button className="cursor-pointer text-amber-50">
                    <img loading="lazy" className="rounded-4xl" width={"158px"} height={"50px"} src="https://kfc.com.uz/admin/files/5234.png" alt="halal img" />
                  </button>
                </Link>
              </li>
              <li>
                <button className="px-3 py-2.5 text-amber-50 bg-[#e4002b] cursor-pointer rounded-4xl uppercase font-bold text-[12px]">hozir buyurtma berish</button>
              </li>
              <li>
                <button className="cursor-pointer hover:text-[#e4002b]">
                <FontAwesomeIcon className="text-2xl" icon={faShoppingCart} />
                </button>
              </li>
              <li>
                <button className="cursor-pointer hover:text-[#e4002b]">
                  <FontAwesomeIcon className="text-2xl" icon={faPhoneVolume} />
                </button>
              </li>
              <li>
                <button className="cursor-pointer hover:text-[#e4002b]">
                  <FontAwesomeIcon className="text-2xl" icon={faCircleUser} />
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  )
}

export default Header
