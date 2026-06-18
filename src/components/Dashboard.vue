<template>
  <div class="space-y-6">
    <!-- Top filter section -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 class="text-xl font-bold text-stone-800">数智提效运营大屏</h2>
        <p class="text-sm text-stone-500 mt-0.5">企业核心KPI及生产车间质检指标统一监控</p>
      </div>

      <!-- Time Filter tabs -->
      <div class="flex bg-white/80 backdrop-blur-md p-1 rounded-xl shadow-sm border border-stone-200/50 self-start">
        <button
          v-for="range in ['day', 'week', 'month', 'quarter']"
          :key="range"
          @click="changeRange(range)"
          :class="[
            timeRange === range
              ? 'bg-blue-600 text-white shadow-sm font-extrabold'
              : 'text-stone-500 hover:text-stone-850 hover:bg-stone-50'
          ]"
          class="px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer"
        >
          {{ rangeLabel(range) }}
        </button>
      </div>
    </div>

    <!-- Bento Grid layout container -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch">

      <!-- COMPONENT 1: TREND SVG GRAPH (Main Double Bento cell) - Spans 8 cols -->
      <div class="lg:col-span-8 lg:row-span-2 bg-white border border-stone-200 rounded-[2rem] p-6 shadow-sm flex flex-col justify-between h-full relative overflow-hidden">
        <!-- subtle decorative background dot grid pattern -->
        <div class="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-30 select-none pointer-events-none" />

        <div class="relative z-10 w-full">
          <div class="flex justify-between items-start mb-4">
            <div>
              <span class="text-[10px] bg-blue-50 border border-blue-100/60 text-blue-600 font-extrabold px-2 py-0.5 rounded-full select-none">
                中台物联网传感器实时直连
              </span>
              <h3 class="text-sm font-extrabold text-stone-800 mt-1.5 flex items-center gap-1.5">
                <i class="el-icon-odometer text-blue-600"></i>
                车间工艺质检品控合格率曲线
              </h3>
              <p class="text-[10px] text-stone-400 font-semibold">QMS全套打卡机和检测终端聚合统计数据 (%)</p>
            </div>

            <!-- Dynamic mouse hover visual label -->
            <div v-if="hoveredData" class="bg-blue-600 text-white px-3 py-1.5 rounded-xl font-display font-extrabold text-[11px] shadow-sm transition-all">
              {{ hoveredData.x }}: <span class="font-mono text-xs">{{ hoveredData.y }}%</span>
            </div>
            <div v-else class="text-stone-400 text-[10px] font-bold flex items-center gap-1 bg-stone-50 px-2.5 py-1 rounded-xl border border-stone-200">
              <span class="size-2 bg-blue-500 rounded-full animate-ping" />
              实时曲线
            </div>
          </div>

          <!-- SVG Render Canvas Container -->
          <div class="w-full overflow-x-auto scrollbar-hide py-4 flex justify-center">
            <svg :viewBox="'0 0 ' + chartWidth + ' ' + chartHeight" class="w-full max-w-[620px] overflow-visible select-none">
              <!-- Horizontal reference rule grid guidelines -->
              <line :x1="padding" :y1="padding" :x2="chartWidth - padding" :y2="padding" stroke="#f2efe9" stroke-dasharray="3 3" />
              <line :x1="padding" :y1="chartHeight / 2" :x2="chartWidth - padding" :y2="chartHeight / 2" stroke="#f2efe9" stroke-dasharray="3 3" />
              <line :x1="padding" :y1="chartHeight - padding" :x2="chartWidth - padding" :y2="chartHeight - padding" stroke="#E5E0DF" />

              <!-- Area graph -->
              <path v-if="points.length > 0" :d="areaD" fill="url(#blueBentoGrad)" />

              <!-- Line graph -->
              <path v-if="points.length > 0" :d="pathD" fill="none" stroke="#2563EB" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />

              <!-- Nodes rendering -->
              <g
                v-for="(p, idx) in points"
                :key="idx"
                class="cursor-pointer group"
                @mouseenter="hoveredData = { x: p.label, y: p.value }"
                @mouseleave="hoveredData = null"
              >
                <circle :cx="p.x" :cy="p.y" r="6" fill="#FFFFFF" stroke="#4F46E5" stroke-width="3" />
                <circle :cx="p.x" :cy="p.y" r="14" fill="transparent" />

                <!-- X axis index labels -->
                <text :x="p.x" :y="chartHeight - 12" text-anchor="middle" fill="#78716C" class="text-[10px] font-bold font-sans">
                  {{ p.label }}
                </text>

                <!-- Hover tooltip label -->
                <text :x="p.x" :y="p.y - 12" text-anchor="middle" fill="#1C1917" class="text-[10px] font-black opacity-0 group-hover:opacity-100 transition-opacity">
                  {{ p.value }}%
                </text>
              </g>

              <defs>
                <linearGradient id="blueBentoGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stop-color="#2563EB" stop-opacity="0.24" />
                  <stop offset="95%" stop-color="#2563EB" stop-opacity="0.00" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        <div class="border-t border-stone-100 pt-3 relative z-10 flex flex-wrap justify-between items-center text-[10px] text-stone-400 font-bold">
          <span class="flex items-center gap-1.5 text-stone-500">
            <i class="el-icon-cpu text-blue-500"></i>
            当前工艺主线: K-480D 工艺套件车间组
          </span>
          <span>浙江大陆通系统认证：符合 ISO9001 质量检测规范</span>
        </div>
      </div>

      <!-- COMPONENT 2: KPI CELL A - Overall Efficiency -->
      <div class="lg:col-span-4 bg-white border border-stone-200 rounded-[2rem] p-5 shadow-sm flex flex-col justify-between">
        <div class="space-y-1">
          <div class="flex justify-between items-start">
            <span class="text-[10px] text-stone-400 font-extrabold uppercase tracking-widest block">设备开工效能</span>
            <span class="text-emerald-600 bg-emerald-50 text-[9px] font-extrabold px-1.5 py-0.5 rounded border border-emerald-100">+1.2%</span>
          </div>
          <h4 class="text-xs font-bold text-stone-700 mt-2">生产制造综合开工率</h4>
          <div class="flex items-baseline gap-2 mt-1">
            <span class="text-3xl font-extrabold text-stone-800 font-display">94.8%</span>
            <span class="text-[10px] text-stone-400 font-bold">达标优级</span>
          </div>
        </div>

        <div class="mt-4">
          <el-progress :percentage="94.8" :stroke-width="10" status="success" :show-text="false"></el-progress>
          <span class="text-[9px] text-stone-400 font-semibold block mt-1.5">目标达成线: 90% &bull; 工控设备运转正常</span>
        </div>
      </div>

      <!-- COMPONENT 3: KPI CELL B -->
      <div class="lg:col-span-4 bg-white border border-stone-200 rounded-[2rem] p-5 shadow-sm flex flex-col justify-between">
        <div class="space-y-1">
          <div class="flex justify-between items-start">
            <span class="text-[10px] text-stone-400 font-extrabold uppercase tracking-widest block">交办结清状态</span>
            <span class="text-cyan-600 bg-cyan-50 text-[9px] font-extrabold px-1.5 py-0.5 rounded border border-cyan-100">满效交底</span>
          </div>
          <h4 class="text-xs font-bold text-stone-700 mt-2">呈请审批日结率</h4>
          <div class="flex items-baseline gap-2 mt-1">
            <span class="text-3xl font-extrabold text-stone-800 font-display">100.0%</span>
            <span class="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5">
              <i class="el-icon-circle-check"></i> 日结完结
            </span>
          </div>
        </div>

        <div class="mt-4">
          <el-progress :percentage="100" :stroke-width="10" status="success" :show-text="false"></el-progress>
          <span class="text-[9px] text-stone-400 font-semibold block mt-1.5">今日呈报审批公文已被张总全部批复</span>
        </div>
      </div>

      <!-- COMPONENT 4: KPI CELL C -->
      <div class="lg:col-span-4 bg-white border border-stone-200 rounded-[2rem] p-5 shadow-sm flex flex-col justify-between">
        <div class="space-y-1">
          <div class="flex justify-between items-start">
            <span class="text-[10px] text-stone-400 font-extrabold uppercase tracking-widest block">日志互动总结</span>
            <span class="text-amber-600 bg-amber-50 text-[9px] font-extrabold px-1.5 py-0.5 rounded border border-amber-100">3人待收</span>
          </div>
          <h4 class="text-xs font-bold text-stone-700 mt-2">当日同僚工作日志提报率</h4>
          <div class="flex items-baseline gap-2 mt-1">
            <span class="text-3xl font-extrabold text-amber-600 font-display">88.5%</span>
            <span class="text-[10px] text-stone-400 font-semibold">18/21人已提报</span>
          </div>
        </div>

        <div class="mt-4">
          <el-progress :percentage="88.5" :stroke-width="10" status="warning" :show-text="false"></el-progress>
          <span class="text-[9px] text-stone-400 font-semibold block mt-1.5">点击转到“日志分享”可一件催收</span>
        </div>
      </div>

      <!-- COMPONENT 5: KPI CELL D -->
      <div class="lg:col-span-4 bg-white border border-stone-200 rounded-[2rem] p-5 shadow-sm flex flex-col justify-between">
        <div class="space-y-1">
          <div class="flex justify-between items-start">
            <span class="text-[10px] text-stone-400 font-extrabold uppercase tracking-widest block">共享空间占用率</span>
            <span class="text-blue-600 bg-blue-50 text-[9px] font-extrabold px-1.5 py-0.5 rounded border border-blue-150">会诊频次高</span>
          </div>
          <h4 class="text-xs font-bold text-stone-700 mt-2">1~6号智能会议室周转率</h4>
          <div class="flex items-baseline gap-2 mt-1">
            <span class="text-3xl font-extrabold text-stone-850 font-display">78.2%</span>
            <span class="text-[10px] text-stone-400 font-bold">较上周期+5%</span>
          </div>
        </div>

        <div class="mt-4">
          <el-progress :percentage="78.2" :stroke-width="10" :show-text="false"></el-progress>
          <span class="text-[9px] text-stone-400 font-semibold block mt-1.5">智能无感开释</span>
        </div>
      </div>

      <!-- COMPONENT 6: DEPT HUMAN LOADS -->
      <div class="lg:col-span-6 bg-white border border-stone-200 rounded-[2rem] p-6 shadow-sm flex flex-col justify-between">
        <div>
          <div class="flex items-center gap-2 mb-4">
            <span class="size-8 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
              <i class="el-icon-data-analysis text-lg"></i>
            </span>
            <div>
              <h3 class="text-xs font-extrabold text-stone-855">各职能部室人员负荷监控</h3>
              <span class="text-[10px] text-stone-400 font-semibold block flex items-center gap-0.5">每周滚动测算负荷饱和度</span>
            </div>
          </div>

          <div class="space-y-4">
            <div v-for="(d, idx) in deptLoads" :key="idx" class="space-y-1 bg-stone-50/50 p-2.5 rounded-2xl border border-stone-100">
              <div class="flex justify-between items-center text-xs">
                <span class="font-extrabold text-stone-750 flex items-center gap-1.5">
                  <span class="text-sm">{{ d.icon }}</span>
                  <span>{{ d.name }}</span>
                  <span class="text-[10px] text-stone-400 font-bold">({{ d.count }}人归口)</span>
                </span>
                <span class="font-display font-extrabold text-[#111]">{{ d.load }}% 负荷率</span>
              </div>
              <el-progress :percentage="d.load" :stroke-width="8" :color="d.progressColor" :show-text="false"></el-progress>
            </div>
          </div>
        </div>

        <div class="pt-3 border-t border-stone-100 mt-4 text-[10px] text-stone-450 font-bold">
          💡 提示：负荷率在 60% ~ 85% 之间属于最优健康工况，运营部负载可适度分摊。
        </div>
      </div>

      <!-- COMPONENT 7: AUDIT LOG BUS -->
      <div class="lg:col-span-6 bg-white border border-stone-200 rounded-[2rem] p-6 shadow-sm flex flex-col justify-between">
        <div>
          <div class="flex items-center gap-2 mb-4">
            <span class="size-8 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
              <i class="el-icon-tickets text-lg"></i>
            </span>
            <div>
              <h3 class="text-xs font-extrabold text-stone-855">企业全业务流水日志总线</h3>
              <span class="text-[10px] text-stone-400 font-semibold block">跨端核心处理节点自动跟踪</span>
            </div>
          </div>

          <div class="space-y-3.5">
            <div class="flex gap-3 leading-relaxed bg-stone-50 p-3 rounded-2xl border border-stone-150">
              <span class="bg-blue-50 border border-blue-100 text-blue-700 size-7 rounded-xl text-xs font-extrabold flex items-center justify-center shrink-0 self-start">管</span>
              <div class="flex-1 text-xs">
                <span class="font-black text-stone-800">总经理 孙立新</span> 批复通过了赵强提呈的 <span class="text-blue-600 font-extrabold">主合同公章盖印审核</span>。
                <p class="text-[9px] text-stone-400 font-semibold font-sans mt-1">2026-06-03 09:30 &bull; 系统安全归口</p>
              </div>
            </div>

            <div class="flex gap-3 leading-relaxed bg-stone-50 p-3 rounded-2xl border border-stone-150">
              <span class="bg-amber-50 border border-amber-100 text-amber-600 size-7 rounded-xl text-xs font-extrabold flex items-center justify-center shrink-0 self-start">审</span>
              <div class="flex-1 text-xs">
                <span class="font-black text-stone-800">运营部 张建国</span> 驳回了陈亮提交的 <span class="text-amber-600 font-extrabold">外勤差旅补充报账案</span>。
                <p class="text-[9px] text-stone-400 font-semibold font-sans mt-1">2026-06-02 18:30 &bull; 拒绝驳回(驳回原因: 票据校验失败)</p>
              </div>
            </div>

            <div class="flex gap-3 leading-relaxed bg-stone-50 p-3 rounded-2xl border border-stone-150">
              <span class="bg-emerald-50 border border-emerald-100 text-emerald-650 size-7 rounded-xl text-xs font-extrabold flex items-center justify-center shrink-0 self-start">智</span>
              <div class="flex-1 text-xs">
                <span class="font-black text-stone-800">1号智能会议室</span> 在预约结束后触发自动释放空闲状态，检测装置完美周转。
                <p class="text-[9px] text-stone-400 font-semibold font-sans mt-1">2026-06-02 16:00 &bull; IoT智能传感器联动</p>
              </div>
            </div>
          </div>
        </div>

        <p class="text-center text-[9px] text-stone-400 font-bold border-t border-stone-100 pt-3 mt-4 select-none">
          🔒 全链路审计已开启 &bull; 系统保证日志持久不可篡改
        </p>
      </div>

    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, computed } from 'vue';

