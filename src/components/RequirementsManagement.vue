<template>
  <div class="space-y-6 font-sans">
    <!-- 头部和数据汇总卡片 -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 select-none animate-fade-in">
      <div>
        <h2 class="text-xl font-bold text-stone-850 flex items-center gap-2">
          <span class="size-6 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-lg flex items-center justify-center text-white text-xs shadow-xs">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="size-3.5 text-white shrink-0">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          </span>
          系统功能与需求管理中心
        </h2>
        <p class="text-xs text-stone-500 mt-0.5">收集各部门提出的系统功能需求，并进行全流程的跟踪与管理。</p>
      </div>
      <button
        type="button"
        @click="openCreateDialog"
        class="shrink-0 px-4.5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-2xl text-xs font-black shadow-md shadow-blue-500/10 active:scale-95 transition-all cursor-pointer flex items-center gap-1.5"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="3" stroke="currentColor" class="size-3 text-white shrink-0">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7-7H5" />
        </svg>
        我要提意见与需求
      </button>
    </div>

    <!-- 顶置核心数据指标盘 -->
    <div class="grid grid-cols-2 lg:grid-cols-5 gap-3 select-none animate-fade-in">
      <!-- 总需求 -->
      <div class="bg-white border border-stone-200/80 p-3 rounded-2xl flex flex-col justify-between shadow-3xs">
        <span class="text-[10px] font-black text-stone-400 uppercase tracking-wider block">已收录需求总数</span>
        <div class="flex items-baseline gap-1 mt-1">
          <span class="text-xl font-black text-stone-800 leading-none">{{ statistics.total }}</span>
          <span class="text-[9px] text-stone-400 font-bold">个</span>
        </div>
      </div>

      <!-- 需求池待评估 -->
      <div class="bg-white border border-stone-200/80 p-3 rounded-2xl flex flex-col justify-between shadow-3xs">
        <span class="text-[10px] font-black text-amber-600 uppercase tracking-wider block flex items-center gap-1">
          <span class="size-1.5 bg-amber-500 rounded-full animate-pulse"></span>
          待评估与核对
        </span>
        <div class="flex items-baseline gap-1 mt-1">
          <span class="text-xl font-black text-amber-650 leading-none">{{ statistics.backlog }}</span>
          <span class="text-[9px] text-amber-600/80 font-bold">个</span>
        </div>
      </div>

      <!-- 交付开发中 -->
      <div class="bg-white border border-stone-200/80 p-3 rounded-2xl flex flex-col justify-between shadow-3xs">
        <span class="text-[10px] font-black text-blue-600 uppercase tracking-wider block">开发进行中</span>
        <div class="flex items-baseline gap-1 mt-1">
          <span class="text-xl font-black text-blue-650 leading-none">{{ statistics.inDev }}</span>
          <span class="text-[9px] text-blue-600/80 font-bold">个</span>
        </div>
      </div>

      <!-- 交付测试中 -->
      <div class="bg-white border border-stone-200/80 p-3 rounded-2xl flex flex-col justify-between shadow-3xs">
        <span class="text-[10px] font-black text-purple-600 uppercase tracking-wider block">正在进行功能测试</span>
        <div class="flex items-baseline gap-1 mt-1">
          <span class="text-xl font-black text-[#6B21A8] leading-none">{{ statistics.testing }}</span>
          <span class="text-[9px] text-purple-600/80 font-bold">个</span>
        </div>
      </div>

      <!-- 上线率 -->
      <div class="bg-white border border-stone-200/80 p-3 rounded-2xl flex flex-col justify-between shadow-3xs col-span-2 lg:col-span-1">
        <span class="text-[10px] font-black text-emerald-600 uppercase tracking-wider block">累计已上线比例</span>
        <div class="flex items-baseline gap-1 mt-1">
          <span class="text-xl font-black text-emerald-650 leading-none">{{ statistics.deliveryRate }}%</span>
        </div>
        <!-- 进度条 -->
        <div class="w-full bg-stone-100 rounded-full h-1 mt-2 overflow-hidden">
          <div class="bg-emerald-500 h-1 rounded-full transition-all duration-500" :style="{ width: statistics.deliveryRate + '%' }"></div>
        </div>
      </div>
    </div>

    <!-- 主体布局：左侧分析和高级筛选，右侧需求版块 -->
    <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
      
      <!-- 左侧：筛选器及统计图表 -->
      <div class="space-y-5 select-none text-left">
        <!-- 筛选卡 -->
        <div class="bg-white border border-stone-200 p-5 rounded-[1.8rem] shadow-3xs space-y-4">
          <h3 class="text-xs font-black text-stone-800 tracking-wider uppercase border-b border-stone-150 pb-2.5 flex items-center gap-1.5">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="size-4 text-blue-500 shrink-0">
              <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
            </svg>
            筛选与查询需求
          </h3>

          <!-- 输入搜索 -->
          <div class="flex flex-col gap-1.5">
            <label class="text-[10px] font-black text-stone-400 uppercase tracking-wider">按关键字搜索</label>
            <div class="relative">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-stone-400 pointer-events-none">
                <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.637 10.637Z" />
              </svg>
              <input
                type="text"
                v-model="filters.search"
                placeholder="搜索需求名称、提出人、编号和单号..."
                class="w-full pl-8.5 pr-3 py-1.5 bg-[#fafafa] border border-stone-200 rounded-xl text-xs outline-none focus:bg-white focus:ring-1 focus:ring-blue-105 animate-transition"
              />
            </div>
          </div>

          <!-- 需求类型 -->
          <div class="flex flex-col gap-1.5">
            <label class="text-[10px] font-black text-stone-400 uppercase tracking-wider">需求类别</label>
            <el-select v-model="filters.category" placeholder="全部类型" class="w-full custom-polished-select" size="mini">
              <el-option label="全部类型" value="" />
              <el-option label="新增功能开发" value="feature" />
              <el-option label="系统问题修复" value="bug" />
              <el-option label="使用体验优化" value="optimize" />
              <el-option label="日常运营配合" value="support" />
            </el-select>
          </div>

          <!-- 紧急优先级 -->
          <div class="flex flex-col gap-1.5">
            <label class="text-[10px] font-black text-stone-400 uppercase tracking-wider">紧急程度</label>
            <el-select v-model="filters.priority" placeholder="全部优先级" class="w-full custom-polished-select" size="mini">
              <el-option label="全部优先级" value="" />
              <el-option label="🚨 特别紧急（必须最优先开发）" value="critical" />
              <el-option label="⚡ 普通（正常排期开发）" value="normal" />
              <el-option label="☕ 不紧急（后续有空再优化）" value="low" />
            </el-select>
          </div>

          <!-- 需求来源 -->
          <div class="flex flex-col gap-1.5">
            <label class="text-[10px] font-black text-stone-400 uppercase tracking-wider">需求来源</label>
            <el-select v-model="filters.source" placeholder="全部来源" class="w-full custom-polished-select" size="mini">
              <el-option label="全部来源" value="" />
              <el-option label="💼 业务运营" value="business" />
              <el-option label="🎯 客户反馈" value="customer" />
              <el-option label="🚨 线上报障" value="bug" />
              <el-option label="📊 竞品分析" value="market" />
              <el-option label="💡 内部提议" value="internal" />
            </el-select>
          </div>

          <!-- 提报来源部门 -->
          <div class="flex flex-col gap-1.5">
            <label class="text-[10px] font-black text-stone-400 uppercase tracking-wider">发起团队 / 部门</label>
            <el-select v-model="filters.department" placeholder="全部部门" class="w-full custom-polished-select" size="mini">
              <el-option label="全部部门" value="" />
              <el-option label="总经理室" value="总经理室" />
              <el-option label="产品部" value="产品部" />
              <el-option label="运营部" value="运营部" />
              <el-option label="供应部" value="供应部" />
              <el-option label="管控一体化事业部" value="管控一体化事业部" />
            </el-select>
          </div>

          <button
            type="button"
            @click="resetFilters"
            class="w-full text-center py-2 bg-stone-50 hover:bg-stone-100 border border-stone-200 text-stone-600 rounded-xl text-[10px] font-black transition-all cursor-pointer"
          >
            清除过滤条件
          </button>
        </div>

        <!-- 需求雷达统计：手绘精美 SVG 分析图 -->
        <div class="bg-white border border-stone-200 p-5 rounded-[1.8rem] shadow-3xs space-y-4">
          <h3 class="text-xs font-black text-stone-800 tracking-wider uppercase border-b border-stone-150 pb-2.5 flex items-center justify-between">
            <span>需求类型占比</span>
            <span class="text-[9px] text-[#1D81FF] bg-blue-50 px-1.5 py-0.5 rounded">分类占比</span>
          </h3>

          <!-- SVG 圆环比例图 -->
          <div class="flex items-center justify-center py-2 relative">
            <svg class="size-28" viewBox="0 0 36 36">
              <!-- Background block -->
              <path class="text-stone-100" stroke="currentColor" stroke-width="4.2" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <!-- Highlight features: Product features (e.g. 50%) -->
              <path class="text-blue-500 transition-all duration-500" stroke-dasharray="50 100" stroke="currentColor" stroke-width="4.2" stroke-linecap="round" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <!-- Optimize experience (e.g. 30%) -->
              <path class="text-emerald-500 transition-all duration-500" stroke-dasharray="30 100" stroke-dashoffset="-50" stroke="currentColor" stroke-width="4.2" stroke-linecap="round" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <!-- Bugs fixes (e.g. 20%) -->
              <path class="text-rose-500 transition-all duration-500" stroke-dasharray="20 100" stroke-dashoffset="-80" stroke="currentColor" stroke-width="4.2" stroke-linecap="round" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            </svg>
            <div class="absolute flex flex-col items-center justify-center">
              <span class="text-xs font-black text-stone-800 leading-none">50%</span>
              <span class="text-[8px] text-stone-400 font-bold mt-0.5">新增功能</span>
            </div>
          </div>

          <!-- 图例指标 -->
          <div class="grid grid-cols-3 text-center gap-1.5 pt-1">
            <div class="p-1 rounded-lg bg-blue-50/50">
              <span class="block text-[8px] text-stone-400 font-bold">新功能</span>
              <span class="text-[10px] font-black text-blue-600">50%</span>
            </div>
            <div class="p-1 rounded-lg bg-emerald-50/50">
              <span class="block text-[8px] text-stone-400 font-bold">使用体验</span>
              <span class="text-[10px] font-black text-emerald-600">30%</span>
            </div>
            <div class="p-1 rounded-lg bg-rose-50/50">
              <span class="block text-[8px] text-stone-400 font-bold">问题修复</span>
              <span class="text-[10px] font-black text-rose-600">20%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧：需求状态看板列表 -->
      <div class="lg:col-span-3 space-y-4">

        <!-- 我的视角核心看板：简洁大气的筛选药丸 -->
        <div class="bg-white border border-stone-200/80 p-3 rounded-2xl select-none text-left animate-fade-in shadow-3xs">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="flex items-center gap-2.5">
              <span class="text-xs font-black text-stone-850 tracking-wider">🌟 视角过滤:</span>
              <div class="flex flex-wrap gap-1.5">
                <button 
                  type="button"
                  @click="myRoleFocus = 'all'"
                  class="px-3 py-1.5 text-xs rounded-xl font-bold transition-all cursor-pointer flex items-center gap-1.5 border"
                  :class="[
                    myRoleFocus === 'all'
                      ? 'bg-stone-900 border-stone-900 text-white shadow-xs'
                      : 'bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-550'
                  ]"
                >
                  全部
                  <span class="text-[9px] font-black px-1.5 py-0.2 rounded-full" :class="[myRoleFocus === 'all' ? 'bg-white/20 text-stone-100' : 'bg-stone-150 text-stone-500']">
                    {{ requirements.length }}
                  </span>
                </button>

                <button 
                  type="button"
                  @click="myRoleFocus = 'mine_submitted'"
                  class="px-3 py-1.5 text-xs rounded-xl font-bold transition-all cursor-pointer flex items-center gap-1.5 border"
                  :class="[
                    myRoleFocus === 'mine_submitted'
                      ? 'bg-blue-600 border-blue-650 text-white shadow-xs'
                      : 'bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-550'
                  ]"
                >
                  💡 我发起的
                  <span class="text-[9px] font-black px-1.5 py-0.2 rounded-full" :class="[myRoleFocus === 'mine_submitted' ? 'bg-white/20 text-blue-100' : 'bg-blue-50 text-blue-600']">
                    {{ countMineSubmitted }}
                  </span>
                </button>

                <button 
                  type="button"
                  @click="myRoleFocus = 'mine_reviewed'"
                  class="px-3 py-1.5 text-xs rounded-xl font-bold transition-all cursor-pointer flex items-center gap-1.5 border"
                  :class="[
                    myRoleFocus === 'mine_reviewed'
                      ? 'bg-amber-600 border-amber-650 text-white shadow-xs'
                      : 'bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-550'
                  ]"
                >
                  🛡️ 需要我评审
                  <span class="text-[9px] font-black px-1.5 py-0.2 rounded-full" :class="[myRoleFocus === 'mine_reviewed' ? 'bg-white/20 text-amber-100' : 'bg-amber-50 text-amber-600', countMineReviewed > 0 ? 'animate-pulse' : '']">
                    {{ countMineReviewed }}
                  </span>
                </button>

                <button 
                  type="button"
                  @click="myRoleFocus = 'mine_responsible'"
                  class="px-3 py-1.5 text-xs rounded-xl font-bold transition-all cursor-pointer flex items-center gap-1.5 border"
                  :class="[
                    myRoleFocus === 'mine_responsible'
                      ? 'bg-emerald-650 border-emerald-700 text-white shadow-xs'
                      : 'bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-550'
                  ]"
                >
                  🔧 我负责的
                  <span class="text-[9px] font-black px-1.5 py-0.2 rounded-full" :class="[myRoleFocus === 'mine_responsible' ? 'bg-white/20 text-emerald-100' : 'bg-emerald-50 text-emerald-600']">
                    {{ countMineResponsible }}
                  </span>
                </button>
              </div>
            </div>
            <div class="text-[9.5px] text-stone-400 font-bold hidden sm:block">
              切换身份视角，聚焦跟踪特定责任链下的工单流转
            </div>
          </div>
        </div>
        
        <!-- 阶段切换 Tab 栏 -->
        <div class="bg-white border border-stone-200/90 p-1.5 rounded-2xl flex flex-row items-center justify-between select-none overflow-x-auto gap-1 scrollbar-hide">
          <div class="flex items-center gap-1 w-full">
            <button
              v-for="phase in phases"
              :key="phase.key"
              @click="selectedPhase = phase.key"
              type="button"
              :class="[
                selectedPhase === phase.key
                  ? 'bg-[#1D81FF] text-white font-black shadow-xs'
                  : 'text-stone-500 hover:text-[#1D81FF] hover:bg-blue-50/50 font-bold'
              ]"
              class="px-4 py-2 text-xs rounded-xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5"
            >
              <span>{{ phase.label }}</span>
              <span
                :class="[selectedPhase === phase.key ? 'bg-white/20 text-white' : 'bg-stone-100 text-stone-500']"
                class="text-[9px] font-black px-1.5 py-0.5 rounded-full"
              >
                {{ getPhaseRequirementCount(phase.key) }}
              </span>
            </button>
          </div>
        </div>

        <!-- 需求网格列表 -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <transition-group name="list-complete" class="contents">
            <div
              v-for="req in filteredRequirements"
              :key="req.id"
              @click="viewRequirementDetail(req)"
              class="bg-white border border-stone-200/90 hover:border-[#1D81FF]/80 p-5 rounded-[1.8rem] shadow-3xs hover:shadow-xs transition-all cursor-pointer flex flex-col justify-between duration-300 group text-left relative overflow-hidden"
            >
              <!-- 顶部高优先级丝带指示或背景高亮 -->
              <div v-if="req.priority === 'critical'" class="absolute -top-6 -right-6 size-12 bg-rose-500 rotate-45 flex items-end justify-center pb-1 shadow-xs" title="紧急需求">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.8" stroke="currentColor" class="size-2.5 text-white -rotate-45 mb-0.5 shrink-0">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
                </svg>
              </div>

              <div>
                <!-- 单号、标签和优先级栏 -->
                <div class="flex justify-between items-center mb-3 select-none">
                  <div class="flex items-center gap-1.5">
                    <span class="text-[9px] font-mono font-bold text-stone-400 bg-stone-150 px-1.5 py-0.5 rounded">
                      REQ-{{ req.uid }}
                    </span>
                    <span :class="getCategoryBadgeClass(req.category)" class="text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider">
                      {{ getCategoryLabel(req.category) }}
                    </span>
                    <span :class="getSourceBadgeClass(req.source || 'internal')" class="text-[9px] font-black px-1.5 py-0.5 rounded-md border flex items-center gap-0.5">
                      {{ getSourceLabel(req.source || 'internal') }}
                    </span>
                  </div>
                  <span :class="getPriorityBadgeClass(req.priority)" class="text-[9px] font-black mr-4 uppercase">
                    {{ getPriorityLabel(req.priority) }}
                  </span>
                </div>

                <!-- 需求标题 -->
                <h3 class="text-[13px] font-black text-stone-850 group-hover:text-[#1D81FF] transition-colors leading-normal mb-1.5">
                  {{ req.title }}
                </h3>

                <!-- 描述摘要 -->
                <p class="text-[10.5px] text-stone-500 font-semibold leading-relaxed line-clamp-3 mb-4.5">
                  {{ req.description }}
                </p>
                            <!-- 进展里程碑文字 -->
                  <div class="flex flex-col items-end select-none">
                    <span :class="getPhaseColorClass(req.status)" class="text-[9.5px] font-black px-2 py-0.5 rounded-lg">
                      {{ getPhaseLabel(req.status) }}
                    </span>
                    <span v-if="req.storyPoints" class="text-[8px] text-stone-400 font-bold mt-1">
                      预计工时: <strong class="text-stone-605 text-stone-700 font-black">{{ req.storyPoints }} 小时</strong>
                    </span>
                  </div>
                </div>

                <!-- 开发测试指标 -->
                <div class="flex items-center justify-between text-[8.5px] font-bold text-stone-400 mt-3 select-none">
                  <div class="flex items-center gap-1.5">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-3.5 text-stone-400 shrink-0">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                    </svg>
                    <span>已完成任务 ({{ getCompletedTasksCount(req) }} / {{ (req.tasksList || []).length }})</span>
                  </div>
                  <div v-if="req.assignee" class="flex items-center gap-1 bg-[#fbfbfb] px-1.5 py-0.5 rounded border border-stone-100">
                    <span class="text-[8px]">技术负责人: <strong class="text-[#1D81FF] font-black">{{ req.assignee }}</strong></span>
                  </div>
                </div>

                <!-- 进度条 -->
                <div class="w-full bg-stone-100/80 rounded-full h-1 mt-2 overflow-hidden select-none">
                  <div :class="getProgressColorClass(req.status)" class="h-1 rounded-full transition-all duration-300" :style="{ width: getPhaseProgressPercent(req.status) + '%' }"></div>
                </div>
            </div>
          </transition-group>
        </div>

        <!-- 缺省状态 -->
        <div v-if="filteredRequirements.length === 0" class="flex flex-col items-center justify-center py-20 px-4 bg-white border border-stone-200/70 rounded-[2.5rem] select-none text-center transition-all duration-300">
          <div class="relative mb-4 flex items-center justify-center">
            <div class="absolute size-14 bg-blue-50 rounded-full animate-ping opacity-60"></div>
            <div class="size-14 bg-blue-50 text-[#1D81FF] rounded-full flex items-center justify-center border border-blue-200/50 shadow-3xs relative">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="size-6 text-[#1D81FF] shrink-0">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 9.776c.112-.017.227-.026.344-.026h15.812c.117 0 .232.009.344.026m-16.5 0a2.25 2.25 0 0 0-1.883 2.542l.857 6a2.25 2.25 0 0 0 2.227 1.932H19.05a2.25 2.25 0 0 0 2.227-1.932l.857-6a2.25 2.25 0 0 0-1.883-2.542m-16.5 0V6A2.25 2.25 0 0 1 6 3.75h3.879a1.5 1.5 0 0 1 1.06.44l2.122 2.12a1.5 1.5 0 0 0 1.06.44H18A2.25 2.25 0 0 1 20.25 9v.776" />
              </svg>
            </div>
          </div>
          <h4 class="text-xs font-black text-stone-800 tracking-tight">没有找到符合条件的需求</h4>
          <p class="text-[10px] text-stone-400 font-semibold mt-1">您可以尝试更改筛选条件，或在右上角点击“我要提意见与需求”来添加新的建议。</p>
          <button
            type="button"
            @click="resetFilters"
            class="px-4 py-1.5 bg-blue-50 text-[#1D81FF] border border-blue-100 rounded-xl text-[10px] font-black mt-3 transition-colors hover:bg-blue-100 cursor-pointer"
          >
            重置查询条件
          </button>
        </div>

      </div>
    </div>

    <!-- 弹窗 1：提交需求建议 Dialog -->
    <el-dialog
      title="我要提出新需求 / 改进建议"
      :visible.sync="showCreateDialog"
      width="640px"
      custom-class="rounded-[2rem]"
      append-to-body
    >
      <div class="space-y-4 text-left font-sans -mt-2">


        <!-- 需求标题 -->
        <div class="flex flex-col gap-1.5">
          <label class="text-[10.5px] font-black text-stone-500 uppercase tracking-wider">需求名称 / 想要改进的功能 <span class="text-rose-500">*</span></label>
          <input
            type="text"
            v-model="newReq.title"
            placeholder="用一句简单的话概括。例如：大额报销申请希望增加自动审核，免去手动翻看规则"
            class="w-full bg-stone-50 border border-stone-200 rounded-xl text-xs outline-none focus:bg-white focus:ring-1 focus:ring-blue-100 font-semibold px-3.5 py-2.5 transition-all text-stone-705"
          />
        </div>

        <!-- 类型、来源与紧急度 -->
        <div class="grid grid-cols-3 gap-4">
          <div class="flex flex-col gap-1.5">
            <label class="text-[10.5px] font-black text-stone-500 uppercase tracking-wider">需求类别 <span class="text-rose-500">*</span></label>
            <el-select v-model="newReq.category" placeholder="选择类别" class="w-full custom-polished-select">
              <el-option label="新增功能开发" value="feature" />
              <el-option label="系统问题修复" value="bug" />
              <el-option label="使用体验优化" value="optimize" />
              <el-option label="日常运营配合" value="support" />
            </el-select>
          </div>

          <div class="flex flex-col gap-1.5">
            <label class="text-[10.5px] font-black text-stone-500 uppercase tracking-wider">需求来源 <span class="text-rose-500">*</span></label>
            <el-select v-model="newReq.source" placeholder="选择来源" class="w-full custom-polished-select">
              <el-option label="💼 业务运营" value="business" />
              <el-option label="🎯 客户反馈" value="customer" />
              <el-option label="🚨 线上报障" value="bug" />
              <el-option label="📊 竞品分析" value="market" />
              <el-option label="💡 内部提议" value="internal" />
            </el-select>
          </div>

          <div class="flex flex-col gap-1.5">
            <label class="text-[10.5px] font-black text-stone-500 uppercase tracking-wider">紧急程度 <span class="text-rose-500">*</span></label>
            <el-select v-model="newReq.priority" placeholder="紧急度" class="w-full custom-polished-select">
              <el-option label="🚨 特别紧急 (最优先开发)" value="critical" />
              <el-option label="⚡ 普通 (正常排期开发)" value="normal" />
              <el-option label="☕ 不紧急 (有空再配合做)" value="low" />
            </el-select>
          </div>
        </div>

        <!-- 发起人与源部门 -->
        <div class="grid grid-cols-2 gap-4">
          <div class="flex flex-col gap-1.5">
            <label class="text-[10.5px] font-black text-stone-500">需求提报人 <span class="text-rose-500">*</span></label>
            <el-select v-model="newReq.submitter" @change="handleSubmitterChange" placeholder="选择提报人" class="w-full custom-polished-select">
              <el-option
                v-for="user in colleagueProfiles"
                :key="user.id"
                :label="user.name + ' (' + user.title + ')'"
                :value="user.name"
              />
            </el-select>
          </div>

          <div class="flex flex-col gap-1.5">
            <label class="text-[10.5px] font-black text-stone-500">提报部门 <span class="text-rose-500">*</span></label>
            <input
              type="text"
              v-model="newReq.department"
              placeholder="运营部"
              class="w-full bg-stone-50 border border-stone-200 rounded-xl text-xs outline-none focus:bg-white focus:ring-1 focus:ring-blue-105 font-semibold px-3.5 py-2.5 text-stone-700"
            />
          </div>
        </div>

        <!-- 指定立项审批人 -->
        <div class="flex flex-col gap-1.5">
          <label class="text-[10.5px] font-black text-stone-500 uppercase tracking-wider">指定立项审批人 <span class="text-rose-500">*</span></label>
          <el-select v-model="newReq.approver" placeholder="请指派本部门负责人或分管领导审核立项" class="w-full custom-polished-select">
            <el-option
              v-for="user in colleagueProfiles"
              :key="user.id"
              :label="user.name + ' (' + user.title + '：' + user.department + ')'"
              :value="user.name"
            />
          </el-select>
        </div>

        <!-- 详细阐述 (使用重构后的通用标准富文本组件) -->
        <div class="flex flex-col gap-1.5">
          <label class="text-[10.5px] font-black text-stone-500 uppercase tracking-wider">具体遇到的问题和您期望的效果 <span class="text-rose-500">*</span></label>
          <RichTextEditor
            v-model="newReq.description"
            placeholder="请使用上方格式工具描述您的真实业务困扰和想要达到的精细效果。可以点击右侧一键套用专业标准段落模板..."
            :showTemplateButton="true"
            templateButtonText="套用标准模板"
          />
        </div>

        <!-- 附件上传板块 (高保真跨平台体验) -->
        <div class="flex flex-col gap-1.5">
          <label class="text-[10.5px] font-black text-stone-400 uppercase tracking-wider">上传现场截图、配置清单或相关参考附件 (真实上传)</label>
          
          <div
            @dragover.prevent="dragOverUpload = true"
            @dragleave.prevent="dragOverUpload = false"
            @drop.prevent="handleFileUploadDrop"
            @click="triggerFileUpload"
            :class="[dragOverUpload ? 'border-[#1D81FF] bg-blue-50/30 ring-2 ring-blue-500/10' : 'border-stone-200 hover:border-[#1D81FF] hover:bg-stone-50/50']"
            class="w-full border-2 border-dashed rounded-2xl py-6 px-4 flex flex-col items-center justify-center text-center cursor-pointer transition-all select-none"
          >
            <input
              type="file"
              ref="fileUploadInput"
              class="hidden"
              @change="handleFileUploadChange"
              multiple
            />
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="size-7 text-stone-400 mb-1.5 duration-250 transition-all">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 16.5V9.75m0 0 3 3m-3-3-3 3M6.75 19.5a4.5 4.5 0 0 1-1.41-8.775 5.25 5.25 0 0 1 10.233-2.33 3 3 0 0 1 3.758 3.848A3.752 3.752 0 0 1 18 19.5H6.75Z" />
            </svg>
            <span class="text-xs font-bold text-stone-700">点击选择或拖拽任意本地文件到此处</span>
            <span class="text-[9px] text-stone-400 font-semibold mt-0.5">支持真实图片、PDF、Word、Excel 等，单文件小于 10MB</span>
          </div>

          <!-- 已添加附件排版列表 -->
          <div v-if="newReqAttachments.length > 0" class="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
            <div
              v-for="(file, fIdx) in newReqAttachments"
              :key="fIdx"
              class="flex items-center justify-between p-2 bg-white border border-stone-200 rounded-xl transition-all hover:border-[#1D81FF]"
            >
              <div class="flex items-center gap-2 min-w-0 pr-2 select-none">
                <div :class="getFileIconColor(file.name)" class="size-7.5 rounded-lg flex items-center justify-center text-white text-[8px] font-black shrink-0 uppercase tracking-widest leading-none">
                  {{ getFileNameExt(file.name) }}
                </div>
                <div class="min-w-0 text-left">
                  <h5 class="text-[9.5px]/tight font-extrabold text-stone-800 truncate mb-0.5" :title="file.name">{{ file.name }}</h5>
                  <span class="text-[8px] text-stone-400 font-bold block leading-none">{{ file.size }}</span>
                </div>
              </div>
              <button
                type="button"
                @click="removeNewReqAttachment(fIdx)"
                class="size-6 bg-stone-50 hover:bg-rose-50 hover:text-rose-600 rounded-full flex items-center justify-center text-stone-500 border border-stone-150 cursor-pointer transition-all self-center"
                title="移除此附件"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="size-3 shrink-0">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <span slot="footer" class="dialog-footer">
        <button
          type="button"
          @click="showCreateDialog = false"
          class="px-4 py-2 text-stone-500 hover:bg-stone-100 rounded-xl text-xs font-bold transition-all cursor-pointer mr-2"
        >
          取消创建
        </button>
        <button
          type="button"
          @click="submitCreateForm"
          class="px-5 py-2 bg-[#1D81FF] hover:bg-blue-600 text-white rounded-xl text-xs font-black shadow-xs transition-all cursor-pointer"
        >
          确认发起需求
        </button>
      </span>
    </el-dialog>

    <!-- 弹窗 2：需求详情 & 全流程追踪与状态变更中心 -->
    <el-dialog
      v-if="selectedReq"
      title="需求详情与大陆通立项审批流程跟进"
      :visible.sync="showDetailDialog"
      width="780px"
      custom-class="rounded-[2.2rem]"
      append-to-body
    >
      <div class="space-y-6 text-left font-sans -mt-2">
        
        <!-- 进度条横推状态面板 (融入审批节点的6阶段流程) -->
        <div class="bg-stone-50/70 border border-stone-200/60 p-4.5 rounded-2xl select-none animate-fade-in">
          <span class="text-[10px] font-black text-stone-500 uppercase tracking-widest block mb-4 flex items-center justify-between">
            <span>大陆通需求管理与签批生命周期跟进条</span>
            <span class="text-xs text-[#1D81FF] font-mono font-bold">需求单号：REQ-{{ selectedReq.uid }}</span>
          </span>

          <div class="flex items-center justify-between relative pl-4 pr-4">
            <!-- 灰色背景连接线 -->
            <div class="absolute top-[14px] left-8 right-8 h-0.5 bg-stone-200/90 z-0"></div>
            <!-- 高亮连接线 -->
            <div
              class="absolute top-[14px] left-8 h-0.5 bg-[#1D81FF] transition-all duration-500 z-0"
              :style="{ width: getStepActivePercent(selectedReq.status) + '%' }"
            ></div>

            <!-- 第一步：提审 -->
            <div class="flex flex-col items-center z-10 relative">
              <span class="size-7.5 rounded-full flex items-center justify-center text-xs font-extrabold transition-all duration-300"
                :class="[
                  isStepActive(selectedReq.status, 'pending_approval')
                    ? 'bg-amber-500 text-white ring-4 ring-amber-500/15'
                    : 'bg-white border border-stone-300 text-stone-500'
                ]"
              >1</span>
              <span class="text-[9.5px]/none font-black text-stone-700 mt-2">提报审批</span>
            </div>

            <!-- 第二步：收录 -->
            <div class="flex flex-col items-center z-10 relative">
              <span class="size-7.5 rounded-full flex items-center justify-center text-xs font-extrabold transition-all duration-300"
                :class="[
                  isStepActive(selectedReq.status, 'backlog')
                    ? 'bg-[#1D81FF] text-white ring-4 ring-blue-500/15'
                    : 'bg-white border border-stone-300 text-stone-500'
                ]"
              >2</span>
              <span class="text-[9.5px]/none font-black text-stone-700 mt-2">需求收录</span>
            </div>

            <!-- 第三步：评审 -->
            <div class="flex flex-col items-center z-10 relative">
              <span class="size-7.5 rounded-full flex items-center justify-center text-xs font-extrabold transition-all duration-300"
                :class="[
                  isStepActive(selectedReq.status, 'reviewing')
                    ? 'bg-[#1D81FF] text-white ring-4 ring-blue-500/15'
                    : 'bg-white border border-stone-300 text-stone-500'
                ]"
              >3</span>
              <span class="text-[9.5px]/none font-black text-stone-700 mt-2">方案定义</span>
            </div>

            <!-- 第四步：开发 -->
            <div class="flex flex-col items-center z-10 relative">
              <span class="size-7.5 rounded-full flex items-center justify-center text-xs font-extrabold transition-all duration-300"
                :class="[
                  isStepActive(selectedReq.status, 'in_dev')
                    ? 'bg-[#1D81FF] text-white ring-4 ring-blue-500/15'
                    : 'bg-white border border-stone-300 text-stone-500'
                ]"
              >4</span>
              <span class="text-[9.5px]/none font-black text-stone-700 mt-2">正在研发</span>
            </div>

            <!-- 第五步：测试 -->
            <div class="flex flex-col items-center z-10 relative">
              <span class="size-7.5 rounded-full flex items-center justify-center text-xs font-extrabold transition-all duration-300"
                :class="[
                  isStepActive(selectedReq.status, 'testing')
                    ? 'bg-[#1D81FF] text-white ring-4 ring-blue-500/15'
                    : 'bg-white border border-stone-300 text-stone-500'
                ]"
              >5</span>
              <span class="text-[9.5px]/none font-black text-stone-700 mt-2">功能测试</span>
            </div>

            <!-- 第六步：上线 -->
            <div class="flex flex-col items-center z-10 relative">
              <span class="size-7.5 rounded-full flex items-center justify-center text-xs font-extrabold transition-all duration-300"
                :class="[
                  isStepActive(selectedReq.status, 'released')
                    ? 'bg-emerald-500 text-white ring-4 ring-emerald-500/15'
                    : 'bg-white border border-stone-300 text-stone-500'
                ]"
              >6</span>
              <span class="text-[9.5px]/none font-black text-stone-700 mt-2">已发布</span>
            </div>
          </div>
        </div>

        <!-- 需求卡片数据区 & AI功能融合 -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
          
          <!-- 左侧 2 栏：深入阐述、任务拆解、讨论协作 -->
          <div class="lg:col-span-2 space-y-5">
            <!-- 审前电子签批决裁工作台 (仅 pending_approval 阶段亮起，提供完美核决控制) -->
            <div v-if="selectedReq.status === 'pending_approval'" class="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2.5xl p-4.5 space-y-3.5 shadow-3xs text-left animate-fade-in relative overflow-hidden flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <!-- 背景水印印章 -->
              <div class="absolute -right-3 -bottom-3 text-amber-500/5 select-none font-black text-[5rem] rotate-12 pointer-events-none">PENDING</div>
              
              <div class="space-y-1">
                <span class="px-2 py-0.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded text-[8px] font-black uppercase tracking-wider inline-block">待审批决核</span>
                <h4 class="text-xs font-black text-amber-950 flex items-center gap-1">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="size-3.5 text-amber-600 shrink-0">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                  </svg>
                  大陆通电子立项合规审批单
                </h4>
                <p class="text-[9.5px]/normal text-amber-800 font-bold max-w-[340px]">
                  该项需求为提出人最新呈报，正等待您的指派审核领导 <strong class="text-orange-950 font-black">[{{ selectedReq.approver || '部门主管' }}]</strong> 签批。一键通过后即可自动汇入正式需求收录池。
                </p>
              </div>
              <div class="flex items-center gap-2 shrink-0 md:self-center self-start">
                <button
                  type="button"
                  @click="approveRequirement(selectedReq, true)"
                  class="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white rounded-xl text-[10px] font-black shadow-xs cursor-pointer flex items-center gap-1 transition-all"
                >
                  🟢 批准，准予立项开发
                </button>
                <button
                  type="button"
                  @click="approveRequirement(selectedReq, false)"
                  class="px-3 py-2.5 bg-rose-500 hover:bg-rose-600 active:scale-95 text-white rounded-xl text-[10px] font-black shadow-xs cursor-pointer flex items-center gap-1 transition-all"
                >
                  🔴 驳回该项提议
                </button>
              </div>
            </div>

            <!-- 被驳回重新发起展示栏 -->
            <div v-if="selectedReq.status === 'rejected'" class="bg-rose-50 border border-rose-200 rounded-2.5xl p-4 flex items-center justify-between gap-4">
              <div class="text-left text-[10.5px] font-bold text-rose-800 space-y-1">
                <span class="px-2 py-0.5 bg-rose-500 text-white rounded text-[8px] font-extrabold inline-block">立项被驳回</span>
                <p class="text-rose-950 font-black">该项需求方案未获得立项通过，已退回至自主阶段。</p>
              </div>
              <button
                type="button"
                @click="reSubmitForApproval(selectedReq)"
                class="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-600 font-black text-white rounded-xl text-[10px] transition-all cursor-pointer"
              >
                🔄 重新提报立项审批
              </button>
            </div>

            <!-- 需求内容展示 -->
            <div class="bg-white p-2.5 space-y-3">
              <div class="flex justify-between items-center select-none border-b border-stone-100 pb-2">
                <div class="flex items-center gap-2">
                  <span :class="getCategoryBadgeClass(selectedReq.category)" class="text-[9px] font-black px-2.5 py-0.5 rounded uppercase font-bold tracking-wider">
                    {{ getCategoryLabel(selectedReq.category) }}
                  </span>
                  <span :class="selectedReq.status === 'pending_approval' ? 'bg-amber-50 text-amber-600 border border-amber-100' : 'bg-stone-50 border border-stone-200 text-stone-500'" class="text-[9px] font-black px-2 py-0.5 rounded border flex items-center gap-0.5">
                    {{ selectedReq.status === 'pending_approval' ? '🛎️ 待立项审核' : '📋 已立项备案' }}
                  </span>
                </div>
                <span class="text-[9.5px] text-stone-400 font-bold">创建时间: {{ selectedReq.submitTime }}</span>
              </div>
              
              <div class="text-left space-y-2">
                <h4 class="text-sm font-black text-stone-850 leading-snug flex items-center gap-1.5 selection:bg-blue-105">
                  <span class="size-1.5 bg-[#1D81FF] rounded-full shrink-0"></span>
                  {{ selectedReq.title }}
                </h4>
                
                <!-- 精装带排版样式的富文本排版容器 -->
                <div
                  v-if="selectedReq.description && selectedReq.description.includes('<')"
                  class="rich-text-content leading-relaxed text-xs text-stone-700 bg-[#f7f8f6]/40 border border-[#dee2db] p-4.5 rounded-2xl whitespace-normal select-text selection:bg-blue-100/70"
                  v-html="selectedReq.description"
                ></div>
                <p
                  v-else
                  class="text-xs text-stone-705 leading-relaxed whitespace-pre-wrap bg-stone-50 p-4.5 rounded-2xl border border-stone-200/50 selection:bg-blue-100/70 select-text"
                >
                  {{ selectedReq.description }}
                </p>
              </div>

              <!-- 呈报附件库 -->
              <div class="border-t border-stone-150/60 pt-4">
                <h5 class="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-3.5 flex items-center justify-between select-none">
                  <span class="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="size-3.5 text-stone-400">
                      <path stroke-linecap="round" stroke-linejoin="round" d="m18.375 12.739-7.693 7.693a4.5 4.5 0 0 1-6.364-6.364l10.94-10.94A3 3 0 1 1 19.5 7.372L12.512 14.36a1.5 1.5 0 0 1-2.12-2.121l6.936-6.932" />
                    </svg>
                    相关呈报随单附件夹 ({{ (selectedReq.attachments || []).length }}个)
                  </span>
                  <span class="text-[8.5px] font-bold text-stone-300">点击查看或下载</span>
                </h5>

                <div v-if="(selectedReq.attachments || []).length > 0" class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div
                    v-for="(file, fIdx) in selectedReq.attachments"
                    :key="fIdx"
                    @click="previewFileContent(file)"
                    class="flex items-center justify-between p-2.5 bg-stone-50/60 border border-stone-200/90 rounded-xl cursor-pointer hover:bg-[#1D81FF]/5 hover:border-[#1D81FF] transition-all group/file select-none"
                  >
                    <div class="flex items-center gap-2.5 min-w-0 pr-1.5 text-left font-sans">
                      <div :class="getFileIconColor(file.name)" class="size-8 rounded-lg flex items-center justify-center text-white text-[8px] font-black shrink-0 uppercase tracking-wider leading-none">
                        {{ getFileNameExt(file.name) }}
                      </div>
                      <div class="min-w-0 text-left">
                        <h6 class="text-[10px] font-black text-stone-850 truncate group-hover/file:text-[#1D81FF] leading-snug" :title="file.name">{{ file.name }}</h6>
                        <span class="text-[8.5px] text-stone-400 font-bold block leading-none mt-0.5">{{ file.size }}</span>
                      </div>
                    </div>
                    <span class="size-6 bg-white border border-stone-200 rounded-full flex items-center justify-center text-stone-400 shadow-3xs group-hover/file:text-[#1D81FF] group-hover/file:border-[#1D81FF] duration-200 shrink-0 select-none">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="size-2.5 shrink-0">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
                      </svg>
                    </span>
                  </div>
                </div>
                <div v-else class="text-center py-4 bg-[#fbfcfa] border border-dashed border-stone-200 rounded-2xl text-[9px] text-stone-400 select-none font-bold italic">
                  此条提单未附加随单网页/演示文件资料。
                </div>
              </div>
            </div>

            <!-- 方案评审工作台 (立项后，研发开发前，需经方案决策评审：可选择线上或线下评审) -->
            <div v-if="selectedReq.status !== 'pending_approval' && selectedReq.status !== 'rejected'" class="bg-white border border-stone-200/90 p-5 rounded-3xl space-y-4 text-left animate-fade-in relative">
              
              <!-- Card Header -->
              <div class="flex justify-between items-center border-b border-stone-150 pb-2.5">
                <h4 class="text-xs font-black text-stone-850 tracking-wider uppercase flex items-center gap-1.5">
                  <span class="size-5 bg-gradient-to-tr from-blue-500 to-indigo-500 text-white rounded-md flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="size-3">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M11.42 15.17 17.25 21A1.79 1.79 0 1 1 14.7 18.45l-5.83-5.83M11.42 15.17l2.43-2.43m-2.43 2.43L9 12.75M13.85 12.75l-2.43-2.43m0 0L19.5 3.75M11.42 10.32l-2.43 2.43m0-2.43L3 18.75" />
                    </svg>
                  </span>
                  方案民主决策及评审工作台
                </h4>
                
                <span v-if="!selectedReq.reviewType" class="text-[9px] font-black text-stone-400 bg-stone-100 px-2 py-0.5 rounded">未发起评审</span>
                <span v-else-if="selectedReq.reviewStatus === 'reviewing'" class="text-[9px] font-black text-amber-600 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded animate-pulse">🎯 评审进行中</span>
                <span v-else-if="selectedReq.reviewStatus === 'completed'" class="text-[9px] font-black text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded">✅ 已达成评审共识</span>
              </div>

              <!-- 第一阶段：未发起评审时，允许发起人发起流程 -->
              <div v-if="!selectedReq.reviewType" class="space-y-3">
                <p class="text-[11px] text-stone-500 leading-relaxed font-semibold">
                  根据中台研发中心质量标准，需求立项备案后，<strong class="text-stone-800">创建人/产品组</strong> 需发起正式的方案评审。请选择以下任一方式执行：
                </p>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1">
                  <!-- 线上评审方式卡 -->
                  <div 
                    @click="initReviewType = 'online'"
                    class="p-3.5 border rounded-2xl cursor-pointer transition-all space-y-1.5 focus:outline-none flex flex-col text-left select-none"
                    :class="[initReviewType === 'online' ? 'border-[#1D81FF] bg-[#1D81FF]/5 ring-1 ring-[#1D81FF]' : 'border-stone-200 bg-stone-50 hover:bg-stone-100/50']"
                  >
                    <div class="flex items-center gap-1.5">
                      <span class="text-sm">🎯</span>
                      <h5 class="text-xs font-black text-stone-850 leading-none">专业线上评审</h5>
                    </div>
                    <p class="text-[9.5px]/snug text-stone-400 font-bold">
                      指托并邀请多名核心研发负责人、系统架构师线上会审并分别录入具体的评审意见。
                    </p>
                  </div>

                  <!-- 线下评审方式卡 -->
                  <div 
                    @click="initReviewType = 'offline'"
                    class="p-3.5 border rounded-2xl cursor-pointer transition-all space-y-1.5 focus:outline-none flex flex-col text-left select-none"
                    :class="[initReviewType === 'offline' ? 'border-[#1D81FF] bg-[#1D81FF]/5 ring-1 ring-[#1D81FF]' : 'border-stone-200 bg-stone-50 hover:bg-stone-100/50']"
                  >
                    <div class="flex items-center gap-1.5">
                      <span class="text-sm">👥</span>
                      <h5 class="text-xs font-black text-stone-850 leading-none">线下组会评审</h5>
                    </div>
                    <p class="text-[9.5px]/snug text-stone-400 font-bold">
                      线下组织集中碰头组会。会后将评审决论以及手写合签、会议纪要等证明材料一键上传备案。
                    </p>
                  </div>
                </div>

                <!-- 选线上评审时需要选取评审人 -->
                <div v-if="initReviewType === 'online'" class="p-3 bg-stone-50 border border-stone-200 rounded-xl space-y-2 mt-2 animate-fade-in">
                  <label class="text-[10px] font-black text-stone-400 uppercase tracking-widest block">选择特邀线上评审人 (可多选) <span class="text-rose-500">*</span></label>
                  <div class="flex flex-wrap gap-2 pt-1">
                    <div 
                      v-for="colleague in colleagueProfiles" 
                      :key="colleague.id"
                      @click="toggleSelectedReviewer(colleague.name)"
                      class="px-2.5 py-1.5 bg-white border rounded-lg text-[10px] font-bold cursor-pointer select-none transition-all flex items-center gap-1.5"
                      :class="[
                        selectedReviewerNames.includes(colleague.name)
                          ? 'border-blue-400 text-[#1D81FF] bg-blue-50/50 shadow-3xs'
                          : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50'
                      ]"
                    >
                      <span>{{ colleague.name }}</span>
                      <svg v-if="selectedReviewerNames.includes(colleague.name)" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="3" stroke="currentColor" class="size-3 text-[#1D81FF]"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                    </div>
                  </div>

                  <!-- 提交发起线上评审动作按钮 -->
                  <button
                    type="button"
                    @click="launchReviewProcess"
                    class="w-full py-1.5 bg-[#1D81FF] hover:bg-blue-600 font-black text-white text-xs rounded-xl transition-all cursor-pointer shadow-3xs"
                    :disabled="!selectedReviewerNames.length"
                    :class="[!selectedReviewerNames.length ? 'opacity-45 cursor-not-allowed' : '']"
                  >
                    🚀 发起特邀线上会签评审，秒级推送邀请
                  </button>
                </div>

                <!-- 选线下评审时 -->
                <div v-if="initReviewType === 'offline'" class="p-3 bg-stone-50 border border-stone-200 rounded-xl space-y-3 mt-2 animate-fade-in">
                  <!-- 组会结论输入 -->
                  <div class="flex flex-col gap-1.5">
                    <label class="text-[10px] font-black text-stone-400 block tracking-wide uppercase">本案线下评审会最终商议结论与意见 <span class="text-rose-500">*</span></label>
                    <textarea
                      v-model="offlineReviewInput"
                      rows="3"
                      placeholder="请录入线下评审得出的最终技术结论、开发约束、需要协调的资源，或核对无误后的修补意见..."
                      class="w-full bg-white border border-stone-200 rounded-xl text-xs outline-none focus:ring-1 focus:ring-blue-105 font-medium px-3.5 py-1.5 transition-all text-stone-800"
                    ></textarea>
                  </div>

                  <!-- 附件上传 -->
                  <div class="space-y-1.5">
                    <label class="text-[10px] font-black text-stone-400 uppercase tracking-wider block">上传线下评审合签文件、手写稿件、纪要附件 <span class="text-rose-500">*</span></label>
                    
                    <div 
                      @click="triggerOfflineUpload"
                      @dragover.prevent="dragOverOffline = true"
                      @dragleave.prevent="dragOverOffline = false"
                      @drop.prevent="handleOfflineDrop"
                      class="flex flex-col items-center justify-center border border-dashed rounded-xl p-4 text-center cursor-pointer select-none transition-all border-stone-200 hover:border-stone-300 bg-stone-50/55"
                    >
                      <input 
                        type="file" 
                        ref="offlineUploadInput" 
                        @change="handleOfflineUploadChange" 
                        class="hidden" 
                        multiple 
                      />
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.2" stroke="currentColor" class="size-5 text-stone-400 mb-1">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7-7H5" />
                      </svg>
                      <span class="text-[10px] font-black text-stone-600 block">点击此处选择 或 直接将合签纪要照片拖入上传</span>
                      <span class="text-[8.5px] text-stone-400 font-bold block mt-0.5">支持 PDF, PNG, JPG, DOCX 格式证明材料</span>
                    </div>

                    <!-- 显示已上传的文件列表 -->
                    <div v-if="offlineReviewFiles.length > 0" class="grid grid-cols-1 gap-2 mt-1.5">
                      <div 
                        v-for="(f, fIdx) in offlineReviewFiles" 
                        :key="fIdx"
                        class="p-2 bg-white border border-stone-200 rounded-xl flex items-center justify-between"
                      >
                        <div class="flex items-center gap-1.5 min-w-0 pr-2">
                          <span class="px-1.5 py-0.5 bg-blue-500 text-white text-[7.5px] rounded font-black shrink-0 uppercase">{{ getFileNameExt(f.name) }}</span>
                          <span class="text-[10px] font-black text-stone-850 truncate" :title="f.name">{{ f.name }}</span>
                        </div>
                        <div class="flex items-center gap-1.5 shrink-0 select-none">
                          <span class="text-[8px] font-bold text-stone-400">{{ f.size }}</span>
                          <button 
                            type="button" 
                            @click="removeOfflineFile(fIdx)" 
                            class="size-4.5 rounded hover:bg-rose-50 text-stone-400 hover:text-rose-600 flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="size-2.5">
                              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- 提交结束决议 -->
                  <div class="pt-1.5 flex items-center gap-2">
                    <button
                      type="button"
                      @click="submitOfflineReview"
                      class="flex-1 py-1.5 bg-emerald-500 hover:bg-emerald-600 active:scale-95 font-black text-white text-xs rounded-xl transition-all cursor-pointer shadow-3xs"
                    >
                      💾 提交最终线下评审结果，核结本环
                    </button>
                    <button
                      type="button"
                      @click="rollbackReviewInit"
                      class="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-500 text-xs rounded-xl font-bold transition-all cursor-pointer"
                    >
                      返回撤消
                    </button>
                  </div>
                </div>
              </div>

              <!-- 第二阶段 B：线上特邀专家评审工作台 -->
              <div v-else-if="selectedReq.reviewType === 'online'" class="space-y-4">
                
                <!-- 专家评审进度回执情况 -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-1 border-b border-stone-100 items-stretch">
                  <div class="p-3 bg-stone-50 border border-stone-200 rounded-2xl flex flex-col justify-between">
                    <span class="text-[8.5px] font-black uppercase text-stone-400 block tracking-widest leading-none">专家评审回复回执进度</span>
                    <div class="flex items-baseline gap-1 mt-1.5 leading-none">
                      <span class="text-lg font-black text-[#1D81FF]">{{ (selectedReq.onlineSuggestions || []).length }} / {{ (selectedReq.onlineReviewers || []).length }}</span>
                      <span class="text-[9.5px] text-stone-400 font-bold">位已答辩合签</span>
                    </div>
                  </div>

                  <!-- 实时同步状态栏 -->
                  <div class="p-3 bg-[#f3faf6] border border-emerald-150 rounded-2xl flex flex-col justify-between select-none relative overflow-hidden">
                    <div class="absolute -right-2 -bottom-2 text-emerald-500/10"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-10"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" /></svg></div>
                    <div class="flex items-center gap-1.5 leading-none">
                      <span class="flex size-1.5 relative shrink-0">
                        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span class="relative inline-flex rounded-full size-1.5 bg-emerald-500"></span>
                      </span>
                      <span class="text-[9px] font-black uppercase text-emerald-800 tracking-wider">📡 极速会商同步信道</span>
                    </div>
                    <p class="text-[9px]/tight text-emerald-600 font-bold mt-1.5">
                      本案已锁定。任何专家签署评审结论，结果将立刻通过高并发信宿秒级对齐并同步给发起人 <strong class="text-emerald-800">[{{ selectedReq.submitter }}]</strong> 
                    </p>
                  </div>
                </div>

                <!-- 专家详细看章建议列表 -->
                <div class="space-y-2">
                  <span class="text-[9px] uppercase font-black tracking-wider text-stone-400 block text-left">特邀会审专家具体的论证建议 ({{ (selectedReq.onlineSuggestions || []).length }}条)</span>
                  <div class="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                    <div 
                      v-for="(s, sIdx) in (selectedReq.onlineSuggestions || [])" 
                      :key="sIdx"
                      class="p-3 bg-stone-50 border border-stone-200 rounded-2xl text-xs text-left space-y-1"
                    >
                      <div class="flex items-center justify-between select-none">
                        <div class="flex items-center gap-1.5">
                          <span class="size-5 rounded-full bg-blue-50 text-[#1D81FF] flex items-center justify-center text-[9px] font-black border border-blue-100">{{ s.reviewer.charAt(0) }}</span>
                          <span class="text-[10px] font-black text-stone-850">{{ s.reviewer }}</span>
                          <span class="text-[8.5px] text-stone-400 font-bold">({{ s.time }})</span>
                        </div>
                        <span 
                          class="text-[7.5px] font-black px-1.5 py-0.5 rounded border leading-none uppercase shrink-0"
                          :class="[
                            s.decision === 'approve' ? 'bg-emerald-50 text-emerald-600 border-emerald-150' :
                            s.decision === 'modify' ? 'bg-amber-50 text-amber-600 border-amber-150' :
                            'bg-rose-50 text-rose-600 border-rose-150'
                          ]"
                        >
                          {{ s.decision === 'approve' ? '🟢 赞成通过' : s.decision === 'modify' ? '🟡 提出改进要求' : '🔴 暂缓开工' }}
                        </span>
                      </div>
                      <p class="text-[10px]/normal text-stone-600 pl-6 whitespace-pre-line italic font-bold">
                        "{{ s.text }}"
                      </p>
                    </div>

                    <div v-if="!(selectedReq.onlineSuggestions && selectedReq.onlineSuggestions.length)" class="text-center py-5 text-stone-400 text-[10px] font-bold select-none italic border border-dashed border-stone-200 rounded-2xl bg-[#fafafa]/50">
                      ⏳ 暂未收到任何会审回复，请评审人在下方发表论证意见：
                    </div>
                  </div>
                </div>

                <!-- 场景 1：如果“张建国”(当前登录用户) 是受邀专家之一，展示最醒目的专属评审操作席 -->
                <div 
                  v-if="selectedReq.reviewStatus !== 'completed' && selectedReq.onlineReviewers && selectedReq.onlineReviewers.includes('张建国')" 
                  class="p-4 bg-gradient-to-tr from-blue-50/20 to-indigo-50/20 border border-blue-200 rounded-2.5xl space-y-3 mt-1 text-left animate-fade-in select-none relative"
                >
                  <div class="absolute right-3.5 top-3.5 bg-blue-100/60 p-1 px-2 text-[8px] font-black text-[#1D81FF] rounded-md tracking-wider">
                    ✍️ 您的专属专家席位
                  </div>

                  <div class="flex items-center gap-2 border-b border-blue-100/60 pb-1.5">
                    <span class="size-4.5 bg-[#1D81FF] text-white text-[9.5px] rounded-md flex items-center justify-center font-black">研</span>
                    <span class="text-xs font-black text-stone-850">特邀会商专家：张建国 (主操作席)</span>
                  </div>

                  <div class="grid grid-cols-1 gap-2.5">
                    <div class="flex flex-col gap-1">
                      <label class="text-[9px] font-black text-stone-400">选择您的本次会签定性态度</label>
                      <el-select v-model="myReviewDecision" placeholder="审评态度" class="w-full custom-polished-select" size="mini">
                        <el-option label="🟢 方案充实，同意通过并一键同步原发起人" value="approve" />
                        <el-option label="🟡 同意通过，但提出以下细节修补要求" value="modify" />
                        <el-option label="🔴 暂缓开工，有重要架构技术漏损需补充" value="reject" />
                      </el-select>
                    </div>

                    <div class="flex flex-col gap-1">
                      <label class="text-[9px] font-black text-stone-400 uppercase">书质指导建议/对齐回复内容 <span class="text-rose-500">*</span></label>
                      <textarea
                        v-model="myReviewText"
                        rows="2"
                        placeholder="请具体指出方案改进措施或审核准予通过的论断记录（提交后结论秒级同步并留言给发起人）..."
                        class="w-full bg-white border border-stone-200 rounded-xl text-xs outline-none focus:ring-1 focus:ring-blue-105 font-medium px-3.5 py-1.5 transition-all text-stone-800"
                      ></textarea>
                    </div>
                  </div>

                  <button
                    type="button"
                    @click="submitMyOnlineReview"
                    class="w-full py-1.5 bg-[#1D81FF] hover:bg-blue-600 font-black text-white text-xs rounded-xl transition-all cursor-pointer shadow-3xs"
                  >
                    💾 签署我的专家评审抉择并实时同步通知
                  </button>
                </div>

                <!-- 场景 2：仿真/模拟其他专家席位决策，支持一键大通关或单独录入 -->
                <div v-if="selectedReq.reviewStatus !== 'completed'" class="p-4 bg-stone-50 border border-stone-200 rounded-2xl space-y-3 mt-1 text-left animate-fade-in select-none">
                  <div class="flex items-center justify-between border-b border-stone-200/60 pb-1.5">
                    <span class="text-[10px] font-black text-stone-700 flex items-center gap-1.5">
                      👥 模拟其它受邀专家席位决策 (辅助单机测试)
                    </span>
                    <button 
                      type="button"
                      @click="autoApproveAllOtherReviewers"
                      class="px-2 py-0.5 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 text-[8.5px] font-black rounded-lg transition-all border border-emerald-250 cursor-pointer flex items-center gap-0.5"
                    >
                      ⚡ 一键代签：帮其余未表决专家投赞成并通过
                    </button>
                  </div>

                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <!-- 选择模拟的专家人物 -->
                    <div class="flex flex-col gap-1">
                      <label class="text-[9px] font-black text-stone-400">选择要代答的特邀专家席位</label>
                      <el-select v-model="mockReviewerName" placeholder="请选择专家" class="w-full custom-polished-select" size="mini">
                        <el-option 
                          v-for="reviewer in (selectedReq.onlineReviewers || [])" 
                          :key="reviewer" 
                          :label="reviewer" 
                          :value="reviewer" 
                        />
                      </el-select>
                    </div>

                    <!-- 评定结论 -->
                    <div class="flex flex-col gap-1">
                      <label class="text-[9px] font-black text-stone-400">审定结断倾向意见</label>
                      <el-select v-model="mockReviewDecision" placeholder="审定意见" class="w-full custom-polished-select" size="mini">
                        <el-option label="🟢 同意通过，方案可启动编码" value="approve" />
                        <el-option label="🟡 赞成，但提了细节补充优化" value="modify" />
                        <el-option label="🔴 暂缓，建议打回到自研阶段" value="reject" />
                      </el-select>
                    </div>
                  </div>

                  <!-- 评审人建议书写 -->
                  <div class="flex flex-col gap-1">
                    <label class="text-[9px] font-black text-stone-400 uppercase">书面质询/指导意见反馈内容 <span class="text-rose-500">*</span></label>
                    <textarea
                      v-model="mockReviewText"
                      rows="2"
                      placeholder="点击下方常用宏，快速对齐论证用语或键盘键入具体卡件交代..."
                      class="w-full bg-white border border-stone-200 rounded-xl text-xs outline-none focus:ring-1 focus:ring-blue-105 font-medium px-3.5 py-1.5 transition-all text-stone-800"
                    ></textarea>
                  </div>

                  <!-- 快速意见宏一键填充 -->
                  <div class="flex flex-wrap gap-1 pb-1 pt-0.5">
                    <span class="text-[8px] font-bold text-stone-400 flex items-center shrink-0">✨ 快捷评审常用语:</span>
                    <button 
                      type="button" 
                      v-for="(rec, rIdx) in mockRecommendComments[mockReviewDecision]" 
                      :key="rIdx"
                      @click="mockReviewText = rec"
                      class="px-2 py-0.5 bg-white border border-stone-200 hover:border-blue-300 text-[8px] font-black rounded text-stone-600 transition-all cursor-pointer shrink-0"
                    >
                      "{{ rec.slice(0, 8) }}..."
                    </button>
                  </div>

                  <!-- 提交代答见解 -->
                  <button
                    type="button"
                    @click="submitMockReviewerSuggestion"
                    class="w-full py-1.5 bg-[#1D81FF] hover:bg-blue-600 font-black text-white text-xs rounded-xl transition-all cursor-pointer"
                  >
                    📝 线上录妥本意见并对齐反馈
                  </button>
                </div>

                <!-- 回执动作 -->
                <div class="pt-1 flex items-center gap-2">
                  <button
                    v-if="selectedReq.reviewStatus !== 'completed'"
                    type="button"
                    @click="finalizeOnlineReview"
                    class="flex-1 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs rounded-xl transition-all cursor-pointer shadow-3xs"
                    :disabled="!(selectedReq.onlineSuggestions && selectedReq.onlineSuggestions.length)"
                    :class="[!(selectedReq.onlineSuggestions && selectedReq.onlineSuggestions.length) ? 'opacity-45 cursor-not-allowed' : '']"
                  >
                    🤝 汇总会商答辩 & 终审归置完成
                  </button>
                  <button
                    v-if="selectedReq.reviewStatus !== 'completed'"
                    type="button"
                    @click="rollbackReviewInit"
                    class="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-500 text-xs font-bold rounded-xl transition-all cursor-pointer"
                  >
                    重新选取方式
                  </button>
                </div>

                <!-- 线上已会签完成 -->
                <div v-if="selectedReq.reviewStatus === 'completed'" class="p-3.5 bg-emerald-50/50 border border-emerald-250/65 rounded-2xl text-left space-y-1 mt-1 animate-fade-in">
                  <h5 class="text-[11px] font-black text-emerald-800 flex items-center gap-1">
                    <span>🎉 线上专家对齐会商已圆满会结</span>
                  </h5>
                  <p class="text-[10px] text-emerald-700 leading-relaxed font-bold">
                    共汇总收集了特邀论证专家评审组的意见。会签通过！审核结论已安全写进留言档案。
                  </p>
                </div>
              </div>

            </div>

            <!-- 任务拆解 -->
            <div class="bg-white border border-stone-200/90 p-5 rounded-3xl relative overflow-hidden" :class="[selectedReq.status === 'pending_approval' ? 'opacity-50 select-none pointer-events-none' : '']">
              <!-- 遮罩锁定提示 -->
              <div v-if="selectedReq.status === 'pending_approval'" class="absolute inset-0 bg-stone-100/50 backdrop-blur-3xs z-50 flex flex-col items-center justify-center text-center p-4 select-none">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.2" stroke="currentColor" class="size-8 text-amber-500 mb-2-disabled">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                </svg>
                <h5 class="text-xs font-black text-stone-800">立项未签批，系统锁定</h5>
                <p class="text-[9.5px] text-stone-400 font-bold mt-1">需在上方的批签卡同意通过立项后方可在此处跟进开发小任务。</p>
              </div>

              <div class="flex justify-between items-center mb-3">
                <h4 class="text-xs font-black text-stone-800 tracking-wider uppercase flex items-center gap-1.5">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="size-4 text-[#1D81FF] shrink-0">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  </svg>
                  核心研发细节与任务拆解 ({{ getCompletedTasksCount(selectedReq) }}/{{ (selectedReq.tasksList || []).length }})
                </h4>
                <span class="text-[10px] text-[#1D81FF] bg-blue-50 font-black px-2 py-0.5 rounded-md">
                  已做完 ({{ getCompletedTasksCount(selectedReq) }} / {{ (selectedReq.tasksList || []).length }})
                </span>
              </div>

              <!-- 任务复选列表 -->
              <div class="space-y-2 mt-1.5 text-left mb-4 max-h-[180px] overflow-y-auto pr-1">
                <div
                  v-for="(task, idx) in (selectedReq.tasksList || [])"
                  :key="idx"
                  @click="task.done = !task.done; persistRequirementsState()"
                  class="flex items-center gap-2.5 p-2 rounded-xl border transition-all select-none cursor-pointer"
                  :class="[
                    task.done
                      ? 'bg-emerald-50/20 border-emerald-200 text-stone-400 font-semibold'
                      : 'bg-stone-50 border-stone-150 text-stone-700 hover:bg-white hover:border-blue-200'
                  ]"
                >
                  <input
                    type="checkbox"
                    v-model="task.done"
                    @click.stop
                    @change="persistRequirementsState"
                    class="size-4 text-[#1D81FF] focus:ring-blue-105 rounded cursor-pointer"
                  />
                  <div class="flex-1 flex items-center justify-between">
                    <span :class="[task.done ? 'line-through text-stone-400 font-bold' : 'font-extrabold']" class="text-xs">
                      {{ task.title }}
                    </span>
                    <span class="text-[9px] text-[#1D81FF] font-bold bg-[#1D81FF]/5 px-1.5 py-0.5 rounded">
                      {{ task.phaseLabel || '普通开发' }}
                    </span>
                  </div>
                </div>

                <div v-if="!(selectedReq.tasksList && selectedReq.tasksList.length)" class="text-center py-6 text-stone-400 text-[10px] font-bold select-none italic">
                  暂无具体开发任务，请在页面右侧一键运行 AI 自动规划排期。
                </div>
              </div>

              <!-- 快捷新增子任务 -->
              <div class="flex items-center gap-2 select-none h-auto">
                <input
                  type="text"
                  v-model="newTaskTitle"
                  placeholder="手动增加一条研发待办细节..."
                  class="flex-1 bg-stone-50 border border-stone-200 rounded-xl text-xs outline-none focus:bg-white focus:ring-1 focus:ring-blue-105 font-medium px-3.5 py-2 transition-all"
                  @keyup.enter="addNewRequirementSubtask"
                />
                <button
                  type="button"
                  @click="addNewRequirementSubtask"
                  class="px-4 py-2 bg-[#1D81FF] hover:bg-blue-600 text-white rounded-xl text-xs font-black transition-all cursor-pointer"
                >
                  添加待办
                </button>
              </div>
            </div>

            <!-- 用户协作讨论区 -->
            <div class="bg-white border border-stone-200/80 p-5 rounded-3xl shadow-none">
              <h4 class="text-xs font-black text-stone-850 tracking-wider uppercase mb-3 flex items-center gap-1.5">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-4 text-[#1D81FF] shrink-0">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M20.25 8.511c.083.205.125.424.125.647v4.61a2.25 2.25 0 0 1-2.25 2.25h-2.128c-.378 0-.74.15-1.008.417L12 19.34l-2.99-2.906A1.425 1.425 0 0 0 8.002 16H5.875A2.25 2.25 0 0 1 3.6 13.911V9.158c0-.223.042-.442.125-.647m16.525 0A2.25 2.25 0 0 0 18 6.75H6a2.25 2.25 0 0 0-2.275 1.761M12 9.75h.008v.008H12V9.75Zm0 2.25h.008v.008H12V12Zm-3-2.25h.008v.008H9V9.75Zm0 2.25h.008v.008H9V12Zm6-2.25h.008v.008H15V9.75Zm0 2.25h.008v.008H15V12Z" />
                </svg>
                留言板与审核签批跟进轨迹
              </h4>

              <!-- 协作留言滚动容器 -->
              <div class="space-y-3.5 max-h-[160px] overflow-y-auto pr-1 text-left">
                <div
                  v-for="(chat, cIdx) in (selectedReq.comments || [])"
                  :key="cIdx"
                  class="flex items-start gap-2.5"
                >
                  <!-- 简明文字头像 -->
                  <div
                    :class="[
                      chat.author.includes('系统') || chat.author.includes('审批') ? 'bg-amber-100 text-amber-700 font-extrabold' : 'bg-stone-105 text-stone-600 border border-stone-200'
                    ]"
                    class="size-6 rounded-full flex items-center justify-center text-[9px] font-black shrink-0"
                  >
                    {{ chat.author.charAt(0) }}
                  </div>
                  <div class="bg-[#fbfcfa] p-2.5 rounded-2xl border border-stone-150/75 flex-1 leading-normal">
                    <div class="flex items-center justify-between">
                      <span class="text-[9.5px] font-black text-stone-800">{{ chat.author }}</span>
                      <span class="text-[8px] text-stone-400 font-bold">{{ chat.time }}</span>
                    </div>
                    <p
                      :class="[chat.text.includes('通过') || chat.text.includes('核准') ? 'text-emerald-700 font-bold bg-emerald-50/50 p-1 px-1.5 rounded' : chat.text.includes('驳回') ? 'text-rose-700 font-bold bg-rose-50/50 p-1 px-1.5 rounded' : 'text-stone-650']"
                      class="text-[10px] text-stone-605 text-stone-600 font-bold mt-1 leading-snug"
                    >
                      {{ chat.text }}
                    </p>
                  </div>
                </div>

                <div v-if="!(selectedReq.comments && selectedReq.comments.length)" class="text-center py-6 text-stone-400 text-[10px] font-bold select-none italic">
                  暂无讨论留言，您可以记录一下讨论内容或备忘备注。
                </div>
              </div>

              <!-- 发表评论 -->
              <div class="flex items-center gap-2 mt-4 select-none">
                <input
                  type="text"
                  v-model="commentText"
                  placeholder="添加讨论笔记、进展交代或重点备注..."
                  class="flex-1 bg-stone-50 border border-stone-200 rounded-xl text-xs outline-none focus:bg-white focus:ring-1 focus:ring-blue-105 font-medium px-3.5 py-2 transition-all"
                  @keyup.enter="postDetailComment"
                />
                <button
                  type="button"
                  @click="postDetailComment"
                  class="px-4 py-2 bg-[#1D81FF] hover:bg-blue-600 text-white rounded-xl text-xs font-black transition-all cursor-pointer"
                >
                  发表备注
                </button>
              </div>
            </div>

          </div>

          <!-- 右侧 1 栏：归属/跟进信息、阶段流转操作、AI智能小助手 -->
          <div class="space-y-5">
            
            <!-- 详细信息 -->
            <div class="bg-[#fafafa]/80 border border-stone-200/70 p-4 rounded-2.5xl space-y-3.5 text-left text-xs font-semibold">
              <h5 class="text-[10px] font-black text-stone-500 uppercase tracking-widest border-b border-stone-200 pb-2">需求详情与责任分工</h5>
              
              <div class="flex justify-between items-center">
                <span class="text-stone-400 text-[10px]">提出团队</span>
                <span class="text-stone-700 font-extrabold">{{ selectedReq.department }}</span>
              </div>

              <div class="flex justify-between items-center">
                <span class="text-stone-400 text-[10px]">提报发起人</span>
                <span class="text-stone-700 font-extrabold">{{ selectedReq.submitter }}</span>
              </div>

              <div class="flex justify-between items-center">
                <span class="text-stone-400 text-[10px]">需求来源</span>
                <span :class="getSourceBadgeClass(selectedReq.source || 'internal')" class="text-[9.5px]/none font-black px-2.5 py-1 rounded-md border text-center font-bold">
                  {{ getSourceLabel(selectedReq.source || 'internal') }}
                </span>
              </div>

              <div class="flex justify-between items-center">
                <span class="text-stone-400 text-[10px]">紧急程度</span>
                <span class="font-extrabold" :class="getPriorityBadgeClass(selectedReq.priority)">
                  {{ getPriorityLabel(selectedReq.priority) }}
                </span>
              </div>

              <div class="flex justify-between items-center border-t border-dashed border-stone-200/50 pt-2 pb-1">
                <span class="text-stone-400 text-[10px]">立项决裁领导</span>
                <span class="text-amber-500 font-black flex items-center gap-1">
                  🛡️ {{ selectedReq.approver || '核心技术部门领导' }}
                </span>
              </div>

              <!-- 指派负责人 -->
              <div class="flex flex-col gap-1.5 border-t border-stone-200/50 pt-3" :class="[selectedReq.status === 'pending_approval' ? 'opacity-40 pointer-events-none' : '']">
                <label class="text-[10px] font-black text-stone-405 text-stone-400">指定主技术开发/跟进人</label>
                <el-select v-model="selectedReq.assignee" @change="persistRequirementsState" placeholder="请选择并托付研发负责人" class="w-full custom-polished-select" size="mini">
                  <el-option
                    v-for="user in colleagueProfiles"
                    :key="user.id"
                    :label="user.name + '：' + user.title"
                    :value="user.name"
                  />
                </el-select>
              </div>
            </div>

            <!-- AI智能策划小助手 -->
            <div class="bg-gradient-to-tr from-blue-600 to-indigo-600 text-white p-5 rounded-[1.8rem] shadow-sm select-none relative overflow-hidden" :class="[selectedReq.status === 'pending_approval' ? 'opacity-50 pointer-events-none select-none' : '']">
              <!-- Background subtle shining dots -->
              <div class="absolute -right-6 -bottom-6 size-20 bg-white/10 rounded-full blur-md pointer-events-none"></div>
              
              <h5 class="text-[10px] font-black uppercase tracking-widest text-[#1D81FF] flex items-center gap-1.5 text-blue-100">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-4 text-white shrink-0 animate-bounce">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 21c-.502.46-1.243.208-1.385-.453l-1.124-5.147a3 3 0 0 0-1.921-2.228L1 12.1a1 1 0 0 1 0-1.852l4.57-1.077c.807-.19 1.48-.737 1.833-1.488l2.062-4.385a1 1 0 0 1 1.764 0l2.06 4.384c.353.75 1.026 1.299 1.833 1.489l4.571 1.076a1 1 0 0 1 0 1.853l-4.57 1.077c-.807.19-1.48.737-1.833 1.488l-2.062 4.385a1 1 0 0 1-1.764 0l-2.06-4.384a2.999 2.999 0 0 0-1.834-1.489ZM19 17.25a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM19.5 4.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z" />
                </svg>
                AI 智能协作
              </h5>

              <p class="text-[10px] text-blue-50/90 font-bold leading-normal mt-2">
                AI可以帮您细化开发任务，让繁冗业务瞬间形成清晰研发看板。
              </p>

              <!-- 决策按钮 -->
              <div class="grid grid-cols-1 gap-2 mt-4">
                <button
                  type="button"
                  @click="runSmartAiSubtasks"
                  class="w-full bg-white/20 hover:bg-white/25 active:bg-white/30 border border-white/20 rounded-xl text-[10px] py-1.5 font-black text-white text-center transition-all cursor-pointer"
                >
                  ⚡ AI 一键智能拆分排期待办项
                </button>
              </div>
            </div>

            <!-- 流转进度控制 -->
            <div class="bg-[#fafafa]/85 border border-[#e2e1df] p-4 rounded-2.5xl space-y-3">
              <h5 class="text-[10px] font-black text-stone-500 uppercase tracking-widest border-b border-stone-200/50 pb-2">流转当前进度</h5>
              
              <div class="grid grid-cols-1 gap-2">
                <!-- 保护：提审阶段状态拦截提示 -->
                <div v-if="selectedReq.status === 'pending_approval'" class="py-3 px-2 bg-amber-50/80 border border-amber-200 rounded-xl text-center select-none">
                  <span class="text-[11px] font-black text-[#854d0e] block">⏳ 暂未获准立项</span>
                  <span class="text-[8.5px] font-bold text-[#b45309] block mt-1">需在上方签单卡同意通过后，才可排期流转</span>
                </div>

                <!-- 保护：被驳回状态 -->
                <div v-else-if="selectedReq.status === 'rejected'" class="py-3 px-2 bg-rose-50/80 border border-rose-200 rounded-xl text-center select-none">
                  <span class="text-[11px] font-black text-[#991b1b] block">❌ 提案已被驳回</span>
                  <span class="text-[8.5px] font-bold text-[#b91c1c] block mt-1">请重在左侧卡片重新申述发起提审</span>
                </div>

                <!-- 启动方案评审 -->
                <button
                  v-if="selectedReq.status === 'backlog'"
                  type="button"
                  @click="transitionStatusTo('reviewing')"
                  class="w-full py-2 bg-gradient-to-r from-blue-600 to-[#1D81FF] text-white rounded-xl text-xs font-black transition-all active:scale-95 shadow-md shadow-blue-500/10 cursor-pointer"
                >
                  同意此建议，启动开发方案定义
                </button>

                <!-- 安排进入开发 coding -->
                <button
                  v-if="selectedReq.status === 'reviewing'"
                  type="button"
                  @click="transitionStatusTo('in_dev')"
                  class="w-full py-2 bg-gradient-to-r from-teal-500 to-emerald-600 text-white rounded-xl text-xs font-black transition-all active:scale-95 shadow-md shadow-emerald-500/10 cursor-pointer"
                >
                  确定方案，交由程序员正式开发
                </button>

                <!-- 交付测试联调 -->
                <button
                  v-if="selectedReq.status === 'in_dev'"
                  type="button"
                  @click="transitionStatusTo('testing')"
                  class="w-full py-2 bg-gradient-to-r from-purple-500 to-indigo-650 text-white rounded-xl text-xs font-black transition-all active:scale-95 shadow-md shadow-purple-500/10 cursor-pointer"
                >
                  开发完毕，交由测试人员进行核对
                </button>

                <!-- 签署交付上线 -->
                <button
                  v-if="selectedReq.status === 'testing'"
                  type="button"
                  @click="transitionStatusTo('released')"
                  class="w-full py-2 bg-gradient-to-r from-[#10B981] to-emerald-600 text-white rounded-xl text-xs font-black transition-all active:scale-95 shadow-md shadow-emerald-500/10 cursor-pointer"
                >
                  测试没问题，正式发布该项上线
                </button>

                <!-- 挂起/作废 -->
                <button
                  v-if="selectedReq.status !== 'released' && selectedReq.status !== 'pending_approval' && selectedReq.status !== 'rejected'"
                  type="button"
                  @click="transitionStatusTo('backlog')"
                  class="w-full py-2 bg-stone-100 hover:bg-stone-200 text-stone-600 rounded-xl text-xs font-black transition-all active:scale-95 cursor-pointer"
                >
                  暂缓处理，放回待评估列表
                </button>

                <!-- 归档删除 -->
                <button
                  type="button"
                  @click="confirmDeleteRequirement"
                  class="w-full py-2 text-rose-600 hover:bg-rose-50 rounded-xl text-[10.5px] font-black transition-all cursor-pointer mt-1"
                >
                  ⚠️ 彻底撤回并删除此条需求
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>

      <span slot="footer" class="dialog-footer">
        <el-button size="small" type="primary" @click="showDetailDialog = false">关闭窗口</el-button>
      </span>
    </el-dialog>

  </div>
