<template>
  <div class="h-screen bg-stone-50 overflow-hidden font-sans">
    <!-- LoginPage shown if user is not authenticated -->
    <LoginPage v-if="!isLoggedIn" @login-success="handleLoginSuccess" />

    <!-- Authorized Application Layout -->
    <div v-else class="flex h-full overflow-hidden">
      <!-- Collapsible Sidebar -->
      <Sidebar
        :currentTab="currentTab"
        :collapsed="collapsed"
        @set-current-tab="setCurrentTab"
        @set-collapsed="collapsed = $event"
        @write-log-shortcut="showQuickNote = true"
        @logout="handleLogout"
      />

    <!-- Main screen with header & subviews -->
    <div class="flex-1 flex flex-col h-full overflow-hidden">
      <!-- Unified Top Header for all non-workbench views, permanently fixed/docked at the top -->
      <TopHeader
        v-if="currentTab !== 'workbench'"
        :currentTab="currentTab"
        @set-current-tab="setCurrentTab"
        @open-app-marketplace="showAppMarketplaceGlobal = true"
      />

      <!-- Subview Content Screen Body -->
      <main class="flex-1 overflow-y-auto p-6 scrollbar-hide scroll-smooth will-change-scroll overscroll-none" style="-webkit-overflow-scrolling: touch;">
        <div class="max-w-7xl mx-auto pb-10">
          
          <!-- Route Tab Panels -->
          <transition name="fade-transform" mode="out-in">
            <!-- 1. Dashboard Tab -->
            <Dashboard
              v-if="currentTab === 'dashboard'"
              :tasks="tasks"
              :approvals="approvals"
              :logs="logs"
              @navigate-tab="setCurrentTab"
            />

            <!-- 2. Workbench Tab -->
            <Workbench
              v-else-if="currentTab === 'workbench'"
              :tasks="tasks"
              :logs="logs"
              :approvals="approvals"
              :apps="apps"
              :announcements="announcements"
              :pendingApprovalsCount="pendingApprovalsCount"
              @navigate-tab="setCurrentTab"
              @update-tasks="tasks = $event"
              @update-logs="logs = $event"
              @update-approvals="approvals = $event"
              @toggle-star-app="handleToggleStarApp"
              @set-current-tab="setCurrentTab"
            />

            <!-- 3. Messages Chat Thread -->
            <Messages
              v-else-if="currentTab === 'messages'"
            />

            <!-- 4. Schedule Kanban -->
            <CalendarSchedule
              v-else-if="currentTab === 'schedule'"
              :tasks="tasks"
              @update-tasks="tasks = $event"
            />

            <!-- 5. DailyLogs Feed -->
            <DailyLogs
              v-else-if="currentTab === 'logs'"
              :logs="logs"
              :autoOpenEditor="autoOpenLogEditor"
              @reset-editor-trigger="autoOpenLogEditor = false"
              @update-logs="logs = $event"
            />

            <!-- 6. Approvals Workflows -->
            <Approvals
              v-else-if="currentTab === 'approvals'"
              :approvals="approvals"
              @update-approvals="approvals = $event"
            />

            <!-- 7. Roster directory -->
            <RosterOrg
              v-else-if="currentTab === 'roster'"
              :profiles="profiles"
            />

            <!-- 8. Knowledge references -->
            <KnowledgeBase
              v-else-if="currentTab === 'knowledge'"
            />

            <!-- 9. Requirements management workflow -->
            <RequirementsManagement
              v-else-if="currentTab === 'requirements'"
              :profiles="profiles"
            />
          </transition>

        </div>
      </main>
    </div>
    </div>

    <!-- Quick Note Dialog -->
    <QuickNoteDialog v-model="showQuickNote" />

    <!-- Global App Launcher Marketplace Dialog -->
    <el-dialog
      v-if="showAppMarketplaceGlobal"
      title="大陆通中台应用集成中心"
      :visible.sync="showAppMarketplaceGlobal"
      width="720px"
      custom-class="rounded-[2.5rem]"
      append-to-body
    >
      <div class="space-y-6 text-left font-sans -mt-2">
        <!-- Marketplace Top search bar and description -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none pb-4 border-b border-stone-100">
          <div>
            <h4 class="text-xs font-black text-stone-500 uppercase tracking-widest">集成应用管理</h4>
            <p class="text-[11px] text-stone-400 font-semibold mt-1">勾选星标直接在工作台建立快速收藏。快速启动子系统登录。</p>
          </div>
          <div class="relative w-full sm:w-64">
            <i class="el-icon-search absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 font-bold"></i>
            <input
              type="text"
              v-model="searchQueryAppsGlobal"
              placeholder="检索中台子应用名称/职责..."
              class="w-full pl-9 pr-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs outline-none focus:bg-white focus:ring-1 focus:ring-blue-105"
            />
          </div>
        </div>

        <!-- Groups display -->
        <div class="space-y-6 max-h-[420px] overflow-y-auto pr-1">
          <div
            v-for="grp in ['进销存', 'CRM', 'ERP', '仓库管理', '售后管理', '客户管理', '订单管理', '知识管理', '项目管理', '销售管理', '回款管理']"
            :key="grp"
            v-if="getGroupMarketplaceAppsGlobal(grp).length > 0"
            class="space-y-3"
          >
            <h5 class="text-[11px] font-extrabold text-stone-800 tracking-wide flex items-center gap-1.5 select-none bg-stone-50 py-1 px-2.5 rounded-lg">
              <span class="size-2 bg-blue-500 rounded-sm"></span>
              {{ grp }}
            </h5>

            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              <div
                v-for="app in getGroupMarketplaceAppsGlobal(grp)"
                :key="app.id"
                @click="launchApplicationGlobal(app)"
                class="relative border border-stone-200 hover:border-blue-300 bg-stone-50/40 hover:bg-white p-3.5 rounded-2xl flex flex-col items-start text-left cursor-pointer shadow-3xs group transition-all duration-300"
              >
                <!-- Star Toggle icon overlay -->
                <button
                  @click.stop="handleToggleStarApp(app.id)"
                  class="absolute top-3 right-3 size-6 flex items-center justify-center text-stone-300 hover:text-amber-500 hover:scale-110 transition-all cursor-pointer select-none"
                >
                  <i class="el-icon-star-on text-base" :class="app.starred ? 'text-amber-500' : 'text-stone-300'"></i>
                </button>

                <div class="flex items-center gap-2.5 min-w-0 w-full pr-6">
                  <div class="size-9 rounded-xl flex items-center justify-center bg-stone-50 border border-stone-200/50 text-stone-500 shadow-3xs group-hover:bg-[#111827] group-hover:text-white group-hover:border-[#111827] group-hover:shadow-md transition-all duration-300 shrink-0">
                    <div v-html="getAppIconSpecGlobal(app.name)" class="size-4"></div>
                  </div>
                  <div class="min-w-0">
                    <span class="text-xs font-black text-stone-850 group-hover:text-blue-500 transition-colors leading-tight block">
                      {{ app.name }}
                    </span>
                    <span class="text-[9px] text-stone-400 font-bold block truncate mt-0.5">
                      点击快捷登录中台
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <span slot="footer" class="dialog-footer font-sans">
        <el-button size="small" type="primary" @click="showAppMarketplaceGlobal = false">关闭集成面板</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, computed } from 'vue';