export default defineComponent({
  name: 'Dashboard',
  setup() {
    const timeRange = ref<'day' | 'week' | 'month' | 'quarter'>('week');
    const hoveredData = ref<{ x: string; y: number } | null>(null);

    const productionData = {
      day: [
        { label: '08:00', value: 92 },
        { label: '10:00', value: 95 },
        { label: '12:00', value: 89 },
        { label: '14:00', value: 97 },
        { label: '16:00', value: 94 },
        { label: '18:00', value: 91 },
      ],
      week: [
        { label: '周一', value: 85 },
        { label: '周二', value: 92 },
        { label: '周三', value: 96 },
        { label: '周四', value: 91 },
        { label: '周五', value: 94 },
        { label: '周六', value: 88 },
        { label: '周日', value: 80 },
      ],
      month: [
        { label: 'W1', value: 87 },
        { label: 'W2', value: 91 },
        { label: 'W3', value: 95 },
        { label: 'W4', value: 93 },
      ],
      quarter: [
        { label: '一月', value: 84 },
        { label: '二月', value: 89 },
        { label: '三月', value: 95 },
      ]
    };

    const maxVal = 100;
    const padding = 40;
    const chartHeight = 220;
    const chartWidth = 580;

    const chartPoints = computed(() => productionData[timeRange.value]);

    const points = computed(() => {
      const activePoints = chartPoints.value;
      return activePoints.map((p, index) => {
        const x = padding + (index * (chartWidth - 2 * padding)) / (activePoints.length - 1 || 1);
        const y = chartHeight - padding - (p.value * (chartHeight - 2 * padding)) / maxVal;
        return { x, y, label: p.label, value: p.value };
      });
    });

    const pathD = computed(() => {
      const activePointsSorted = points.value;
      if (activePointsSorted.length === 0) return '';
      return activePointsSorted.reduce((acc, p, index) => {
        return acc + (index === 0 ? `M ${p.x} ${p.y}` : ` L ${p.x} ${p.y}`);
      }, '');
    });

    const areaD = computed(() => {
      const activePointsSorted = points.value;
      if (activePointsSorted.length === 0) return '';
      return `${pathD.value} L ${activePointsSorted[activePointsSorted.length - 1].x} ${chartHeight - padding} L ${activePointsSorted[0].x} ${chartHeight - padding} Z`;
    });

    const deptLoads = [
      { name: '生产制造部', load: 84, progressColor: '#1D81FF', count: 42, icon: '🏭' },
      { name: '集团运营部', load: 72, progressColor: '#10b981', count: 18, icon: '📈' },
      { name: '精益产品部', load: 60, progressColor: '#f59e0b', count: 12, icon: '✨' },
      { name: '总控财务部', load: 45, progressColor: '#8b5cf6', count: 6, icon: '🪙' },
      { name: 'HR与总务部', load: 50, progressColor: '#ec4899', count: 5, icon: '👥' },
    ];

    const changeRange = (range: 'day' | 'week' | 'month' | 'quarter') => {
      timeRange.value = range;
      hoveredData.value = null;
    };

    const rangeLabel = (range: 'day' | 'week' | 'month' | 'quarter') => {
      switch (range) {
        case 'day': return '本日视图';
        case 'week': return '本周追踪';
        case 'month': return '月度汇总';
        case 'quarter': return '季度结算';
      }
    };

    return {
      timeRange,
      hoveredData,
      padding,
      chartHeight,
      chartWidth,
      points,
      pathD,
      areaD,
      deptLoads,
      changeRange,
      rangeLabel
    };
  }
});
</script>
