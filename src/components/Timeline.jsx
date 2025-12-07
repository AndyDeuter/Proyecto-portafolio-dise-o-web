export default function Timeline({ items }) {
  return (
    <div className="relative">
      {items.map((item, index) => (
        <div key={index} className="mb-8 flex">
          {/* Timeline indicator */}
          <div className="flex flex-col items-center mr-4">
            <div className="w-4 h-4 bg-blue-600 rounded-full"></div>
            {index !== items.length - 1 && (
              <div className="w-1 h-full bg-gray-300 mt-2"></div>
            )}
          </div>

          {/* Content */}
          <div className="bg-white p-6 rounded-lg shadow flex-1 mb-6">
            <div className="text-sm text-blue-600 font-semibold mb-1">
              {item.date}
            </div>
            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
            <p className="text-gray-600">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}