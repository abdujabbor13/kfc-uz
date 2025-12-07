import React from 'react'

const ProductInfo = () => {
  return (
    <div className="container mx-auto px-4">
      <div className='img-wrapper flex justify-around items-center my-20'>
        <div className="img-info bg-[url('https://kfc.com.uz/admin/files/4274.jpeg')] bg-cover w-[680px] h-[680px] text-white flex flex-col justify-center items-center rounded-4xl">
          <h2 className='font-bold text-[22px] text-shadow-black'>Bizga o'zingizning fikringizni bildiring</h2>
          <p>Biz bilan tajribangizni baholang va bizga yaxshiroq bo'lishga yordam bering.</p>
          <button className='bg-[#e4002b] text-white py-2 px-5 font-bold cursor-pointer rounded-3xl mt-5 uppercase'>aqsh narxi</button>
        </div>
        <div className="img-info bg-[url('https://kfc.com.uz/admin/files/4308.jpeg')] bg-cover w-[680px] h-[680px] text-white flex flex-col justify-center items-center rounded-4xl">
          <h2 className='font-bold text-[22px] text-shadow-black'>11 tarkibiy mahsulotlar</h2>
          <p>Oziq-ovqatimizni o'zgacha qiladigan narsa.</p>
          <button className='bg-[#e4002b] text-white py-2 px-5 font-bold cursor-pointer rounded-3xl mt-5 uppercase'>ULARNI KASHF ETING</button>
        </div>
      </div>
    </div>
  )
}

export default ProductInfo