</template>

<script lang="ts">
import { defineComponent, ref, computed } from 'vue';
import RichTextEditor from './RichTextEditor.vue';

export default defineComponent({
  name: 'RequirementsManagement',
  components: {
    RichTextEditor
  },
  props: {
    profiles: {
      type: Array,
      default: () => []
    }
  },
  setup(props, { emit }) {
    // 侧边栏用户数据适配以便显示头像
    const colleagueProfiles = computed(() => {
      return props.profiles && props.profiles.length ? props.profiles : [
        { id: 'me', name: '张建国', title: '运营总监', department: '运营部' },
        { id: 'user_1', name: '荆书典', title: '董事会办公室主任', department: '总经理室' },
        { id: 'user_6', name: '宋东升', title: '智慧运营总监', department: '运营部' },
        { id: 'user_7', name: '方荣', title: '控制研发主管', department: '产品部' },
        { id: 'user_4', name: '景波', title: '工程总工程师', department: '工程服务事业部' }
      ];
    });

    // 需求来源配置项
    const sourceOptions = [
      { value: 'customer', label: '客户反馈', color: 'bg-indigo-50/70 text-indigo-700 border-indigo-150/40' },
      { value: 'business', label: '业务运营', color: 'bg-emerald-50/70 text-emerald-700 border-emerald-150/40' },
      { value: 'bug', label: '线上报障', color: 'bg-rose-50/70 text-rose-700 border-rose-150/40' },
      { value: 'market', label: '竞品分析', color: 'bg-amber-50/70 text-amber-705 border-amber-150/40' },
      { value: 'internal', label: '内部提议', color: 'bg-blue-50/70 text-[#1D81FF] border-blue-150/40' }
    ];

    const getSourceLabel = (src: string) => {
      const option = sourceOptions.find(o => o.value === src);
      return option ? option.label : '内部提议';
    };

    const getSourceBadgeClass = (src: string) => {
      const option = sourceOptions.find(o => o.value === src);
      return option ? option.color : 'bg-blue-50/70 text-[#1D81FF] border-blue-150/40';
    };

    const handleSubmitterChange = (name: string) => {
      const match = colleagueProfiles.value.find((u: any) => u.name === name);
      if (match) {
        newReq.value.department = match.department || '运营部';
      }
    };

    const getUserAvatar = (username: string) => {
      const match = colleagueProfiles.value.find((u: any) => u.name === username);
      return match ? match.avatar : '';
    };

    const defaultRequirements = [
      {
        id: 'req_1',
        uid: '1001',
        title: '生产基地备盘模块快速扫码升级',
        category: 'feature',
        priority: 'critical',
        source: 'business',
        description: '【现状问题】：当前备件仓盘点需要同时对着 3 个系统逐个核对，效率极低，经常出现账目对不齐漏登的情况。\n【期望方案】：期望点击移动端就可以调起PDA扫码，多物料秒级核对，自动完成库存数据校正，保障系统数据高度一致。',
        submitter: '方荣',
        department: '产品部',
        submitTime: '2026-06-08',
        status: 'in_dev',
        storyPoints: 8,
        assignee: '宋东升',
        tasksList: [
          { title: '完成简易扫码界面的布局与页面画法', done: true, phaseLabel: '界面细节' },
          { title: '开发：物料多点快速关联校准接口', done: true, phaseLabel: '后端开发' },
          { title: '多部门协同参与高并发仿真环境测试', done: false, phaseLabel: '合并演练' },
          { title: '异常数据纠偏验证及错误情况自动记录', done: false, phaseLabel: '品质保障' }
        ],
        comments: [
          { author: '方荣', text: '该建议已被研发部排进本周期，预计两周内开发完毕交给大家测试。', time: '2026-06-08 14:00' },
          { author: '宋东升', text: '多项数据批量扫码时，边缘溢出卡死的问题已经研究完毕，现已顺利打通。', time: '2026-06-10 10:30' }
        ]
      },
      {
        id: 'req_2',
        uid: '1002',
        title: '手机端考勤加班多人联合审核页偏斜与卡顿修复',
        category: 'bug',
        priority: 'critical',
        source: 'bug',
        description: '【系统问题】：同事在手机端操作大批次“部门加班和审批签字”时，页面底部的签名偶尔会错位、无法点到，或者拖动页面时不太顺畅。\n【建议修复】：把复杂的签名布局换成简洁的折叠抽屉，调大页面点击响应区域至 44 像素（符合手机触碰标准），避免点错。',
        submitter: '史俊花',
        department: '党支部',
        submitTime: '2026-06-09',
        status: 'testing',
        storyPoints: 5,
        assignee: '景波',
        tasksList: [
          { title: '在各型号手机(iOS/安卓)重现页脚溢出故障', done: true, phaseLabel: '错误重现' },
          { title: '调整多人联合审批卡片间的空隙，调大触控范围', done: true, phaseLabel: '页面调整' },
          { title: '仿真测试 100 人一键全选核对流程，防止闪退', done: true, phaseLabel: '系统防误' },
          { title: '整理好代码准备打包升级上线', done: false, phaseLabel: '打包准备' }
        ],
        comments: [
          { author: '史俊花', text: '车间部分需要加班的同事非常着急用这一项，不然每次都要手动多选好几次，容易点错。', time: '2026-06-09 11:15' }
        ]
      },
      {
        id: 'req_3',
        uid: '1003',
        title: '优化全局员工花名册的载入和加载性能，拒绝白屏',
        category: 'optimize',
        priority: 'normal',
        source: 'internal',
        description: '【现状痛点】：随着组织架构扩大（总计已有二十多位及上百位新成员），第一次打开报销人列表或名单时，会有约 1-2 秒的轻微卡屏或空白。\n【期望优化】：进入时先快速读取上次看过的历史精简版，等后台默默更新最新名单，做到秒开秒选，拒绝白屏等待。',
        submitter: '张建国',
        department: '运营部',
        submitTime: '2026-06-05',
        status: 'released',
        storyPoints: 3,
        assignee: '宋东升',
        tasksList: [
          { title: '设计：花名册和报销名单离线结构预加载方案', done: true, phaseLabel: '方案评审' },
          { title: '在首屏增加瞬间加载拦截 and 异步缓存同步', done: true, phaseLabel: '核心编码' },
          { title: '实测首次打开时间从 1.8 秒大幅缩短至 95 毫秒', done: true, phaseLabel: '速度验收' }
        ],
        comments: [
          { author: '张建国', text: '优化太给力了！秒点秒开，大大提升了我们在日常报审时的顺畅度！', time: '2026-06-06 18:00' }
        ]
      },
      {
        id: 'req_4',
        uid: '1004',
        title: '差旅费用报销申请增加上限自动比对与超标提醒',
        category: 'support',
        priority: 'low',
        source: 'customer',
        description: '【改进建议】：有些新同事在填报差旅报销申请时对标准不熟悉，常因超标而在审核时被多次退回，心累效率低。期望在录入住宿费时，系统能根据目的地自动识别最高标准；一旦超标，立即在填报时出现红字醒目提醒，不要让人等打回才知道超额了。',
        submitter: '荆书典',
        department: '总经理室',
        submitTime: '2026-06-10',
        status: 'backlog',
        storyPoints: 12,
        assignee: '方荣',
        tasksList: [
          { title: '整理各地差旅标准表格，写入后台比对大类', done: false, phaseLabel: '标准核对' },
          { title: '开发填报输入框的动态超标检测和红字弹窗提示', done: false, phaseLabel: '交互开发' }
        ],
        comments: []
      }
    ];

    // 初始化载入需求数据
    const loadRequirements = () => {
      try {
        const stored = localStorage.getItem('continental_requirements_database_v1');
        if (stored) {
          return JSON.parse(stored);
        }
      } catch (err) {
        console.error("加载需求缓存失败", err);
      }
      return defaultRequirements;
    };

    const requirements = ref<any[]>(loadRequirements());

    const persistRequirementsState = () => {
      try {
        localStorage.setItem('continental_requirements_database_v1', JSON.stringify(requirements.value));
      } catch (err) {
        console.error("序列化需求失败", err);
      }
    };

    // 筛选过滤器状态
    const filters = ref({
      search: '',
      category: '',
      priority: '',
      department: '',
      source: ''
    });

    const myRoleFocus = ref('all'); // 'all' | 'mine_submitted' | 'mine_reviewed' | 'mine_responsible'

    const resetFilters = () => {
      filters.value.search = '';
      filters.value.category = '';
      filters.value.priority = '';
      filters.value.department = '';
      filters.value.source = '';
      selectedPhase.value = 'all';
      myRoleFocus.value = 'all';
    };

    const phases = [
      { key: 'all', label: '全部项目' },
      { key: 'backlog', label: '需求收录' },
      { key: 'reviewing', label: '方案定义' },
      { key: 'in_dev', label: '迭代研发' },
      { key: 'testing', label: '功能测试' },
      { key: 'released', label: '已上线' }
    ];

    const selectedPhase = ref('all');

    // 计算统计指标
    const statistics = computed(() => {
      const all = requirements.value;
      const total = all.length;
      const backlog = all.filter(r => r.status === 'backlog').length;
      const reviewing = all.filter(r => r.status === 'reviewing').length;
      const inDev = all.filter(r => r.status === 'in_dev').length;
      const testing = all.filter(r => r.status === 'testing').length;
      const released = all.filter(r => r.status === 'released').length;
      
      const deliveryRate = total > 0 ? Math.round((released / total) * 100) : 0;

      return {
        total,
        backlog: backlog + reviewing, // 池和初审合在一期
        inDev,
        testing,
        released,
        deliveryRate
      };
    });

    // 计算关于我的特定标签里的总数 (我发起的，需要我评审的，我负责的)
    const countMineSubmitted = computed(() => {
      return requirements.value.filter(r => r.submitter === '张建国').length;
    });

    const countMineReviewed = computed(() => {
      return requirements.value.filter(r => {
        const isApproverPending = r.approver === '张建国' && r.status === 'pending_approval';
        const isReviewerOnline = r.onlineReviewers && r.onlineReviewers.includes('张建国');
        return isApproverPending || isReviewerOnline;
      }).length;
    });

    const countMineResponsible = computed(() => {
      return requirements.value.filter(r => r.assignee === '张建国').length;
    });

    const getPhaseRequirementCount = (phaseKey: string) => {
      return requirements.value.filter(r => {
        // 专属于我的视角匹配
        if (myRoleFocus.value === 'mine_submitted') {
          if (r.submitter !== '张建国') return false;
        } else if (myRoleFocus.value === 'mine_reviewed') {
          const isApproverPending = r.approver === '张建国' && r.status === 'pending_approval';
          const isReviewerOnline = r.onlineReviewers && r.onlineReviewers.includes('张建国');
          if (!isApproverPending && !isReviewerOnline) {
            return false;
          }
        } else if (myRoleFocus.value === 'mine_responsible') {
          if (r.assignee !== '张建国') return false;
        }

        if (phaseKey === 'all') return true;
        return r.status === phaseKey;
      }).length;
    };

    const filteredRequirements = computed(() => {
      return requirements.value.filter(r => {
        // 专属于我的视角匹配
        if (myRoleFocus.value === 'mine_submitted') {
          if (r.submitter !== '张建国') return false;
        } else if (myRoleFocus.value === 'mine_reviewed') {
          const isApproverPending = r.approver === '张建国' && r.status === 'pending_approval';
          const isReviewerOnline = r.onlineReviewers && r.onlineReviewers.includes('张建国');
          if (!isApproverPending && !isReviewerOnline) {
            return false;
          }
        } else if (myRoleFocus.value === 'mine_responsible') {
          if (r.assignee !== '张建国') return false;
        }

        // 满足阶段匹配
        if (selectedPhase.value !== 'all' && r.status !== selectedPhase.value) {
          return false;
        }
        // 过滤搜索语
        if (filters.value.search) {
          const q = filters.value.search.toLowerCase();
          const matchesTitle = r.title.toLowerCase().includes(q);
          const matchesDesc = r.description.toLowerCase().includes(q);
          const matchesSub = r.submitter.toLowerCase().includes(q);
          const matchesUid = ('REQ-' + r.uid).toLowerCase().includes(q);
          if (!matchesTitle && !matchesDesc && !matchesSub && !matchesUid) {
            return false;
          }
        }
        // 过滤类别
        if (filters.value.category && r.category !== filters.value.category) {
          return false;
        }
        // 过滤重要性优先级
        if (filters.value.priority && r.priority !== filters.value.priority) {
          return false;
        }
        // 过滤部门
        if (filters.value.department && r.department !== filters.value.department) {
          return false;
        }
        // 过滤需求来源
        if (filters.value.source && r.source !== filters.value.source) {
          return false;
        }
        return true;
      });
    });

    // 选项名适配
    const getCategoryLabel = (cat: string) => {
      switch (cat) {
        case 'feature': return '新功能开发';
        case 'bug': return '系统问题修复';
        case 'optimize': return '使用体验优化';
        case 'support': return '运营配合支持';
        default: return '常规改进项';
      }
    };

    const getCategoryBadgeClass = (cat: string) => {
      switch (cat) {
        case 'feature': return 'bg-blue-50 text-blue-600 border border-blue-105';
        case 'bug': return 'bg-rose-50 text-rose-600 border border-rose-105';
        case 'optimize': return 'bg-emerald-50 text-emerald-600 border border-emerald-105';
        case 'support': return 'bg-purple-50 text-purple-600 border border-purple-105';
        default: return 'bg-stone-50 text-stone-500 border border-stone-200';
      }
    };

    const getPriorityLabel = (priority: string) => {
      switch (priority) {
        case 'critical': return '🚨 特别紧急';
        case 'normal': return '⚡ 普通排期';
        case 'low': return '☕ 后续再说';
        default: return '普通排期';
      }
    };

    const getPriorityBadgeClass = (priority: string) => {
      switch (priority) {
        case 'critical': return 'bg-rose-50 text-rose-600 border border-rose-100 font-extrabold';
        case 'normal': return 'bg-blue-50/70 text-[#1D81FF] border border-blue-100/50 font-extrabold';
        case 'low': return 'bg-stone-50 text-stone-500 border border-stone-200';
        default: return 'bg-stone-50 text-stone-500';
      }
    };

    const getPhaseLabel = (status: string) => {
      switch (status) {
        case 'backlog': return '需求收录';
        case 'reviewing': return '方案定义';
        case 'in_dev': return '迭代开发';
        case 'testing': return '功能测试';
        case 'released': return '已上线';
        default: return '状态未知';
      }
    };

    const getPhaseColorClass = (status: string) => {
      switch (status) {
        case 'backlog': return 'bg-amber-50 text-amber-600 border border-amber-100';
        case 'reviewing': return 'bg-orange-50 text-orange-600 border border-orange-100';
        case 'in_dev': return 'bg-blue-50 text-[#1D81FF] border border-blue-100';
        case 'testing': return 'bg-purple-50 text-purple-600 border border-purple-100';
        case 'released': return 'bg-emerald-50 text-emerald-600 border border-emerald-100';
        default: return 'bg-stone-50 text-stone-500';
      }
    };

    const getPhaseProgressPercent = (status: string) => {
      switch (status) {
        case 'backlog': return 20;
        case 'reviewing': return 40;
        case 'in_dev': return 65;
        case 'testing': return 85;
        case 'released': return 100;
        default: return 10;
      }
    };

    const getProgressColorClass = (status: string) => {
      if (status === 'released') return 'bg-emerald-500';
      if (status === 'testing') return 'bg-purple-500';
      if (status === 'critical') return 'bg-rose-500';
      return 'bg-[#1D81FF]';
    };

    const getCompletedTasksCount = (req: any) => {
      if (!req.tasksList) return 0;
      return req.tasksList.filter((t: any) => t.done).length;
    };

    // 提报需求流程控制与富文本/附件模块
    const fileUploadInput = ref<HTMLInputElement | null>(null);
    const dragOverUpload = ref(false);
    const newReqAttachments = ref<any[]>([]);

    const newReq = ref({
      title: '',
      category: 'feature',
      priority: 'normal',
      source: 'internal',
      description: '',
      submitter: '张建国',
      department: '运营部',
      storyPoints: 5,
      approver: '方荣'
    });

    const openCreateDialog = () => {
      newReq.value.title = '';
      newReq.value.category = 'feature';
      newReq.value.priority = 'normal';
      newReq.value.source = 'internal';
      newReq.value.description = '';
      newReq.value.submitter = '张建国';
      newReq.value.department = '运营部';
      newReq.value.storyPoints = 5;
      newReq.value.approver = '方荣';
      newReqAttachments.value = [];
      showCreateDialog.value = true;
    };

    const triggerFileUpload = () => {
      if (fileUploadInput.value) {
        fileUploadInput.value.click();
      }
    };

    const addUploadedFiles = (files: FileList) => {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const sizeStr = file.size > 1024 * 1024 
          ? (file.size / (1024 * 1024)).toFixed(1) + ' MB'
          : (file.size / 1024).toFixed(1) + ' KB';
        
        newReqAttachments.value.push({
          name: file.name,
          size: sizeStr,
          url: '#',
          rawFile: file
        });
      }
    };

    const handleFileUploadChange = (e: Event) => {
      const target = e.target as HTMLInputElement;
      if (target.files && target.files.length) {
        addUploadedFiles(target.files);
      }
    };

    const handleFileUploadDrop = (e: DragEvent) => {
      dragOverUpload.value = false;
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
        addUploadedFiles(e.dataTransfer.files);
      }
    };

    const removeNewReqAttachment = (idx: number) => {
      newReqAttachments.value.splice(idx, 1);
    };

    const getFileNameExt = (name: string) => {
      if (!name) return 'FILE';
      const parts = name.split('.');
      if (parts.length <= 1) return 'FILE';
      const ext = parts[parts.length - 1].toUpperCase();
      return ext.substring(0, 4);
    };

    const getFileIconColor = (name: string) => {
      const ext = getFileNameExt(name).toLowerCase();
      switch (ext) {
        case 'pdf': return 'bg-rose-500';
        case 'doc':
        case 'docx': return 'bg-blue-500';
        case 'xls':
        case 'xlsx': return 'bg-emerald-600';
        case 'ppt':
        case 'pptx': return 'bg-orange-500';
        case 'png':
        case 'jpg':
        case 'jpeg':
        case 'gif': return 'bg-purple-500';
        case 'zip':
        case 'rar': return 'bg-amber-600';
        default: return 'bg-stone-500';
      }
    };

    const previewFileContent = (file: any) => {
      const messageHandler = (window as any).ELEMENT ? (window as any).ELEMENT.Message : null;
      if (messageHandler) {
        messageHandler({
          message: `🔍 正在调阅加载附件 [${file.name}] ... (提示: 本地开发环境仅供仿真演示)`,
          type: 'info'
        });
      }
    };

    // 立项审核与驳回流程
    const approveRequirement = (req: any, approved: boolean) => {
      if (!req) return;
      if (approved) {
        req.status = 'backlog';
        if (!req.comments) req.comments = [];
        req.comments.push({
          author: '立项审批系统',
          text: `🟢 【电子签批核准】系统一键通过。核准本需求准予立项投资开发，并安全归入需求收录池。核决领导: [${req.approver || '核心技术部门领导'}]`,
          time: new Date().toLocaleString().slice(2, 16)
        });
        
        const messageHandler = (window as any).ELEMENT ? (window as any).ELEMENT.Message : null;
        if (messageHandler) {
          messageHandler({ message: '立项已通过，需求已汇入收录池！', type: 'success' });
        }
      } else {
        req.status = 'rejected';
        if (!req.comments) req.comments = [];
        req.comments.push({
          author: '立项审批系统',
          text: `🔴 【电子签批退回】该项功能改提案未通过本次立项审定，已退还提案人整编。核准领导: [${req.approver || '核心技术部门领导'}]`,
          time: new Date().toLocaleString().slice(2, 16)
        });
        
        const messageHandler = (window as any).ELEMENT ? (window as any).ELEMENT.Message : null;
        if (messageHandler) {
          messageHandler({ message: '已驳回该立项申请！', type: 'info' });
        }
      }
      persistRequirementsState();
    };

    const reSubmitForApproval = (req: any) => {
      if (!req) return;
      req.status = 'pending_approval';
      if (!req.comments) req.comments = [];
      req.comments.push({
        author: '系统跟进轨迹',
        text: `🔄 【重新发起提审】提单人补充补充更新需求，重新提报大陆通合规化立项审核。审核领导: [${req.approver || '核心技术部门领导'}]`,
        time: new Date().toLocaleString().slice(2, 16)
      });
      persistRequirementsState();
      
      const messageHandler = (window as any).ELEMENT ? (window as any).ELEMENT.Message : null;
      if (messageHandler) {
        messageHandler({ message: '重新发起立项审核提报成功！', type: 'success' });
      }
    };

    const showCreateDialog = ref(false);

    const submitCreateForm = () => {
      if (!newReq.value.title.trim()) {
        const messageHandler = (window as any).ELEMENT ? (window as any).ELEMENT.Message : null;
        if (messageHandler) {
          messageHandler({ message: '请输入核心需求标题！', type: 'warning' });
        }
        return;
      }
      if (!newReq.value.description.trim()) {
        const messageHandler = (window as any).ELEMENT ? (window as any).ELEMENT.Message : null;
        if (messageHandler) {
          messageHandler({ message: '请简述痛点以供技术部门有效还原评估！', type: 'warning' });
        }
        return;
      }

      // 生成新需求对象
      const maxUidStr = requirements.value.reduce((max, r) => Math.max(max, parseInt(r.uid || '1000')), 1000);
      const generatedId = 'req_' + (requirements.value.length + 1) + '_' + Date.now();
      const generatedUid = String(maxUidStr + 1);

      const reqObj = {
        id: generatedId,
        uid: generatedUid,
        title: newReq.value.title,
        category: newReq.value.category,
        priority: newReq.value.priority,
        source: newReq.value.source,
        description: newReq.value.description,
        submitter: newReq.value.submitter,
        department: newReq.value.department,
        submitTime: new Date().toISOString().split('T')[0],
        status: 'pending_approval',
        storyPoints: newReq.value.storyPoints,
        assignee: '未指派负责人',
        approver: newReq.value.approver || '方荣',
        tasksList: [
          { title: '完成业务与体验流程终极草图规划', done: false, phaseLabel: '方案可行' },
          { title: '大类逻辑开发与系统主板兼容联调', done: false, phaseLabel: '研发研制' }
        ],
        comments: [],
        attachments: [...newReqAttachments.value]
      };

      requirements.value.unshift(reqObj);
      persistRequirementsState();
      
      // 重置
      newReqAttachments.value = [];
      showCreateDialog.value = false;

      const messageHandler = (window as any).ELEMENT ? (window as any).ELEMENT.Message : null;
      if (messageHandler) {
        messageHandler({
          message: `需求 [REQ-${generatedUid}] 提报成果，已固化存储。`,
          type: 'success'
        });
      }
    };

    // 详情弹出控制
    const showDetailDialog = ref(false);
    const selectedReq = ref<any>(null);
    const newTaskTitle = ref('');
    const commentText = ref('');

    // 方案评审模块业务逻辑
    const initReviewType = ref<'online' | 'offline'>('online');
    const selectedReviewerNames = ref<string[]>([]);
    const offlineReviewInput = ref('');
    const offlineReviewFiles = ref<any[]>([]);
    const dragOverOffline = ref(false);
    const offlineUploadInput = ref<HTMLInputElement | null>(null);

    const mockReviewerName = ref('');
    const mockReviewDecision = ref('approve');
    const mockReviewText = ref('');

    // 当前登录人(张建国)的评审输入
    const myReviewDecision = ref('approve');
    const myReviewText = ref('');

    const mockRecommendComments: Record<string, string[]> = {
      approve: [
        '非常认可该项改进。核心扫码在PDA和高并发场景容易丢失插卡和错乱，该建议对高并发打补丁十分切合需求，赞成马上立项排给东升实施。',
        '需求描述中关于44像素触觉面积的优化体验，非常符合咱们一率极简化、现场工友实操便利的原则，同意通过方案评审。',
        '这个技术攻坚点非常好，能够极大提升页面首屏并发性能，避免大列表卡顿造成工友反感。研发完全支持！'
      ],
      modify: [
        '建议很好。但在多点智能扫码校验机制时需要增加离线防线和纠偏检测机制，并记录每次异常打卡日志，修缮完毕直接通过。',
        '加班确认的抽屉组件要注意在小屏幕Android手机下签名区域的高度适应，采用流式布局不要固定死像素，修正即可。',
        '报销超上限的红字提醒是个好主意，但需要注意例外特事特办豁免机制，允许填写超高报销原因和备注。'
      ],
      reject: [
        '暂缓排程。公司下月将试点统一切换为中台三期标准ERP系统，届时流程会重新洗牌，本模块现在定制容易造成重复建设。建议先放一放。',
        '由于考勤计薪是敏感财务工作，本功能如果只在本模块本地处理可能会导致全局财务账对不齐。建议深入研究HR考勤接口再报评审。'
      ]
    };

    const toggleSelectedReviewer = (name: string) => {
      const idx = selectedReviewerNames.value.indexOf(name);
      if (idx > -1) {
        selectedReviewerNames.value.splice(idx, 1);
      } else {
        selectedReviewerNames.value.push(name);
      }
    };

    const launchReviewProcess = () => {
      if (!selectedReq.value) return;
      const messageHandler = (window as any).ELEMENT ? (window as any).ELEMENT.Message : null;
      
      if (initReviewType.value === 'online') {
        if (selectedReviewerNames.value.length === 0) {
          if (messageHandler) {
            messageHandler({ message: '请至少选取一位特邀会审专家！', type: 'warning' });
          }
          return;
        }
        selectedReq.value.reviewType = 'online';
        selectedReq.value.onlineReviewers = [...selectedReviewerNames.value];
        selectedReq.value.onlineSuggestions = [];
        selectedReq.value.reviewStatus = 'reviewing';
        mockReviewerName.value = selectedReviewerNames.value[0] || '';
      } else {
        selectedReq.value.reviewType = 'offline';
        selectedReq.value.reviewStatus = 'reviewing';
        offlineReviewInput.value = '';
        offlineReviewFiles.value = [];
      }
      
      selectedReq.value.status = 'reviewing';
      
      if (!selectedReq.value.comments) selectedReq.value.comments = [];
      selectedReq.value.comments.push({
        author: '方案评估系统',
        text: `📢 【开展方案决策评审】发起人 [${selectedReq.value.submitter}] 启动了需求的 [${initReviewType.value === 'online' ? '线上特邀专家评审会签' : '线下多方碰头组会评审'}] 流程。`,
        time: new Date().toLocaleString().slice(2, 16)
      });
      
      persistRequirementsState();
      if (messageHandler) {
        messageHandler({ message: '成功激活评审会签流程，状态已流转至"方案定义"!', type: 'success' });
      }
    };

    const rollbackReviewInit = () => {
      if (!selectedReq.value) return;
      selectedReq.value.reviewType = null;
      selectedReq.value.reviewStatus = 'pending_init';
      selectedReq.value.onlineReviewers = [];
      selectedReq.value.onlineSuggestions = [];
      selectedReq.value.offlineReviewResult = '';
      selectedReq.value.offlineReviewFiles = [];
      persistRequirementsState();
    };

    const triggerOfflineUpload = () => {
      if (offlineUploadInput.value) {
        offlineUploadInput.value.click();
      }
    };

    const addOfflineFilesStr = (files: FileList) => {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const sizeStr = file.size > 1024 * 1024 
          ? (file.size / (1024 * 1024)).toFixed(1) + ' MB'
          : (file.size / 1024).toFixed(1) + ' KB';
        
        offlineReviewFiles.value.push({
          name: file.name,
          size: sizeStr,
          url: '#'
        });
      }
    };

    const handleOfflineUploadChange = (e: Event) => {
      const target = e.target as HTMLInputElement;
      if (target.files && target.files.length) {
        addOfflineFilesStr(target.files);
      }
    };

    const handleOfflineDrop = (e: DragEvent) => {
      dragOverOffline.value = false;
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
        addOfflineFilesStr(e.dataTransfer.files);
      }
    };

    const removeOfflineFile = (idx: number) => {
      offlineReviewFiles.value.splice(idx, 1);
    };

    const submitOfflineReview = () => {
      if (!selectedReq.value) return;
      const messageHandler = (window as any).ELEMENT ? (window as any).ELEMENT.Message : null;
      
      if (!offlineReviewInput.value.trim()) {
        if (messageHandler) {
          messageHandler({ message: '请录入线下评审会所达成的技术共识与商议结论报告！', type: 'warning' });
        }
        return;
      }
      
      if (offlineReviewFiles.value.length === 0) {
        if (messageHandler) {
          messageHandler({ message: '请在此上传至少一份线下组会盖签或纸质纪要扫描件作为佐证备案材料！', type: 'warning' });
        }
        return;
      }
      
      selectedReq.value.offlineReviewResult = offlineReviewInput.value.trim();
      selectedReq.value.offlineReviewFiles = [...offlineReviewFiles.value];
      selectedReq.value.reviewStatus = 'completed';
      
      if (!selectedReq.value.comments) selectedReq.value.comments = [];
      selectedReq.value.comments.push({
        author: '会议决策归集',
        text: `✅ 【线下组会核结】组会纪要以及合签附件已完备上传备案。线下定调决结论："${offlineReviewInput.value.trim()}"`,
        time: new Date().toLocaleString().slice(2, 16)
      });
      
      persistRequirementsState();
      if (messageHandler) {
        messageHandler({ message: '已安全备案并归档线下评审结果！评审流程顺利通关！', type: 'success' });
      }
    };

    const submitMockReviewerSuggestion = () => {
      if (!selectedReq.value) return;
      const messageHandler = (window as any).ELEMENT ? (window as any).ELEMENT.Message : null;
      
      if (!mockReviewerName.value) {
        if (messageHandler) {
          messageHandler({ message: '请选择要仿真代答的特邀专家！', type: 'warning' });
        }
        return;
      }
      if (!mockReviewText.value.trim()) {
        if (messageHandler) {
          messageHandler({ message: '请输入具体的会商建议论断！', type: 'warning' });
        }
        return;
      }
      
      if (!selectedReq.value.onlineSuggestions) {
        selectedReq.value.onlineSuggestions = [];
      }
      
      const existingIdx = selectedReq.value.onlineSuggestions.findIndex((s: any) => s.reviewer === mockReviewerName.value);
      const suggestion = {
        reviewer: mockReviewerName.value,
        decision: mockReviewDecision.value,
        text: mockReviewText.value.trim(),
        time: new Date().toLocaleString().slice(2, 16)
      };
      
      if (existingIdx > -1) {
        selectedReq.value.onlineSuggestions[existingIdx] = suggestion;
      } else {
        selectedReq.value.onlineSuggestions.push(suggestion);
      }
      
      const decLabel = mockReviewDecision.value === 'approve' ? '🟢 赞成通过方案' : mockReviewDecision.value === 'modify' ? '🟡 需要局部改进优化' : '🔴 暂缓不予编码';
      if (!selectedReq.value.comments) selectedReq.value.comments = [];
      selectedReq.value.comments.push({
        author: `专家会商 [${mockReviewerName.value}]`,
        text: `【线上评审回复】评定结论: [${decLabel}]；专家论证意见: "${mockReviewText.value.trim()}"`,
        time: new Date().toLocaleString().slice(2, 16)
      });

      // 实时同步评审结果给发起人
      selectedReq.value.comments.push({
        author: '📡 专家合议信宿',
        text: `📢 【数据同步】特邀会商专家 [${mockReviewerName.value}] 的审议结论已成功实时推入极速业务流，向此提案的发起人 [${selectedReq.value.submitter}] 进行了即时通报通知。`,
        time: new Date().toLocaleString().slice(2, 16)
      });
      
      mockReviewText.value = '';
      persistRequirementsState();
      
      if (messageHandler) {
        messageHandler({ message: `受邀专家 [${mockReviewerName.value}] 的评审意见提交成功，已向发起人 [${selectedReq.value.submitter}] 同步回执！`, type: 'success' });
      }
    };

    // 专属我的特邀评审席位录入与实时同步
    const submitMyOnlineReview = () => {
      if (!selectedReq.value) return;
      const messageHandler = (window as any).ELEMENT ? (window as any).ELEMENT.Message : null;

      if (!myReviewText.value.trim()) {
        if (messageHandler) {
          messageHandler({ message: '请输入您的评审指导建议！', type: 'warning' });
        }
        return;
      }

      if (!selectedReq.value.onlineSuggestions) {
        selectedReq.value.onlineSuggestions = [];
      }

      const suggestion = {
        reviewer: '张建国',
        decision: myReviewDecision.value,
        text: myReviewText.value.trim(),
        time: new Date().toLocaleString().slice(2, 16)
      };

      const existingIdx = selectedReq.value.onlineSuggestions.findIndex((s: any) => s.reviewer === '张建国');
      if (existingIdx > -1) {
        selectedReq.value.onlineSuggestions[existingIdx] = suggestion;
      } else {
        selectedReq.value.onlineSuggestions.push(suggestion);
      }

      const decLabel = myReviewDecision.value === 'approve' ? '🟢 赞成通过方案' : myReviewDecision.value === 'modify' ? '🟡 需要局部改进优化' : '🔴 暂缓不予编码';
      if (!selectedReq.value.comments) selectedReq.value.comments = [];
      selectedReq.value.comments.push({
        author: '特邀会商专家 [张建国]',
        text: `【专属评审签批】签署意见: [${decLabel}]；质询/论证结论: "${myReviewText.value.trim()}"`,
        time: new Date().toLocaleString().slice(2, 16)
      });

      // 实时同步评审结果给发起人
      selectedReq.value.comments.push({
        author: '📡 专家合议信宿',
        text: `📢 【数据同步】特邀会商专家 [张建国] 签署的方案审议结论已成功实时推入极速业务流，向此提案的发起人 [${selectedReq.value.submitter}] 进行了即时通报通知。`,
        time: new Date().toLocaleString().slice(2, 16)
      });

      myReviewText.value = '';
      persistRequirementsState();

      if (messageHandler) {
        messageHandler({ message: `您的专家评审回复发表成功！结论已实时同步通报给发起人 [${selectedReq.value.submitter}]`, type: 'success' });
      }
    };

    // 辅助其它未完成的特邀专家进行一键智能赞成表决并对齐数据同步
    const autoApproveAllOtherReviewers = () => {
      if (!selectedReq.value) return;
      const messageHandler = (window as any).ELEMENT ? (window as any).ELEMENT.Message : null;

      const reviewers = selectedReq.value.onlineReviewers || [];
      if (reviewers.length === 0) return;

      if (!selectedReq.value.onlineSuggestions) {
        selectedReq.value.onlineSuggestions = [];
      }

      let countAdded = 0;
      reviewers.forEach((rev: string) => {
        // 如果该专家还没录入意见，则一键帮其填充
        const exists = selectedReq.value.onlineSuggestions.some((s: any) => s.reviewer === rev);
        if (!exists) {
          const defaultCommentList = mockRecommendComments.approve;
          const randomComment = defaultCommentList[Math.floor(Math.random() * defaultCommentList.length)];
          
          selectedReq.value.onlineSuggestions.push({
            reviewer: rev,
            decision: 'approve',
            text: `【一键极速表决通过】${randomComment}`,
            time: new Date().toLocaleString().slice(2, 16)
          });

          if (!selectedReq.value.comments) selectedReq.value.comments = [];
          selectedReq.value.comments.push({
            author: `专家会商 [${rev}]`,
            text: `【线上一键智能表决】签署意见: [🟢 赞成通过方案]；在线论证: "${randomComment}"`,
            time: new Date().toLocaleString().slice(2, 16)
          });

          countAdded++;
        }
      });

      if (countAdded > 0) {
        selectedReq.value.comments.push({
          author: '📡 专家合议信宿',
          text: `📢 【数据批量同步】系统已自动汇总全部 ${(selectedReq.value.onlineSuggestions || []).length} 位特邀领导/专家的合规指导意见推送到提案中心，同步通报给了发起人 [${selectedReq.value.submitter}]。`,
          time: new Date().toLocaleString().slice(2, 16)
        });
        
        persistRequirementsState();
        if (messageHandler) {
          messageHandler({ message: `成功为其余 ${countAdded} 位专家代签通过！签署结论已成功同步给发起人 [${selectedReq.value.submitter}]。`, type: 'success' });
        }
      } else {
        if (messageHandler) {
          messageHandler({ message: '所有受邀专家在此前都已发表了会商意见，无需重复代签！', type: 'info' });
        }
      }
    };

    const finalizeOnlineReview = () => {
      if (!selectedReq.value) return;
      const messageHandler = (window as any).ELEMENT ? (window as any).ELEMENT.Message : null;
      
      if (!selectedReq.value.onlineSuggestions || selectedReq.value.onlineSuggestions.length === 0) {
        if (messageHandler) {
          messageHandler({ message: '尚未接收到任何审核答辩反馈！请至少先由一位特邀会商专家填报建议。', type: 'warning' });
        }
        return;
      }
      
      selectedReq.value.reviewStatus = 'completed';
      selectedReq.value.status = 'in_dev'; // 方案评审通过后，直接流转至自研编码设计中

      if (!selectedReq.value.comments) selectedReq.value.comments = [];
      selectedReq.value.comments.push({
        author: '会商合议枢纽',
        text: `🤝 【线上会商圆满结题】共归集了 ${(selectedReq.value.onlineSuggestions || []).length} 位特邀领导/专家的指导反馈。本案经多人审核达成高度共识，核决通过！原案已正式归档流转进入 "研发自研阶段"。`,
        time: new Date().toLocaleString().slice(2, 16)
      });
      
      persistRequirementsState();
      
      if (messageHandler) {
        messageHandler({ message: '特邀专家线上民主决策会已经通过，已核结方案！状态已流转至"自研自办"阶段下。', type: 'success' });
      }
    };

    const viewRequirementDetail = (req: any) => {
      selectedReq.value = req;
      newTaskTitle.value = '';
      commentText.value = '';
      showDetailDialog.value = true;

      // 同步绑定评审逻辑的各类状态
      initReviewType.value = req.reviewType || 'online';
      selectedReviewerNames.value = req.onlineReviewers ? [...req.onlineReviewers] : [];
      offlineReviewInput.value = req.offlineReviewResult || '';
      offlineReviewFiles.value = req.offlineReviewFiles ? [...req.offlineReviewFiles] : [];
      mockReviewerName.value = req.onlineReviewers && req.onlineReviewers.length ? req.onlineReviewers[0] : '';
      mockReviewDecision.value = 'approve';
      mockReviewText.value = '';
    };

    const addNewRequirementSubtask = () => {
      if (!newTaskTitle.value.trim() || !selectedReq.value) return;
      
      if (!selectedReq.value.tasksList) {
        selectedReq.value.tasksList = [];
      }
      
      selectedReq.value.tasksList.push({
        title: newTaskTitle.value.trim(),
        done: false,
        phaseLabel: '后期追加'
      });
      newTaskTitle.value = '';
      persistRequirementsState();
    };

    const postDetailComment = () => {
      if (!commentText.value.trim() || !selectedReq.value) return;
      if (!selectedReq.value.comments) {
        selectedReq.value.comments = [];
      }
      
      selectedReq.value.comments.push({
        author: '张建国',
        text: commentText.value.trim(),
        time: new Date().toLocaleString().slice(2, 16)
      });
      commentText.value = '';
      persistRequirementsState();
    };

    // AI 估时决策辅助
    const runSmartAiEstimate = () => {
      if (!selectedReq.value) return;
      const messageHandler = (window as any).ELEMENT ? (window as any).ELEMENT.Message : null;
      if (messageHandler) {
        messageHandler({ message: '正在分析您的功能描述，预算大约需要的开发工时...', type: 'info' });
      }

      setTimeout(() => {
        // 基于文字长度或关键词计算工时
        const length = selectedReq.value.description.length;
        const autoSp = Math.min(13, Math.max(3, Math.round(length / 25) + 2));
        selectedReq.value.storyPoints = autoSp;
        const totalHours = autoSp * 4;
        
        if (!selectedReq.value.comments) selectedReq.value.comments = [];
        selectedReq.value.comments.push({
          author: 'AI 智能策划小助手',
          text: `[建议工时]: 本功能预计需要大约 ${autoSp} 个半工日（约计 ${totalHours} 个小时）来完成全部界面的打磨与功能对齐。您可以根据该时长分工。`,
          time: new Date().toLocaleString().slice(2, 16)
        });

        persistRequirementsState();
        if (messageHandler) {
          messageHandler({ message: 'AI 工期估算完毕，已自动录入！', type: 'success' });
        }
      }, 700);
    };

    // AI 自主任务树拆分
    const runSmartAiSubtasks = () => {
      if (!selectedReq.value) return;
      const messageHandler = (window as any).ELEMENT ? (window as any).ELEMENT.Message : null;
      if (messageHandler) {
        messageHandler({ message: 'AI 正在梳理可能需要做的事情，为您补充到检查表中...', type: 'info' });
      }

      setTimeout(() => {
        const smartTasks = [
          { title: '【AI建议】设计与微调更美观、更实用的手机/电脑端界面样式', done: false, phaseLabel: '界面优化' },
          { title: '【AI建议】对接核心信息校验机制，确保同事填写时不会出错', done: false, phaseLabel: '开发检测' },
          { title: '【AI建议】多名同事模拟实际填报测试，确认没有任何卡顿现象', done: false, phaseLabel: '易用评审' }
        ];

        selectedReq.value.tasksList = [...selectedReq.value.tasksList, ...smartTasks];
        
        if (!selectedReq.value.comments) selectedReq.value.comments = [];
        selectedReq.value.comments.push({
          author: 'AI 智能策划小助手',
          text: `[小助手备注]: 已帮您在核对表追加了 3 条重要的改进和验证工作，请开发同事按部就班核对噢。`,
          time: new Date().toLocaleString().slice(2, 16)
        });

        persistRequirementsState();
        if (messageHandler) {
          messageHandler({ message: 'AI 拆分建议任务已添加成功！', type: 'success' });
        }
      }, 750);
    };

    // 状态跳转
    const transitionStatusTo = (nextStatus: string) => {
      if (!selectedReq.value) return;
      
      const oldStatus = selectedReq.value.status;
      selectedReq.value.status = nextStatus;

      // 追加状态变更日志评论
      if (!selectedReq.value.comments) selectedReq.value.comments = [];
      selectedReq.value.comments.push({
        author: '系统变更记录',
        text: `【历史跟进记录】需求的当前进度情况已由 [${getPhaseLabel(oldStatus)}] 一键更新为 [${getPhaseLabel(nextStatus)}]`,
        time: new Date().toLocaleString().slice(2, 16)
      });

      persistRequirementsState();

      const messageHandler = (window as any).ELEMENT ? (window as any).ELEMENT.Message : null;
      if (messageHandler) {
        messageHandler({
          message: `进度一键调整为：${getPhaseLabel(nextStatus)}`,
          type: 'success'
        });
      }
    };

    // 彻底删除
    const confirmDeleteRequirement = () => {
      if (!selectedReq.value) return;
      
      const targetId = selectedReq.value.id;
      const targetTitle = selectedReq.value.title;
      
      requirements.value = requirements.value.filter(r => r.id !== targetId);
      persistRequirementsState();
      
      showDetailDialog.value = false;
      selectedReq.value = null;

      const messageHandler = (window as any).ELEMENT ? (window as any).ELEMENT.Message : null;
      if (messageHandler) {
        messageHandler({
          message: `条目: "${targetTitle.slice(0, 10)}..." 原案已被彻底撤销清空。`,
          type: 'success'
        });
      }
    };

    // 步骤百分比控制 (加入提报审批与驳回等全景状态计算)
    const getStepActivePercent = (status: string) => {
      switch (status) {
        case 'pending_approval': return 0;
        case 'backlog': return 20;
        case 'reviewing': return 40;
        case 'in_dev': return 60;
        case 'testing': return 80;
        case 'released': return 100;
        default: return 0;
      }
    };

    const isStepActive = (currentStatus: string, stepKey: string) => {
      const keys = ['pending_approval', 'backlog', 'reviewing', 'in_dev', 'testing', 'released'];
      const curIdx = keys.indexOf(currentStatus);
      const stepIdx = keys.indexOf(stepKey);
      let activeIdx = curIdx;
      if (currentStatus === 'rejected') {
        activeIdx = 0;
      }
      return activeIdx >= stepIdx;
    };

    return {
      fileUploadInput,
      dragOverUpload,
      newReqAttachments,
      colleagueProfiles,
      sourceOptions,
      getSourceLabel,
      getSourceBadgeClass,
      handleSubmitterChange,
      getUserAvatar,
      requirements,
      filters,
      myRoleFocus,
      countMineSubmitted,
      countMineReviewed,
      countMineResponsible,
      resetFilters,
      phases,
      selectedPhase,
      statistics,
      getPhaseRequirementCount,
      filteredRequirements,
      getCategoryLabel,
      getCategoryBadgeClass,
      getPriorityLabel,
      getPriorityBadgeClass,
      getPhaseLabel,
      getPhaseColorClass,
      getPhaseProgressPercent,
      getProgressColorClass,
      getCompletedTasksCount,
      persistRequirementsState,
      
      // 创建与附件
      showCreateDialog,
      newReq,
      openCreateDialog,
      submitCreateForm,
      triggerFileUpload,
      handleFileUploadChange,
      handleFileUploadDrop,
      removeNewReqAttachment,
      getFileNameExt,
      getFileIconColor,
      previewFileContent,

      // 大陆通核审
      approveRequirement,
      reSubmitForApproval,

      // 详情
      showDetailDialog,
      selectedReq,
      newTaskTitle,
      commentText,
      viewRequirementDetail,
      addNewRequirementSubtask,
      postDetailComment,

      // AI与流转
      runSmartAiEstimate,
      runSmartAiSubtasks,
      transitionStatusTo,
      confirmDeleteRequirement,
      getStepActivePercent,
      isStepActive,

      // 方案评审新增数据与状态
      initReviewType,
      selectedReviewerNames,
      offlineReviewInput,
      offlineReviewFiles,
      dragOverOffline,
      offlineUploadInput,
      mockReviewerName,
      mockReviewDecision,
      mockReviewText,
      mockRecommendComments,
      
      // 当前登录专家专属状态与批量处理方法
      myReviewDecision,
      myReviewText,
      submitMyOnlineReview,
      autoApproveAllOtherReviewers,
      
      // 方案评审触发方法
      toggleSelectedReviewer,
      launchReviewProcess,
      rollbackReviewInit,
      triggerOfflineUpload,
      handleOfflineUploadChange,
      handleOfflineDrop,
      removeOfflineFile,
      submitOfflineReview,
      submitMockReviewerSuggestion,
      finalizeOnlineReview
    };
  }
});
</script>

