import {assets} from '../assets/assets'

const Projects = () => {
  return (
    <div className='container mx-auto py-4 pt-20 px-6 md:px-20 lg:px-32 my-20 w-full overflow-hidden' id='Projects'>
      <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>Projects <span className='underline underline-offset-4 decoration-1 under font-light'>Complte</span></h1>
      <p className='text-center text-gray-500 mb-8 max-w-80 mx-auto'>dshvcsdhcsndcbnbdnfbvv</p>

      {/*slider button*/}
      <div>
        <button className=""><img src={assets.image_1} alt="" /></button>

      </div>
    </div>
  )
}

export default Projects
