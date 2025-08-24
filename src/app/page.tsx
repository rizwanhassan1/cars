import React from 'react'

const page = () => {
  return (
    <div><figure className="md:flex bg-pink-50 rounded-xl p-15 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="new.jpg" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg text-bd text-center text-green-500">
         🚗Mahar Autos🚗
      </p>
      <p className="text-lg text-blue-700 font-medium">
        “The showroom is owned and managed by Mr. Rizwan Hassan, 
        a passionate entrepreneur with extensive experience in the 
        automobile industry. With a strong vision to provide quality 
        vehicles and excellent customer service, he has built the 
        showroom into a trusted destination for car buyers. 
        His dedication to offering both brand-new and pre-owned 
        cars at competitive prices, along with reliable after-sales 
        support, has earned him a solid reputation among customers. 
        Under his leadership, the showroom focuses on customer satisfaction, 
        transparency, and long-term relationships, making it one of the most 
        reliable car dealerships in the region.”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-green-700 dark:text-sky-400">
        Rizwan Hassan
      </div>
      <div className="text-green-700 dark:text-slate-500">
        CEO, Mahar Auto's
      </div>
    </figcaption>
  </div>
</figure><figure className="md:flex bg-pink-50 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="c.jpg" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg text-blue-700 font-medium">
        “The Toyota Corolla's latest generation isn't a 
        completely new redesign for 2025 but rather a refresh 
        with updates including new FX and SE trims featuring 
        sporty styling, a new 10.5-inch infotainment touchscreen, 
        and more sustainable interior materials on certain grades. 
        For 2025, the Corolla lineup continues to offer a variety 
        of body styles (sedan, hatchback, and wagon) in different 
        markets, along with efficient hybrid powertrain options 
        and the availability of all-wheel drive.”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-green-700 dark:text-sky-400">
        Toyota GLi
      </div>
      <div className="text-green-700 dark:text-slate-500">
        www.maharautos.com
      </div>
    </figcaption>
  </div>
</figure></div>
  )
}

export default page