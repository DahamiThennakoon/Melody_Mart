import { featuresData } from "../assets/FeaturesData"

const Features = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-5 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 md:gap-6">
        {featuresData.map((item) => {
          const IconComponent = item.icon;
          return (
            <div
              key={item.id}
              className="bg-white border border-gray-200 rounded-2xl p-3 md:p-6 flex items-center md:items-start gap-3 md:gap-4 shadow-sm hover:shadow-md transition"
            >
              <div className="shrink-0 p-2 md:p-3 bg-purple-100 text-purple-600 rounded-xl">
                <IconComponent className="w-5 h-5 md:w-6 md:h-6" />
              </div>

              <div>
                <h3 className="text-sm md:text-lg font-bold text-gray-800">{item.title}</h3>
                <p className="text-xs md:text-sm text-gray-600 mt-0.5 md:mt-1">{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  )
}

export default Features
