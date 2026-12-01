import { categoryList } from "../assets/CategoriesData";

interface CategoriesProps {
  setActivePage: (page: string) => void;
  setCategory: (category: string) => void;
}

const Categories = ({ setActivePage, setCategory}: CategoriesProps) => {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 py-5 md:py-12">
      {/* Section Title */}
      <div className="text-center mb-4 md:mb-8">
        <h2 className="text-xl md:text-3xl font-bold text-gray-900">
          Browse by <span className="text-purple-600">Category</span>
        </h2>
        <p className="text-xs md:text-sm text-gray-500 mt-1">
          Explore our wide range of musical instruments
        </p>
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-4 gap-2 md:gap-6">
        {categoryList.map((cat) => {
          const IconComponent = cat.icon;
          return (
            <button
              key={cat.id}
              onClick={() => {
                setCategory(cat.name);
                setActivePage('Instruments')}}
              className="group min-w-0 bg-white border border-gray-200 hover:border-purple-500 rounded-2xl px-1 py-2.5 md:p-6 flex flex-col items-center text-center shadow-sm hover:shadow-md transition cursor-pointer"
            >
              <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-purple-100 text-purple-600 group-hover:bg-purple-600 group-hover:text-white flex items-center justify-center transition mb-2 md:mb-4">
                <IconComponent className="w-5 h-5 md:w-7 md:h-7" />
              </div>

              <h3 className="text-[10px] leading-tight break-words md:text-lg font-bold text-gray-800 group-hover:text-purple-600 transition">
                {cat.name}
              </h3>

              <span className="text-[9px] md:text-xs text-gray-500 mt-1">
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
