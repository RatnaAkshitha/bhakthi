function DayCard({ title, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-pink-100 rounded-3xl p-6 text-center shadow-md cursor-pointer hover:scale-105 transition duration-300"
    >
      <h2 className="text-2xl font-bold text-gray-800">
        {title}
      </h2>
    </div>
  )
}

export default DayCard