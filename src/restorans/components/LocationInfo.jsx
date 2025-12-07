import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot, faPhoneVolume } from "@fortawesome/free-solid-svg-icons"
const LocationInfo = () => {

  const location = [
    {
      region: "KFC C1",
      street: "21 O'zbekiston Ovozi ko'chasi, Тоshkent, Uzbekistan",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC Chilonzor",
      street: "52 Bunyodkor shoh ko'chasi, Тоshkent 100097, Uzbekistan",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC Chimgan",
      street: "3 Temur Malik ko'chasi, Тоshkent, Uzbekistan",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC Compass",
      street: "17 Toshkent Xalqa Avtomobil Yo'li, Тоshkent, Uzbekistan",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC Fayz",
      street: "105 Buyuk Ipak Yo'li, Тоshkent, Uzbekistan",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC Kefayat",
      street: "41 Амир Темур шоҳ кўчаси, Тоshkent, Uzbekistan",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC Magic City",
      street: "Tashkent, Uzbekistan",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC Family Partk",
      street: "76 Narpayskaya Ulitsa, Samarkand, Uzbekistan",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC Navruz Mall",
      street: "Андижан, Машраба, 62, Внутри тогрового центра Navruz Mall, Andijan 100069, Uzbekistan",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC Oazis",
      street: "21 Lutfi ko'chasi, Тоshkent, Uzbekistan",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC Rossini",
      street: "21 Abdulla Qodiriy ko'chasi, Тоshkent, Uzbekistan",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC Samarkand Darvoza",
      street: "5А улица Коратош, Тоshkent, Uzbekistan",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC Westminster Drive",
      street: "17 Istiqbol ko'chasi, Тоshkent, Uzbekistan",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC Kokand Drive",
      street: "Abu Taib Ho'qandiy Mavzesi, Қўқон, Uzbekistan",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC Sergeli Drive",
      street: "65GQ+7FV, Toshkent Xalqa Avtomobil Yo'li, Тоshkent, Uzbekistan",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC Beruniy",
      street: "Universitet Ko'chasi, Тоshkent, Uzbekistan",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC Seul Mun",
      street: "76XW+8GP, Tashkent, Uzbekistan",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC Anhor",
      street: "набережная Анхора 67, Тоshkent, Toshkent, Uzbekistan",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC Shevchenko",
      street: "Taras Shevchenko ko'chasi 21a, 100060, Тоshkent, Toshkent, Uzbekistan",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC Mustaqillik Andijan",
      street: "Andijan, Andijan region, Uzbekistan",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC Samarkand Boulevard  ",
      street: "Orzi Makhmudov Str. 22, 140100, Samarqand, Samarqand viloyati, Uzbekistan",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC Tashkent City Boulevard",
      street: "Furqat ko'chasi 1, Тоshkent, Toshkent, Uzbekistan",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC Tashkent City Mall",
      street: "87MP+483, 3-й проезд Халкабад, Тоshkent, Toshkent, Uzbekistan",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC Alfraganus",
      street: "г. Ташкент, Мирабадский район, Тонг Юлдузи МФЙ, улица Кушкуприк, дом 30",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC Qumariq",
      street: "Узбекистан, Ташкент, Сергелийский район, махаллинский сход граждан Кумарик",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC Margilan",
      street: "Ферганская область, Маргилан, улица Бурхануддина Маргинани, 111A",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC Urgench",
      street: "Узбекистан, Ургенч, Хорезмская область, Ургенч, улица Пахлавана Махмуда, 55А",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC Fergana Avto",
      street: "г.Фергана, МФЙ Фергана, проспект Алишера Навои, 1А",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC CAU",
      street: "г.Ташкент, Мирзо-Улугбекский район, МСГ Баркамол, улица Миллий Бог 264",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
    {
      region: "KFC Yunusabad Gallery",
      street: "г. Ташкент Юнусабадский район, Астробод МФИ, 4 квартал 84 дом",
      phone: "+998 (78) 129-70-00",
      open: "ochiq"
    },
  ]

  return (
      <div className="w-[575px] h-[800px] rounded-4xl shadow overflow-y-auto">
        {
          location.map((item, idx) => (
            <ul key={idx} className="border-b border-[#00000020] p-4">
              <li className=" flex justify-between items-center">
                <h3 className="font-bold uppercase mb-4">{item.region}</h3>
                <button className="px-3 py-1 rounded-lg bg-green-400 text-white">{item.open}</button>
              </li>
              <li className="flex items-center gap-4 mb-2">
                <FontAwesomeIcon className="p-1 rounded-full bg-[#e4002b] text-white" icon={faLocationDot} />
                <span className="text-[#2f322c]">{item.street}</span>
              </li>
              <li className="flex items-center gap-4">
                <FontAwesomeIcon className="p-1 rounded-full bg-[#e4002b] text-white" icon={faPhoneVolume} />
                <span className="text-[#2f322c]">{item.phone}</span>
              </li>
            </ul>
          ))
        }
      </div>
  )
}

export default LocationInfo
