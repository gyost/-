<template>
  <div
    class="w-full bg-white/95 backdrop-blur-md border-b border-stone-200/50 px-6 py-3.5 flex flex-row items-center justify-between gap-4 select-none shrink-0 z-30 transition-all duration-300"
  >
    <!-- Left Hand: Active App title, SVG icon in clean colored pouch, description -->
    <div class="flex items-center gap-3.5 text-left min-w-0">
      <div
        class="size-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 shadow-3xs"
        :class="getTabColorClass(currentTab)"
      >
        <div v-html="getIconSpec(currentTab)" class="size-4.5 shrink-0"></div>
      </div>
      <div class="min-w-0">
        <h2 class="text-xs font-black text-stone-900 tracking-tight leading-normal uppercase">
          {{ getTabName(currentTab) }}
        </h2>
      </div>
    </div>

    <!-- Right Hand: Quick Utility Buttons (Integrated App Market & Bell) -->
    <div class="flex items-center gap-3 shrink-0">
      <!-- App Market Trigger -->
      <button
        @click="$emit('open-app-marketplace')"
        class="h-10 px-4 bg-white hover:bg-stone-50 border border-stone-200 rounded-[14px] text-xs font-bold text-stone-700 flex items-center gap-1.5 cursor-pointer transition-colors shadow-3xs"
      >
        <i class="el-icon-grid text-stone-500 text-sm"></i>
        <span>应用模板库</span>
      </button>

      <!-- Messages Navigation Shortcut -->
      <button
        @click="$emit('set-current-tab', 'messages')"
        class="size-10 bg-white flex items-center justify-center border border-stone-200 rounded-full hover:bg-stone-50 transition-colors cursor-pointer text-stone-600 relative shadow-3xs"
        title="企业部室消息"
      >
        <i class="el-icon-bell text-lg"></i>
        <!-- Pulsing Indicator Tag for active pending communication -->
        <span class="absolute top-0 right-0 size-2.5 bg-rose-500 border-2 border-white rounded-full animate-pulse" />
      </button>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'TopHeader',
  props: {
    currentTab: {
      type: String,
      required: true
    }
  },
  setup() {
    const getTabName = (tab: string) => {
      switch (tab) {
        case 'dashboard': return '数智企业决策大屏';
        case 'messages': return '企业部室消息';
        case 'schedule': return '工程团队计划看板';
        case 'logs': return '同僚今日日志';
        case 'approvals': return '行政印盖审批中心';
        case 'roster': return '全员花名册检索';
        case 'knowledge': return '知识库';
        default: return '协同空间';
      }
    };

    const getTabDesc = (tab: string) => {
      switch (tab) {
        case 'dashboard': return '汇聚核心业务数据，提供全景透明的实时运营洞察。';
        case 'messages': return '多级保密安全通道，快速传递政企公文与日常联络消息。';
        case 'schedule': return '可视化团队排班及重大施工里程碑甘特推进视图。';
        case 'logs': return '分享工作瞬间，记录问题与突破，形成组织内部智慧资产。';
        case 'approvals': return '严密规范的线上印章、合同与报销单流转审批服务。';
        case 'roster': return '高速人事库索引，打通各部门联络阻隔，助力跨端协同。';
        case 'knowledge': return '集中存放组织作业标准、行业规范和规章制度的智库。';
        default: return '云端协同管理，安全、敏捷、精细化。';
      }
    };

    const getTabColorClass = (tab: string) => {
      switch (tab) {
        case 'dashboard': return 'bg-blue-50 text-blue-500 border border-blue-100/50';
        case 'messages': return 'bg-sky-50 text-sky-500 border border-sky-100/50';
        case 'schedule': return 'bg-rose-50 text-rose-500 border border-rose-100/50';
        case 'logs': return 'bg-purple-50 text-purple-600 border border-purple-100/50';
        case 'approvals': return 'bg-emerald-50 text-emerald-600 border border-emerald-100/50';
        case 'roster': return 'bg-teal-50 text-teal-600 border border-teal-100/50';
        case 'knowledge': return 'bg-amber-50 text-amber-600 border border-amber-100/50';
        default: return 'bg-stone-50 text-stone-550 border border-stone-200/50';
      }
    };

    const getIconSpec = (tab: string) => {
      const svgBase = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full">`;
      switch (tab) {
        case 'dashboard':
          return `${svgBase}<rect x="3" y="3" width="7" height="9" rx="2" fill="currentColor" fill-opacity="0.1"/><rect x="14" y="3" width="7" height="5" rx="2" fill="currentColor" fill-opacity="0.1"/><rect x="14" y="12" width="7" height="9" rx="2" fill="currentColor" fill-opacity="0.1"/><rect x="3" y="16" width="7" height="5" rx="2" fill="currentColor" fill-opacity="0.1"/></svg>`;
        case 'messages':
          return `${svgBase}<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" fill="currentColor" fill-opacity="0.1"/></svg>`;
        case 'schedule':
          return `${svgBase}<rect x="3" y="4" width="18" height="18" rx="3" fill="currentColor" fill-opacity="0.1"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/></svg>`;
        case 'logs':
          return `${svgBase}<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill="currentColor" fill-opacity="0.1"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/></svg>`;
        case 'approvals':
          return `${svgBase}<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" fill="currentColor" fill-opacity="0.1"/><path d="M22 4L12 14.01l-3-3"/></svg>`;
        case 'roster':
          return `${svgBase}<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" fill="currentColor" fill-opacity="0.1"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`;
        case 'knowledge':
          return `${svgBase}<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" fill="currentColor" fill-opacity="0.1"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" fill="currentColor" fill-opacity="0.05"/></svg>`;
        default:
          return `${svgBase}<circle cx="12" cy="12" r="10" fill="currentColor" fill-opacity="0.1"/></svg>`;
      }
    };

    return {
      getTabName,
      getTabDesc,
      getTabColorClass,
      getIconSpec
    };
  }
});
</script>
