const Header = () => {
  return (
    <header>
      <div className='min-h-screen bg-cover mb-4 bg-center flex items-center w-full overflow-hidden' style={{backgroundImage : "url('/header.png"}} id='Header'>
        <div className='container text-center mx-auto py-4 px-6 md:px-20 lg:px-32 text-white'>
          <h2 className='text-5xl sm:text-6xl md:text-[82px] inline-block max-w-3xl font-semibold pt-20'>Explore the music</h2>
        </div>
      </div>
    </header>
    
  )
}

export default Header
