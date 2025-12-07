import Header from "../home/components/Header"
import Footer from "../home/components/Footer"

const Halal = () => {
  return (
    <div>
      <Header />
      <h2 className="text-center py-6 font-bold text-3xl bg-[#f5f5f5f5]">HALOL SERTIFIKATLARI KFC UZBEKISTON RESTORANLARIDA</h2>
      <div className="container mx-auto px-4">
        <div className="text-center flex flex-col items-center my-10 p-3">
          <img loading="lazy" className="w-[1004px] mb-10" src="https://kfc.com.uz/admin/files/4310.png" alt="halal main img" />
          <p className="text-left w-[1004px]">KFC brendining O‘zbekiston Respublikasida franchayzing kompaniyasi bo‘lgan «International FoodChain» MCHJ nomidan to‘liq<br/> mas'uliyatni bo‘ynimizga olgan holda shuni ma'lum qilamizki, restoranlarimizda tayyorlangan barcha taomlar xalqaro «Halol»<br/> standartlariga to‘liq muvofiq va barcha standartlarga amal qilinayotgani qat'iy tekshiruvlardan o‘tkazilgandan keyin «Halol» Xalqaro<br/> Standartlashtirish va Sertifikatlashtirish Markazi tomonidan berilgan sertifikatlar ham buning tasdig‘idir.<br/><br/>

            Markaz haqida batafsil ma'lumot havola orqali: <a className="text-[#e4002b]" href="https://halalcenter.ru/">https://halalcenter.ru/</a><br/><br/>

            Yuqorida aytib o‘tilgan tekshiruv xomashyo ta'minotchilaridan tortib, restoranda tayyor taomlarni tortiq etishgacha, taom<br/> tayyorlashning barcha bosqichlari uchun o‘tkazildi.<br/><br/>

            Taomlarni tayyorlash uchun masalliqlar, xodimlar, ishlab chiqarish maydonlari, uskunalar, saqlash va tayyorlash sharoitlarining hammasi<br/> «Halol» standartlariga muvofiq. Tovuq go‘shti ta'minotchilarimiz — «Saxovat Broyler» va «Safi» parrandachilik fabrikalari ham amaldagi<br/> «Halol» sertifikatlariga ega.<br/><br/>

            Kompaniyamiz doim mehmonlarimiz haqida g‘amxo‘rlik qiladi, shunday ekan, qat'iy xalqaro sifat standartlaridan tashqari «Halol» standartlariga ham to‘la-to‘kis<br/> amal qilish biz uchun juda muhim, binobarin, biz mehmonlarimizga nafaqat totli, nafaqat ozuqa nuqtai<br/> nazaridan xavfsiz bo‘lgan, balki «Halol» qoidalariga rioya qilish nuqtai nazaridan ham xavfsiz bo‘lgan taomlarni taklif etamiz. Biz har bir<br/> mehmonimizni benihoya qadrlaymiz, shuning uchun ham, ushbu standartlarga avval ham amal qilingan, hozir ham amal qilinmoqda va<br/> bundan keyin ham barcha holatlarda to‘la-to‘kis amal qilinadi
          </p>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Halal
