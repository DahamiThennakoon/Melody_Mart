import { categoryList } from "../assets/CategoriesData";

interface CategoriesProps {
  setActivePage: (page: string) => void;
  setCategory: (category: string) => void;
}

const Categories = ({ setActivePage, setCategory}: CategoriesProps) => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      {/* Section Title */}
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          Browse by <span className="text-purple-600">Category</span>
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Explore our wide range of musical instruments
        </p>
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {categoryList.map((cat) => {
          const IconComponent = cat.icon;
          return (
            <button
              key={cat.id}
              onClick={() => {
                setCategory(cat.name); 
                setActivePage('Instruments')}}
              className="group bg-white border border-gray-200 hover:border-purple-500 rounded-2xl p-6 flex flex-col items-center text-center shadow-sm hover:shadow-md transition cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-purple-100 text-purple-600 group-hover:bg-purple-600 group-hover:text-white flex items-center justify-center transition mb-4">
                <IconComponent className="w-7 h-7" />
              </div>

              <h3 className="text-base md:text-lg font-bold text-gray-800 group-hover:text-purple-600 transition">
                {cat.name}
              </h3>

              <span className="text-xs text-gray-500 mt-1">
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default Categories;