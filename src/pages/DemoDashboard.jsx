import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { APARTMENTS } from '@/datas/apartData'

const DemoDashboard = () => {
  const { aptId } = useParams()
  const navigate = useNavigate()

  // 전달받은 aptId로 해당 아파트 정보 찾기
  const apt = APARTMENTS.find(a => a.id === parseInt(aptId))

  // 데이터가 없는 경우 처리
  if (!apt) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>단지 정보를 찾을 수 없습니다.</p>
        <button onClick={() => navigate(-1)} className="ml-4 text-blue-600 underline">뒤로 가기</button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto">
        {/* 상단 내비게이션 바 */}
        <button 
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center text-slate-500 hover:text-slate-800 transition-colors text-sm font-medium"
        >
          <span className="mr-2">←</span> 목록으로 돌아가기
        </button>

        {/* 단지 정보 요약 카드 */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm mb-6">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold text-white uppercase tracking-wider" style={{ backgroundColor: apt.color }}>
              {apt.city}
            </span>
            <span className="text-slate-400 text-sm">{apt.district}</span>
          </div>
          
          <h1 className="text-3xl font-black text-slate-900 mb-2">
            {apt.name}
          </h1>
          <p className="text-slate-500 mb-8">{apt.road} 주소지의 상세 데이터 대시보드입니다.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
              <p className="text-xs text-slate-400 font-bold mb-1 tracking-tighter uppercase">Status</p>
              <p className="text-blue-600 font-black">정상 운영중</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
              <p className="text-xs text-slate-400 font-bold mb-1 tracking-tighter uppercase">ID</p>
              <p className="text-slate-700 font-black"># {apt.id.toString().padStart(4, '0')}</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
              <p className="text-xs text-slate-400 font-bold mb-1 tracking-tighter uppercase">Type</p>
              <p className="text-slate-700 font-black">공동주택</p>
            </div>
          </div>
        </div>

        {/* 내부 코드 연동 안내 (관리자용 노티스) */}
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 text-center">
          <p className="text-blue-700 text-sm font-medium">
            이 영역부터는 <strong>회사 내부 연동</strong>이 진행될 예정입니다.
          </p>
        </div>
      </div>
    </div>
  )
}

export default DemoDashboard