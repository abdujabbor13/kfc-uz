import React from "react";

const LoginModal = ({onClose}) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white w-[420px] rounded-2xl p-8 shadow-xl relative">

        {/* Close btn */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-500 hover:text-black text-xl"
        >
          ✕
        </button>

        <h2 className="text-center text-xl font-semibold mb-6">Tizimga kirish</h2>

        <label className="text-sm text-gray-700">Telefon raqamini kiriting</label>
        {/* Phone input */}
        <div className="flex items-center gap-2 mt-2">
          <select className="border rounded-xl px-3 py-3 focus:outline-none">
            <option>998</option>
            <option>998</option>
          </select>

          <input
            type="text"
            placeholder="__ ___ __ __"
            className="w-full border rounded-xl px-3 py-3 focus:outline-none"
          />
        </div>

        {/* Continue button */}
        <button className="w-full bg-red-500 text-white py-3 rounded-xl mt-6 hover:bg-red-600 transition">
          Davom etish
        </button>

        <div className="text-center text-gray-400 my-4">yoki bilan</div>

        {/* Google */}
        <button className="w-full border py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-50 transition">
          <img
            src="https://www.svgrepo.com/show/355037/google.svg"
            className="w-5"
            alt=""
          />
          bilan davom eting Google
        </button>

        {/* Email */}
        <button className="w-full border py-3 rounded-xl flex items-center justify-center gap-2 mt-3 hover:bg-gray-50 transition">
          ✉️ bilan davom eting Email
        </button>
      </div>
    </div>
  );
};

export default LoginModal;
