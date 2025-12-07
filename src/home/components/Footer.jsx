import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhoneVolume } from "@fortawesome/free-solid-svg-icons"
const Footer = () => {
  const year = new Date().getFullYear()
  return (
    <div className="footer">
      <div className="w-full flex items-center justify-center my-6">
        {/* Chap chiziq */}
        <div className="flex-1 border-t border-gray-300"></div>

        {/* Logo — atrofi 50px bo‘sh joy */}
        <div className="px-12">
          <img
            loading="lazy"
            src="https://kfc.com.uz/admin/files/4279.svg"
            alt="KFC"
            className="w-20 h-auto"
          />
        </div>

        {/* O‘ng chiziq */}
        <div className="flex-1 border-t border-gray-300"></div>

      </div>

      <div className="container mx-auto px-4">
        <nav className="flex justify-around items-start mb-8">
          <div className="wrapper-socials">
            <span className="flex items-center gap-2">
              <FontAwesomeIcon className="text-lg" icon={faPhoneVolume} />
              <b className="text-[#e4002b]">+998 (78) 129 70 00</b>
            </span>
            <ul className="flex gap-3 my-6">
              <li>
                <a target="_blank" href="https://facebook.com/KFC.uz">
                  <img width={"30px"} height={"30px"} src="https://kfc.com.uz/admin/files/4717.svg" alt="facebook icon" />
                </a>
              </li>
              <li>
                <a target="_blank" href="https://instagram.com/KFC.uz">
                  <img width={"30px"} height={"30px"} src="https://kfc.com.uz/admin/files/4718.svg" alt="facebook icon" />
                </a>
              </li>
              <li>
                <a target="_blank" href="https://t.me/kfcuzbekistanofficial">
                  <img width={"30px"} height={"30px"} src="https://kfc.com.uz/admin/files/4885.svg" alt="facebook icon" />
                </a>
              </li>
            </ul>

          </div>

          <ul>
            <b>ma'lumot</b>
            <li><a href="#">Tarix</a></li>
            <li><a href="#">11 tarkibiy mahsulotlar!</a></li>
            <li><a href="#">Allergenlar & To'yimli</a></li>
            <li><a href="#">Doʻkonlar</a></li>
            <li><a href="#">HALAL</a></li>
          </ul>


          <ul>
            <b>Yordam kerakmi</b>
            <li><a href="#">Biz bilan bog’lanish</a></li>
            <li><a href="#">KFC’ga ishga qabul qilish</a></li>
            <li><a href="#">Shartlar va shartlar</a></li>
          </ul>


          <ul>
            <b>Hisob</b>
            <li><a href="#">Tizimga kirish</a></li>
            <li><a href="#">Ro‘yhatdan o‘tish</a></li>
            <li><a href="#">Parolimni unutdim</a></li>
          </ul>


        </nav>
      </div>
        <div className="footer-b flex justify-around bg-[#e4002b] py-10 text-white">
        <span><a href="#">Maxfiylik siyosati</a></span>
        <span>© KFC UZ {year}</span>
          <button className="px-6 cursor-pointer border border-white rounded-lg">
            fimble
          </button>
        </div>
    </div>
  )
}

export default Footer
