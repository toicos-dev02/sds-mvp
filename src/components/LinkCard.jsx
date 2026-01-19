import { Link } from "react-router-dom"

const LinkCard = ({ apt, isFavorite, onToggleFavorite }) => {

  const handleFavoriteClick = (e) => {
    e.preventDefault() // 링크 이동 방지
    e.stopPropagation() // 이벤트 버블링 방지
    onToggleFavorite(apt.id)
  }

  return (
    <Link 
      to={`/dashboard/${apt.id}`} // 이동할 경로 설정
      className="p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:border-blue-500 hover:shadow-md transition-all cursor-pointer group relative"
    >
      {/* 즐겨찾기 별 버튼 */}
      <button 
        onClick={handleFavoriteClick}
        className="absolute top-4 right-4 z-10 p-1 rounded-full hover:bg-slate-50 transition-colors"
      >
        <span className={`text-2xl ${isFavorite ? 'text-yellow-400' : 'text-slate-200 group-hover:text-slate-300'}`}>
          {isFavorite ? '★' : '☆'}
        </span>
      </button>

      <div className="text-[11px] font-black mb-2 uppercase tracking-wider" style={{color: apt.color}}>
        ● {apt.city}
      </div>
      <h3 className="font-bold text-lg mb-1 group-hover:text-blue-600 transition-colors">
        {apt.name}
      </h3>
      <p className="text-slate-400 text-sm">{apt.district} {apt.road}</p>
    </Link>
  )
}

export default LinkCard