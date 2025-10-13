// rule-based analysis functions
export function analyzeScores(payload){
  const scores = payload.scores || {}
  const avg = {ch:50,en:50,math:50,soc:50,sci:50} // 假定全國平均
  const suggestions = []
  const scoreValues = Object.values(scores)
  const total = scoreValues.reduce((a,b)=>a+(b||0),0)
  // 找弱科：比平均低 5 分以上
  const weak = Object.keys(scores).filter(k=> (scores[k]||0) < (avg[k] - 5))
  if(weak.length) suggestions.push('建議加強：' + weak.join(', '))
  if(payload.status && payload.status.includes('sleep')) suggestions.push('建議調整作息，改善睡眠。')
  if(total < 200) suggestions.push('總分偏低，建議先穩固基礎題型與計算練習。')
  // 產生一個簡單的讀書計畫（比例分配）
  const plan = generateStudyPlan(scores)
  return {scores,total,suggestions,weak,plan}
}

export function generateStudyPlan(scores){
  // 根據弱科分配比率，回傳每日建議時數（示意）
  const avg = 50
  const diffs = Object.fromEntries(Object.keys(scores).map(k=>[k, Math.max(0, avg - (scores[k]||0))]))
  const totalDiff = Object.values(diffs).reduce((a,b)=>a+b,0) || 1
  const plan = {}
  Object.keys(diffs).forEach(k=>{
    plan[k] = Math.round((diffs[k]/totalDiff) * 14) // 14 小時週計畫
  })
  return plan
}
