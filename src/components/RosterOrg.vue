<template>
  <div class="space-y-6 select-none">
    <!-- UI Split Layout (Roster Navigation vs Main Card Directory) -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      
      <!-- LEFT COLUMN: Left Filtering Options Tab (As seen in screenshot) -->
      <div class="lg:col-span-3 flex flex-col gap-4">
        <div class="bg-white border border-stone-200/80 rounded-3xl p-4 shadow-3xs">
          <!-- Small vertical blue bar with header -->
          <div class="flex items-center gap-2 mb-4">
            <span class="w-1 h-4 bg-blue-600 rounded-full"></span>
            <h3 class="text-sm font-black text-stone-800">花名册</h3>
          </div>

          <!-- Dynamic search input -->
          <div class="relative w-full mb-4">
            <i class="el-icon-search absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 font-bold text-xs"></i>
            <input
              type="text"
              v-model="searchQuery"
              @input="resetPage"
              placeholder="搜索"
              class="w-full pl-9 pr-3 py-1.5 bg-stone-50 hover:bg-stone-100/50 focus:bg-white border border-stone-200 rounded-xl text-xs outline-none focus:ring-1 focus:ring-blue-500 transition-all"
            />
          </div>

          <!-- Sub navigations list exactly resembling screenshot style but visually cleaner and richer -->
          <div class="flex flex-col gap-1.5">
            <!-- 1. My Workgroup -->
            <button
              @click="selectFilterGroup('workgroup')"
              :class="[
                selectedGroupType === 'workgroup'
                  ? 'bg-blue-50/70 border-blue-100 text-blue-600'
                  : 'bg-transparent border-transparent text-stone-600 hover:bg-stone-50 hover:text-stone-850'
              ]"
              class="w-full flex items-center justify-between p-3 rounded-2xl border text-left cursor-pointer transition-all duration-300 font-sans"
            >
              <div class="flex items-center gap-2.5 min-w-0">
                <!-- Round iconic wrap -->
                <div 
                  :class="[
                    selectedGroupType === 'workgroup' ? 'bg-blue-500 text-white shadow-sm' : 'bg-blue-100 text-blue-500'
                  ]"
                  class="size-8.5 rounded-full flex items-center justify-center shrink-0 transition-all duration-300"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="size-4.5">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <div class="min-w-0">
                  <span class="text-xs font-extrabold block">我的工作组</span>
                  <span class="text-[9px] opacity-75 font-semibold block mt-0.5">跨部室核心协同单元</span>
                </div>
              </div>
              <span class="text-[10px] font-extrabold bg-blue-100/50 px-2 py-0.5 rounded-full shrink-0 text-blue-600">
                {{ workgroupCount }}
              </span>
            </button>

            <!-- 2. Corporation Main -->
            <button
              @click="selectFilterGroup('corp')"
              :class="[
                selectedGroupType === 'corp'
                  ? 'bg-blue-50/70 border-blue-100 text-blue-600'
                  : 'bg-transparent border-transparent text-stone-600 hover:bg-stone-50 hover:text-stone-850'
              ]"
              class="w-full flex items-center justify-between p-3 rounded-2xl border text-left cursor-pointer transition-all duration-300 group/corp btn font-sans"
            >
              <div class="flex items-center gap-2.5 min-w-0">
                <!-- Special brand icon as shown in screenshot but upgraded -->
                <div class="size-8.5 bg-gradient-to-br from-blue-700 to-indigo-850 rounded-xl flex items-center justify-center text-white font-extrabold tracking-tight shrink-0 text-xs shadow-sm shadow-blue-900/10">
                  Db
                </div>
                <div class="min-w-0 flex-1">
                  <span class="text-xs font-extrabold block truncate">济南大陆机电股份...</span>
                  <span class="text-[9px] opacity-75 font-semibold block mt-0.5 truncate">中国数字化解决方案</span>
                </div>
              </div>
              <span class="text-[10px] font-extrabold bg-stone-100 text-stone-500 group-hover/corp:bg-blue-100 group-hover/corp:text-blue-600 px-2 py-0.5 rounded-full shrink-0 transition-all">
                {{ totalCapacity }}
              </span>
            </button>
          </div>
        </div>

        <!-- Quick Tips card -->
        <div class="bg-gradient-to-br from-blue-500/5 to-cyan-500/5 border border-blue-200/40 p-4 rounded-3xl select-none text-left">
          <div class="flex items-center gap-1.5 text-blue-700 font-extrabold text-[11px] uppercase tracking-wider">
            <i class="el-icon-connection text-xs"></i>
            <span>极速找人说明</span>
          </div>
          <p class="text-[10px] text-stone-500 leading-relaxed mt-2 font-medium">
            本名册关联公司行政、研发与工程车间。点击任意同事卡片可调起其<strong class="text-blue-600">“数智互联名片”</strong>，实现即时信息沟通、电子资料复制及一键协同。
          </p>
        </div>
      </div>

      <!-- RIGHT COLUMN: Main Corporate Directory Grid (As seen in screenshot layout) -->
      <div class="lg:col-span-9 bg-white border border-stone-200/80 rounded-3xl p-5 shadow-xs flex flex-col justify-between min-h-[580px]">
        <div>
          <!-- Right Header bar exactly matching screenshot but beautiful -->
          <div class="flex items-center justify-between pb-3.5 border-b border-stone-100 select-none">
            <div class="flex items-center gap-2.5">
              <!-- Back button is shown when inside a specific workgroup inner roster -->
              <button
                v-if="selectedGroupType === 'workgroup' && selectedWorkGroupId"
                @click="leaveWorkgroup"
                class="flex items-center justify-center p-1.5 rounded-lg border border-stone-200 hover:border-blue-500 bg-white text-stone-600 hover:text-blue-600 cursor-pointer shadow-3xs transition-all mr-1"
                title="返回工作组列表"
              >
                <i class="el-icon-back text-xs font-bold"></i>
              </button>

              <span class="w-1.2 h-4.5 bg-blue-600 rounded-full" v-else></span>
              
              <h3 class="text-sm font-extrabold text-stone-850 flex items-center flex-wrap gap-1">
                <span v-if="selectedGroupType === 'workgroup'" class="flex items-center flex-wrap gap-1">
                  <span>我的工作组</span>
                  <span v-if="selectedWorkGroupId" class="text-stone-400 font-bold mx-1">/</span>
                  <span v-if="selectedWorkGroupId" class="text-blue-600 font-black">{{ selectedWorkgroup?.name }}</span>
                </span>
                <span v-else>济南大陆机电股份有限公司</span>

                <span class="text-xs font-bold text-stone-400 ml-1.5" v-if="selectedGroupType === 'workgroup' && !selectedWorkGroupId">
                  | 共 {{ displayTotal }} 个协作组
                </span>
                <span class="text-xs font-bold text-stone-400 ml-1.5" v-else>
                  | 已接入 {{ displayTotal }} 成员
                </span>
              </h3>
            </div>

            <!-- Add / Invite Button with dialog trigger -->
            <button
              @click="showInviteModal = true"
              class="size-6 rounded-full border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white flex items-center justify-center transition-all cursor-pointer shadow-3xs"
              title="邀请/新增企业成员"
            >
              <i class="el-icon-plus text-xs font-bold"></i>
            </button>
          </div>

          <!-- Interactive Filters Tabs (Departments filter) - Only shown in member-list views -->
          <div 
            v-if="selectedGroupType === 'corp' || (selectedGroupType === 'workgroup' && selectedWorkGroupId)"
            class="flex gap-1 py-3 overflow-x-auto scrollbar-hide border-b border-stone-100 select-none"
          >
            <button
              v-for="dept in availableDepartments"
              :key="dept"
              @click="changeDeptFilter(dept)"
              :class="[
                activeDeptTab === dept
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-stone-500 hover:text-stone-850 hover:bg-stone-50'
              ]"
              class="px-3.5 py-1.5 text-[10px] font-extrabold rounded-xl transition-all cursor-pointer whitespace-nowrap"
            >
              {{ dept }}
            </button>
          </div>

          <!-- 1. 我的工作组 (群组/协作组视图列表 模式) -->
          <div 
            v-if="selectedGroupType === 'workgroup' && !selectedWorkGroupId"
            class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4"
          >
            <div
              v-for="wg in filteredWorkgroups"
              :key="wg.id"
              @click="enterWorkgroup(wg.id)"
              class="p-5 bg-white hover:bg-stone-50/60 border border-stone-200/80 hover:border-stone-300 rounded-3xl flex flex-col justify-between gap-4 transition-colors duration-200 cursor-pointer shadow-3xs group text-left relative overflow-hidden"
            >
              <!-- Top header of Group Card -->
              <div>
                <!-- Group Name & Leader -->
                <h4 class="text-xs font-black text-stone-850 group-hover:text-blue-600 transition-colors flex items-center gap-1.5">
                  <span class="bg-stone-100 p-1.5 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="size-3.5 text-stone-550">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </span>
                  {{ wg.name }}
                </h4>

                <!-- Group Description -->
                <p class="text-[10px] text-stone-400 leading-relaxed font-semibold mt-2.5">
                  {{ wg.description }}
                </p>
              </div>

              <!-- Bottom details: leader info + Avatar Stacking -->
              <div class="pt-4 border-t border-stone-100 flex items-center justify-between mt-1">
                <!-- Stacked Overlapping Avatars (Slack style - Ultimate visual innovation) -->
                <div class="flex items-center gap-1.5">
                  <div class="flex -space-x-2 overflow-hidden">
                    <div
                      v-for="mProfile in getGroupMemberProfiles(wg.memberNames)"
                      :key="mProfile.id || mProfile.name"
                      class="inline-block size-6.5 rounded-full ring-2 ring-white overflow-hidden shrink-0"
                      :title="mProfile.name"
                    >
                      <img
                        v-if="mProfile.avatar"
                        :src="mProfile.avatar"
                        :alt="mProfile.name"
                        class="size-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div
                        v-else
                        :class="getAvatarBgClass(mProfile.name)"
                        class="size-full flex items-center justify-center text-white font-extrabold text-[8px] tracking-tighter"
                      >
                        {{ getShortName(mProfile.name) }}
                      </div>
                    </div>
                  </div>
                  <span class="text-[9px] text-stone-400 font-bold ml-1">
                    {{ wg.memberNames.length }}个核心成员
                  </span>
                </div>

                <!-- Explore button -->
                <button
                  @click.stop="enterWorkgroup(wg.id)"
                  class="px-2.5 py-1 rounded-lg text-[10px] bg-stone-100 text-stone-600 hover:bg-blue-600 hover:text-white font-bold transition-colors flex items-center gap-1 cursor-pointer"
                >
                  查看组员
                  <i class="el-icon-arrow-right"></i>
                </button>
              </div>
            </div>

            <!-- Fallback empty check for groups -->
            <div v-if="filteredWorkgroups.length === 0" class="col-span-full text-center py-16">
              <div class="size-12 rounded-full bg-stone-100 flex items-center justify-center mx-auto mb-3">
                <i class="el-icon-warning text-stone-400 text-lg"></i>
              </div>
              <p class="text-xs text-stone-400 font-bold italic">没有检索到匹配条件的工作组单元。</p>
            </div>
          </div>

          <!-- 2. 全员 / 工作组具体人员列表 (同僚人员卡片 模式) -->
          <div 
            v-else
            class="grid grid-cols-1 gap-3.5 mt-4"
          >
            <div
              v-for="profile in paginatedProfiles"
              :key="profile.id"
              @click="viewStaffDetail(profile)"
              class="p-4 bg-white hover:bg-stone-50/50 border border-stone-200/80 hover:border-stone-300 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-200 cursor-pointer shadow-3xs group text-left relative overflow-hidden"
            >
              <!-- Left Side: Avatar & Name & Phone (resizes gracefully) -->
              <div class="flex items-center gap-3.5 min-w-0">
                <div class="relative shrink-0 select-none">
                  <!-- If has avatar then image, else premium text badge with gradient backgrounds -->
                  <img
                    v-if="profile.avatar"
                    :src="profile.avatar"
                    :alt="profile.name"
                    class="size-11 rounded-2xl object-cover border border-stone-200"
                    referrerPolicy="no-referrer"
                  />
                  <!-- Colored Text Avatar with hash dynamic gradient -->
                  <div
                    v-else
                    :class="getAvatarBgClass(profile.name)"
                    class="size-11 rounded-2xl flex items-center justify-center text-white font-extrabold text-sm border shadow-3xs"
                  >
                    {{ getShortName(profile.name) }}
                  </div>

                  <!-- Little status beacon -->
                  <span
                    :class="[
                      profile.status === 'active'
                        ? 'bg-green-500 border-white'
                        : profile.status === 'meeting'
                        ? 'bg-blue-500 border-white'
                        : 'bg-amber-400 border-white'
                    ]"
                    class="absolute -bottom-0.5 -right-0.5 size-2.5 border rounded-full"
                    :title="profile.status === 'active' ? '在线正常在岗' : profile.status === 'leave' ? '暂时离开' : '例会中'"
                  />
                </div>

                <div class="min-w-0 font-sans">
                  <!-- Name & Gender (exactly resembling male/female icons styling) -->
                  <div class="flex items-center gap-2">
                    <h4 class="text-xs font-black text-stone-850 group-hover:text-blue-600 transition-colors">
                      {{ profile.name }}
                    </h4>
                    <!-- Gender badges -->
                    <span 
                      v-if="profile.gender"
                      :class="[
                        profile.gender === 'male' ? 'bg-blue-50/50 text-blue-500' : 'bg-rose-50/50 text-rose-500'
                      ]"
                      class="px-1 py-0.5 text-[8px] rounded font-bold"
                    >
                      {{ profile.gender === 'male' ? '♂' : '♀' }}
                    </span>
                  </div>

                  <!-- Phone number with icon -->
                  <div class="flex items-center gap-1.5 text-stone-400 text-[10px] font-semibold mt-1.5 select-all">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="size-3 text-stone-400">
                      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                      <line x1="12" y1="18" x2="12.01" y2="18" stroke-width="3" />
                    </svg>
                    <span>{{ formatPhoneNumber(profile.phone) }}</span>
                  </div>
                </div>
              </div>

              <!-- Right Side: Complex departments and connections line as in screenshot but cleaner -->
              <div class="flex sm:items-center gap-3 shrink-0 sm:text-right font-sans min-w-0">
                <div class="flex flex-col gap-1 min-w-0 w-full sm:items-end">
                  <!-- Multiple departments path chain (exactly matching screenshot board Office path style) -->
                  <div class="text-[10px] text-stone-500 flex flex-wrap gap-1.5 items-center font-bold sm:justify-end">
                    <span 
                      v-for="(dept, i) in getCombinedDepts(profile)" 
                      :key="i"
                      class="flex items-center text-[10px] text-stone-605 font-bold bg-stone-100 hover:bg-stone-200 px-2 py-0.5 rounded-lg transition-colors"
                    >
                      {{ dept }}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Fallback empty check -->
            <div v-if="paginatedProfiles.length === 0" class="text-center py-16">
              <div class="size-12 rounded-full bg-stone-100 flex items-center justify-center mx-auto mb-3">
                <i class="el-icon-warning text-stone-400 text-lg"></i>
              </div>
              <p class="text-xs text-stone-400 font-bold italic">没有检索到匹配条件的同事人员。</p>
            </div>
          </div>
        </div>

        <!-- pagination exactly similar to screenshot but actually active - Only shown in member-list views -->
        <div 
          v-if="selectedGroupType === 'corp' || (selectedGroupType === 'workgroup' && selectedWorkGroupId)"
          class="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 pt-5 border-t border-stone-100 select-none"
        >
          <span class="text-[10px] text-stone-400 font-bold">
            共 {{ filteredAndGroupedProfiles.length }} 条 · 每页 5 条
          </span>

          <div class="flex items-center gap-1 font-sans">
            <!-- Prev btn -->
            <button
              @click="changePage(currentPage - 1)"
              :disabled="currentPage === 1"
              class="size-7.5 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 text-stone-500 disabled:opacity-40 disabled:hover:bg-white flex items-center justify-center cursor-pointer text-xs transition-all"
            >
              <i class="el-icon-arrow-left"></i>
            </button>

            <!-- Numeric Pages (Maximum of 6 shown dynamically) -->
            <button
              v-for="page in totalPages"
              :key="page"
              @click="changePage(page)"
              :class="[
                currentPage === page
                  ? 'bg-blue-600 border-blue-600 text-white font-extrabold shadow-sm'
                  : 'border-stone-200 hover:border-blue-400 hover:text-blue-500 bg-white text-stone-600 font-semibold'
              ]"
              class="size-7.5 rounded-lg border flex items-center justify-center cursor-pointer text-xs transition-all"
            >
              {{ page }}
            </button>

            <!-- Next btn -->
            <button
              @click="changePage(currentPage + 1)"
              :disabled="currentPage === totalPages || totalPages === 0"
              class="size-7.5 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 text-stone-500 disabled:opacity-40 disabled:hover:bg-white flex items-center justify-center cursor-pointer text-xs transition-all"
            >
              <i class="el-icon-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 1. Detail Member Card Drawer / Modal Popup (Innovative Interactive UX) -->
    <div
      v-if="selectedStaff"
      class="fixed inset-0 bg-stone-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in font-sans"
    >
      <div 
        class="bg-white max-w-sm w-full rounded-3xl p-6 shadow-2xl relative text-center border border-stone-100 overflow-hidden transform transition-all scale-100 duration-300"
      >
        <!-- Absolute Close button -->
        <button
          @click="selectedStaff = null"
          class="absolute top-4 right-4 size-7.5 flex items-center justify-center text-stone-400 hover:text-stone-700 bg-stone-50 hover:bg-stone-100 rounded-full border border-stone-200 cursor-pointer z-10 transition-all"
        >
          <i class="el-icon-close"></i>
        </button>

        <!-- Profile Headshot inside wrapper -->
        <div class="relative mx-auto size-22 mb-3 mt-4 z-10">
          <img
            v-if="selectedStaff.avatar"
            :src="selectedStaff.avatar"
            :alt="selectedStaff.name"
            class="size-22 rounded-3xl object-cover border border-stone-200 shadow-3xs"
            referrerPolicy="no-referrer"
          />
          <div
            v-else
            :class="getAvatarBgClass(selectedStaff.name)"
            class="size-22 rounded-3xl flex items-center justify-center text-white font-extrabold text-2xl border border-stone-100 shadow-3xs"
          >
            {{ getShortName(selectedStaff.name) }}
          </div>
          <!-- Little Status badge overlapping -->
          <span
            :class="[
              selectedStaff.status === 'active'
                ? 'bg-green-500'
                : selectedStaff.status === 'meeting'
                ? 'bg-blue-500'
                : 'bg-amber-400'
            ]"
            class="absolute -bottom-1 -right-1 size-4 border-2 border-white rounded-full shadow-3xs"
          />
        </div>

        <div class="space-y-1">
          <div class="flex items-center justify-center gap-1.5">
            <h3 class="text-base font-black text-stone-850 select-text">{{ selectedStaff.name }}</h3>
            <span 
              v-if="selectedStaff.gender"
              :class="[
                selectedStaff.gender === 'male' ? 'bg-blue-50 text-blue-500' : 'bg-rose-50 text-rose-500'
              ]"
              class="px-1.5 py-0.5 text-[9px] rounded-md font-bold"
            >
              {{ selectedStaff.gender === 'male' ? '♂ 男' : '♀ 女' }}
            </span>
          </div>
          <p class="text-xs text-stone-400 font-extrabold">{{ selectedStaff.title }}</p>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-1.5 mt-2.5">
          <span 
            v-for="(dept, idx) in getCombinedDepts(selectedStaff)" 
            :key="idx"
            class="text-[9px] bg-stone-100 text-stone-600 font-extrabold px-2.5 py-1 rounded-md"
          >
            {{ dept }}
          </span>
        </div>

        <!-- Action grid details (Upgraded communication tool panel) -->
        <div class="border-t border-stone-150/80 my-4 pt-4 space-y-2 text-left text-xs font-bold font-sans">
          <div class="flex justify-between items-center bg-stone-50/50 p-2 rounded-xl border border-stone-100">
            <span class="text-stone-400">手机专线:</span>
            <div class="flex items-center gap-1.5">
              <span class="text-stone-800 select-all font-mono">{{ formatPhoneNumber(selectedStaff.phone) }}</span>
              <button 
                @click="copyContent(selectedStaff.phone, '手机号')"
                class="size-5.5 rounded bg-white hover:bg-stone-50 text-stone-400 hover:text-blue-600 border border-stone-200 shadow-3xs flex items-center justify-center cursor-pointer transition-all"
                title="复制手机号"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="size-2.5">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
              </button>
            </div>
          </div>
          
          <div class="flex justify-between items-center bg-stone-50/50 p-2 rounded-xl border border-stone-100">
            <span class="text-stone-400">电子邮箱:</span>
            <div class="flex items-center gap-1.5">
              <span class="text-stone-705 select-all font-mono">{{ selectedStaff.email }}</span>
              <button 
                @click="copyContent(selectedStaff.email, '邮箱')"
                class="size-5.5 rounded bg-white hover:bg-stone-50 text-stone-400 hover:text-blue-600 border border-stone-200 shadow-3xs flex items-center justify-center cursor-pointer transition-all"
                title="复制邮箱地址"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="size-2.5">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
              </button>
            </div>
          </div>

          <div class="flex justify-between p-2">
            <span class="text-stone-400">目前出勤:</span>
            <span class="text-stone-600 select-none flex items-center gap-1">
              {{ selectedStaff.status === 'active' ? '💻 在岗健康' : selectedStaff.status === 'meeting' ? '🎙️ 会议协商中' : '🛫 差旅/外勤' }}
            </span>
          </div>

          <!-- Send instant mock message to staff directly inside current view (UX Innovation popup) -->
          <div class="border-t border-stone-200 pt-3.5 mt-2">
            <label class="text-[10px] text-stone-400 uppercase tracking-widest block mb-1.5">快捷发送业务协同请求</label>
            <div class="flex gap-2">
              <input
                type="text"
                v-model="quickMessageContent"
                placeholder="键入沟通意向或协同要点..."
                class="flex-1 px-3 py-1.5 bg-stone-50 border border-stone-200 rounded-xl text-xs outline-none focus:bg-white focus:ring-1 focus:ring-blue-500 font-sans font-medium"
                @keyup.enter="sendQuickMessage"
              />
              <button
                @click="sendQuickMessage"
                class="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs cursor-pointer select-none transition-colors shrink-0 font-extrabold"
              >
                发送
              </button>
            </div>
          </div>
        </div>

        <div class="mt-4 pt-2 border-t border-stone-100">
          <button
            @click="selectedStaff = null"
            class="w-full py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-extrabold text-[10px] rounded-lg cursor-pointer transition-all"
          >
            返回名册列表
          </button>
        </div>
      </div>
    </div>

    <!-- 2. Rich Dialog to Add / Invite Corporate Member (Interactive Form persistent simulating) -->
    <div
      v-if="showInviteModal"
      class="fixed inset-0 bg-stone-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in font-sans"
    >
      <div class="bg-white max-w-md w-full rounded-3xl p-6 shadow-2xl relative border border-stone-100">
        <!-- Close btn -->
        <button
          @click="showInviteModal = false"
          class="absolute top-4 right-4 size-7.5 flex items-center justify-center text-stone-400 hover:text-stone-700 bg-stone-50 hover:bg-stone-100 rounded-full border border-stone-150 cursor-pointer"
        >
          <i class="el-icon-close"></i>
        </button>

        <div class="mb-4">
          <h3 class="text-sm font-black text-stone-850 flex items-center gap-1.5">
            <i class="el-icon-circle-plus text-blue-600"></i>
            引入并新增集团全员同僚
          </h3>
          <p class="text-[10px] text-stone-400 font-medium mt-0.5">
            添加后，该员工将持久并入企业总账本及数字化决策工作组名单。
          </p>
        </div>

        <form @submit.prevent="submitAddMember" class="space-y-3.5 text-left text-xs font-bold">
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="text-stone-500 block mb-1">同僚姓名*</label>
              <input
                type="text"
                v-model="newMember.name"
                required
                placeholder="如: 王建功"
                class="w-full px-3 py-2 border border-stone-200 bg-stone-50 outline-none focus:bg-white focus:ring-1 focus:ring-blue-500 rounded-xl"
              />
            </div>

            <div>
              <label class="text-stone-500 block mb-1">员工性别*</label>
              <select
                v-model="newMember.gender"
                class="w-full px-3 py-2 border border-stone-200 bg-stone-50 outline-none focus:bg-white focus:ring-1 focus:ring-blue-500 rounded-xl cursor-pointer"
              >
                <option value="male">♂ 先生 (Male)</option>
                <option value="female">♀ 女士 (Female)</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="text-stone-500 block mb-1">主部室部门*</label>
              <select
                v-model="newMember.department"
                class="w-full px-3 py-2 border border-stone-200 bg-stone-50 outline-none focus:bg-white focus:ring-1 focus:ring-blue-500 rounded-xl cursor-pointer"
              >
                <option v-for="d in departmentsList" :key="d" :value="d">{{ d === '全部' ? '总经理室' : d }}</option>
              </select>
            </div>

            <div>
              <label class="text-stone-500 block mb-1">职务与职称*</label>
              <input
                type="text"
                v-model="newMember.title"
                required
                placeholder="如: 行政主管"
                class="w-full px-3 py-2 border border-stone-200 bg-stone-50 outline-none focus:bg-white focus:ring-1 focus:ring-blue-500 rounded-xl"
              />
            </div>
          </div>

          <div>
            <label class="text-stone-500 block mb-1">手机专线 (11 位数字)*</label>
            <input
              type="tel"
              v-model="newMember.phone"
              required
              maxlength="11"
              placeholder="如: 18653110000"
              class="w-full px-3 py-2 border border-stone-200 bg-stone-50 outline-none focus:bg-white focus:ring-1 focus:ring-blue-500 rounded-xl font-mono"
            />
          </div>

          <div>
            <label class="text-stone-500 block mb-1">工作邮箱*</label>
            <input
              type="email"
              v-model="newMember.email"
              required
              placeholder="如: jiangong.wang@mainland.com"
              class="w-full px-3 py-2 border border-stone-200 bg-stone-50 outline-none focus:bg-white focus:ring-1 focus:ring-blue-500 rounded-xl font-mono"
            />
          </div>

          <div>
            <label class="text-stone-500 block mb-1">多级兼职部室 (英文逗号隔照分隔，选填)</label>
            <input
              type="text"
              v-model="newMember.secondDeptString"
              placeholder="如: 党支部, 绩效委员会, 山东德风科技"
              class="w-full px-3 py-2 border border-stone-200 bg-stone-50 outline-none focus:bg-white focus:ring-1 focus:ring-blue-500 rounded-xl"
            />
          </div>

          <div class="flex items-center gap-2 pt-3">
            <button
              type="button"
              @click="showInviteModal = false"
              class="flex-1 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-extrabold rounded-xl cursor-pointer text-center"
            >
              取消
            </button>
            <button
              type="submit"
              class="flex-1 py-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl cursor-pointer text-center"
            >
              录入花名册总账
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, computed } from 'vue';

