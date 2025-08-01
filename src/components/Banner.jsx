import React from 'react'
import vegBg from '../assets/veggies.jpg'

const Banner = () => {
  return (
    <section class="relative h-[150px] bg-cover bg-center" style={{ backgroundImage: `url(${vegBg})` }}
>
  {/* <!-- Overlay --> */}
  <div class="absolute inset-0 bg-gradient-to-r from-green-600/70 to-lime-500/70"></div>

  {/* <!-- Content --> */}
  <div class="relative z-10 flex items-center justify-center h-full px-4">
    <div class="text-center text-white">
      <h2 class="text-3xl sm:text-2xl font-semibold mb-3">
        Say goodbye to lifeless, refrigerated veggies from big warehouses.
      </h2>
      <a href="/order" class="inline-block bg-white text-green-700 font-semibold px-6 py-2 rounded-full shadow hover:bg-gray-100 transition">
        Order Now
      </a>
    </div>
  </div>
</section>
  )
}

export default Banner