<style>
/* 优雅过度动画 */
.list-complete-enter, .list-complete-leave-to {
  opacity: 0;
  transform: scale(0.95);
}
.list-complete-leave-active {
  position: absolute;
}

/* 富文本内容展示微调 */
.input-rich-editor h1 {
  font-size: 1.45rem;
  font-weight: 800;
  margin-top: 0.65rem;
  margin-bottom: 0.4rem;
  line-height: 1.3;
  color: #0f172a;
}
.input-rich-editor h2 {
  font-size: 1.25rem;
  font-weight: 750;
  margin-top: 0.55rem;
  margin-bottom: 0.35rem;
  line-height: 1.35;
  color: #1e293b;
}
.input-rich-editor h3 {
  font-size: 1.1rem;
  font-weight: 700;
  margin-top: 0.45rem;
  margin-bottom: 0.3rem;
  line-height: 1.4;
  color: #334155;
}
.input-rich-editor ul {
  list-style-type: disc !important;
  padding-left: 1.25rem !important;
  margin-top: 0.25rem;
  margin-bottom: 0.4rem;
}
.input-rich-editor ol {
  list-style-type: decimal !important;
  padding-left: 1.25rem !important;
  margin-top: 0.25rem;
  margin-bottom: 0.4rem;
}
.input-rich-editor p {
  margin-bottom: 0.35rem;
}
.input-rich-editor div {
  margin-bottom: 0.2rem;
}
/* Placeholder behavior inside contenteditable */
.input-rich-editor:empty::before {
  content: attr(placeholder);
  color: #a8a29e;
  font-weight: 500;
  cursor: text;
}
</style>
