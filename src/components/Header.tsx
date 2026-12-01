const Header = ({ setActivePage }: { setActivePage: (page: string) => void }) => {
  return (
    <header>
      <div className='min-h-[460px] md:min-h-screen bg-cover bg-[position:100%_bottom] md:bg-center flex items-center w-full' style={{ backgroundImage: "url('/header.png')" }} id='Header'>
        <div className='container mx-auto px-6 md:px-20 lg:px-32 text-white'>
          <h1 className='text-5xl md:text-7xl font-semibold max-w-2xl'>
            Explore the <span className='text-purple-400'>music</span>
          </h1>
          <p className='mt-4 text-base md:text-xl text-gray-300 max-w-md'>
            Buy, sell and rent musical instruments in one place.
          </p>
          <div className='flex flex-wrap gap-4 mt-8'>
            <button onClick={() => setActivePage('Instruments')} className='bg-purple-600 hover:bg-purple-700 px-8 py-3 rounded-full font-semibold cursor-pointer'>
              Shop Now
            </button>
            <button onClick={() => setActivePage('Rentals')} className='border border-white hover:bg-white/10 px-8 py-3 rounded-full font-semibold cursor-pointer'>
              Rent Now
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header