export default defineComponent({
  name: 'RosterOrg',
  props: {
    profiles: {
      type: Array,
      required: true,
    }
  },
  setup(props, { emit }) {
    // Left controls
    const searchQuery = ref('');
    const selectedGroupType = ref<'corp' | 'workgroup'>('corp'); // 'corp' (Main Corp), 'workgroup' (Core Team)
    const activeDeptTab = ref('全部');

    // UI interactive controls
    const showInviteModal = ref(false);
    const selectedStaff = ref<any | null>(null);
    const quickMessageContent = ref('');
    const currentPage = ref(1);

    // Group related variables
    const selectedWorkGroupId = ref<string | null>(null);
    const mockWorkgroups = ref([
      {
        id: 'wg_1',
        name: '党群与战略决策工作组',
        description: '负责党支部核心建设、集团董事会决策联络及高端孵化战略制定。',
        leader: '史俊花',
        memberNames: ['史俊花', '荆书典', '刘海英', '孙立新', '张洪霞'],
        tag: '多部室协同',
        activity: '极高'
      },
      {
        id: 'wg_2',
        name: '智慧运营与管控一体化事业组',
        description: '负责管控一体化、智能水质净化检测及数字化工程服务落地。',
        leader: '王书奎',
        memberNames: ['王书奎', '王小朋', '方荣', '宋东升', '景波'],
        tag: '跨界研发',
        activity: '活跃'
      },
      {
        id: 'wg_3',
        name: '企划绩效与品控评估委员会',
        description: '负责全集团人力资源分配调优、品质合规检查与财务审计监督。',
        leader: '宋东升',
        memberNames: ['宋东升', '刘洋', '赵强', '王小明', '荆涛'],
        tag: '综合统筹',
        activity: '高频'
      }
    ]);

    const selectedWorkgroup = computed(() => {
      if (!selectedWorkGroupId.value) return null;
      return mockWorkgroups.value.find(wg => wg.id === selectedWorkGroupId.value) || null;
    });

    const filteredWorkgroups = computed(() => {
      const q = searchQuery.value.trim().toLowerCase();
      if (!q) return mockWorkgroups.value;
      return mockWorkgroups.value.filter(wg => 
        wg.name.toLowerCase().includes(q) || 
        wg.description.toLowerCase().includes(q) || 
        wg.leader.toLowerCase().includes(q)
      );
    });

    const getGroupMemberProfiles = (memberNames: string[]) => {
      return memberNames.map(name => {
        const found = (props.profiles as any[]).find(p => p.name === name);
        if (found) {
          return found;
        }
        return {
          id: 'temp_' + name,
          name,
          avatar: ''
        };
      }).slice(0, 4);
    };

    const enterWorkgroup = (wgId: string) => {
      selectedWorkGroupId.value = wgId;
      resetPage();
    };

    const leaveWorkgroup = () => {
      selectedWorkGroupId.value = null;
      resetPage();
    };

    // Form schema for adding member
    const newMember = ref({
      name: '',
      gender: 'male',
      department: '产品部',
      title: '',
      phone: '',
      email: '',
      secondDeptString: ''
    });

    // Available static departments for filtering
    const departmentsList = ['全部', '总经理室', '产品部', '运营部', '财务部', '生产部', '人力资源部'];

    const availableDepartments = computed(() => {
      return departmentsList;
    });

    // Capacity counts
    const totalCapacity = computed(() => {
      return (props.profiles as any[]).length + 128; // Standard resemble capacity 143
    });

    const workgroupCount = computed(() => {
      return mockWorkgroups.value.length;
    });

    const displayTotal = computed(() => {
      if (selectedGroupType.value === 'workgroup') {
        if (selectedWorkGroupId.value) {
          const wg = selectedWorkgroup.value;
          return wg ? wg.memberNames.length : 0;
        }
        return mockWorkgroups.value.length;
      }
      return totalCapacity.value;
    });

    // Filtered list computed
    const filteredAndGroupedProfiles = computed(() => {
      let list = [...(props.profiles as any[])];

      // 1. Filter by Group type
      if (selectedGroupType.value === 'workgroup') {
        const wg = selectedWorkgroup.value;
        if (wg) {
          list = list.filter(p => wg.memberNames.includes(p.name));
        } else {
          return [];
        }
      }

      // 2. Filter by Active Dept Tab
      if (activeDeptTab.value !== '全部') {
        list = list.filter(p => {
          const hasMainDept = p.department === activeDeptTab.value;
          const hasSecondDept = p.departments && p.departments.some((d: string) => d.includes(activeDeptTab.value));
          return hasMainDept || hasSecondDept;
        });
      }

      // 3. Filter by Search Query (Support Name, Dept, Title, and Phone)
      const q = searchQuery.value.trim().toLowerCase();
      if (q) {
        list = list.filter(p => {
          const matchName = p.name.toLowerCase().includes(q);
          const matchTitle = p.title.toLowerCase().includes(q);
          const matchDept = p.department.toLowerCase().includes(q);
          const matchPhone = p.phone.includes(q);
          const matchSecondDepts = p.departments && p.departments.some((d: string) => d.toLowerCase().includes(q));
          
          return matchName || matchTitle || matchDept || matchPhone || matchSecondDepts;
        });
      }

      return list;
    });

    // Paginated profiles computing
    const paginatedProfiles = computed(() => {
      const recordsPerPage = 5;
      const startIndex = (currentPage.value - 1) * recordsPerPage;
      return filteredAndGroupedProfiles.value.slice(startIndex, startIndex + recordsPerPage);
    });

    const totalPages = computed(() => {
      const recordsPerPage = 5;
      return Math.ceil(filteredAndGroupedProfiles.value.length / recordsPerPage);
    });

    // Navigation and filters trigger
    const selectFilterGroup = (type: 'corp' | 'workgroup') => {
      selectedGroupType.value = type;
      selectedWorkGroupId.value = null;
      resetPage();
    };

    const changeDeptFilter = (dept: string) => {
      activeDeptTab.value = dept;
      resetPage();
    };

    const changePage = (page: number) => {
      if (page >= 1 && page <= totalPages.value) {
        currentPage.value = page;
      }
    };

    const resetPage = () => {
      currentPage.value = 1;
    };

    // Helper: format phone exactly matching look
    const formatPhoneNumber = (phone: string) => {
      if (!phone) return '';
      // Support custom layout formatting or return pristine
      if (phone.length === 11) {
        return phone.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3');
      }
      return phone;
    };

    // Helper: Get departments list correctly including multiple
    const getCombinedDepts = (profile: any) => {
      if (profile.departments && profile.departments.length > 0) {
        return profile.departments;
      }
      return [profile.department];
    };

    // Form submission simulation
    const submitAddMember = () => {
      const parsedSecondDepts = newMember.value.secondDeptString
        ? newMember.value.secondDeptString.split(',').map(s => s.trim()).filter(Boolean)
        : [];

      const payload = {
        id: 'user_' + Date.now(),
        name: newMember.value.name,
        avatar: '',
        title: newMember.value.title,
        department: newMember.value.department,
        phone: newMember.value.phone,
        email: newMember.value.email,
        status: 'active' as const,
        gender: newMember.value.gender as 'male' | 'female',
        departments: [newMember.value.department, ...parsedSecondDepts]
      };

      // Add to list by mutating prop (Vue handles local refs updating or emits layout back)
      const currentList = (props.profiles as any[]);
      currentList.unshift(payload);

      // Reset & Trigger toast and Close dialog
      showInviteModal.value = false;
      newMember.value = {
        name: '',
        gender: 'male',
        department: '产品部',
        title: '',
        phone: '',
        email: '',
        secondDeptString: ''
      };

      const messageHandler = (window as any).ELEMENT ? (window as any).ELEMENT.Message : null;
      if (messageHandler) {
        messageHandler({
          message: `成功录入新同僚「${payload.name}」到大陆股份企业花名册系统中！`,
          type: 'success'
        });
      }
    };

    // Helper to get initials name
    const getShortName = (name: string) => {
      if (!name) return '';
      return name.charAt(name.length - 1); // Get last char for avatar bubble
    };

    // Hash name to get distinct colorful gradients for avatars (Aesthetic pair)
    const getAvatarBgClass = (name: string) => {
      const colors = [
        'bg-gradient-to-br from-indigo-500 to-blue-600 border-indigo-100',
        'bg-gradient-to-br from-emerald-500 to-teal-600 border-emerald-100',
        'bg-gradient-to-br from-purple-500 to-pink-600 border-purple-100',
        'bg-gradient-to-br from-amber-500 to-orange-600 border-amber-100',
        'bg-gradient-to-br from-rose-500 to-red-600 border-rose-100',
        'bg-gradient-to-br from-cyan-500 to-blue-600 border-cyan-100'
      ];
      let sum = 0;
      for (let i = 0; i < name.length; i++) {
        sum += name.charCodeAt(i);
      }
      return colors[sum % colors.length];
    };

    // Trigger staff detailed profile popup drawer
    const viewStaffDetail = (profile: any) => {
      selectedStaff.value = profile;
      quickMessageContent.value = '';
    };

    // Clipboard and copy simulator
    const copyContent = (text: string, label: string) => {
      navigator.clipboard.writeText(text).then(() => {
        const messageHandler = (window as any).ELEMENT ? (window as any).ELEMENT.Message : null;
        if (messageHandler) {
          messageHandler({
            message: `成功复制${label}: ${text}`,
            type: 'success',
            duration: 1500
          });
        }
      });
    };

    // Simulate sending messaging inside Roster Detail Modal (UX Innovation)
    const sendQuickMessage = () => {
      const text = quickMessageContent.value.trim();
      if (!text) return;

      const messageHandler = (window as any).ELEMENT ? (window as any).ELEMENT.Message : null;
      if (messageHandler) {
        messageHandler({
          message: `正在通过智能中台专线，安全向「${selectedStaff.value.name}」发送业务协作指示: ${text}`,
          type: 'info'
        });
      }

      // Action completed, update locally inside view
      quickMessageContent.value = '';
    };

    return {
      searchQuery,
      selectedGroupType,
      activeDeptTab,
      showInviteModal,
      selectedStaff,
      quickMessageContent,
      currentPage,
      newMember,
      departmentsList,
      availableDepartments,
      totalCapacity,
      workgroupCount,
      displayTotal,
      filteredAndGroupedProfiles,
      paginatedProfiles,
      totalPages,
      selectFilterGroup,
      changeDeptFilter,
      changePage,
      resetPage,
      formatPhoneNumber,
      getCombinedDepts,
      submitAddMember,
      getShortName,
      getAvatarBgClass,
      viewStaffDetail,
      copyContent,
      sendQuickMessage,
      selectedWorkGroupId,
      mockWorkgroups,
      selectedWorkgroup,
      filteredWorkgroups,
      getGroupMemberProfiles,
      enterWorkgroup,
      leaveWorkgroup
    };
  }
});
</script>

<style>
/* Smooth slide and fade layout transitions */
.slide-fade-enter-active {
  transition: all 0.3s ease-out;
}
.slide-fade-leave-active {
  transition: all 0.2s cubic-bezier(1, 0.5, 0.8, 1);
}
.slide-fade-enter, .slide-fade-leave-to {
  transform: translateY(-10px);
  opacity: 0;
}

.animate-fade-in {
  animation: fadeIn 0.25s ease-out forwards;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.97);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
