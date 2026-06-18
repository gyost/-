<template>
  <div class="space-y-6 max-w-[1300px] mx-auto pb-10">

    <!-- View All Announcements Overlay Screen -->
    <div v-if="viewAllAnnouncements" class="space-y-6">
      <div class="bg-white border border-stone-200/50 rounded-[1.75rem] p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div class="flex items-center gap-4">
          <button
            @click="closeAnnouncementView"
            class="flex items-center justify-center size-10 rounded-2xl border border-stone-200 hover:border-blue-200 hover:bg-blue-50/50 hover:text-blue-500 text-stone-600 transition-colors cursor-pointer shrink-0 bg-white"
            title="返回工作台"
          >
            <i class="el-icon-arrow-left text-base font-black"></i>
          </button>
          <div>
            <h2 class="text-lg font-black text-stone-900 tracking-tight flex items-center gap-2 select-none">
              <i class="el-icon-message-solid text-blue-500 text-lg"></i>
              企业运营公告中心
            </h2>
            <p class="text-[11px] text-stone-400 font-bold mt-1">查看、检索及签收公司日常及分发公章公文公告</p>
          </div>
        </div>

        <div class="flex items-center gap-2 select-none text-[10px] text-stone-400 font-bold">
          <span>未阅公告：</span>
          <span class="bg-red-50 text-rose-600 font-extrabold border border-rose-100 px-2 py-0.5 rounded-full">
            {{ unreadAnnouncementsCount }} 条
          </span>
        </div>
      </div>

      <!-- Filters in full announcement view -->
      <div class="bg-white border border-stone-200/50 rounded-[2rem] p-6 shadow-sm space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-100 pb-5 select-none font-sans">
          <div class="flex bg-stone-50 p-1 rounded-xl border border-stone-200/40 gap-0.5 self-start">
            <button
              v-for="cat in ['全部', '重要', '行政', '学习', '通知']"
              :key="cat"
              @click="announcementCategory = cat"
              :class="[
                announcementCategory === cat
                  ? 'bg-blue-500 text-white shadow-xs font-black'
                  : 'text-stone-500 hover:text-stone-850'
              ]"
              class="px-3 py-1 text-[11px] font-extrabold rounded-lg transition-all cursor-pointer"
            >
              {{ cat }}
            </button>
          </div>

          <div class="relative w-full sm:w-64">
            <i class="el-icon-search absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 font-bold"></i>
            <input
              type="text"
              v-model="announcementSearch"
              placeholder="搜索公告标题或内容..."
              class="pl-9 pr-3 py-1.5 w-full bg-stone-50 border border-stone-200 rounded-xl text-xs outline-none focus:bg-white focus:ring-1 focus:ring-blue-100 placeholder-stone-400"
            />
          </div>
        </div>

        <!-- Announcements list items -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            v-for="ann in filteredAnnouncements"
            :key="ann.id"
            @click="handleViewAnnouncementDetail(ann)"
            :class="[
              ann.pinned
                ? 'border-blue-200 bg-blue-50/5 hover:bg-blue-50/10 border-l-4 border-l-blue-500'
                : 'border-stone-200/55 hover:border-blue-200 hover:bg-blue-50/5'
            ]"
            class="bg-white border p-5 rounded-2xl cursor-pointer transition-all duration-300 flex flex-col justify-between group relative"
          >
            <div>
              <div class="flex items-center justify-between mb-3 select-none">
                <div class="flex items-center gap-1.5">
                  <span v-if="ann.pinned" class="bg-blue-50/50 text-blue-700 border border-blue-100 px-1.5 py-0.5 rounded-md text-[9px] font-black flex items-center gap-0.5 leading-none">
                    <i class="el-icon-star-on"></i>
                    置顶
                  </span>
                  <span :class="getAnnTagClass(ann.category)" class="border px-1.5 py-0.5 rounded text-[9px] font-bold leading-none">
                    {{ ann.category }}
                  </span>
                </div>
                <div class="flex items-center gap-2">
                  <span v-if="isAnnUnread(ann.id)" class="flex items-center gap-1">
                    <span class="size-1.5 bg-red-500 rounded-full" />
                    <span class="text-[9px] text-red-500 font-extrabold mr-1">未阅</span>
                  </span>
                  <span class="text-[10px] text-stone-400 font-bold">{{ ann.time.split(' ')[0] }}</span>
                </div>
              </div>

              <h3 class="text-[12px] font-black text-stone-850 leading-snug tracking-tight mb-2 group-hover:text-blue-500 transition-colors text-left">
                {{ ann.title }}
              </h3>
              <p class="text-[11px] text-stone-500 font-medium line-clamp-3 leading-relaxed mb-4 text-left">
                {{ ann.content }}
              </p>
            </div>

            <div class="flex items-center justify-between border-t border-stone-100 pt-3 select-none">
              <span class="text-[10px] text-stone-400 font-bold">发布人：{{ ann.publisher }}</span>
              <span class="text-[10px] text-blue-500 font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                阅读详情 <i class="el-icon-right"></i>
              </span>
            </div>
          </div>
        </div>

        <div v-if="filteredAnnouncements.length === 0" class="text-center py-16 text-stone-400 font-bold text-xs italic select-none">
          没有找到匹配筛选条件的公告。
        </div>
      </div>
    </div>

    <!-- 1. MAIN WELCOME HEADER BANNER (Top full-width white card) -->
    <div
      v-else
      id="workbench-top-greetings-card"
      :class="[
        'transition-all duration-300 relative overflow-hidden flex flex-col md:flex-row items-center justify-between z-40',
        isScrolled
          ? 'sticky -top-6 bg-white/70 backdrop-blur-xl border-b border-stone-200/50 rounded-b-[2rem] p-3 shadow-sm mx-[-1.5rem] px-8 mb-6'
          : 'bg-white/90 backdrop-blur-md border border-stone-200/50 rounded-[2.5rem] p-4 px-6 shadow-xs hover:shadow-sm mb-6 mx-0'
      ]"
    >
      <div class="flex items-center gap-5 w-full md:w-auto">
        <!-- Hand-drawn style avatar wrapper -->
        <div class="relative shrink-0 select-none mx-auto md:mx-0">
          <img
            src="https://api.dicebear.com/7.x/notionists/svg?seed=John&backgroundColor=f5f5f4"
            alt="Avatar"
            :class="[
              'rounded-full border-2 border-stone-200 object-cover shadow-xs transition-all duration-300',
              isScrolled ? 'w-10 h-10 md:w-11 md:h-11' : 'w-16 h-16 md:w-[72px] md:h-[72px] hover:scale-105'
            ]"
            referrerPolicy="no-referrer"
          />
        </div>

        <div class="space-y-2 text-center md:text-left flex-1 min-w-0 transition-all duration-300">
          <!-- Main greeting & Date Badge -->
          <div class="flex flex-col md:flex-row items-center md:items-center gap-3 transition-all duration-300">
            <h2 :class="[
              'font-black text-stone-900 tracking-tight flex items-center justify-center md:justify-start gap-1.5 select-none transition-all duration-300',
              isScrolled ? 'text-lg md:text-xl' : 'text-xl'
            ]">
              {{ greeting.text }}
            </h2>
            <div v-show="!isScrolled" class="inline-flex flex-shrink-0 items-center gap-1.5 bg-blue-50 text-blue-500 font-black text-[10px] px-3 py-0.5 rounded-full border border-blue-100/20 shadow-3xs select-none">
              今天是2026年6月3日，星期三
            </div>
          </div>

          <div v-show="!isScrolled" class="flex flex-col gap-2 transition-opacity duration-300">
            <!-- Role Tags -->
            <div class="flex flex-wrap items-center justify-center md:justify-start gap-1.5 select-none">
              <span class="bg-blue-50 text-blue-600 border border-blue-100/80 px-2 py-0.5 rounded text-[10px] font-black tracking-wide shrink-0">
                运营部
              </span>
              <span class="bg-stone-100 text-stone-500 border border-[#dadce0] px-2 py-0.5 rounded text-[10px] font-bold tracking-wide shrink-0">
                运营总监
              </span>
              <span class="bg-stone-100 text-stone-500 border border-[#dadce0] px-2 py-0.5 rounded text-[10px] font-bold tracking-wide shrink-0">
                信息化委会主任
              </span>
              <span class="bg-stone-100 text-stone-500 border border-[#dadce0] px-2 py-0.5 rounded text-[10px] font-bold tracking-wide shrink-0">
                安全运行负责人
              </span>
            </div>

            <!-- Inspiring Quote with book/note emoji and clean pastel backing -->
            <div class="text-[11px] text-stone-650 bg-blue-50/20 border border-stone-200/45 rounded-lg px-3 py-1.5 font-semibold text-left max-w-2xl shadow-3xs leading-relaxed select-none">
              “精诚所至，金石为开。” 沉下心来，一件件推进手中工作，扎实迈向今日的完满收尾。 <span class="select-none">💻</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Header actions matching the right side of the mockup -->
      <div class="flex items-center gap-3 mt-4 md:mt-0 select-none shrink-0 transition-transform duration-300">

        <button
          @click="showAppMarketplace = true"
          class="h-10 px-4 bg-white hover:bg-stone-50 border border-stone-200 rounded-[14px] text-xs font-bold text-stone-700 flex items-center gap-1.5 cursor-pointer transition-colors shadow-3xs"
        >
          <i class="el-icon-grid text-stone-500 text-sm"></i>
          应用模板库
        </button>

        <button
          @click="$emit('set-current-tab', 'messages')"
          class="size-10 bg-white flex items-center justify-center border border-stone-200 rounded-full hover:bg-stone-50 transition-colors cursor-pointer text-stone-600 relative shadow-3xs"
        >
          <i class="el-icon-bell text-lg"></i>
          <!-- Pulsing notification tag -->
          <span class="absolute top-0 right-0 size-2.5 bg-rose-500 border-2 border-white rounded-full" />
        </button>
      </div>
    </div>


    <!-- 2. TOWARDS TODAY'S CONTEXT & BULLETIN (2-Column Grid Split: 8 / 4) -->
    <div v-if="!viewAllAnnouncements" class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-6">
      
      <!-- LEFT COLUMN: Overview Metrics + Working Calendar Row -->
      <div class="lg:col-span-8 flex flex-col gap-6">
        
        <!-- Today Overview Section (4 grids) -->
        <div id="overview-metrics-card" class="space-y-4 text-left">
          <div class="flex items-center justify-between select-none">
            <h3 class="text-sm font-black text-stone-900 tracking-tight">今日概览</h3>
          </div>

          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <!-- Cell 1: approvals -->
            <div
              @click="$emit('set-current-tab', 'approvals')"
              class="bg-white hover:bg-white p-5 rounded-[1.75rem] flex flex-col items-center justify-center text-center cursor-pointer shadow-3xs hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 group ring-1 ring-transparent hover:ring-blue-100"
            >
              <div class="bg-blue-50/80 size-11 flex items-center justify-center rounded-2xl text-blue-600 mb-3 group-hover:scale-110 group-hover:-translate-y-1 group-hover:shadow-md transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clipboard-check"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></svg>
              </div>
              <span class="text-3xl font-black text-stone-900 select-none group-hover:text-blue-600 transition-colors">
                12
              </span>
              <span class="text-[10px] text-stone-400 font-bold mt-2 group-hover:text-blue-500 transition-colors">待审批</span>
            </div>

            <!-- Cell 2: CC messages -->
            <div
              @click="$emit('set-current-tab', 'messages')"
              class="bg-white hover:bg-white p-5 rounded-[1.75rem] flex flex-col items-center justify-center text-center cursor-pointer shadow-3xs hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 group ring-1 ring-transparent hover:ring-emerald-100"
            >
              <div class="bg-emerald-50/80 size-11 flex items-center justify-center rounded-2xl text-emerald-600 mb-3 group-hover:scale-110 group-hover:-translate-y-1 group-hover:shadow-md transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-at-sign"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4.10 8.16"/></svg>
              </div>
              <span class="text-3xl font-black text-stone-900 select-none group-hover:text-emerald-600 transition-colors">
                5
              </span>
              <span class="text-[10px] text-stone-400 font-bold mt-2 group-hover:text-emerald-500 transition-colors">未读抄送</span>
            </div>

            <!-- Cell 3: application submissions -->
            <div
              @click="$emit('set-current-tab', 'approvals')"
              class="bg-white hover:bg-white p-5 rounded-[1.75rem] flex flex-col items-center justify-center text-center cursor-pointer shadow-3xs hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 group ring-1 ring-transparent hover:ring-amber-100"
            >
              <div class="bg-amber-50/80 size-11 flex items-center justify-center rounded-2xl text-amber-600 mb-3 group-hover:scale-110 group-hover:-translate-y-1 group-hover:shadow-md transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-send"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
              </div>
              <span class="text-3xl font-black text-stone-900 select-none group-hover:text-amber-600 transition-colors">
                4
              </span>
              <span class="text-[10px] text-stone-400 font-bold mt-2 group-hover:text-amber-500 transition-colors">我的申请</span>
            </div>

            <!-- Cell 4: schedule count -->
            <div
              @click="$emit('set-current-tab', 'schedule')"
              class="bg-white hover:bg-white p-5 rounded-[1.75rem] flex flex-col items-center justify-center text-center cursor-pointer shadow-3xs hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 group ring-1 ring-transparent hover:ring-purple-100"
            >
              <div class="bg-purple-50/80 size-11 flex items-center justify-center rounded-2xl text-[#8b5cf6] mb-3 group-hover:scale-110 group-hover:-translate-y-1 group-hover:shadow-md transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar-clock"><path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h5"/><path d="M17.5 17.5 16 16.3V14"/><circle cx="16" cy="16" r="6"/></svg>
              </div>
              <span class="text-3xl font-black text-stone-900 select-none group-hover:text-purple-600 transition-colors">
                {{ activeDayEvents.length }}
              </span>
              <span class="text-[10px] text-stone-400 font-bold mt-2 group-hover:text-purple-500 transition-colors">今日日程</span>
            </div>
          </div>
        </div>

        <!-- Work Calendar strictly replica design -->
        <div id="work-calendar-panel" class="bg-white border border-stone-200/40 rounded-[2rem] p-6 shadow-3xs flex-1 flex flex-col justify-between">
          <div class="space-y-5">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2.5 select-none border-b border-stone-100">
              <div class="flex items-center gap-2">
                <span class="bg-blue-50 text-blue-500 size-8 rounded-[12px] flex items-center justify-center shadow-3xs">
                  <i class="el-icon-date text-sm"></i>
                </span>
                <span class="text-xs font-black text-stone-850">工作日历</span>
                <button
                  @click="isCalendarExpanded = !isCalendarExpanded"
                  class="ml-1 px-2 py-0.5 hover:bg-stone-50 text-stone-400 hover:text-stone-600 text-[9px] font-bold rounded cursor-pointer transition-colors border border-stone-200/50"
                >
                  {{ isCalendarExpanded ? '收起' : '展开' }}
                </button>
              </div>

              <!-- Compact Legends inline to reduce space -->
              <div class="flex items-center gap-3 text-[10px] text-stone-400 font-bold bg-stone-50/20 px-2.5 py-1 rounded-lg border border-stone-200/30">
                <span class="flex items-center gap-1.5"><span class="size-1.5 bg-emerald-500 rounded-full"></span>正常</span>
                <span class="flex items-center gap-1.5"><span class="size-1.5 bg-orange-500 rounded-full"></span>异常</span>
                <span class="flex items-center gap-1.5"><span class="size-1.5 bg-[#475569] rounded-full"></span>假/勤</span>
              </div>

              <!-- Top Actions: Quick Create + Month Changer -->
              <div class="flex items-center gap-2">
                <button
                  @click="openQuickCreate(selectedDay)"
                  class="text-[10px] font-black text-blue-600 hover:text-blue-800 flex items-center gap-1 transition-all cursor-pointer bg-blue-50/50 hover:bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-100/60"
                >
                  <i class="el-icon-plus text-[10px] font-bold"></i>
                  快速新建
                </button>

                <!-- Month Changer -->
                <div class="flex items-center gap-2 px-2.5 py-1 bg-stone-50 border border-stone-200/50 rounded-xl text-xs font-black text-stone-700 shadow-3xs">
                <i class="el-icon-arrow-left cursor-pointer hover:text-blue-500" @click="selectedDay = Math.max(1, selectedDay - 1)"></i>
                <span class="font-sans tracking-tight select-none">2026年6月</span>
                <i class="el-icon-arrow-right cursor-pointer hover:text-blue-500" @click="selectedDay = Math.min(30, selectedDay + 1)"></i></div>
              </div>
            </div>

            <!-- Weeks names header -->
            <div class="grid grid-cols-7 gap-3 text-center select-none font-medium text-stone-400">
              <div class="text-[10px] font-black">一</div>
              <div class="text-[10px] font-black">二</div>
              <div class="text-[10px] font-black">三</div>
              <div class="text-[10px] font-black">四</div>
              <div class="text-[10px] font-black">五</div>
              <div class="text-[10px] text-stone-400 font-bold">六</div>
              <div class="text-[10px] text-stone-400 font-bold">日</div>
            </div>

            <!-- Calendar Numerical grids with colors mapping to dots -->
            <div class="grid grid-cols-7 gap-4 text-center">
              <div
                v-for="day in displayedCalendarDays"
                :key="day"
                class="flex flex-col items-center justify-between h-[46px] py-px"
              >
                <!-- Capsule style high-fidelity border matching user image -->
                <button
                  @click="selectCalendarDay(day)"
                  @dblclick="openQuickCreate(day)"
                  :class="[
                    selectedDay === day
                      ? 'border-2 border-[#10b981] bg-[#ecfdf5] text-[#047857] size-9 ring-2 ring-[#10b981]/25 font-black scale-102 shadow-3xs'
                      : [
                          (day === 6 || day === 7 || day % 7 === 6 || day % 7 === 0) ? 'text-stone-500 font-bold' : 'text-stone-700 font-semibold',
                          'hover:bg-stone-50 size-9'
                        ]
                  ]"
                  class="rounded-full text-xs flex items-center justify-center transition-all cursor-pointer relative font-sans"
                >
                  {{ day }}
                </button>
                
                <!-- Bottom dots indicators: color optimization -->
                <span v-if="[1, 3, 10, 15, 22].includes(day)" class="size-1.5 bg-emerald-500 rounded-full select-none" />
                <span v-else-if="[2, 4, 11, 18, 25].includes(day)" class="size-1.5 bg-[#475569] rounded-full select-none" />
                <span v-else-if="[5, 12, 19, 26].includes(day)" class="size-1.5 bg-orange-500 rounded-full select-none" />
                <!-- Space buffer if no point -->
                <span v-else class="h-1.5 block" />
              </div>
            </div>
          </div>



          <!-- Active events list container -->
          <div class="border-t border-stone-50 pt-4 mt-4 select-none text-left">
            <p class="text-[11px] font-black text-stone-550 mb-3 uppercase tracking-wider">
              6月{{ selectedDay }}日 团队日程安排项 ({{ activeDayEvents.length }})
            </p>

            <div class="space-y-2 max-h-[220px] overflow-y-auto pr-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              <div
                v-for="evt in activeDayEvents"
                :key="evt.id"
                @click="openEventDetail(evt)"
                class="flex flex-col sm:flex-row sm:items-center justify-between px-4 py-3 bg-stone-50/50 hover:bg-stone-100/50 border border-transparent hover:border-stone-200/60 rounded-xl shadow-none transition-all cursor-pointer group gap-4"
              >
                <div class="flex items-center gap-3 min-w-0 pr-3">
                  <!-- Custom color dot mapping matching mockup -->
                  <span
                    :class="[
                      evt.priority === 'high' ? 'bg-rose-500' :
                      evt.priority === 'medium' ? 'bg-amber-500' :
                      'bg-emerald-500'
                    ]"
                    class="size-2 rounded-full mt-1.5 shrink-0"
                  />
                  
                  <div class="min-w-0 space-y-1">
                    <p class="text-xs font-bold text-stone-700 leading-snug group-hover:text-stone-900 transition-colors select-text">
                      {{ evt.title }}
                    </p>
                    <div class="flex items-center gap-2 select-none text-stone-400 font-medium">
                      <span class="text-[10px] font-mono shrink-0">
                        {{ evt.startTime }} - {{ evt.endTime }}
                      </span>
                    </div>
                  </div>
                </div>

                <!-- Right-aligned action layout exactly matching user image with beautiful pill buttons -->
                <div class="flex items-center gap-1.5 md:gap-2 shrink-0 select-none" @click.stop>
                  <span class="text-[10px] bg-stone-50 text-stone-400 font-bold px-1.5 py-0.5 rounded border border-stone-200/60 leading-none mr-1 select-none">
                    {{ evt.creator }}
                  </span>

                  <!-- Interactive separate pill buttons layout for Accept/Tentative/Other -->
                  <div v-if="evt.creator !== '张建国 (我)' && evt.creator !== '自建备忘' && evt.creator !== '孙立新 (我)'" class="flex gap-1 shrink-0">
                    <button
                      @click="setEventUserStatus(evt.id, 'accepted')"
                      :class="[
                        evt.userStatus === 'accepted'
                          ? 'bg-[#e6f4ea] text-[#137333] border-[#137333] font-bold shadow-3xs'
                          : 'bg-stone-50 hover:bg-stone-100 text-stone-600 border border-stone-200/50'
                      ]"
                      class="px-2.5 py-0.5 text-[10px] rounded-full border cursor-pointer transition-colors flex items-center gap-0.5"
                    >
                      <span>✓ 接受</span>
                    </button>
                    <button
                      @click="setEventUserStatus(evt.id, 'tentative')"
                      :class="[
                        evt.userStatus === 'tentative'
                          ? 'bg-[#fef7e0] text-[#b06000] border-[#b06000] font-bold shadow-3xs'
                          : 'bg-stone-50 hover:bg-stone-100 text-stone-600 border border-stone-200/50'
                      ]"
                      class="px-2.5 py-0.5 text-[10px] rounded-full border cursor-pointer transition-colors"
                    >
                      待定
                    </button>
                    <button
                      @click="setEventUserStatus(evt.id, 'declined')"
                      :class="[
                        evt.userStatus === 'declined'
                          ? 'bg-rose-50 text-rose-600 border-rose-250 font-bold shadow-3xs'
                          : 'bg-stone-50 hover:bg-stone-100 text-stone-600 border border-stone-200/50'
                      ]"
                      class="px-2.5 py-0.5 text-[10px] rounded-full border cursor-pointer transition-colors"
                    >
                      其他安排
                    </button>
                  </div>

                  <!-- Quick cancellation -->
                  <button
                    v-if="evt.creator.includes('我') || evt.creator === '自建备忘'"
                    @click="deleteEvent(selectedDay, evt.id)"
                    class="text-stone-300 hover:text-rose-500 transition-colors size-7 flex items-center justify-center rounded-full hover:bg-rose-50 cursor-pointer shrink-0"
                    title="取消日程"
                  >
                    <i class="el-icon-close"></i>
                  </button>
                </div>
              </div>

              <!-- Empty state -->
              <div v-if="activeDayEvents.length === 0" class="text-center py-8 text-stone-400 font-bold text-[10.5px] italic">
                当日无任何日程。双击上方日期可直接录入新任务日程。
              </div>
            </div>
          </div>
        </div>

      </div>

      <!-- RIGHT COLUMN: Corporations Bulletins (Corporate Announcements) -->
      <div class="lg:col-span-4 flex flex-col gap-6">
        
        <!-- Corporate Announcements list exactly matching mockup 1 -->
        <div id="corporate-announcements-panel" class="bg-white border border-stone-200/40 rounded-[2rem] p-6 shadow-3xs flex-1 flex flex-col justify-between">
          <div class="space-y-4 text-left">
            <div class="flex items-center justify-between select-none pb-1.5 border-b border-stone-100/60">
              <div class="flex items-center gap-1.5">
                <span class="bg-blue-50 text-blue-500 size-8 rounded-[12px] flex items-center justify-center shrink-0 shadow-3xs">
                  <i class="el-icon-mic text-sm"></i>
                </span>
                <span class="text-xs font-black text-stone-850 font-sans">运营公告</span>
                <span class="bg-rose-500 text-white font-black text-[9px] px-1.5 py-0.5 rounded-[4px] leading-none shrink-0 scale-90 translate-y-[-1px] tracking-wide select-none">
                  NEW
                </span>
              </div>
            </div>

            <!-- Predefined items designed perfectly around visual references -->
            <div class="space-y-4 max-h-[360px] overflow-y-auto pr-0.5">
              
              <!-- Card 1: 置顶 + 重要 (带有蓝色边框 of 置顶高优公告) -->
              <div
                @click="handleViewAnnouncementDetail(announcements[0] || { id: 'ann_1', category: '重要', title: '《考勤及请假管理工作细则》更新通知' })"
                class="group flex flex-col border border-blue-200 hover:border-blue-400 bg-white p-4 rounded-2xl cursor-pointer hover:shadow-3xs transition-all duration-300 relative"
              >
                <div class="flex items-center justify-between text-[10px] select-none mb-2">
                  <div class="flex items-center gap-1.5">
                    <span class="bg-blue-50/70 text-blue-700 border border-blue-100/50 px-1.5 py-0.5 rounded text-[8.5px] font-black leading-none shrink-0">
                      置顶
                    </span>
                    <span class="bg-rose-50/70 text-rose-600 border border-rose-100/50 px-1.5 py-0.5 rounded text-[8.5px] font-black leading-none shrink-0">
                      重要
                    </span>
                  </div>
                  
                  <span class="text-rose-500 font-extrabold flex items-center gap-1 shrink-0 font-mono">
                    <span class="size-1.5 bg-rose-500 rounded-full"></span>06-01
                  </span>
                </div>
                
                <h4 class="text-xs font-black text-stone-850 line-clamp-1 group-hover:text-blue-500 transition-colors leading-snug">
                  《考勤及请假管理工作细则》更新通知
                </h4>
                <p class="text-[10px] text-stone-400 font-bold block mt-3 select-none">
                  行政管理部 - 刘洋
                </p>
              </div>

              <!-- Card 2: 置顶 + 行政 -->
              <div
                @click="handleViewAnnouncementDetail(announcements[1] || { id: 'ann_4', category: '行政', title: '关于2026年端午节放假安排及节日安全防范通知' })"
                class="group flex flex-col border border-blue-200 hover:border-blue-400 bg-white p-4 rounded-2xl cursor-pointer hover:shadow-3xs transition-all duration-300 relative"
              >
                <div class="flex items-center justify-between text-[10px] select-none mb-2">
                  <div class="flex items-center gap-1.5">
                    <span class="bg-blue-50/70 text-blue-700 border border-blue-100/50 px-1.5 py-0.5 rounded text-[8.5px] font-black leading-none shrink-0">
                      置顶
                    </span>
                    <span class="bg-blue-50/70 text-blue-700 border border-blue-100/50 px-1.5 py-0.5 rounded text-[8.5px] font-black leading-none shrink-0">
                      行政
                    </span>
                  </div>
                  
                  <span class="text-rose-500 font-extrabold flex items-center gap-1 shrink-0 font-mono">
                    <span class="size-1.5 bg-rose-500 rounded-full"></span>06-02
                  </span>
                </div>
                
                <h4 class="text-xs font-black text-stone-850 line-clamp-1 group-hover:text-blue-500 transition-colors leading-snug">
                  关于2026年端午节放假安排及节日安全防范通知
                </h4>
                <p class="text-[10px] text-stone-400 font-bold block mt-3 select-none">
                  行政管理部 - 刘洋
                </p>
              </div>

              <!-- Card 3: 学习 (普通卡片) -->
              <div
                @click="handleViewAnnouncementDetail(announcements[2] || { id: 'ann_2', category: '学习', title: '关于开展生产质量管理体系（QMS）评测的通知' })"
                class="group flex flex-col border border-stone-200/50  hover:border-stone-300 bg-white p-4 rounded-2xl cursor-pointer hover:shadow-3xs transition-all duration-300 relative"
              >
                <div class="flex items-center justify-between text-[10px] select-none mb-2">
                  <div class="flex items-center gap-1.5">
                    <span class="bg-emerald-50/70 text-emerald-600 border border-emerald-100/50 px-1.5 py-0.5 rounded text-[8.5px] font-black leading-none shrink-0">
                      学习
                    </span>
                  </div>
                  
                  <span class="text-stone-450 font-bold font-mono">
                    05-29
                  </span>
                </div>
                
                <h4 class="text-xs font-black text-stone-850 line-clamp-1 group-hover:text-blue-500 transition-colors leading-snug">
                  关于开展生产质量管理体系（QMS）评测的通知
                </h4>
                <p class="text-[10px] text-stone-400 font-bold block mt-3 select-none">
                  生产部 - 赵强
                </p>
              </div>

            </div>
          </div>

          <!-- Bottom big call-to-action button perfectly aligned to "查看全部公告 (5) ->" -->
          <button
            @click="viewAllAnnouncements = true"
            class="w-full mt-4 h-11 border border-stone-200/80 rounded-2xl bg-white text-stone-700 hover:text-blue-500 hover:border-blue-300 font-black text-[11.5px] flex items-center justify-center gap-2 cursor-pointer transition-all shadow-3xs"
          >
            <span>查看全部公告 ({{ announcements.length || 5 }})</span>
            <i class="el-icon-right font-black mb-[-1px]"></i>
          </button>
        </div>
      </div>

    </div>

    <!-- ==================== MAINLAND ALL INTEGRATED DIGITAL APPS MARKETPLACE ==================== -->
    <div v-if="!viewAllAnnouncements" class="space-y-6">
      
      <!-- Part A: STARRED COMMON APPS "我的常用" -->
      <div class="bg-white border border-stone-200/40 rounded-[2rem] p-6 shadow-3xs text-left">
        <div class="flex items-center justify-between select-none pb-4 mb-2">
          <div class="flex items-center gap-2">
            <i class="el-icon-star-on text-amber-500 text-xl"></i>
            <span class="text-xs font-black text-stone-850 tracking-wider">我的常用</span>
            <span class="bg-stone-55 border border-stone-200/50 text-stone-500 text-[10px] px-2.5 py-0.5 rounded-full font-black min-w-5 shrink-0 text-center select-none shadow-3xs">
              {{ localStarredApps.length }}
            </span>
          </div>
        </div>

        <!-- Dynamic high quality design app cards (1 line, up to 6 cards or dynamic) -->
        <transition-group 
          name="drag-list" 
          tag="div" 
          class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 relative"
        >
          <div
            v-for="(app, index) in localStarredApps"
            :key="'starred_' + app.id"
            draggable="true"
            @dragstart="onDragStart($event, index)"
            @dragover.prevent
            @dragenter.prevent
            @drop="onDrop($event, index)"
            @dragend="onDragEnd"
            @click="launchApplication(app)"
            :class="[
              'relative border p-4 rounded-2xl flex flex-col items-center justify-center text-center cursor-pointer transition-all shadow-3xs hover:shadow-sm group',
              draggedIndex === index ? 'opacity-30 scale-95 border-blue-400 border-dashed bg-blue-50/30' : 'bg-stone-50/50 border-stone-200/70 hover:bg-blue-50/35 hover:border-blue-300',
              draggedIndex !== null && draggedIndex !== index ? 'opacity-80 scale-[0.98]' : ''
            ]"
          >
            <!-- Remove from starred apps button -->
            <button
              @click.stop="$emit('toggle-star-app', app.id)"
              class="absolute top-1 right-1 p-1 size-5 flex items-center justify-center text-stone-300 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all rounded-full hover:bg-rose-50 z-10 select-none cursor-pointer"
              title="取消常用这该应用"
            >
              <i class="el-icon-close font-bold text-[10px]"></i>
            </button>

            <!-- Large middle high quality element UI icon with round backdrops -->
            <div class="size-11 flex items-center justify-center rounded-2xl mb-3 group-hover:scale-105 transition-all" :class="getFavoriteAppColorClass(app.name)">
              <div v-html="getAppIconSpec(app.name)" class="size-5"></div>
            </div>
            
            <span class="text-xs font-black text-stone-850 select-none tracking-tight group-hover:text-blue-700 transition-colors">
              {{ app.name }}
            </span>
          </div>
          
          <!-- Empty state if no starred apps -->
          <div key="empty_state_drag" v-if="localStarredApps.length === 0" class="col-span-full py-8 text-center text-stone-400 font-bold text-xs select-none">
            暂无常用应用。请在下方全部应用列表中点击“星标”进行添加。
          </div>
        </transition-group>
      </div>

      <!-- Part B: ALL INTEGRATED APPLICATIONS "全部应用" PANEL -->
      <div class="bg-white border border-stone-200/40 rounded-[2.5rem] p-6 shadow-3xs text-left space-y-6">
        
        <!-- Category TABS Header and search box -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-100 font-sans">
          <div class="flex items-center gap-2 select-none">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="text-blue-600 shrink-0">
              <rect width="7" height="7" x="3" y="3" rx="1"/>
              <rect width="7" height="7" x="14" y="3" rx="1"/>
              <rect width="7" height="7" x="14" y="14" rx="1"/>
              <rect width="7" height="7" x="3" y="14" rx="1"/>
            </svg>
            <span class="text-xs font-black text-stone-850 tracking-wider">全部应用</span>
          </div>

          <div class="flex flex-col sm:flex-row sm:items-center gap-4">
            
            <!-- Category buttons group with capsule style background & responsive scroll navigation -->
            <div class="flex items-center gap-1 bg-stone-50 border border-stone-200/40 p-1.5 rounded-2xl select-none w-full sm:w-[480px]">
              <!-- Left navigation chevron -->
              <button
                @click="scrollCategories('left')"
                type="button"
                class="size-6 shrink-0 flex items-center justify-center rounded-lg bg-white hover:bg-blue-50 active:bg-blue-100 text-stone-500 hover:text-blue-600 shadow-3xs transition-all cursor-pointer"
                title="向左滚动"
              >
                <i class="el-icon-arrow-left text-[11px] font-black"></i>
              </button>

              <!-- Sliding viewport (Exactly 6 visible at once) -->
              <div 
                ref="categorySliderRef"
                class="flex-1 overflow-x-auto scroll-smooth flex gap-1 snap-x snap-mandatory scrollbar-none relative"
                style="scrollbar-width: none; -ms-overflow-style: none;"
              >
                <button
                  v-for="cat in ['全部', '进销存', 'CRM', 'ERP', '仓库管理', '售后管理', '客户管理', '订单管理', '知识管理', '项目管理', '销售管理', '回款管理']"
                  :key="cat"
                  @click="selectedAppCategory = cat"
                  :class="[
                    selectedAppCategory === cat
                      ? 'bg-blue-500 text-white shadow-3xs font-black'
                      : 'text-stone-500 hover:text-blue-600 hover:bg-blue-50/70 font-bold'
                  ]"
                  class="snap-start min-w-[calc((100%-20px)/6)] max-w-[calc((100%-20px)/6)] text-center py-1.5 text-[10px] sm:text-[10.5px] rounded-xl transition-all cursor-pointer whitespace-nowrap truncate shrink-0"
                >
                  {{ cat }}
                </button>
              </div>

              <!-- Right navigation chevron -->
              <button
                @click="scrollCategories('right')"
                type="button"
                class="size-6 shrink-0 flex items-center justify-center rounded-lg bg-white hover:bg-blue-50 active:bg-blue-100 text-stone-500 hover:text-blue-600 shadow-3xs transition-all cursor-pointer"
                title="向右滚动"
              >
                <i class="el-icon-arrow-right text-[11px] font-black"></i>
              </button>
            </div>

            <!-- Beautiful input search with magnified glass icon matching mockup -->
            <div class="relative w-full sm:w-72 shrink-0">
              <i 
                @click="focusAppSearch" 
                class="el-icon-search absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 font-bold cursor-pointer hover:text-blue-600 transition-colors z-20"
              ></i>
              <input
                ref="appSearchInput"
                type="text"
                v-model="searchQueryApps"
                placeholder="输入关键词搜索应用"
                class="w-full pl-9.5 pr-9 py-2 bg-stone-50 hover:bg-stone-100/55 border border-stone-200/90 rounded-2xl text-[11px] outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 font-bold placeholder-stone-400 transition-all select-text cursor-text relative z-10"
              />
              <!-- Smoothly dynamic clear button when query acts -->
              <button
                v-if="searchQueryApps"
                @click="searchQueryApps = ''"
                type="button"
                class="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 hover:bg-stone-200/50 transition-all cursor-pointer z-20 size-5 flex items-center justify-center rounded-full"
                title="一键清除检索内容"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
              </button>
            </div>
          </div>
        </div>

        <!-- 16 Applications Grids exactly matching mockup 2 layout -->
        <div v-if="displayedApps.length > 0" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          <div
            v-for="app in displayedApps"
            :key="app.id"
            draggable="true"
            @dragstart="onAppDragStart($event, app)"
            @click="launchApplication(app)"
            class="relative border border-stone-200/80 hover:border-blue-300 bg-white hover:bg-blue-50/35 p-5 rounded-[1.75rem] flex flex-col items-center justify-center text-center cursor-pointer shadow-3xs hover:shadow-sm hover:-translate-y-0.5 group transition-all select-none active:scale-[0.98]"
          >
            <!-- Tiny star toggle icon overlay -->
            <button
              @click.stop="$emit('toggle-star-app', app.id)"
              class="absolute top-2.5 right-2.5 size-5 flex items-center justify-center text-stone-300 hover:text-amber-500 transition-colors cursor-pointer select-none"
              title="星标收藏这个应用"
            >
              <i class="el-icon-star-on text-md" :class="app.starred ? 'text-amber-500' : 'text-stone-200 hover:text-amber-400'"></i>
            </button>

            <!-- Large middle high quality element UI icon with round backdrops -->
            <div class="size-12 rounded-2xl flex items-center justify-center mb-3.5 transition-transform group-hover:scale-105" :class="getAppColorClass(app.name)">
              <!-- Use specialized UI icons spec helper -->
              <div v-html="getAppIconSpec(app.name)" class="size-5"></div>
            </div>

            <!-- Application custom dynamic name label -->
            <span class="text-xs font-black text-stone-800 tracking-tight leading-tight block group-hover:text-blue-900 transition-colors">
              {{ app.name }}
            </span>
          </div>
        </div>

        <!-- Zero applications matched screen -->
        <div v-else class="flex flex-col items-center justify-center py-14 px-4 bg-stone-50/40 border border-stone-200/50 rounded-[2.5rem] select-none text-center transition-all duration-300">
          <div class="relative mb-4 flex items-center justify-center">
            <!-- Pulsing outer concentric ring -->
            <div class="absolute size-16 bg-blue-50/70 rounded-full animate-ping opacity-60"></div>
            <!-- Decorative circle -->
            <div class="size-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center border border-blue-200/50 shadow-3xs relative">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search-code"><path d="m13 13.5 2-2.5-2-2.5"/><path d="m21 21-4.3-4.3"/><circle cx="11" cy="11" r="8"/><path d="m8 8.5-2 2.5 2 2.5"/></svg>
            </div>
          </div>
          
          <h3 class="text-xs font-black text-stone-900 tracking-tight mb-5 flex items-center gap-1.5 justify-center">
            <span>未检索到与</span>
            <span class="text-blue-600 font-extrabold font-mono tracking-normal bg-blue-50 px-2 py-0.5 rounded-lg max-w-[140px] truncate block" :title="searchQueryApps">“{{ searchQueryApps }}”</span>
            <span>相关的应用</span>
          </h3>

          <div class="flex flex-wrap items-center justify-center gap-2 max-w-sm mb-6">
            <button 
              type="button"
              @click="searchQueryApps = ''"
              class="px-3.5 py-1.5 bg-white hover:bg-stone-50 border border-stone-200 rounded-xl text-[10px] font-extrabold text-stone-600 hover:text-stone-900 transition-all cursor-pointer shadow-3xs"
            >
              清除搜索词
            </button>
            <button 
              type="button"
              @click="selectedAppCategory = '全部'"
              class="px-3.5 py-1.5 bg-white hover:bg-stone-50 border border-stone-200 rounded-xl text-[10px] font-extrabold text-stone-600 hover:text-stone-900 transition-all cursor-pointer shadow-3xs"
            >
              变更为全部分类
            </button>
            <button 
              type="button"
              @click="showFavoritesOnly = false"
              v-if="showFavoritesOnly"
              class="px-3.5 py-1.5 bg-white hover:bg-stone-50 border border-stone-200 rounded-xl text-[10px] font-extrabold text-[#111827] transition-all cursor-pointer shadow-3xs"
            >
              关闭星标视图
            </button>
          </div>

          <button
            type="button"
            @click="searchQueryApps = ''; selectedAppCategory = '全部'; showFavoritesOnly = false;"
            class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-extrabold text-[10.5px] rounded-xl cursor-pointer transition-all shadow-md shadow-blue-500/15 flex items-center gap-2"
          >
            <span>重置所有筛选与检索</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-rotate-ccw"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
          </button>
        </div>

      </div>

    </div>


    <!-- ==================== QUICK CREATE SCHEDULER DIALOG ==================== -->
    <el-dialog
      :visible.sync="showQuickCreateEvent"
      width="540px"
      top="6vh"
      custom-class="rounded-[2rem] font-sans overflow-hidden border border-stone-200/60 shadow-2xl"
      append-to-body
    >
      <div slot="title" class="flex items-center gap-3 select-none pb-1">
        <div class="bg-blue-600 text-white rounded-2xl p-2.5 flex items-center justify-center shadow-lg shadow-blue-500/10">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar-plus"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M10 16h4"/><path d="M12 14v4"/></svg>
        </div>
        <div>
          <div class="flex items-center gap-2">
            <span class="text-base font-black text-stone-900 tracking-tight">新建协同日程</span>
          </div>
        </div>
      </div>

      <div class="space-y-4 text-left font-sans -mt-2">
        <div class="flex flex-col gap-1.5">
          <label class="text-[10.5px] font-black text-stone-500 uppercase tracking-wider">标题 *</label>
          <input
            type="text"
            v-model="eventTitle"
            placeholder="请输入日程标题..."
            class="w-full bg-stone-50 border border-stone-200 rounded-xl text-xs outline-none focus:bg-white focus:ring-1 focus:ring-blue-105 font-medium px-3.5 py-2.5"
          />
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div class="flex flex-col gap-1.5">
            <label class="text-[10.5px] font-black text-stone-500">时段开始 (HH:MM)</label>
            <el-time-select
              v-model="eventStartTime"
              :picker-options="{
                start: '00:00',
                step: '00:15',
                end: '23:45'
              }"
              placeholder="09:00"
              class="w-full"
            />
          </div>
          <div class="flex flex-col gap-1.5">
            <label class="text-[10.5px] font-black text-stone-500">时段截止 (HH:MM)</label>
            <el-time-select
              v-model="eventEndTime"
              :picker-options="{
                start: '00:00',
                step: '00:15',
                end: '23:45',
                minTime: eventStartTime
              }"
              placeholder="10:00"
              class="w-full"
            />
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div class="flex flex-col gap-1.5">
            <label class="text-[10.5px] font-black text-stone-500 uppercase tracking-wider">优先级</label>
            <div class="flex gap-1.5">
              <button
                v-for="priority in ['low', 'medium', 'high']"
                :key="priority"
                type="button"
                @click="eventPriority = priority"
                :class="[
                  eventPriority === priority
                    ? (priority === 'high' ? 'bg-rose-50 text-rose-700 ring-2 ring-rose-200 border-rose-300 font-extrabold shadow-3xs' : 
                       priority === 'medium' ? 'bg-amber-50 text-amber-700 ring-2 ring-amber-200 border-amber-300 font-extrabold shadow-3xs' : 
                       'bg-emerald-50 text-emerald-700 ring-2 ring-emerald-200 border-emerald-300 font-extrabold shadow-3xs')
                    : 'bg-stone-50 text-stone-500 hover:text-stone-850 hover:bg-stone-100/50 font-bold border-stone-200'
                ]"
                class="px-3 h-10 rounded-xl text-[10px] font-extrabold cursor-pointer border border-stone-200/50 flex-1 flex items-center justify-center gap-1.5 transition-all"
              >
                <span
                  class="size-1.5 rounded-full shrink-0"
                  :class="[
                    priority === 'high' ? 'bg-rose-500' :
                    priority === 'medium' ? 'bg-amber-500' :
                    'bg-emerald-500'
                  ]"
                />
                <span>{{ priority === 'high' ? '高' : priority === 'medium' ? '中' : '低' }}</span>
              </button>
            </div>
          </div>
          <div class="flex flex-col gap-1.5">
            <label class="text-[10.5px] font-black text-stone-500 uppercase tracking-wider">提前提醒设置</label>
            <el-select
              v-model="eventReminder"
              placeholder="请选择提醒时间"
              class="w-full custom-polished-select"
            >
              <el-option label="不提醒" value="0" />
              <el-option label="日程开始时" value="at_start" />
              <el-option label="提前 5 分钟" value="5" />
              <el-option label="提前 15 分钟" value="15" />
              <el-option label="提前 30 分钟" value="30" />
              <el-option label="提前 1 小时" value="60" />
              <el-option label="提前 2 小时" value="120" />
              <el-option label="提前 1 天" value="1440" />
            </el-select>
          </div>
        </div>

        <div class="flex flex-col gap-1.5">
          <label class="text-[10.5px] font-black text-stone-500 uppercase tracking-wider">备注</label>
          <textarea
            v-model="eventDescription"
            rows="3"
            placeholder="请输入日程备注..."
            class="w-full bg-stone-50 border border-stone-200 rounded-xl text-xs outline-none focus:bg-white focus:ring-1 focus:ring-blue-105 font-medium px-3.5 py-2.5"
          />
        </div>

        <!-- 附件上传模块 -->
        <div class="flex flex-col gap-1.5">
          <label class="text-[10px] font-extrabold text-stone-400 uppercase tracking-widest flex items-center gap-1 select-none">
            <span class="size-1.5 bg-blue-400 rounded-full"></span>
            相关附加附件
          </label>
          
          <el-upload
            class="upload-demo w-full"
            drag
            action="#"
            :auto-upload="false"
            :on-change="handleEventFileChange"
            :show-file-list="false"
            multiple
          >
            <div class="flex flex-col items-center justify-center py-4 group cursor-pointer">
              <div class="size-10 bg-stone-100 group-hover:bg-blue-50 text-stone-550 group-hover:text-blue-600 rounded-full flex items-center justify-center transition-all duration-300 ring-4 ring-transparent group-hover:ring-blue-100/40 mb-1.5 shadow-2xs">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-paperclip"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
              </div>
              <div class="text-[11px] text-stone-600 font-bold transition-colors group-hover:text-stone-850">
                拖拽本地附件至此，或<em class="text-blue-600 not-italic font-black hover:text-blue-800 ml-0.5">点击上传</em>
              </div>
            </div>
          </el-upload>

          <!-- Custom Uploaded Attachments Grid -->
          <transition-group 
            name="drag-list" 
            tag="div" 
            class="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1"
            v-if="eventAttachments.length > 0"
          >
            <div
              v-for="(att, idx) in eventAttachments"
              :key="att.uid || idx"
              class="flex items-center justify-between p-2.5 bg-[#fbfbfa] border border-stone-200/70 rounded-xl hover:bg-stone-50/50 hover:border-blue-200 transition-all group"
            >
              <div class="flex items-center gap-2 min-w-0 pr-1 select-none">
                <div class="size-7 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-file-text"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>
                </div>
                <div class="min-w-0">
                  <p class="text-[10.5px] text-stone-700 font-black truncate max-w-[130px]" :title="att.name">
                    {{ att.name }}
                  </p>
                  <p class="text-[8.5px] text-stone-400 font-bold font-mono">
                    {{ att.size ? (att.size / 1024).toFixed(1) + ' KB' : '未知大小' }}
                  </p>
                </div>
              </div>
              <button
                type="button"
                @click="removeEventAttachment(idx)"
                class="size-6 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash-2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
              </button>
            </div>
          </transition-group>
        </div>

        <!-- 关联同事分享 -->
        <div class="flex flex-col gap-2.5">
          <label class="text-[10px] font-extrabold text-stone-400 uppercase tracking-widest flex items-center gap-1 select-none">
            <span class="size-1.5 bg-blue-500 rounded-full"></span>
            分享给同事
          </label>

          <!-- 常常分享的联系人 快速点击面板 -->
          <div class="flex flex-col gap-2">
            <span class="text-[9px] font-black text-stone-400 uppercase tracking-wider select-none">
              常常分享的联系人 (点击快速加入/撤回)
            </span>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="person in frequentColleagues"
                :key="person.value"
                type="button"
                @click="toggleEventColleague(person.value)"
                :class="[
                  'flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-black transition-all cursor-pointer select-none active:scale-95',
                  isEventColleagueSelected(person.value)
                    ? 'bg-blue-50/80 border-blue-200 text-blue-700 shadow-3xs ring-1 ring-blue-100'
                    : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50/50 hover:border-stone-300'
                ]"
              >
                <div class="relative shrink-0">
                  <img :src="person.avatar" class="size-5 rounded-full ring-1 ring-stone-100" />
                  <span 
                    v-if="isEventColleagueSelected(person.value)"
                    class="absolute -bottom-0.5 -right-0.5 size-2.5 bg-blue-600 border border-white rounded-full flex items-center justify-center text-[6px] text-white font-extrabold scale-90"
                  >
                    ✓
                  </span>
                </div>
                <span class="text-[11px] font-bold">{{ person.label }}</span>
              </button>
            </div>
          </div>

          <el-select
            v-model="eventShareWith"
            multiple
            filterable
            :popper-append-to-body="false"
            placeholder="搜索或挑选需要共享的团队同事..."
            class="w-full custom-polished-select"
          >
            <el-option-group
              v-for="group in orgTree"
              :key="group.label"
              :label="group.label"
            >
              <!-- 部门一键全选魔术选项 -->
              <el-option
                :value="'SELECT_ALL_' + group.label"
                :label="'【全选/清空】' + group.label"
              >
                <div class="flex flex-row items-center justify-between w-full h-full pr-1 text-blue-600 font-extrabold bg-[#f4f7ff] rounded px-1.5 py-0.5">
                  <div class="flex items-center gap-1.5">
                    <span class="size-2 rounded-full" :class="isEventGroupAllSelected(group) ? 'bg-emerald-500' : 'bg-blue-500'"></span>
                    <span class="text-xs">一键全选/反选本部门</span>
                  </div>
                  <span class="text-[9px] font-black text-blue-500/90 uppercase tracking-widest block bg-blue-50/50 px-1.5 py-0.5 rounded border border-blue-100">
                    已选 {{ group.options.filter(opt => eventShareWith.includes(opt.value)).length }}/{{ group.options.length }}
                  </span>
                </div>
              </el-option>

              <el-option
                v-for="item in group.options"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
                <div class="flex flex-row items-center justify-between w-full h-full pr-1">
                  <div class="flex items-center gap-2">
                    <img :src="item.avatar" class="size-5.5 rounded-full ring-1 ring-stone-200" />
                    <span class="text-xs font-bold text-stone-700">{{ item.label }}</span>
                  </div>
                  <span class="text-[8px] font-black text-stone-400 uppercase tracking-widest block">
                    {{ group.label.substring(0,2) }}
                  </span>
                </div>
              </el-option>
            </el-option-group>
          </el-select>
        </div>
      </div>

      <span slot="footer" class="dialog-footer flex items-center justify-end border-t border-stone-100 pt-5 select-none gap-2">
        <button 
          type="button"
          @click="showQuickCreateEvent = false" 
          class="px-5 py-2 hover:bg-stone-100 rounded-xl text-stone-550 text-xs font-extrabold tracking-wide transition-colors cursor-pointer"
        >
          取消
        </button>
        <button 
          type="button"
          @click="submitQuickEvent" 
          class="px-5.5 py-2 rounded-xl text-[11.5px] font-black text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/10 active:scale-95 transition-all cursor-pointer flex items-center gap-1"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-send-horizontal"><line x1="22" x2="11" y1="2" y2="13"/><polyline points="22 2 15 22 11 13 2 9 22 2"/></svg>
          发布
        </button>
      </span>
    </el-dialog>


    <!-- ==================== ANNOUNCEMENT DETAIL DIALOG overlay ==================== -->
    <el-dialog
      v-if="activeAnnouncement"
      :title="activeAnnouncement.category + '公告详情'"
      :visible.sync="showAnnouncementDetail"
      width="580px"
      top="5vh"
      custom-class="rounded-[2rem]"
      append-to-body
      @close="activeAnnouncement = null"
    >
      <div class="text-left font-sans space-y-4 max-h-[calc(100vh-250px)] overflow-y-auto pr-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <h3 class="text-base font-black text-stone-850 leading-snug">{{ activeAnnouncement.title }}</h3>
        <p class="text-[10px] text-stone-400 font-bold">
          发布时间：{{ activeAnnouncement.time }} &bull; 发布人：{{ activeAnnouncement.publisher }}
        </p>

        <video
          v-if="activeAnnouncement.videoUrl || (activeAnnouncement.image && activeAnnouncement.image.endsWith('.mp4'))"
          :src="activeAnnouncement.videoUrl || activeAnnouncement.image"
          controls
          class="w-full h-auto max-h-64 object-contain rounded-2xl border border-stone-100 bg-black"
        ></video>
        <img
          v-else-if="activeAnnouncement.image"
          :src="activeAnnouncement.image"
          referrerPolicy="no-referrer"
          class="w-full h-44 object-cover rounded-2xl border border-stone-100"
        />

        <div class="border-t border-stone-200/50 pt-3 text-xs leading-relaxed text-stone-650 whitespace-pre-line font-medium">
          {{ activeAnnouncement.content }}
        </div>

        <!-- Download attachments widget -->
        <div v-if="activeAnnouncement.attachments && activeAnnouncement.attachments.length > 0" class="border-t border-stone-100 pt-3">
          <div class="text-[10px] text-stone-400 font-bold mb-2 flex items-center gap-1 select-none">
            <i class="el-icon-paperclip"></i>
            附件 ({{ activeAnnouncement.attachments.length }}个)
          </div>

          <div class="space-y-2 max-h-[160px] overflow-y-auto pr-0.5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            <div
              v-for="(att, idx) in activeAnnouncement.attachments"
              :key="idx"
              class="flex items-center justify-between p-2.5 bg-stone-50/50 rounded-xl border border-stone-200/50 hover:bg-blue-50/5 transition-colors"
            >
              <div class="flex items-center gap-2 min-w-0 pr-2">
                <i class="el-icon-document text-blue-600 text-lg"></i>
                <div class="min-w-0">
                  <p class="text-[11px] text-stone-700 font-bold truncate" :title="att.name">{{ att.name }}</p>
                  <p class="text-[9px] text-stone-400 font-semibold">{{ att.size }}</p>
                </div>
              </div>
              
              <button
                @click="handleDownloadFile(att.name)"
                :disabled="downloadingFile !== null"
                class="flex items-center gap-1 text-[10px] font-black px-3 py-1.5 rounded-lg border bg-white text-stone-650 border-[#eee] hover:border-blue-200 hover:text-blue-500 cursor-pointer"
                :class="[downloadingFile === att.name ? 'opacity-50' : '']"
              >
                <i class="el-icon-download" v-if="downloadingFile !== att.name"></i>
                <i class="el-icon-loading" v-else></i>
                <span>{{ downloadingFile === att.name ? '下载中' : '下载' }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <span slot="footer" class="dialog-footer">
        <el-button size="small" type="primary" @click="signOffAnnouncement">我知道了</el-button>
      </span>
    </el-dialog>


    <!-- ==================== APP LAUNCHER MARKETPLACE DIALOG ==================== -->
    <el-dialog
      v-if="showAppMarketplace"
      title="大陆通中台应用集成中心"
      :visible.sync="showAppMarketplace"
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
              v-model="searchQueryApps"
              placeholder="检索中台子应用名称/职责..."
              class="w-full pl-9 pr-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs outline-none focus:bg-white focus:ring-1 focus:ring-blue-105"
            />
          </div>
        </div>

        <!-- Groups display -->
        <div class="space-y-6 max-h-[420px] overflow-y-auto pr-1">
          <div
            v-for="grp in ['协同办公', '人事管理', '生产管理', '财务管理']"
            :key="grp"
            v-if="grp && getGroupMarketplaceApps(grp).length > 0"
            class="space-y-3"
          >
            <h5 class="text-[11px] font-extrabold text-stone-800 tracking-wide flex items-center gap-1.5 select-none bg-stone-50 py-1 px-2.5 rounded-lg">
              <span class="size-2 bg-blue-500 rounded-sm"></span>
              {{ grp }}
            </h5>

            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              <div
                v-for="app in getGroupMarketplaceApps(grp)"
                :key="app.id"
                @click="launchApplicationFromMarket(app)"
                class="relative border border-stone-200 hover:border-blue-300 bg-stone-50/40 hover:bg-white p-3.5 rounded-2xl flex flex-col items-start text-left cursor-pointer shadow-3xs group transition-all duration-300"
              >
                <!-- Star Toggle icon overlay -->
                <button
                  @click.stop="$emit('toggle-star-app', app.id)"
                  class="absolute top-3 right-3 size-6 flex items-center justify-center text-stone-300 hover:text-amber-500 hover:scale-110 transition-all cursor-pointer select-none"
                >
                  <i class="el-icon-star-on text-base" :class="app.starred ? 'text-amber-500' : 'text-stone-300'"></i>
                </button>

                <div class="flex items-center gap-2.5 min-w-0 w-full pr-6">
                  <div class="size-9 rounded-xl flex items-center justify-center transition-colors shrink-0" :class="getAppColorClass(app.name)">
                    <div v-html="getAppIconSpec(app.name)" class="size-4"></div>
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

      <span slot="footer" class="dialog-footer">
        <el-button size="small" type="primary" @click="showAppMarketplace = false">关闭集成面板</el-button>
      </span>
    </el-dialog>


    <!-- ==================== EVENT DETAIL & EDIT DIALOG ==================== -->
    <el-dialog
      v-if="activeEventDetail"
      :visible.sync="showEventDetailDialog"
      width="560px"
      custom-class="rounded-[2rem] font-sans border border-stone-200/60 shadow-2xl"
      append-to-body
      @close="isEditingEvent = false"
    >
      <div slot="title" class="flex items-center gap-3 select-none pb-1">
        <div class="bg-blue-600 text-white rounded-2xl p-2.5 flex items-center justify-center shadow-lg shadow-blue-500/10">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>
        </div>
        <div>
          <div class="flex items-center gap-2">
            <span class="text-base font-black text-stone-900 tracking-tight">{{ isEditingEvent ? '重新编辑我的日程' : '协同日程详情' }}</span>
          </div>
        </div>
      </div>

      <!-- 详情展示态 -->
      <div v-if="!isEditingEvent" class="space-y-5 text-left font-sans select-none -mt-3">
        <!-- Header status badge Grid -->
        <div class="bg-stone-50/50 border border-stone-200/40 p-4 rounded-2.5xl space-y-3.5">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <div class="flex items-center gap-2 flex-wrap">
              <!-- High -->
              <span v-if="activeEventDetail.priority === 'high'" class="flex items-center gap-1.5 bg-rose-50 text-rose-700 border border-rose-200 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold tracking-wide shadow-3xs select-none">
                <span class="size-1.5 rounded-full bg-rose-500 ring-2 ring-rose-200/55" />
                <span>高优先级</span>
              </span>

              <!-- Medium -->
              <span v-else-if="activeEventDetail.priority === 'medium'" class="flex items-center gap-1.5 bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold tracking-wide shadow-3xs select-none">
                <span class="size-1.5 rounded-full bg-amber-500 ring-2 ring-amber-200/55" />
                <span>中优先级</span>
              </span>

              <!-- Low -->
              <span v-else class="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold tracking-wide shadow-3xs select-none">
                <span class="size-1.5 rounded-full bg-emerald-500 ring-2 ring-emerald-200/55" />
                <span>低优先级</span>
              </span>

              <!-- Reminder -->
              <span class="text-[10px] bg-blue-50 text-blue-600 font-extrabold px-2.5 py-0.5 rounded-full border border-blue-100 flex items-center gap-1 shadow-3xs" v-if="activeEventDetail.reminder !== undefined && activeEventDetail.reminder !== '0'">
                <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="text-blue-500 shrink-0"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
                <span>{{ activeEventDetail.reminder === 'at_start' ? '日程开始时提醒' : '提前 ' + (activeEventDetail.reminder === '1440' ? '1天' : activeEventDetail.reminder === '120' ? '2小时' : activeEventDetail.reminder === '60' ? '1小时' : activeEventDetail.reminder + '分钟') + '提醒' }}</span>
              </span>
              <span class="text-[10px] bg-stone-100 text-stone-500 font-extrabold px-2.5 py-0.5 rounded-full border border-stone-200 flex items-center gap-1 shadow-3xs" v-else>
                <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="text-stone-400 shrink-0"><path d="M13.73 21a2 2 0 0 1-3.46 0"/><path d="m18.63 13.17-.63-.63C17.58 11.5 17 10.33 17 9V8a6 6 0 0 0-4.06-5.69"/><path d="M3 3l18 18"/><path d="M4.27 4.27A6 6 0 0 0 6 8v1.13c0 1.33-.58 2.5-1.58 3.54L3.8 13.3A2 2 0 0 0 5.2 17h12.15"/></svg>
                <span>不提醒</span>
              </span>
            </div>

            <div class="flex items-center gap-1.5 text-[10.5px] font-mono text-stone-400 font-bold bg-white border border-stone-200/30 px-2 py-0.5 rounded-lg shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="text-stone-400"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span>{{ activeEventDetail.startTime }} - {{ activeEventDetail.endTime }}</span>
            </div>
          </div>

          <div class="flex items-center justify-between text-xs border-t border-stone-100 pt-3">
            <div class="flex items-center gap-2">
              <div class="size-8 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 border border-blue-100 shrink-0 font-bold">
                {{ (activeEventDetail.creator || '自').charAt(0) }}
              </div>
              <div>
                <p class="text-[10.5px] font-black text-stone-400 uppercase tracking-wider leading-none mb-1">日程发起人</p>
                <p class="text-xs font-black text-stone-700">{{ activeEventDetail.creator || '自主创建' }}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="space-y-2">
          <h4 class="text-base font-black text-stone-850 select-text leading-snug tracking-tight">{{ activeEventDetail.title }}</h4>
          <p class="text-[11.5px] text-stone-550 font-medium select-text leading-relaxed bg-[#fbfbfa] p-4 rounded-2.5xl border border-stone-150/70 whitespace-pre-line shadow-3xs">
            {{ activeEventDetail.description || '暂无详细备忘背景描述。' }}
          </p>
        </div>

        <!-- 共享的团队同事 (支持超多人数的最佳交互形态) -->
        <div class="space-y-2 pt-3 border-t border-stone-100/80">
          <div class="flex items-center justify-between">
            <label class="text-[10.5px] font-black text-stone-400 uppercase tracking-widest flex items-center gap-1.5 select-none">
              <span class="size-1.5 bg-blue-500 rounded-full"></span>
              已共享此日程的团队同事
              <span v-if="activeEventDetail.shareWith && activeEventDetail.shareWith.length > 0" class="text-stone-300 text-[9.5px]">({{ activeEventDetail.shareWith.length }}人)</span>
            </label>
            <!-- 切换收起/展开的链接 -->
            <button
              v-if="activeEventDetail.shareWith && activeEventDetail.shareWith.length > 8"
              type="button"
              @click="isShareExpanded = !isShareExpanded"
              class="text-[11px] text-blue-600 hover:text-blue-800 font-extrabold focus:outline-none transition-colors cursor-pointer select-none flex items-center gap-0.5"
            >
              <span>{{ isShareExpanded ? '收起面板' : '展开全览' }}</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" :class="isShareExpanded ? 'rotate-180 transition-transform' : 'transition-transform'"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
          </div>

          <!-- 情况A: 人数较少，或者人数多但未处于展开状态 -->
          <div v-if="activeEventDetail.shareWith && activeEventDetail.shareWith.length > 0 && !isShareExpanded" class="flex flex-wrap gap-2 pt-0.5">
            <!-- 如果总数 <= 8，直接全部展示 -->
            <template v-if="activeEventDetail.shareWith.length <= 8">
              <div
                v-for="val in activeEventDetail.shareWith"
                :key="val"
                class="flex items-center gap-1.5 pl-1.5 pr-3 py-1 bg-[#fbfbfa] border border-stone-200 rounded-full text-xs font-bold text-stone-750 shadow-3xs hover:border-blue-200 hover:bg-white transition-all cursor-default"
              >
                <img :src="getColleagueByValue(val).avatar" class="size-5 rounded-full ring-1 ring-stone-150 shrink-0" />
                <span class="text-[11px] font-heavy text-stone-700">{{ getColleagueByValue(val).label }}</span>
              </div>
            </template>
            <!-- 如果总数 > 8，只展开前 7 个，剩下第 8 位显示为精致查看更多入口 -->
            <template v-else>
              <div
                v-for="val in activeEventDetail.shareWith.slice(0, 7)"
                :key="val"
                class="flex items-center gap-1.5 pl-1.5 pr-3 py-1 bg-[#fbfbfa] border border-stone-200 rounded-full text-xs font-bold text-stone-750 shadow-3xs hover:border-blue-200 hover:bg-white transition-all cursor-default"
              >
                <img :src="getColleagueByValue(val).avatar" class="size-5 rounded-full ring-1 ring-stone-150 shrink-0" />
                <span class="text-[11px] font-heavy text-stone-700">{{ getColleagueByValue(val).label }}</span>
              </div>
              <!-- 查看更多气泡按钮 -->
              <button
                type="button"
                @click="isShareExpanded = true"
                class="flex items-center gap-1 px-3 py-1 bg-blue-50/50 border border-blue-150 rounded-full text-[11px] font-black text-blue-600 hover:bg-blue-50 hover:border-blue-300 transition-all cursor-pointer shadow-3xs select-none active:scale-95"
              >
                <span>+ {{ activeEventDetail.shareWith.length - 7 }} 人</span>
                <span class="text-[10px]">展开全览</span>
              </button>
            </template>
          </div>

          <!-- 情况B: 展开深度查看状态 (不需要搜索功能) -->
          <div v-else-if="activeEventDetail.shareWith && activeEventDetail.shareWith.length > 0 && isShareExpanded" class="bg-[#fbfbfa] border border-stone-200/75 rounded-2xl p-3.5 space-y-3 shadow-3xs transition-all">
            <!-- 局部滚动的多卡片区域 -->
            <div class="max-h-[148px] overflow-y-auto pr-1 space-y-1.5 custom-scrollbar font-sans">
              <div class="flex flex-wrap gap-2">
                <div
                  v-for="val in activeEventDetail.shareWith"
                  :key="val"
                  class="flex items-center gap-1.5 pl-1.5 pr-3 py-1 bg-white border border-stone-150 rounded-full text-xs font-bold text-stone-750 shadow-3xs hover:border-blue-200 hover:bg-[#fafafa]"
                >
                  <img :src="getColleagueByValue(val).avatar" class="size-5 rounded-full ring-1 ring-stone-100 shrink-0" />
                  <span class="text-[11px] font-heavy text-stone-700">{{ getColleagueByValue(val).label }}</span>
                </div>
              </div>
            </div>

            <!-- 底部折叠收缩提示和统计 -->
            <div class="flex items-center justify-end text-[10px] text-stone-400 font-bold border-t border-stone-100/60 pt-2 select-none">
              <button
                type="button"
                @click="isShareExpanded = false"
                class="text-stone-500 hover:text-blue-600 font-extrabold flex items-center gap-0.5 cursor-pointer"
              >
                收起面板
              </button>
            </div>
          </div>

          <!-- 情况C: 根本没有已共享的同事 -->
          <div v-else class="text-[11px] text-stone-400 bg-stone-50/50 px-3.5 py-2.5 rounded-xl border border-stone-200/40 font-medium select-none text-left">
            此日程仅自己可见（暂无共享的团队同事联络）
          </div>
        </div>

        <!-- 相关的附件关联 (充分展示) -->
        <div class="space-y-2 pt-3 border-t border-stone-100/80">
          <label class="text-[10.5px] font-black text-stone-400 uppercase tracking-widest flex items-center gap-1.5 select-none">
            <span class="size-1.5 bg-blue-500 rounded-full"></span>
            与该日程相关的文件
            <span v-if="activeEventDetail.attachments && activeEventDetail.attachments.length > 0" class="text-stone-300 text-[9.5px]">({{ activeEventDetail.attachments.length }}个)</span>
          </label>
          <div v-if="activeEventDetail.attachments && activeEventDetail.attachments.length > 0" class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-0.5">
            <div
              v-for="(att, idx) in activeEventDetail.attachments"
              :key="att.uid || idx"
              class="flex items-center justify-between p-3 bg-stone-50/50 border border-stone-200/60 rounded-2xl hover:bg-white hover:border-blue-300 hover:shadow-2xs transition-all group shadow-3xs"
            >
              <div class="flex items-center gap-2 min-w-0 pr-1.5 select-none">
                <div class="size-8.5 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 border border-blue-100 shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="lucide lucide-file-text"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>
                </div>
                <div class="min-w-0">
                  <p class="text-[11px] text-stone-750 font-bold truncate max-w-[130px]" :title="att.name">
                    {{ att.name }}
                  </p>
                  <p class="text-[9px] text-stone-400 font-bold font-mono leading-none mt-0.5">
                    {{ att.size ? (att.size / 1024).toFixed(1) + ' KB' : '未知大小' }}
                  </p>
                </div>
              </div>
              <button
                type="button"
                :disabled="downloadingFile !== null"
                @click="downloadAttachment(att)"
                class="size-7.5 rounded-xl bg-white text-stone-550 border border-stone-250/70 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50/50 flex items-center justify-center transition-all cursor-pointer shadow-2xs shrink-0"
              >
                <i class="el-icon-loading text-xs" v-if="downloadingFile === att.name"></i>
                <svg v-else xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="lucide lucide-download text-stone-550 group-hover:text-blue-600"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
              </button>
            </div>
          </div>
          <div v-else class="text-[11px] text-stone-400 bg-stone-50/50 px-3.5 py-2.5 rounded-xl border border-stone-200/40 font-medium select-none text-left">
            此日程暂未关联任何本地文件附件
          </div>
        </div>
      </div>

      <!-- 高度完整、美观的日程重新编辑态 -->
      <div v-else class="space-y-4 text-left font-sans -mt-3 select-none">
        <div class="flex flex-col gap-1.5">
          <label class="text-[10.5px] font-black text-stone-500 uppercase tracking-wider">日程事务标题 *</label>
          <input
            type="text"
            v-model="activeEventDetail.title"
            placeholder="请输入标题 (如: 智慧车间高质检例会...)"
            class="w-full bg-stone-50 border border-stone-200/80 rounded-xl text-xs outline-none focus:bg-white focus:border-blue-300 font-semibold px-3.5 py-2.5 transition-all text-stone-750"
          />
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div class="flex flex-col gap-1.5">
            <label class="text-[10.5px] font-black text-stone-500">时段开始</label>
            <el-time-select
              v-model="activeEventDetail.startTime"
              :picker-options="{
                start: '00:00',
                step: '00:15',
                end: '23:45'
              }"
              placeholder="09:00"
              class="w-full"
            />
          </div>
          <div class="flex flex-col gap-1.5">
            <label class="text-[10.5px] font-black text-stone-500">时段截止</label>
            <el-time-select
              v-model="activeEventDetail.endTime"
              :picker-options="{
                start: '00:00',
                step: '00:15',
                end: '23:45',
                minTime: activeEventDetail.startTime
              }"
              placeholder="10:00"
              class="w-full"
            />
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div class="flex flex-col gap-1.5">
            <label class="text-[10.5px] font-black text-stone-500 uppercase tracking-wider">优先级</label>
            <div class="flex gap-1.5">
              <button
                v-for="priority in ['low', 'medium', 'high']"
                :key="priority"
                type="button"
                @click="activeEventDetail.priority = priority"
                :class="[
                  activeEventDetail.priority === priority
                    ? (priority === 'high' ? 'bg-rose-50 text-rose-700 ring-1 ring-rose-200 border-rose-300 font-extrabold shadow-3xs' : 
                       priority === 'medium' ? 'bg-amber-50 text-amber-700 ring-1 ring-amber-200 border-amber-300 font-extrabold shadow-3xs' : 
                       'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 border-emerald-300 font-extrabold shadow-3xs')
                    : 'bg-white text-stone-500 hover:text-stone-750 hover:bg-stone-50/80 font-bold border-stone-200'
                ]"
                class="px-3 h-10 rounded-xl text-[10px] cursor-pointer border flex-1 flex items-center justify-center gap-1.5 transition-all select-none active:scale-95"
              >
                <span
                  class="size-1.5 rounded-full shrink-0"
                  :class="[
                    priority === 'high' ? 'bg-rose-500' :
                    priority === 'medium' ? 'bg-amber-500' :
                    'bg-emerald-500'
                  ]"
                />
                <span>{{ priority === 'high' ? '高' : priority === 'medium' ? '中' : '低' }}</span>
              </button>
            </div>
          </div>
          <div class="flex flex-col gap-1.5">
            <label class="text-[10.5px] font-black text-stone-500 uppercase tracking-wider">提前提醒设置</label>
            <el-select
              v-model="activeEventDetail.reminder"
              placeholder="请选择提醒时间"
              class="w-full custom-polished-select"
              :popper-append-to-body="false"
            >
              <el-option label="不提醒" value="0" />
              <el-option label="日程开始时" value="at_start" />
              <el-option label="提前 5 分钟" value="5" />
              <el-option label="提前 15 分钟" value="15" />
              <el-option label="提前 30 分钟" value="30" />
              <el-option label="提前 1 小时" value="60" />
              <el-option label="提前 2 小时" value="120" />
              <el-option label="提前 1 天" value="1440" />
            </el-select>
          </div>
        </div>

        <div class="flex flex-col gap-1.5">
          <label class="text-[10.5px] font-black text-stone-500 uppercase tracking-wider">备忘明细备注</label>
          <textarea
            v-model="activeEventDetail.description"
            rows="3"
            placeholder="填写备忘事项的业务描述..."
            class="w-full bg-stone-50 border border-stone-200/80 rounded-xl text-xs outline-none focus:bg-white focus:border-blue-300 font-semibold px-3.5 py-2.5 transition-all text-stone-700 min-h-[70px]"
          />
        </div>

        <!-- 编辑态的附件上传 -->
        <div class="flex flex-col gap-1.5">
          <label class="text-[10.5px] font-black text-stone-400 uppercase tracking-wider flex items-center gap-1.5 select-none">
            <span class="size-1.5 bg-blue-500 rounded-full"></span>
            协同日历文件附件
          </label>
          
          <el-upload
            class="upload-demo w-full"
            drag
            action="#"
            :auto-upload="false"
            :on-change="handleDetailEventFileChange"
            :show-file-list="false"
            multiple
          >
            <div class="flex flex-col items-center justify-center py-3 group cursor-pointer">
              <div class="size-9 bg-stone-100 group-hover:bg-blue-50 text-stone-550 group-hover:text-blue-600 rounded-full flex items-center justify-center transition-all duration-300 ring-4 ring-transparent group-hover:ring-blue-105/20 mb-1 shadow-3xs">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-paperclip"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
              </div>
              <div class="text-[11px] text-stone-600 font-bold transition-colors group-hover:text-stone-850">
                拖拽至此或<em class="text-blue-600 not-italic font-black hover:text-blue-800 ml-0.5">点击上传新附件</em>
              </div>
            </div>
          </el-upload>

          <!-- Edit-state Attachment List Grid -->
          <transition-group 
            name="drag-list" 
            tag="div" 
            class="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1"
            v-if="activeEventDetail.attachments && activeEventDetail.attachments.length > 0"
          >
            <div
              v-for="(att, idx) in activeEventDetail.attachments"
              :key="att.uid || idx"
              class="flex items-center justify-between p-2.5 bg-stone-50 border border-stone-200 rounded-xl hover:bg-stone-50/50 hover:border-blue-250 transition-all shadow-3xs"
            >
              <div class="flex items-center gap-2 min-w-0 pr-1 select-none">
                <div class="size-7 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>
                </div>
                <div class="min-w-0">
                  <p class="text-[10.5px] text-stone-750 font-bold truncate max-w-[130px]" :title="att.name">
                    {{ att.name }}
                  </p>
                  <p class="text-[8.5px] text-stone-400 font-bold font-mono leading-none mt-0.5">
                    {{ att.size ? (att.size / 1024).toFixed(1) + ' KB' : '未知' }}
                  </p>
                </div>
              </div>
              <button
                type="button"
                @click="removeDetailEventAttachment(idx)"
                class="size-6.5 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center transition-colors cursor-pointer active:scale-90"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash-2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
              </button>
            </div>
          </transition-group>
        </div>

        <!-- 编辑态的共享同事选择 -->
        <div class="flex flex-col gap-2 pt-2 border-t border-stone-100">
          <label class="text-[10px] font-black text-stone-400 uppercase tracking-widest flex items-center gap-1.5 select-none animate-fade-in">
            <span class="size-1.5 bg-blue-500 rounded-full animate-pulse"></span>
            重设共享团队同事（支持20多位甚至上百位同事多选）
          </label>

          <!-- 常常分享的联系人 快速点击面板 -->
          <div class="flex flex-col gap-1.5">
            <span class="text-[9px] font-black text-stone-400 uppercase tracking-wider select-none">
              常用快捷同事名单 (点击快捷选定或退选)
            </span>
            <div class="flex flex-wrap gap-1.5">
              <button
                v-for="person in frequentColleagues"
                :key="person.value"
                type="button"
                @click="toggleDetailEventColleague(person.value)"
                :class="[
                  'flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-bold transition-all cursor-pointer select-none active:scale-95',
                  isDetailEventColleagueSelected(person.value)
                    ? 'bg-blue-50 border-blue-200 text-blue-700 shadow-3xs'
                    : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50/60 hover:border-stone-250'
                ]"
              >
                <div class="relative shrink-0">
                  <img :src="person.avatar" class="size-4.5 rounded-full ring-1 ring-stone-100" />
                  <span 
                    v-if="isDetailEventColleagueSelected(person.value)"
                    class="absolute -bottom-0.5 -right-0.5 size-2 bg-blue-600 border border-white rounded-full flex items-center justify-center text-[5px] text-white font-black scale-90"
                  >
                    ✓
                  </span>
                </div>
                <span class="text-[10px]">{{ person.label }}</span>
              </button>
            </div>
          </div>

          <el-select
            v-model="activeEventDetail.shareWith"
            multiple
            filterable
            :popper-append-to-body="false"
            placeholder="搜索、多选或配置需要共享的团队同事..."
            class="w-full custom-polished-select"
          >
            <el-option-group
              v-for="group in orgTree"
              :key="group.label"
              :label="group.label"
            >
              <!-- 部门一键全选魔术选项 -->
              <el-option
                :value="'SELECT_ALL_' + group.label"
                :label="'【全选/清空】' + group.label"
              >
                <div class="flex flex-row items-center justify-between w-full h-full pr-1 text-blue-600 font-extrabold bg-[#f4f7ff] rounded px-1.5 py-0.5">
                  <div class="flex items-center gap-1.5">
                    <span class="size-2 rounded-full" :class="isDetailEventGroupAllSelected(group) ? 'bg-emerald-500' : 'bg-blue-500'"></span>
                    <span class="text-xs">一键全选/反选本部门</span>
                  </div>
                  <span class="text-[9px] font-black text-blue-500/90 uppercase tracking-widest block bg-blue-50/50 px-1.5 py-0.5 rounded border border-blue-100">
                    已选 {{ group.options.filter(opt => activeEventDetail.shareWith && activeEventDetail.shareWith.includes(opt.value)).length }}/{{ group.options.length }}
                  </span>
                </div>
              </el-option>

              <el-option
                v-for="item in group.options"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
                <div class="flex items-center justify-between w-full h-full pr-1">
                  <div class="flex items-center gap-2">
                    <img :src="item.avatar" class="size-5.5 rounded-full ring-1 ring-stone-150" />
                    <span class="text-xs font-bold text-stone-700">{{ item.label }}</span>
                  </div>
                  <span class="text-[8px] font-black text-stone-400 uppercase tracking-widest block font-mono">
                    {{ group.label.substring(0,3) }}
                  </span>
                </div>
              </el-option>
            </el-option-group>
          </el-select>
        </div>
      </div>

      <span slot="footer" class="dialog-footer font-sans flex items-center justify-end gap-2 border-t border-stone-100 pt-3 mt-4">
        <!-- 详情状态，且为自建日程时，显示“修改本条日程”按钮 -->
        <button
          v-if="canEditEvent && !isEditingEvent"
          type="button"
          @click="isEditingEvent = true"
          class="bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-150 rounded-xl text-xs font-extrabold px-4 py-2 transition-all active:scale-95 shadow-3xs cursor-pointer flex items-center gap-1"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
          修改本条日程
        </button>

        <!-- 修改态下，显示“取消修改”按钮 -->
        <button
          v-if="isEditingEvent"
          type="button"
          @click="isEditingEvent = false"
          class="bg-[#fafafa] hover:bg-stone-100 text-stone-550 border border-stone-250 rounded-xl text-xs font-semibold px-4 py-2 transition-all active:scale-95 cursor-pointer"
        >
          取消修改
        </button>

        <!-- 详情下，显示通用的“确定”关闭 -->
        <button
          v-if="!isEditingEvent"
          type="button"
          @click="showEventDetailDialog = false"
          class="bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold px-5 py-2 transition-all hover:shadow-md hover:shadow-blue-500/10 active:scale-95 cursor-pointer"
        >
          确 定
        </button>

        <!-- 修改态下，显示“保存修改数据”按钮 -->
        <button
          v-if="isEditingEvent"
          type="button"
          @click="updateEventDetails"
          class="bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold px-5 py-2 transition-all hover:shadow-md hover:shadow-blue-500/10 active:scale-95 cursor-pointer flex items-center gap-1 shadow-3xs"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
          保存修改数据
        </button>
      </span>
    </el-dialog>

  </div>