import Sidebar from './components/Sidebar.vue';
import TopHeader from './components/TopHeader.vue';
import Dashboard from './components/Dashboard.vue';
import Workbench from './components/Workbench.vue';
import Messages from './components/Messages.vue';
import CalendarSchedule from './components/CalendarSchedule.vue';
import DailyLogs from './components/DailyLogs.vue';
import Approvals from './components/Approvals.vue';
import RosterOrg from './components/RosterOrg.vue';
import KnowledgeBase from './components/KnowledgeBase.vue';
import RequirementsManagement from './components/RequirementsManagement.vue';
import QuickNoteDialog from './components/QuickNoteDialog.vue';
import LoginPage from './components/LoginPage.vue';

// Mock values list initial imports
import {
  initialProfiles,
  initialTasks,
  initialLogs,
  initialApprovals,
  initialApps,
  initialAnnouncements
} from './mockData';

export default defineComponent({
  name: 'App',
  components: {
    Sidebar,
    TopHeader,
    Dashboard,
    Workbench,
    Messages,
    CalendarSchedule,
    DailyLogs,
    Approvals,
    RosterOrg,
    KnowledgeBase,
    RequirementsManagement,
    QuickNoteDialog,
    LoginPage
  },
  setup() {
    const isLoggedIn = ref(localStorage.getItem('isLoggedIn') === 'true');

    const handleLoginSuccess = () => {
      isLoggedIn.value = true;
    };

    const handleLogout = () => {
      isLoggedIn.value = false;
      localStorage.setItem('isLoggedIn', 'false');
    };

    const currentTab = ref('workbench');
    const collapsed = ref(false);
    const autoOpenLogEditor = ref(false);
    const showQuickNote = ref(false);

    // Global App Marketplace states
    const showAppMarketplaceGlobal = ref(false);
    const searchQueryAppsGlobal = ref('');

    // Master Reactivity States
    const profiles = ref(initialProfiles);
    const tasks = ref(initialTasks);
    const logs = ref(initialLogs);
    const approvals = ref(initialApprovals);
    const apps = ref(initialApps);
    const announcements = ref(initialAnnouncements);

    const pendingApprovalsCount = computed(() => {
      return approvals.value.filter(app => app.status === 'pending').length;
    });

    const handleToggleStarApp = (appId: string) => {
      const item = apps.value.find(a => a.id === appId);
      if (item) {
        item.starred = !item.starred;
      }
    };

    const setCurrentTab = (tab: string) => {
      currentTab.value = tab;
    };

    const triggerLogShortcut = () => {
      currentTab.value = 'logs';
      autoOpenLogEditor.value = true;
    };

    const getTabName = (tab: string) => {
      switch (tab) {
        case 'dashboard': return '数智企业决策大屏';
        case 'workbench': return '协同工作台面';
        case 'messages': return '企业部室消息';
        case 'schedule': return '工程团队计划看板';
        case 'logs': return '同僚今日日志';
        case 'approvals': return '行政印盖审批中心';
        case 'roster': return '全员花名册检索';
        case 'knowledge': return '标准合规知识库';
        case 'requirements': return '中台项目需求管理中心';
        default: return '协同空间';
      }
    };

    const getGroupMarketplaceAppsGlobal = (category: string) => {
      return apps.value.filter(app => {
        const matchesCategory = app.category === category;
        const matchesQuery = app.name.toLowerCase().includes(searchQueryAppsGlobal.value.toLowerCase());
        return matchesCategory && matchesQuery;
      });
    };

    const launchApplicationGlobal = (app: any) => {
      showAppMarketplaceGlobal.value = false;
      // Element UI Toast
      const messageHandler = (window as any).ELEMENT ? (window as any).ELEMENT.Message : null;
      if (messageHandler) {
        messageHandler({
          message: `正在引导并登录到中台应用: ${app.name}...`,
          type: 'info'
        });
      }

      // Check inner modules quick navigation
      if (app.name === '日志管理') {
        setCurrentTab('logs');
      } else if (app.name === '知识库') {
        setCurrentTab('knowledge');
      } else if (app.name === '排班看板') {
        setCurrentTab('schedule');
      } else if (app.name === '花名册') {
        setCurrentTab('roster');
      } else if (app.name === '印章管理' || app.name === '费用报销') {
        setCurrentTab('approvals');
      }
    };

    const getAppIconSpecGlobal = (name: string) => {
      const svgBase = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full opacity-85 group-hover:opacity-100 transition-all group-hover:scale-110">`;
      switch (name) {
        case '日志管理': 
          return `${svgBase}<rect x="4" y="3" width="16" height="18" rx="4" fill="currentColor" fill-opacity="0.1"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>`;
        case '知识库': 
          return `${svgBase}<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" fill="currentColor" fill-opacity="0.1"/><path d="M8 7h6M8 11h4"/></svg>`;
        case '统计汇报': 
          return `${svgBase}<path d="M21.21 15.89A10 10 0 1 1 8 2.83" fill="currentColor" fill-opacity="0.1"/><path d="M22 12A10 10 0 0 0 12 2v10z" fill="currentColor" fill-opacity="0.3"/></svg>`;
        case '工时管理': 
          return `${svgBase}<circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.1"/><path d="M12 7v5l3 3"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>`;
        case '印章管理': 
          return `${svgBase}<path d="M10 2v4a2 2 0 0 0 4 0V2"/><rect x="6" y="6" width="12" height="12" rx="3" fill="currentColor" fill-opacity="0.15"/><path d="M6 18h12v4H6z" fill="currentColor" fill-opacity="0.3"/><circle cx="12" cy="12" r="2"/></svg>`;
        case '智能会议室': 
          return `${svgBase}<rect x="2" y="6" width="16" height="12" rx="4" fill="currentColor" fill-opacity="0.1"/><path d="M18 10l4-2v8l-4-2" fill="currentColor" fill-opacity="0.2"/><circle cx="10" cy="12" r="2" fill="currentColor"/></svg>`;
        case '花名册': 
          return `${svgBase}<rect x="3" y="5" width="18" height="14" rx="4" fill="currentColor" fill-opacity="0.1"/><circle cx="8" cy="12" r="3" fill="currentColor" fill-opacity="0.2"/><path d="M14 10h4M14 14h2"/></svg>`;
        case '招聘管理': 
          return `${svgBase}<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" fill="currentColor" fill-opacity="0.1"/><circle cx="9" cy="7" r="4" fill="currentColor" fill-opacity="0.1"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>`;
        case '绩效量化': 
          return `${svgBase}<circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.05"/><circle cx="12" cy="12" r="5" fill="currentColor" fill-opacity="0.15"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/></svg>`;
        case '排班看板': 
          return `${svgBase}<rect x="3" y="4" width="18" height="18" rx="4" fill="currentColor" fill-opacity="0.1"/><path d="M16 2v4M8 2v4M3 10h18" stroke-width="2"/><path d="M8 14h8M8 18h4"/></svg>`;
        case '设备巡检': 
          return `${svgBase}<path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.1"/><path d="M12 3a9 9 0 0 0-9 9" stroke-dasharray="2 3"/></svg>`;
        case '质量追溯': 
          return `${svgBase}<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" fill="currentColor" fill-opacity="0.1"/><path d="M9 12l2 2 4-4" stroke-width="2"/></svg>`;
        case '物料消耗': 
          return `${svgBase}<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" fill="currentColor" fill-opacity="0.1"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`;
        case '财务入账': 
          return `${svgBase}<path d="M4 2v20l2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2V2H4z" fill="currentColor" fill-opacity="0.1"/><path d="M9 8h6M9 13h6M12 8v9"/></svg>`;
        case '费用报销': 
          return `${svgBase}<rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor" fill-opacity="0.1"/><path d="M2 10h20"/><path d="M15 14h.01" stroke-width="3"/></svg>`;
        case '预算核销': 
          return `${svgBase}<ellipse cx="12" cy="5" rx="8" ry="3" fill="currentColor" fill-opacity="0.2"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" fill="currentColor" fill-opacity="0.05"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg>`;
        default: 
          return `${svgBase}<rect x="3" y="3" width="18" height="18" rx="4" fill="currentColor" fill-opacity="0.1"/><path d="M3 9h18M9 21V9"/></svg>`;
      }
    };

    return {
      currentTab,
      collapsed,
      autoOpenLogEditor,
      showQuickNote,
      profiles,
      tasks,
      logs,
      approvals,
      apps,
      announcements,
      pendingApprovalsCount,
      handleToggleStarApp,
      setCurrentTab,
      triggerLogShortcut,
      getTabName,

      isLoggedIn,
      handleLoginSuccess,
      handleLogout,

      // Global App launcher states
      showAppMarketplaceGlobal,
      searchQueryAppsGlobal,
      getGroupMarketplaceAppsGlobal,
      launchApplicationGlobal,
      getAppIconSpecGlobal
    };
  }
});
</script>

<style>
/* Clean fade transitions between tab screens */
.fade-transform-enter-active,
.fade-transform-leave-active {
  transition: all 0.28s ease-out;
}

.fade-transform-enter {
  opacity: 0;
  transform: translateY(12px);
}

.fade-transform-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}

/* Global scrollbar improvements */
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;  /* Firefox */
}
</style>
