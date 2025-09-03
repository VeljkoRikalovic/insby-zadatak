import { useState } from "react";

function ProductOverlay({ product }) {
  const [count, setCount] = useState(1);

  return (
    <div className="absolute w-full h-full inset-0 bg-[#1018288A]/95 flex flex-col justify-between rounded-lg opacity-0 hover:opacity-100 transition-opacity p-8">
      <div className="flex justify-between mt-4">
        <p className="text-xl xl:tracking-[2px] text-white">{product.price}</p>
        <button className="hover:scale-110 transition-transform">
          <svg
            width="30"
            height="30"
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15 6.87497C9.375 1.03247 2.5 5.34372 2.5 11.4225C2.5 17.5 7.525 20.7387 11.2025 23.6387C12.5 24.6612 13.75 25.625 15 25.625"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              opacity="0.5"
              d="M15 6.87497C20.625 1.03247 27.5 5.34372 27.5 11.4225C27.5 17.5012 22.475 20.74 18.7975 23.64C17.5 24.6612 16.25 25.625 15 25.625"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      <div className="text-white text-center 2xl:p-4">
        <h2 className="text-4xl font-bold tracking-[4px]">{product.alt}</h2>
        <p className="text-lg mt-2">{product.text}</p>
      </div>

      <div className="flex justify-center gap-2">
        <div className="inline-flex items-center overflow-hidden rounded-xl bg-gradient-to-r from-[#101828] to-[#233250] text-white shadow-lg">
          <button
            onClick={() => setCount((c) => Math.max(1, c - 1))}
            className="px-4 py-2 hover:bg-white/10 transition"
          >
            -
          </button>
          <span className="p-2 text-lg font-semibold">{count}</span>
          <button
            onClick={() => setCount((c) => c + 1)}
            className="px-4 py-2 hover:bg-white/10 transition"
          >
            +
          </button>
        </div>
        <button className="bg-gradient-to-r from-[#101828] to-[#233250] sm:px-8 py-2 rounded-xl text-xl tracking-[1px] text-white hover:scale-105 transition-transform">
          Add to cart
        </button>
      </div>
    </div>
  );
}

export default ProductOverlay;
