import React, { useState } from 'react'
import { REGION_MAP } from '@/datas/sidoData'
import { APARTMENTS } from '@/datas/apartData'
import LinkCard from '@/components/LinkCard'
import { useSearchStore } from '@/stores/useSearchStore' // 스토어 임포트

const SelectPage = () => {
  // Zustand States & Actions
  const { 
    appliedSelected, appliedKeyword, isOnlyFav, favorites,
    setSearch, setIsOnlyFav, toggleFavorite, resetSearch 
  } = useSearchStore()

  // 드롭다운 내에서만 쓰이는 로컬 UI 상태 (적용 전 임시값)
  const [isOpen, setIsOpen] = useState(false)
  const [tempSelected, setTempSelected] = useState(appliedSelected)
  const [tempKeyword, setTempKeyword] = useState(appliedKeyword)

  // 필터링 로직 (Zustand의 상태 기준)
  const filtered = APARTMENTS.filter(apt => {
    const matchFav = !isOnlyFav || favorites.includes(apt.id)
    const matchSido = !appliedSelected.sido || apt.city === appliedSelected.sido
    const matchSgg = !appliedSelected.sgg || appliedSelected.sgg === "전체" || apt.district.includes(appliedSelected.sgg)
    const matchRoad = !appliedSelected.road || appliedSelected.road === "전체" || apt.road === appliedSelected.road
    const matchKeyword = !appliedKeyword || apt.name.includes(appliedKeyword)
    
    return matchFav && matchSido && matchSgg && matchRoad && matchKeyword
  })

  const handleSearch = () => {
    setSearch(tempSelected, tempKeyword)
    setIsOpen(false)
  }

  const handleReset = () => {
    resetSearch()
    setTempSelected({ sido: "", sgg: "", road: "" })
    setTempKeyword("")
    setIsOpen(false)
  }

  return (
    <div className="min-h-screen bg-slate-50 p-8 text-slate-900 font-sans">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10">
          <h1 className="text-2xl font-bold mb-2 text-slate-800">단지 관리 포털</h1>
          <p className="text-slate-500 text-sm">운영 중인 아파트 단지를 지역별로 검색하고 관리하세요.</p>
        </header>

        {/* 검색 및 필터 컨트롤 */}
        <div className="relative mb-4">
          <div className='flex gap-4'>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="w-1/3 bg-white border border-slate-200 p-4 rounded-xl shadow-sm flex justify-between items-center text-slate-700 hover:border-blue-400 transition-colors"
            >
              <span className="font-medium truncate">
                {!appliedSelected.sido ? "지역 선택" : 
                  `${appliedSelected.sido} 
                  ${appliedSelected.sgg && appliedSelected.sgg !== "전체" ? appliedSelected.sgg : ''} 
                  ${appliedSelected.road && appliedSelected.road !== "전체" ? appliedSelected.road : ''}`.trim()}
              </span>
              <span>{isOpen ? '▲' : '▼'}</span>
            </button>

            <div className='flex-1 relative'>
              <input 
                className='bg-white border border-slate-200 p-4 w-full rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all'
                type='text' 
                placeholder='아파트명으로 검색'
                value={tempKeyword}
                onChange={(e) => setTempKeyword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              /> 
              <button onClick={handleSearch} className="absolute right-3 top-3 bg-blue-600 text-white px-5 py-1.5 rounded-lg font-bold hover:bg-blue-700 transition-colors">
                검색
              </button>
            </div>
          </div>

          {/* 3단 드롭다운 */}
          {isOpen && (
            <div className="absolute top-full left-0 w-full mt-2 bg-white border border-slate-200 rounded-2xl shadow-2xl z-50 flex flex-col h-100 overflow-hidden text-sm">
              <div className="flex flex-1 overflow-hidden">
                <article className='flex-1 p-2 border-r border-r-gray-100 flex flex-col'>
                  <p className='p-2 mb-1 text-blue-600 font-bold border-b border-blue-50'>시/도</p>
                  <div className="flex-1 overflow-y-auto space-y-0.5">
                    {Object.keys(REGION_MAP).map(s => (
                      <div key={s} 
                        className={`p-2 rounded-lg cursor-pointer hover:bg-slate-100 ${tempSelected.sido === s ? 'bg-blue-50 text-blue-600 font-bold' : ''}`}
                        onClick={() => setTempSelected({ sido: s, sgg: "", road: "" })}
                      > {s} </div>
                    ))}
                  </div>
                </article>

                <article className="flex-1 border-r border-r-gray-100 overflow-y-auto p-2 bg-slate-50 flex flex-col">
                  <p className='p-2 mb-1 text-blue-600 font-bold border-b border-blue-100'>시/군/구</p>
                  {tempSelected.sido && (
                    <div className="flex-1 overflow-y-auto space-y-0.5">
                      <div className={`p-2 rounded-lg cursor-pointer hover:bg-slate-200 ${tempSelected.sgg === "전체" ? 'bg-blue-100 text-blue-700 font-bold' : ''}`}
                           onClick={() => setTempSelected({ ...tempSelected, sgg: "전체", road: "" })}>전체</div>
                      {Object.keys(REGION_MAP[tempSelected.sido]).map(s => (
                        <div key={s} 
                          className={`p-2 rounded-lg cursor-pointer hover:bg-slate-200 ${tempSelected.sgg === s ? 'bg-blue-100 text-blue-600 font-bold' : ''}`}
                          onClick={() => setTempSelected({ ...tempSelected, sgg: s, road: "" })}
                        > {s} </div>
                      ))}
                    </div>
                  )}
                </article>

                <article className="flex-1 overflow-y-auto p-2 flex flex-col">
                  <p className='p-2 mb-1 text-blue-600 font-bold border-b border-blue-50'>도로명</p>
                  {tempSelected.sgg && tempSelected.sgg !== "전체" && (
                    <div className="flex-1 overflow-y-auto space-y-0.5">
                      <div className={`p-2 rounded-lg cursor-pointer hover:bg-slate-100 ${tempSelected.road === "전체" ? 'bg-blue-100 text-blue-700 font-bold' : ''}`}
                           onClick={() => setTempSelected({ ...tempSelected, road: "전체" })}>전체</div>
                      {REGION_MAP[tempSelected.sido][tempSelected.sgg].map(r => (
                        <div key={r} 
                          className={`p-2 rounded-lg cursor-pointer hover:bg-slate-100 ${tempSelected.road === r ? 'bg-blue-50 text-blue-600 font-bold' : ''}`}
                          onClick={() => setTempSelected({ ...tempSelected, road: r })}
                        > {r} </div>
                      ))}
                    </div>
                  )}
                </article>
              </div>
              <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-2">
                <button onClick={handleReset} className="px-4 py-2 bg-white border border-slate-300 rounded-lg font-medium text-slate-600 hover:bg-slate-100 transition-colors">초기화</button>
                <button onClick={handleSearch} className="px-6 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 shadow-md shadow-blue-200 transition-all">검색 적용</button>
              </div>
            </div>
          )}
        </div>

        {/* 즐겨찾기 필터 칩 */}
        <div className="flex gap-2 mb-8">
          <button
            onClick={() => setIsOnlyFav(!isOnlyFav)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-all flex items-center gap-1.5
              ${isOnlyFav ? 'bg-yellow-400 border-yellow-400 text-white shadow-sm' : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'}`}
          >
            <span>★</span> 즐겨찾기
          </button>
        </div>

        {/* 결과 리스트 */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6 pb-20">
          {filtered.map(apt => (
            <LinkCard 
              key={apt.id} 
              apt={apt}
              isFavorite={favorites.includes(apt.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
          {filtered.length === 0 && (
            <div className="md:col-span-2 xl:col-span-3 text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
              <p className="text-slate-400 font-medium text-lg">조건에 맞는 단지가 없습니다.</p>
              <button onClick={handleReset} className="mt-2 text-blue-500 underline text-sm">필터 초기화하기</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SelectPage