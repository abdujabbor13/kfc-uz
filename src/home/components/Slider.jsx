// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';


// import required modules
import { Autoplay } from 'swiper/modules';

export default function Slider() {
  const slideImg = [
    {
      "url": "https://kfc.com.uz/admin/files/5586.jpg"
    },
    {
      "url": "https://kfc.com.uz/admin/files/5587.jpg"
    },
  ]

  return (
    <div className='container mx-auto px-4'>
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay]}
        className="mySwiper"
      >
        {
          slideImg.map((item, idx) => (
            <SwiperSlide key={idx}>
              <img loading="lazy" className='rounded-4xl' width={"auto"} height={"316px"} src={item.url} alt="slider" />
            </SwiperSlide>
          ))
        }
      </Swiper>
        <div className='flex justify-center my-10'>
          <a className='px-4 py-3.5 text-amber-50 bg-[#e4002b] cursor-pointer rounded-4xl uppercase font-bold text-[12px]' href="/">Tavsiya etiladi</a>
        </div>
    </div>
  );
}
