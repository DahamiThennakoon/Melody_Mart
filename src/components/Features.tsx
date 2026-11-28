import { featuresData } from "../assets/FeaturesData"

const Features = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {featuresData.map((item) => {
          const IconComponent = item.icon;
          return (
            <div
              key={item.id}
              className="bg-white border border-gray-200 rounded-2xl p-6 flex items-start gap-4 shadow-sm hover:shadow-md transition"
            >
              <div className="p-3 bg-purple-100 text-purple-600 rounded-xl">
                <IconComponent className="w-6 h-6" />
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-800">{item.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>      
    </div>
  )
}

export default Features
