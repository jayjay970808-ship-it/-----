import { createApp, ref, reactive, computed } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.prod.js'
import { analyzeScores } from './lib/analysis.js'

// 初始化 GUN
const gun = window.Gun ? Gun() : null

const Home = {
  template: `
  <div class="container">
    <div class="hero">
      <div>
        <h1>考爛沒關係，我們幫你分析。</h1>
        <p class="muted">輸入你的模考成績，獲得個人化建議與讀書計畫。</p>
        <div style="margin-top:12px">
          <button class="btn" @click="$emit('navigate','input')">輸入我的模考成績</button>
          <button class="btn" style="background:#9fc5d8;margin-left:8px" @click="$emit('navigate','chat')">前往聊天室</button>
        </div>
      </div>
      <div style="flex:1">
        <div class="card">示意圖 / 小插圖位置</div>
      </div>
    </div>
  </div>
  `
}

const InputScores = {
  template: `
  <div class="container">
    <h2>輸入模考成績</h2>
    <div class="card">
      <form @submit.prevent="submit">
        <div class="row"><label>國文</label><input type="number" min="0" max="100" v-model.number="scores.ch" required/></div>
        <div class="row"><label>英文</label><input type="number" min="0" max="100" v-model.number="scores.en" required/></div>
        <div class="row"><label>數學</label><input type="number" min="0" max="100" v-model.number="scores.math" required/></div>
        <div class="row"><label>社會</label><input type="number" min="0" max="100" v-model.number="scores.soc" required/></div>
        <div class="row"><label>自然</label><input type="number" min="0" max="100" v-model.number="scores.sci" required/></div>

        <div class="row"><label>志願（選填）</label><input type="text" v-model="wish"/></div>
        <div class="row"><label>心理狀況</label>
          <select v-model="status" multiple size="3">
            <option value="sleep">睡眠不足</option>
            <option value="fatigue">疲勞</option>
            <option value="anxiety">焦慮</option>
          </select>
        </div>

        <div style="margin-top:12px"><button class="btn" type="submit">分析我的成績</button></div>
      </form>
    </div>
  </div>
  `,
  setup(){
    const scores = reactive({ch:0,en:0,math:0,soc:0,sci:0})
    const wish = ref('')
    const status = ref([])
    function submit(){
      const payload = {scores:{...scores}, wish:wish.value, status: Array.isArray(status.value)?status.value:[status.value]}
      // 儲存暫存到 localStorage
      localStorage.setItem('last_scores', JSON.stringify(payload))
      // 發送到 parent
      window.dispatchEvent(new CustomEvent('analyze', {detail: payload}))
    }
    return {scores,wish,status,submit}
  }
}

const Analysis = {
  template: `
  <div class="container">
    <h2>分析結果</h2>
    <div class="card">
      <div v-if="!result">尚無分析結果，請先輸入成績。</div>
      <div v-else>
        <h3>成績總結</h3>
        <ul>
          <li v-for="(v,k) in result.scores">{{k}}: {{v}}</li>
        </ul>
        <h3>建議</h3>
        <ul>
          <li v-for="s in result.suggestions">{{s}}</li>
        </ul>
      </div>
    </div>
  </div>
  `,
  data(){return {result:null}},
  created(){
    window.addEventListener('analyze', e=>{
      this.result = analyzeScores(e.detail)
    })
    const last = localStorage.getItem('last_scores')
    if(last){
      this.result = analyzeScores(JSON.parse(last))
    }
  }
}

const Chat = {
  template:`
  <div class="container">
    <h2>腦力激盪聊天室</h2>
    <div class="grid">
      <div>
        <div class="card">
          <div style="display:flex;gap:8px;margin-bottom:8px">
            <input v-model="nickname" placeholder="暱稱（不填為匿名）" />
            <button class="btn" @click="postQuestion">發問</button>
          </div>
          <div class="chat-list">
            <div v-for="q in questionsSorted" :key="q._id" style="padding:8px;border-bottom:1px solid #eee">
              <div><strong>{{q.title}}</strong> <span class="muted">by {{q.author||'匿名'}}</span></div>
              <div style="margin-top:6px">{{q.text}}</div>
              <div style="margin-top:6px"><button @click="like(q)">👍 {{q.likesCount||0}}</button></div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div class="card">選中的問題或統計（未實作完整）</div>
      </div>
    </div>
  </div>
  `,
  setup(){
    const nickname = ref('')
    const questions = ref([])
    // 從 GUN 讀取 questions（簡易）
    if(window.Gun){
      const g = Gun()
      const node = g.get('chat/questions')
      node.map().on((data, key)=>{
        if(!data) return
        data._id = key
        // 基本 likesCount
        data.likesCount = data.likes ? Object.keys(data.likes).length : 0
        const idx = questions.value.findIndex(x=>x._id===key)
        if(idx===-1) questions.value.push(data)
        else questions.value.splice(idx,1,data)
      })
    }

    function postQuestion(){
      const title = prompt('請輸入問題標題')
      if(!title) return
      const text = prompt('請輸入詳細內容') || ''
      const q = {title,text,author:nickname.value||'匿名',timestamp:Date.now(),likes:{}}
      if(window.Gun){
        Gun().get('chat/questions').set(q)
      } else {
        questions.value.push({...q,_id:String(Date.now())})
      }
    }
    function like(q){
      const g = Gun()
      const node = g.get('chat/questions')
      // 簡單實作：在物件上 toggle
      if(!q._id) return
      node.get(q._id).get('likes').get('anonymous').put(true)
    }

    const questionsSorted = computed(()=>[...questions.value].sort((a,b)=> (b.likesCount||0)-(a.likesCount||0) ))

    return {nickname,questions,postQuestion,like,questionsSorted}
  }
}



const App = {
  template: `
  <div>
    <div style="padding:12px;background:var(--primary);color:white"><strong>模考智慧分析與腦力激盪</strong></div>
    <div style="padding:12px"><button class="btn" @click="nav('home')">首頁</button><button class="btn" style="background:#9fc5d8;margin-left:8px" @click="nav('input')">成績輸入</button><button class="btn" style="background:#9fc5d8;margin-left:8px" @click="nav('chat')">聊天室</button></div>
    <component :is="viewComponent" @navigate="nav"></component>
  </div>
  `,
  components:{Home,InputScores,Analysis,Chat},
  data(){return {view:'home'}},
  computed:{
    viewComponent(){
      if(this.view==='home') return Home
      if(this.view==='input') return InputScores
      if(this.view==='analysis') return Analysis
      if(this.view==='chat') return Chat
      return Home
    }
  },
  methods:{
    nav(v){
      this.view = v
      if(v==='analysis'){
        // dispatch analyze if have saved
        const last = localStorage.getItem('last_scores')
        if(last) window.dispatchEvent(new CustomEvent('analyze',{detail:JSON.parse(last)}))
      }
    }
  },
  created(){
    // global keyboard shortcut for analysis view
    window.addEventListener('keydown', e=>{ if(e.key==='a') this.nav('analysis') })
  }
}

createApp(App).mount('#app')