</template>

<script lang="ts">
import Vue, { defineComponent, ref, computed, onMounted, onUnmounted, watch } from 'vue';

export default defineComponent({
  name: 'Workbench',
  props: {
    apps: {
      type: Array,
      required: true,
    },
    announcements: {
      type: Array,
      required: true,
    },
    pendingApprovalsCount: {
      type: Number,
      required: true,
    }
  },
  setup(props, { emit }) {
    const currentHour = ref(new Date().getHours());
    let timerId: any = null;
    
    // Add scroll state for the sticky greeting card
    const isScrolled = ref(false);
    
    let ticking = false;
    const handleScroll = (e: Event) => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const target = e.target as HTMLElement;
          isScrolled.value = target.scrollTop > 20;
          ticking = false;
        });
        ticking = true;
      }
    };

    onMounted(() => {
      timerId = setInterval(() => {
        currentHour.value = new Date().getHours();
      }, 60000);
      
      const scrollContainer = document.querySelector('main.overflow-y-auto');
      if (scrollContainer) {
        scrollContainer.addEventListener('scroll', handleScroll, { passive: true });
        isScrolled.value = scrollContainer.scrollTop > 20;
      }
    });

    onUnmounted(() => {
      if (timerId) clearInterval(timerId);
      
      const scrollContainer = document.querySelector('main.overflow-y-auto');
      if (scrollContainer) {
        scrollContainer.removeEventListener('scroll', handleScroll);
      }
    });

    const getGreetingData = (hour: number) => {
      if (hour >= 5 && hour < 9) {
        return {
          text: '早上好，张建国',
          emoji: '👋',
          quote: '“一日之计在于晨。” 迎着清晨的第一缕微光，愿你今日元气满满，开启卓越高效的一天！☀️'
        };
      } else if (hour >= 9 && hour < 12) {
        return {
          text: '上午好，张建国',
          emoji: '⚡',
          quote: '“天行健，君子以自强不息。” 正值精力充沛的黄金时刻，保持专注与敏锐，攻坚克难。💪'
        };
      } else if (hour >= 12 && hour < 14) {
        return {
          text: '中午好，张建国',
          emoji: '🍱',
          quote: '“饭后消点，茶余听琴。” 忙碌的午前已过，记得按时享用午餐、小憩片刻，静心养神。🍵'
        };
      } else if (hour >= 14 && hour < 18) {
        return {
          text: '下午好，张建国',
          emoji: '🎯',
          quote: '“精诚所至，金石为开。” 沉下心来，一件件推进手中工作，扎实迈向今日的完满收尾。💻'
        };
      } else if (hour >= 18 && hour < 22) {
        return {
          text: '傍晚好，张建国',
          emoji: '✨',
          quote: '“落霞与孤鹜齐飞，秋水共长天一色。” 结束一天的拼搏，辛苦了。愿你盘点满满收获，静享舒适时光。🌙'
        };
      } else {
        return {
          text: '夜深了，张建国',
          emoji: '⭐',
          quote: '“明月松间照，清泉石上流。” 深夜万籁俱寂，是时候放下手头繁杂，安心入眠，养精蓄锐。😴'
        };
      }
    };

    const greeting = computed(() => getGreetingData(currentHour.value));

    // View announcements overlay states
    const viewAllAnnouncements = ref(false);
    const announcementSearch = ref('');
    const announcementCategory = ref<string>('全部');
    const readAnnouncements = ref<string[]>(['ann_2']);
    const activeAnnouncement = ref<any | null>(null);
    const showAnnouncementDetail = ref(false);

    // Filtered announcements list
    const filteredAnnouncements = computed(() => {
      const search = announcementSearch.value.trim().toLowerCase();
      const cat = announcementCategory.value;
      const list = (props.announcements as any[]);

      return list.filter(ann => {
        const matchesSearch = ann.title.toLowerCase().includes(search) || ann.content.toLowerCase().includes(search);
        const matchesCat = cat === '全部' || ann.category === cat;
        return matchesSearch && matchesCat;
      });
    });

    const unreadAnnouncementsCount = computed(() => {
      return (props.announcements as any[]).filter(a => !readAnnouncements.value.includes(a.id)).length;
    });

    const isAnnUnread = (id: string) => {
      return !readAnnouncements.value.includes(id);
    };

    const getAnnTagClass = (category: string) => {
      if (category === '重要') return 'bg-rose-50 text-rose-600 border-rose-100';
      if (category === '学习') return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      if (category === '通知') return 'bg-amber-50 text-amber-600 border-amber-100';
      return 'bg-blue-50 text-blue-700 border-blue-100';
    };

    // Announcement state

    const handleViewAnnouncementDetail = (ann: any) => {
      activeAnnouncement.value = ann;
      showAnnouncementDetail.value = true;
      if (!readAnnouncements.value.includes(ann.id)) {
        readAnnouncements.value.push(ann.id);
      }
    };

    const signOffAnnouncement = () => {
      showAnnouncementDetail.value = false;
      const title = activeAnnouncement.value?.title || '公告';
      (Vue as any).prototype.$message({
        message: `已确认阅读并签收公文公告：${title}`,
        type: 'success'
      });
      activeAnnouncement.value = null;
    };

    const closeAnnouncementView = () => {
      viewAllAnnouncements.value = false;
      announcementSearch.value = '';
      announcementCategory.value = '全部';
    };

    // Calendar & Scheduler state
    const selectedDay = ref(3);
    const isCalendarExpanded = ref(false);
    const showQuickCreateEvent = ref(false);

    // Detail & Edit schedule state
    const activeEventDetail = ref<any | null>(null);
    const showEventDetailDialog = ref(false);
    const isEditingEvent = ref(false);
    const isShareExpanded = ref(false);
    const shareSearchQuery = ref('');

    const canEditEvent = computed(() => {
      if (!activeEventDetail.value) return false;
      const creator = activeEventDetail.value.creator || '';
      return creator.includes('(我)') || creator === '张建国 (我)' || creator === '自主创建' || creator === '自建备忘' || creator === '';
    });

    const openEventDetail = (evt: any) => {
      activeEventDetail.value = {
        ...evt,
        attachments: evt.attachments ? [...evt.attachments] : [],
        shareWith: evt.shareWith ? [...evt.shareWith] : []
      };
      isEditingEvent.value = false;
      isShareExpanded.value = false;
      shareSearchQuery.value = '';
      showEventDetailDialog.value = true;
    };

    const filteredSharedColleagues = computed(() => {
      if (!activeEventDetail.value || !activeEventDetail.value.shareWith) return [];
      const query = shareSearchQuery.value.trim().toLowerCase();
      const list = activeEventDetail.value.shareWith;
      if (!query) return list;
      return list.filter((val: string) => {
        const p = getColleagueByValue(val);
        return p && p.label && p.label.toLowerCase().includes(query);
      });
    });

    const handleDetailEventFileChange = (file: any) => {
      if (file && file.raw && activeEventDetail.value) {
        if (!activeEventDetail.value.attachments) {
          activeEventDetail.value.attachments = [];
        }
        activeEventDetail.value.attachments.push({
          uid: file.uid,
          name: file.name,
          size: file.size,
          raw: file.raw
        });
        (Vue as any).prototype.$message.success(`成功载入附件：${file.name}`);
      }
    };

    const removeDetailEventAttachment = (index: number) => {
      if (activeEventDetail.value && activeEventDetail.value.attachments) {
        activeEventDetail.value.attachments.splice(index, 1);
      }
    };

    const isDetailEventColleagueSelected = (id: string) => {
      if (activeEventDetail.value && activeEventDetail.value.shareWith) {
        return activeEventDetail.value.shareWith.includes(id);
      }
      return false;
    };

    const toggleDetailEventColleague = (id: string) => {
      if (activeEventDetail.value) {
        if (!activeEventDetail.value.shareWith) {
          activeEventDetail.value.shareWith = [];
        }
        const idx = activeEventDetail.value.shareWith.indexOf(id);
        if (idx > -1) {
          activeEventDetail.value.shareWith.splice(idx, 1);
        } else {
          activeEventDetail.value.shareWith.push(id);
        }
      }
    };

    const isDetailEventGroupAllSelected = (group: any) => {
      if (!activeEventDetail.value || !activeEventDetail.value.shareWith) return false;
      return group.options.every((opt: any) => activeEventDetail.value.shareWith.includes(opt.value));
    };

    const toggleDetailEventGroup = (group: any) => {
      if (!activeEventDetail.value) return;
      if (!activeEventDetail.value.shareWith) {
        activeEventDetail.value.shareWith = [];
      }
      const allSelected = isDetailEventGroupAllSelected(group);
      const memberIds = group.options.map((opt: any) => opt.value);
      if (allSelected) {
        activeEventDetail.value.shareWith = activeEventDetail.value.shareWith.filter((id: string) => !memberIds.includes(id));
      } else {
        memberIds.forEach((id: string) => {
          if (!activeEventDetail.value.shareWith.includes(id)) {
            activeEventDetail.value.shareWith.push(id);
          }
        });
      }
    };

    const getColleagueByValue = (val: string) => {
      for (const group of orgTree.value) {
        const found = group.options.find(opt => opt.value === val);
        if (found) return found;
      }
      return { value: val, label: val, avatar: `https://api.dicebear.com/7.x/notionists/svg?seed=${val}&backgroundColor=f5f5f4` };
    };

    const downloadAttachment = (file: any) => {
      downloadingFile.value = file.name;
      setTimeout(() => {
        downloadingFile.value = null;
        (Vue as any).prototype.$message({
          message: `“${file.name}”下载成功！`,
          type: 'success'
        });
      }, 1000);
    };

    const updateEventDetails = () => {
      const dayEvts = calendarEvents.value[selectedDay.value] || [];
      const idx = dayEvts.findIndex(e => e.id === activeEventDetail.value.id);
      if (idx !== -1) {
        dayEvts[idx] = { ...activeEventDetail.value };
        (Vue as any).prototype.$message({
          message: '协同日程数据已成功更新并同步！',
          type: 'success'
        });
        showEventDetailDialog.value = false;
      }
    };

    // Form inputs for event create
    const eventTitle = ref('');
    const eventStartTime = ref('15:30');
    const eventEndTime = ref('16:00');
    const eventPriority = ref<'low' | 'medium' | 'high'>('medium');
    const eventReminder = ref('15');
    const eventDescription = ref('');

    const eventAttachments = ref<any[]>([]);
    const eventShareWith = ref<string[]>([]);

    const orgTree = ref([
      {
        label: '工程研发中心',
        options: [
          { value: 'EMP_001', label: '李大壮', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Liam&backgroundColor=f5f5f4' },
          { value: 'EMP_002', label: '王小红', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Olivia&backgroundColor=f5f5f4' },
          { value: 'EMP_005', label: '技术张总', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Jack&backgroundColor=f5f5f4' }
        ]
      },
      {
        label: '产品运营部',
        options: [
          { value: 'EMP_003', label: '赵铁柱', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Noah&backgroundColor=f5f5f4' },
          { value: 'EMP_004', label: '孙美丽', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Emma&backgroundColor=f5f5f4' }
        ]
      },
      {
        label: '区域驻点与外连部 (多人数检索组)',
        options: [
          { value: 'EMP_006', label: '陈建国', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Oliver&backgroundColor=f5f5f4' },
          { value: 'EMP_007', label: '林少华', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Lucas&backgroundColor=f5f5f4' },
          { value: 'EMP_008', label: '何美丽', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Sophia&backgroundColor=f5f5f4' },
          { value: 'EMP_009', label: '高进 (市场经理)', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Ethan&backgroundColor=f5f5f4' },
          { value: 'EMP_010', label: '邓丽娟', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Isabella&backgroundColor=f5f5f4' },
          { value: 'EMP_011', label: '郭富超', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Mason&backgroundColor=f5f5f4' },
          { value: 'EMP_012', label: '刘德福', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=William&backgroundColor=f5f5f4' },
          { value: 'EMP_013', label: '黎晓明', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Benjamin&backgroundColor=f5f5f4' },
          { value: 'EMP_014', label: '张学友 (品控)', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Henry&backgroundColor=f5f5f4' },
          { value: 'EMP_015', label: '梁静茹 (媒介)', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Charlotte&backgroundColor=f5f5f4' },
          { value: 'EMP_016', label: '王力宏 (售后)', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Alexander&backgroundColor=f5f5f4' },
          { value: 'EMP_017', label: '那娜', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Amelia&backgroundColor=f5f5f4' },
          { value: 'EMP_018', label: '刘晓欢 (技术)', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Daniel&backgroundColor=f5f5f4' },
          { value: 'EMP_019', label: '周杰夫', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Daniel2&backgroundColor=f5f5f4' },
          { value: 'EMP_020', label: '陈小春 (法务)', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Daniel3&backgroundColor=f5f5f4' },
          { value: 'EMP_021', label: '任非 (总裁办)', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Daniel4&backgroundColor=f5f5f4' },
          { value: 'EMP_022', label: '雷军 (数字化)', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Daniel5&backgroundColor=f5f5f4' }
        ]
      }
    ]);

    const frequentColleagues = ref([
      { value: 'EMP_001', label: '李大壮', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Liam&backgroundColor=f5f5f4' },
      { value: 'EMP_002', label: '王小红', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Olivia&backgroundColor=f5f5f4' },
      { value: 'EMP_004', label: '孙美丽', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Emma&backgroundColor=f5f5f4' }
    ]);

    const handleEventFileChange = (file: any) => {
      if (file && file.raw) {
        eventAttachments.value.push({
          uid: file.uid,
          name: file.name,
          size: file.size,
          raw: file.raw
        });
        (Vue as any).prototype.$message.success(`成功载入附件：${file.name}`);
      }
    };

    const removeEventAttachment = (index: number) => {
      eventAttachments.value.splice(index, 1);
    };

    const isEventColleagueSelected = (id: string) => {
      return eventShareWith.value.includes(id);
    };

    const toggleEventColleague = (id: string) => {
      const idx = eventShareWith.value.indexOf(id);
      if (idx > -1) {
        eventShareWith.value.splice(idx, 1);
      } else {
        eventShareWith.value.push(id);
      }
    };

    const isEventGroupAllSelected = (group: any) => {
      return group.options.every((opt: any) => eventShareWith.value.includes(opt.value));
    };

    const toggleEventGroup = (group: any) => {
      const allSelected = isEventGroupAllSelected(group);
      const memberIds = group.options.map((opt: any) => opt.value);
      if (allSelected) {
        eventShareWith.value = eventShareWith.value.filter((id: string) => !memberIds.includes(id));
      } else {
        memberIds.forEach((id: string) => {
          if (!eventShareWith.value.includes(id)) {
            eventShareWith.value.push(id);
          }
        });
      }
    };

    // 监控选择列表中的“一键全选/清空该部门”逻辑
    watch(eventShareWith, (newVal) => {
      const selectAllTrigger = newVal.find(val => val.startsWith('SELECT_ALL_'));
      if (selectAllTrigger) {
        const groupLabel = selectAllTrigger.replace('SELECT_ALL_', '');
        const group = orgTree.value.find(g => g.label === groupLabel);
        if (group) {
          const allSelected = isEventGroupAllSelected(group);
          const memberIds = group.options.map(opt => opt.value);
          if (allSelected) {
            // 清空该部门已选人
            eventShareWith.value = eventShareWith.value.filter(val => val !== selectAllTrigger && !memberIds.includes(val));
          } else {
            // 全选该部门
            const added = [...eventShareWith.value.filter(val => val !== selectAllTrigger)];
            memberIds.forEach(id => {
              if (!added.includes(id)) {
                added.push(id);
              }
            });
            eventShareWith.value = added;
          }
        } else {
          eventShareWith.value = eventShareWith.value.filter(val => val !== selectAllTrigger);
        }
      }
    }, { deep: true });

    watch(() => activeEventDetail.value?.shareWith, (newVal) => {
      if (!newVal || !activeEventDetail.value) return;
      const selectAllTrigger = newVal.find((val: string) => val.startsWith('SELECT_ALL_'));
      if (selectAllTrigger) {
        const groupLabel = selectAllTrigger.replace('SELECT_ALL_', '');
        const group = orgTree.value.find(g => g.label === groupLabel);
        if (group) {
          const allSelected = isDetailEventGroupAllSelected(group);
          const memberIds = group.options.map(opt => opt.value);
          if (allSelected) {
            // 清空该部门已选人
            activeEventDetail.value.shareWith = newVal.filter((val: string) => val !== selectAllTrigger && !memberIds.includes(val));
          } else {
            // 全选该部门
            const added = [...newVal.filter((val: string) => val !== selectAllTrigger)];
            memberIds.forEach(id => {
              if (!added.includes(id)) {
                added.push(id);
              }
            });
            activeEventDetail.value.shareWith = added;
          }
        } else {
          activeEventDetail.value.shareWith = newVal.filter((val: string) => val !== selectAllTrigger);
        }
      }
    }, { deep: true });

    const isStarredCollapsed = ref(false);

    const localStarredApps = ref<any[]>([]);

    watch(() => props.apps, (newApps) => {
      const list = (newApps as any[]) || [];
      const starred = list.filter(a => a.starred);
      
      const newOrdering: any[] = [];
      localStarredApps.value.forEach(app => {
        const found = starred.find(a => a.id === app.id);
        if (found) newOrdering.push(found);
      });
      starred.forEach(app => {
        if (!newOrdering.find(a => a.id === app.id)) {
          newOrdering.push(app);
        }
      });
      localStarredApps.value = newOrdering;
    }, { immediate: true, deep: true });

    const draggedIndex = ref<number | null>(null);

    const onDragStart = (e: DragEvent, index: number) => {
      draggedIndex.value = index;
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = 'copyMove';
        e.dataTransfer.setData('text/plain', index.toString());
        const app = localStarredApps.value[index];
        if (app) {
          e.dataTransfer.setData('application/json', JSON.stringify({
            type: 'add-sidebar-shortcut',
            app: app
          }));
        }
      }
    };

    const onAppDragStart = (e: DragEvent, app: any) => {
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = 'copy';
        e.dataTransfer.setData('application/json', JSON.stringify({
          type: 'add-sidebar-shortcut',
          app: app
        }));
        e.dataTransfer.setData('text/plain', `APP_SHORTCUT:${app.id}:${app.name}`);
      }
    };

    const onDrop = (e: DragEvent, dropIndex: number) => {
      draggedIndex.value = null;
      if (e.dataTransfer) {
        const dragIndexStr = e.dataTransfer.getData('text/plain');
        if (!dragIndexStr || dragIndexStr.startsWith('APP_SHORTCUT:')) return;
        const dragIndex = parseInt(dragIndexStr, 10);
        if (dragIndex === dropIndex || isNaN(dragIndex)) return;
        
        const apps = [...localStarredApps.value];
        const [draggedItem] = apps.splice(dragIndex, 1);
        apps.splice(dropIndex, 0, draggedItem);
        localStarredApps.value = apps;
      }
    };

    const onDragEnd = () => {
      draggedIndex.value = null;
    };

    const getFavoriteAppColorClass = (name: string) => {
      // 统一优化常用应用图标正常为浅蓝色，鼠标悬停或经过时切换为高亮度主题蓝色
      return 'bg-blue-50/70 border border-blue-100 text-blue-500 shadow-3xs group-hover:bg-[#1D81FF] group-hover:text-white group-hover:border-[#1D81FF] group-hover:shadow-md transition-all duration-300';
    };

    const getAppColorClass = (name: string) => {
      // Sleek, minimal, monochrome style for exquisite professional layout, hovering now turns to premium theme blue instead of heavy black
      return 'bg-stone-50 border border-stone-200/50 text-stone-500 shadow-3xs group-hover:bg-[#1D81FF] group-hover:text-white group-hover:border-[#1D81FF] group-hover:shadow-md transition-all duration-300';
    };

    // Prepopulate calendar with rich sample events
    const calendarEvents = ref<{ [day: number]: any[] }>({
      1: [
        {
          id: '1',
          title: 'Q2采购运营汇报',
          startTime: '09:30',
          endTime: '11:00',
          creator: '李娜',
          userStatus: null,
          priority: 'medium',
          description: '关于二季度整体原材料与辅助零件大额采购支出的执行进度汇报，主要分析回款账期和应备违约金，请各组主管列席。',
          shareWith: ['EMP_001', 'EMP_004'],
          attachments: [
            { uid: 'init_att1', name: 'Q2采购分析与供应商优化大纲.pdf', size: 1240100 },
            { uid: 'init_att2', name: '大额采购预算支出明细.xlsx', size: 450120 }
          ]
        },
      ],
      2: [
        {
          id: '2',
          title: '确认物料备货违约条款确认',
          startTime: '14:00',
          endTime: '15:30',
          creator: '法务部李强',
          userStatus: null,
          priority: 'high',
          description: '由于上期供应商交货超期案，法务部在此发起针对补充质保条款、扣减结算额度的确认会，请相关车间主任和运营主管准时与会。',
          shareWith: ['EMP_005'],
          attachments: [
            { uid: 'init_att3', name: '物料备货质保违约补充条款 draft.docx', size: 382400 }
          ]
        },
      ],
      3: [
        {
          id: '3',
          title: '车间品控QMS系统落地研讨会',
          startTime: '14:30',
          endTime: '16:00',
          creator: '赵强',
          userStatus: 'accepted',
          priority: 'high',
          description: '关于智能车间自动化品控质检网点的数据采集与看板实时同步问题进行的技术研讨与联调上线。地址设在3号会议室。',
          shareWith: ['EMP_001', 'EMP_002', 'EMP_003'],
          attachments: [
            { uid: 'init_att4', name: 'QMS系统看板交互规约-第4版.xlsx', size: 520800 }
          ]
        },
        {
          id: '4',
          title: '孙总召集Q3智慧运营论证会',
          startTime: '16:15',
          endTime: '17:45',
          creator: '孙立新',
          userStatus: null,
          priority: 'high',
          description: '由总经理办公室发起，就三季度数智生产模型和业务流的统合优化开展的全局研讨会。对于后续多端系统及审批线优化有指示。',
          shareWith: [],
          attachments: []
        },
        {
          id: '5',
          title: '日常运营分析汇报及看板更新',
          startTime: '18:00',
          endTime: '19:30',
          creator: '张建国 (我)',
          userStatus: 'accepted',
          priority: 'medium',
          description: '自建。对今日中台大屏的运营效能点、员工任务完成状态、审批状态进行最后盘点与大屏修正同步。',
          shareWith: [
            'EMP_001', 'EMP_002', 'EMP_003', 'EMP_004', 'EMP_005',
            'EMP_006', 'EMP_007', 'EMP_008', 'EMP_009', 'EMP_010',
            'EMP_011', 'EMP_012', 'EMP_013', 'EMP_015', 'EMP_016',
            'EMP_018', 'EMP_019', 'EMP_020', 'EMP_021', 'EMP_022'
          ],
          attachments: []
        }
      ]
    });

    const displayedCalendarDays = computed(() => {
      return isCalendarExpanded.value
        ? Array.from({ length: 30 }, (_, i) => i + 1)
        : [1, 2, 3, 4, 5, 6, 7];
    });

    const activeDayEvents = computed(() => {
      return calendarEvents.value[selectedDay.value] || [];
    });

    const selectCalendarDay = (day: number) => {
      selectedDay.value = day;
    };

    const hasEvents = (day: number) => {
      return (calendarEvents.value[day] || []).length > 0;
    };

    const getDayEventPriorityDot = (day: number) => {
      const evts = calendarEvents.value[day] || [];
      if (evts.length === 0) return '';
      if (evts.some(e => e.priority === 'high')) return 'bg-rose-500';
      if (evts.some(e => e.priority === 'medium')) return 'bg-amber-500';
      return 'bg-emerald-500';
    };

    const openQuickCreate = (day: number) => {
      selectedDay.value = day;
      eventTitle.value = '';
      eventStartTime.value = '15:30';
      eventEndTime.value = '16:00';
      eventPriority.value = 'medium';
      eventReminder.value = '15';
      eventDescription.value = '';
      eventAttachments.value = [];
      eventShareWith.value = [];
      showQuickCreateEvent.value = true;
    };

    const setEventUserStatus = (id: string, status: 'accepted' | 'tentative' | 'declined') => {
      const dayEvts = calendarEvents.value[selectedDay.value] || [];
      const item = dayEvts.find(e => e.id === id);
      if (item) {
        item.userStatus = status;
        let msg = '操作成功';
        let feedbackType: 'success' | 'warning' | 'info' = 'success';
        if (status === 'accepted') {
          msg = '已接受该日程并加入协同计划中';
          feedbackType = 'success';
        } else if (status === 'tentative') {
          msg = '已将该日程标为待定状态';
          feedbackType = 'warning';
        } else if (status === 'declined') {
          msg = '已反馈：有其他安排/谢绝该日程';
          feedbackType = 'info';
        }

        (Vue as any).prototype.$message({
          message: msg,
          type: feedbackType
        });
      }
    };

    const deleteEvent = (day: number, id: string) => {
      if (calendarEvents.value[day]) {
        calendarEvents.value[day] = calendarEvents.value[day].filter(e => e.id !== id);
        (Vue as any).prototype.$message({
          message: '日程备忘已成功取消',
          type: 'info'
        });
      }
    };

    const submitQuickEvent = () => {
      if (!eventTitle.value.trim()) {
        (Vue as any).prototype.$message({
          message: '请输入有效日程事务标题',
          type: 'error'
        });
        return;
      }

      const id = 'new_evt_' + Date.now();
      const newEvt = {
        id,
        title: eventTitle.value.trim(),
        startTime: eventStartTime.value,
        endTime: eventEndTime.value,
        creator: '自建备忘',
        userStatus: 'accepted',
        priority: eventPriority.value,
        reminder: eventReminder.value,
        description: eventDescription.value.trim() || '自提备忘事务安排。',
        attachments: [...eventAttachments.value],
        shareWith: [...eventShareWith.value]
      };

      if (!calendarEvents.value[selectedDay.value]) {
        calendarEvents.value[selectedDay.value] = [];
      }
      calendarEvents.value[selectedDay.value].push(newEvt);
      showQuickCreateEvent.value = false;

      (Vue as any).prototype.$message({
        message: '全新备忘项已写入行程日历底盘',
        type: 'success'
      });
    };

    // Stars catalog toggle & app launch
    const showFavoritesOnly = ref(false);
    const selectedAppCategory = ref('全部');
    const showAppMarketplace = ref(false);
    const searchQueryApps = ref('');

    const categorySliderRef = ref<HTMLElement | null>(null);
    const scrollCategories = (direction: 'left' | 'right') => {
      if (categorySliderRef.value) {
        const container = categorySliderRef.value;
        const scrollAmount = container.clientWidth * 0.85; // Elegant scrolling with a slight overlap
        if (direction === 'left') {
          container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        } else {
          container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
      }
    };

    const displayedApps = computed(() => {
      let list = (props.apps as any[]) || [];
      if (showFavoritesOnly.value) {
        list = list.filter(a => a.starred);
      }
      const cat = selectedAppCategory.value;
      if (cat !== '全部') {
        list = list.filter(a => a.category === cat);
      }
      const q = searchQueryApps.value.trim().toLowerCase();
      if (q) {
        list = list.filter(a => {
          const nameMatch = a.name && a.name.toLowerCase().includes(q);
          const catMatch = a.category && a.category.toLowerCase().includes(q);
          return nameMatch || catMatch;
        });
      }
      return list;
    });

    const getAppIconSpec = (name: string) => {
      const svgBase = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full opacity-85 group-hover:opacity-100 transition-all group-hover:scale-110">`;
      // High-quality, textured, minimalist, rounded icons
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

    const getGroupMarketplaceApps = (groupName: string) => {
      const q = searchQueryApps.value.trim().toLowerCase();
      const list = (props.apps as any[]) || [];
      return list.filter(a => {
        const matchesGrp = a.category === groupName;
        const matchesQuery = a.name.toLowerCase().includes(q);
        return matchesGrp && matchesQuery;
      });
    };

    const launchApplicationFromMarket = (app: any) => {
      showAppMarketplace.value = false;
      launchApplication(app);
    };

    const launchApplication = (app: any) => {
      (Vue as any).prototype.$message({
        message: `正在引导并登录到中台应用: ${app.name}...`,
        type: 'info'
      });
      setTimeout(() => {
        if (app.name === '日志管理' || app.name === '写日志') emit('set-current-tab', 'logs');
        else if (app.name === '知识库') emit('set-current-tab', 'knowledge');
        else if (app.name === '统计汇报') emit('set-current-tab', 'dashboard');
        else if (app.name === '工时管理') emit('set-current-tab', 'schedule');
        else if (app.name === '排班看板') emit('set-current-tab', 'schedule');
        else if (app.name === '花名册') emit('set-current-tab', 'roster');
        else if (app.name === '印章管理') emit('set-current-tab', 'approvals');
      }, 400);
    };

    const downloadingFile = ref<string | null>(null);
    const handleDownloadFile = (fileName: string) => {
      downloadingFile.value = fileName;
      setTimeout(() => {
        downloadingFile.value = null;
        try {
          const element = document.createElement("a");
          const fileContent = `大陆通中台管理系统安全凭证文档\n\n文件名称: ${fileName}\n下载时间: ${new Date().toLocaleString()}\n签名状态: 校验核准 (安全分发)\n\n[保密警告] 本自签名附件受大陆企业数据安全约束协议。`;
          const file = new Blob([fileContent], { type: 'text/plain;charset=utf-8' });
          element.href = URL.createObjectURL(file);
          element.download = fileName;
          document.body.appendChild(element);
          element.click();
          document.body.removeChild(element);
          (Vue as any).prototype.$message({
            message: `“${fileName}”下载成功！`,
            type: 'success'
          });
        } catch (err) {
          console.error("下载失败", err);
        }
      }, 500);
    };

    const appSearchInput = ref<any>(null);
    const focusAppSearch = () => {
      if (appSearchInput.value) {
        appSearchInput.value.focus();
      }
    };

    return {
      appSearchInput,
      focusAppSearch,
      greeting,
      viewAllAnnouncements,
      announcementSearch,
      announcementCategory,
      filteredAnnouncements,
      unreadAnnouncementsCount,
      isAnnUnread,
      getAnnTagClass,
      handleViewAnnouncementDetail,
      signOffAnnouncement,
      closeAnnouncementView,
      selectedDay,
      isCalendarExpanded,
      showQuickCreateEvent,
      activeEventDetail,
      showEventDetailDialog,
      isEditingEvent,
      canEditEvent,
      isShareExpanded,
      shareSearchQuery,
      filteredSharedColleagues,
      openEventDetail,
      updateEventDetails,
      handleDetailEventFileChange,
      removeDetailEventAttachment,
      isDetailEventColleagueSelected,
      toggleDetailEventColleague,
      isDetailEventGroupAllSelected,
      toggleDetailEventGroup,
      getColleagueByValue,
      downloadAttachment,
      eventTitle,
      eventStartTime,
      eventEndTime,
      eventPriority,
      eventReminder,
      eventDescription,
      eventAttachments,
      eventShareWith,
      orgTree,
      frequentColleagues,
      handleEventFileChange,
      removeEventAttachment,
      isEventColleagueSelected,
      toggleEventColleague,
      isEventGroupAllSelected,
      toggleEventGroup,
      displayedCalendarDays,
      activeDayEvents,
      selectCalendarDay,
      hasEvents,
      getDayEventPriorityDot,
      openQuickCreate,
      setEventUserStatus,
      deleteEvent,
      submitQuickEvent,
      showFavoritesOnly,
      selectedAppCategory,
      showAppMarketplace,
      searchQueryApps,
      categorySliderRef,
      scrollCategories,
      displayedApps,
      getAppIconSpec,
      getGroupMarketplaceApps,
      launchApplicationFromMarket,
      launchApplication,
      downloadingFile,
      handleDownloadFile,
      showAnnouncementDetail,
      activeAnnouncement,
      isStarredCollapsed,
      localStarredApps,
      draggedIndex,
      onDragStart,
      onAppDragStart,
      onDrop,
      onDragEnd,
      getAppColorClass,
      getFavoriteAppColorClass,
      isScrolled
    };
  }
});
</script>

<style>
/* Global styles for Element UI Dialog to match Tailwind rounded-[2rem] / rounded-[2.5rem] */
.el-dialog.rounded-\[2rem\],
.el-dialog.rounded-\[2\.5rem\] {
  border-radius: 2rem !important;
  overflow: hidden;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25) !important;
  border: 1px solid rgba(231, 229, 228, 0.5); /* stone-200 */
}

.el-dialog.rounded-\[2\.5rem\] {
  border-radius: 2.5rem !important;
}

/* Elegant close button with circular background & hover rotation */
.el-dialog.rounded-\[2rem\] .el-dialog__headerbtn,
.el-dialog.rounded-\[2\.5rem\] .el-dialog__headerbtn {
  top: 18px;
  right: 18px;
  width: 32px;
  height: 32px;
  background: #f5f5f4; /* stone-100 */
  border-radius: 9999px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex !important;
  align-items: center;
  justify-content: center;
  z-index: 10;
}

.el-dialog.rounded-\[2rem\] .el-dialog__headerbtn:hover,
.el-dialog.rounded-\[2\.5rem\] .el-dialog__headerbtn:hover {
  background: #fb7185; /* rose-400 */
  transform: rotate(90deg);
}

.el-dialog.rounded-\[2rem\] .el-dialog__headerbtn .el-dialog__close,
.el-dialog.rounded-\[2\.5rem\] .el-dialog__headerbtn .el-dialog__close {
  color: #78716c; /* stone-500 */
  font-weight: 800;
  transition: color 0.3s;
}

.el-dialog.rounded-\[2rem\] .el-dialog__headerbtn:hover .el-dialog__close,
.el-dialog.rounded-\[2\.5rem\] .el-dialog__headerbtn:hover .el-dialog__close {
  color: #ffffff;
}

/* Adjust dialog header padding */
.el-dialog.rounded-\[2rem\] .el-dialog__header,
.el-dialog.rounded-\[2\.5rem\] .el-dialog__header {
  padding: 24px 32px 16px;
}

.el-dialog.rounded-\[2rem\] .el-dialog__body,
.el-dialog.rounded-\[2\.5rem\] .el-dialog__body {
  padding: 16px 32px 32px;
}

/* Starred Apps smooth drag & drop transition group styles */
.drag-list-move {
  transition: transform 0.4s cubic-bezier(0.2, 1, 0.2, 1);
}
.drag-list-enter-active,
.drag-list-leave-active {
  transition: all 0.4s cubic-bezier(0.2, 1, 0.2, 1);
}
.drag-list-enter,
.drag-list-leave-to {
  opacity: 0;
  transform: scale(0.9);
}
/* Position absolute required for elements leaving list to avoid snapping layout disruption */
.drag-list-leave-active {
  position: absolute;
}

/* Custom styling for dialog el-upload */
.el-dialog.rounded-\[2rem\] .el-upload-dragger {
  width: 100%;
  height: 96px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  background-color: #fafaf9;
  border: 1.2px dashed #e2e0df;
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}
.el-dialog.rounded-\[2rem\] .el-upload-dragger:hover {
  border-color: #1D81FF;
  background-color: #f5f9ff;
  border-style: solid;
}

.el-dialog.rounded-\[2rem\] .el-date-editor.el-input {
  width: 100% !important;
}

.el-dialog.rounded-\[2rem\] .el-date-editor.el-input .el-input__inner {
  background-color: #fafaf9;
  border-radius: 12px;
  border-color: #e2e0df;
  font-size: 0.75rem;
  padding: 10px 14px 10px 32px;
  font-weight: 500;
  transition: all 0.2s;
  height: 38px !important;
  line-height: normal !important;
}

.el-dialog.rounded-\[2rem\] .el-date-editor.el-input .el-input__inner:focus {
  border-color: #1D81FF;
  background-color: #ffffff;
}

.el-dialog.rounded-\[2rem\] .el-date-editor.el-input .el-input__prefix {
  left: 8px;
  color: #78716c;
}

.el-dialog.rounded-\[2rem\] .el-date-editor.el-input .el-input__suffix {
  right: 8px;
}

.el-dialog.rounded-\[2rem\] .el-select .el-input__inner {
  background-color: #fafaf9;
  border-radius: 14px;
  border-color: #e2e0df;
  font-size: 0.75rem;
  padding: 10px 14px;
  font-weight: 500;
  transition: all 0.2s;
}
.el-dialog.rounded-\[2rem\] .el-select .el-input.is-focus .el-input__inner {
  border-color: #1D81FF;
  background-color: #ffffff;
}

.el-dialog.rounded-\[2rem\] .el-select .el-tag {
  border-radius: 8px;
  background-color: #eff6ff; /* soft selection blue */
  border: 1px solid #dbeafe;
  color: #1D81FF;
  font-weight: 700;
  padding: 0 8px;
  height: 24px;
  line-height: 22px;
}
.el-dialog.rounded-\[2rem\] .el-select .el-tag .el-tag__close.el-icon-close {
  background-color: #1D81FF;
  color: #ffffff;
}
.el-dialog.rounded-\[2rem\] .el-select .el-tag .el-tag__close.el-icon-close:hover {
  background-color: #006ce6;
}

/* Custom Dropdown list */
.el-dialog.rounded-\[2rem\] .el-select-dropdown {
  border: 1px solid rgba(229, 231, 235, 0.8) !important;
  border-radius: 16px !important;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05) !important;
  overflow: hidden !important;
  background-color: #ffffff !important;
  margin-top: 4px !important;
}

.el-dialog.rounded-\[2rem\] .el-select-dropdown__wrap {
  max-height: 240px !important;
}

.el-dialog.rounded-\[2rem\] .el-select-dropdown__list {
  padding: 6px !important;
}

.el-dialog.rounded-\[2rem\] .el-select-group__title {
  font-size: 9px !important;
  font-weight: 950 !important;
  color: #78716c !important;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  padding: 10px 12px 6px !important;
}

.el-dialog.rounded-\[2rem\] .el-select-dropdown__item {
  font-size: 0.75rem !important;
  border-radius: 10px !important;
  margin: 2px 0;
  padding: 0 12px !important;
  height: 38px !important;
  line-height: 38px !important;
  color: #44403c !important;
  transition: all 0.15s ease;
}

.el-dialog.rounded-\[2rem\] .el-select-dropdown__item.hover,
.el-dialog.rounded-\[2rem\] .el-select-dropdown__item:hover {
  background-color: #f5f9ff !important;
  color: #1D81FF !important;
}

.el-dialog.rounded-\[2rem\] .el-select-dropdown__item.selected {
  background-color: #eff6ff !important;
  color: #1D81FF !important;
  font-weight: 700;
}
</style>
