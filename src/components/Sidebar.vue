<template>
  <div>
    <aside
      id="sidebar"
      :style="{ width: sidebarWidth + 'px' }"
      :class="[
        isDragging ? 'select-none' : 'transition-all duration-300 ease-in-out',
        isDragOverSidebar ? 'ring-2 ring-blue-500/80 bg-blue-50/10' : ''
      ]"
      class="flex flex-col h-screen sticky top-0 bg-white border-r border-[#e5e7eb] z-[25] shrink-0 relative group/sidebar"
      @dragover.prevent="onSidebarDragOver"
      @dragenter="onSidebarDragEnter"
      @dragleave="onSidebarDragLeave"
      @drop="onSidebarDrop"
    >
      <!-- 右侧精美拖拽收缩手柄 -->
      <div
        @mousedown="onMouseDown"
        @dblclick="toggleCollapseDblClick"
        class="absolute top-0 right-0 translate-x-1/2 w-[12px] h-full z-50 cursor-ew-resize select-none"
        title="双击收起/展开，拖拽调整宽度"
      >
        <!-- 悬浮精美胶囊把手与两个指示小三角 (参考设计图) -->
        <div 
          class="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 flex items-center justify-center pointer-events-none select-none transition-all duration-300"
          :class="[
            isDragging ? 'scale-110' : 'scale-95 group-hover/sidebar:scale-100'
          ]"
        >
          <!-- 左指示三角 ◀ -->
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            fill="currentColor" 
            class="size-2 text-stone-800 shrink-0 opacity-0 group-hover/sidebar:opacity-100 transition-all duration-350 -translate-x-1"
            :class="[isDragging ? 'opacity-100 -translate-x-[2px]' : '']"
          >
            <path d="M14 19l-7-7 7-7v14z" />
          </svg>

          <!-- 胶囊指示柱 -->
          <div 
            :class="[
              isDragging ? 'bg-blue-600 border-blue-650 shadow-md shadow-blue-500/20 h-11' : 'bg-white border-stone-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.06)] group-hover/sidebar:shadow-[0_4px_12px_rgba(0,0,0,0.12)] group-hover/sidebar:h-10'
            ]"
            class="w-[5px] h-8 rounded-full border transition-all duration-250 shrink-0"
          ></div>

          <!-- 右指示三角 ▶ -->
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            fill="currentColor" 
            class="size-2 text-stone-800 shrink-0 opacity-0 group-hover/sidebar:opacity-100 transition-all duration-350 translate-x-1"
            :class="[isDragging ? 'opacity-100 translate-x-[2px]' : '']"
          >
            <path d="M10 5l7 7-7 7V5z" />
          </svg>
        </div>
      </div>

      <div :class="['flex h-full flex-col justify-between', collapsed ? 'p-3 px-2.5' : 'p-4 px-4.5']">
        <div class="flex flex-col gap-5">
          <!-- Logo & Expand/Collapse Trigger Area -->
          <div class="flex flex-col gap-3 items-center">
            <div class="w-full flex items-center justify-center select-none">
              <div class="w-full flex items-center justify-center transition-all duration-300 min-w-0" :class="[collapsed ? 'gap-0' : 'gap-3']">
                <!-- Modern Industrial Premium Avatar/Logo -->
                <div class="relative shrink-0 group/logo cursor-pointer" title="大陆通数字化管理系统">
                  <!-- Outer subtle glowing ring -->
                  <div class="absolute -inset-1 bg-gradient-to-tr from-blue-600/15 to-indigo-500/0 rounded-[18px] blur-xs transition-all duration-300 group-hover/logo:from-blue-600/25 group-hover/logo:to-indigo-500/10"></div>
                  <!-- Main Logo Body: Elegant bento-grid rounded rectangle -->
                  <div class="relative size-11 rounded-[14px] bg-gradient-to-tr from-blue-700 via-blue-600 to-blue-500 flex items-center justify-center border border-blue-500/30 overflow-hidden shadow-lg shadow-blue-100/60 transition-all duration-300 group-hover/logo:shadow-blue-200/80 group-hover/logo:scale-[1.04] active:scale-95">
                    <!-- Glass sheen overlay -->
                    <div class="absolute inset-0 bg-gradient-to-br from-white/20 via-white/5 to-transparent pointer-events-none"></div>
                    <!-- Radial subtle core light source -->
                    <div class="absolute -right-1 -bottom-1 size-7 bg-blue-300/20 rounded-full blur-sm"></div>
                    
                    <!-- Text Logo representing the first character of the enterprise '大' -->
                    <span class="text-white text-base font-black tracking-normal select-none drop-shadow-xs font-sans transition-transform duration-500 group-hover/logo:scale-110">
                      大
                    </span>
                  </div>
                </div>
                <!-- Smooth wide folding transition container for brand label -->
                <div 
                  class="flex flex-col min-w-0 transition-all duration-300 ease-in-out origin-left transform"
                  :class="[
                    collapsed ? 'opacity-0 scale-x-0 w-0 pointer-events-none' : 'opacity-100 scale-x-100 flex-1 max-w-[140px]'
                  ]"
                >
                  <span class="text-stone-800 text-base font-extrabold tracking-tight truncate font-sans">
                    大陆通
                  </span>
                  <span class="text-[10px] text-stone-400 font-extrabold tracking-tight font-sans mt-0.5 truncate" title="数字化管理系统">
                    数字化管理系统
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Navigation Items -->
          <nav 
            class="flex flex-col gap-1 overflow-y-auto scrollbar-hide pr-1"
          >
            <button
               v-for="item in sidebarItems"
               :key="item.key"
               :id="'nav-item-' + item.key"
               @click="handleNavClick(item.key)"
               :title="item.label"
               :class="[
                 isTabActive(item.key)
                   ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/10 font-extrabold'
                   : 'text-stone-500 hover:bg-blue-50 hover:text-blue-500',
                 collapsed ? 'justify-center px-0 gap-0' : 'px-4 gap-3'
               ]"
               class="flex items-center py-2.5 rounded-2xl text-left transition-all duration-205 group cursor-pointer"
            >
              <div class="size-5 shrink-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-110" :class="isTabActive(item.key) ? 'text-white' : 'text-stone-500 group-hover:text-blue-500'" v-html="getIconSpec(item.icon)"></div>
              <span 
                class="text-xs font-semibold tracking-wide transition-all duration-300 ease-in-out origin-left whitespace-nowrap"
                :class="[
                  collapsed ? 'opacity-0 scale-x-0 max-w-0 overflow-hidden pointer-events-none' : 'opacity-100 scale-x-100 max-w-[155px]'
                ]"
              >
                {{ item.label }}
              </span>
            </button>

            <!-- Divider for custom app shortcuts -->
            <div 
              v-if="customShortcuts.length > 0"
              class="my-2 border-t border-stone-100 pt-2 px-4 transition-all duration-300 select-none"
              :class="collapsed ? 'px-0 border-t border-stone-100 flex justify-center' : ''"
            >
              <span 
                v-if="!collapsed"
                class="text-[9px] text-stone-400 font-extrabold tracking-widest uppercase block"
              >
                已添加快捷应用
              </span>
              <span v-else class="text-[9px] text-blue-500 font-extrabold">• • •</span>
            </div>

            <!-- Custom app shortcuts lists -->
            <div
               v-for="shortcut in customShortcuts"
               :key="'shortcut_' + shortcut.id"
               :title="shortcut.name"
               @click="handleShortcutClick(shortcut)"
               :class="[
                 collapsed ? 'justify-center px-0 gap-0' : 'px-4 gap-3'
               ]"
               class="flex items-center py-2.5 rounded-2xl text-left text-stone-550 hover:bg-blue-50 hover:text-blue-500 transition-all duration-150 group cursor-pointer relative"
            >
              <div 
                class="size-5 shrink-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 text-stone-400 group-hover:text-blue-500" 
                v-html="getAppIconSpecLocal(shortcut.name)"
              ></div>
              <span 
                class="text-xs font-semibold tracking-wide transition-all duration-300 ease-in-out origin-left whitespace-nowrap min-w-0 flex-1 truncate"
                :class="[
                  collapsed ? 'opacity-0 scale-x-0 max-w-0 overflow-hidden pointer-events-none' : 'opacity-100 scale-x-100 max-w-[120px]'
                ]"
              >
                {{ shortcut.name }}
              </span>

              <!-- Remove button on hover -->
              <button
                v-if="!collapsed"
                @click.stop="removeShortcut(shortcut.id)"
                class="absolute right-2.5 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 size-4.5 bg-stone-100 hover:bg-rose-50 hover:text-rose-600 rounded-full flex items-center justify-center text-stone-400 border border-stone-200/50 transition-all cursor-pointer z-10"
                title="移除该快捷方式"
              >
                <i class="el-icon-close text-[9px] font-bold"></i>
              </button>
            </div>
          </nav>
        </div>

        <!-- Sidebar Footer with high polished look -->
        <div class="flex flex-col gap-2 pt-3 border-t border-stone-100 relative">
          <div :class="['flex flex-col gap-1', collapsed ? 'pr-0' : 'pr-1']">
            <!-- “日常协同助手 · 速记” 快捷模块/按钮 with gorgeous enter/leave transition animation -->
            <transition name="sidebar-fade" mode="out-in">
              <div 
                v-if="!collapsed" 
                key="full-shortcut"
                class="mb-2 p-2.5 bg-blue-50/40 border border-blue-100/40 rounded-2xl select-none group"
              >
                <div class="flex items-center gap-2">
                  <div class="bg-zinc-900 text-white size-8.5 flex items-center justify-center rounded-full shrink-0 shadow-md">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-edit"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                  </div>
                  <div class="min-w-0 flex-1">
                    <h5 class="text-[10.5px] font-extrabold text-blue-950 flex items-center gap-1 leading-none">
                      速记
                      <span class="bg-blue-100/60 text-blue-700 font-extrabold text-[8px] px-1 rounded-full select-none scale-90 origin-left">
                        快捷
                      </span>
                    </h5>
                  </div>
                </div>
                <button
                  @click="$emit('write-log-shortcut')"
                  class="w-full mt-2.5 bg-blue-500 hover:bg-blue-600 font-extrabold text-[10px] text-white rounded-lg py-1.5 px-3 transition-all duration-200 cursor-pointer flex items-center justify-center gap-1 active:scale-[0.98] shadow-xs"
                >
                  <span>立即速记</span>
                  <i class="el-icon-arrow-right"></i>
                </button>
              </div>

              <button
                v-else
                key="collapsed-shortcut"
                @click="$emit('write-log-shortcut')"
                title="立即速记"
                class="flex items-center justify-center mx-auto size-10 mb-2.5 rounded-full bg-zinc-900 hover:bg-zinc-950 text-white transition-all duration-200 cursor-pointer shadow-md group"
              >
                <svg xmlns="http://www.w3.org/2500/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-edit group-hover:scale-110 transition-transform"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              </button>
            </transition>

            <!-- Setting Item with elegant inline text width-fold transition -->
            <button
              @click="showSettingsMenu = !showSettingsMenu"
              title="设置与操作"
              :class="[
                showSettingsMenu 
                  ? 'bg-blue-50 text-blue-500 font-bold' 
                  : 'text-stone-500 hover:text-blue-500 hover:bg-blue-50/50',
                collapsed ? 'justify-center px-0 gap-0' : 'px-4 gap-3'
              ]"
              class="flex items-center py-2.5 rounded-xl transition-all text-left font-sans cursor-pointer group w-full"
            >
              <div class="size-[18px] shrink-0 transition-transform duration-300 group-hover:scale-[1.15] flex items-center justify-center text-stone-400 group-hover:text-blue-500">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="7" r="3"/><circle cx="9" cy="17" r="3"/></svg>
              </div>
              <div 
                class="flex items-center justify-between flex-1 min-w-0 transition-all duration-300 ease-in-out origin-left whitespace-nowrap"
                :class="[
                  collapsed ? 'opacity-0 scale-x-0 max-w-0 overflow-hidden pointer-events-none' : 'opacity-100 scale-x-100 max-w-full'
                ]"
              >
                <span class="text-xs font-semibold">设置与操作</span>
                <i :class="showSettingsMenu ? 'rotate-180' : ''" class="el-icon-arrow-down text-stone-400 transition-transform duration-300"></i>
              </div>
            </button>

            <!-- Float Popover matching collapsed state -->
            <div v-if="showSettingsMenu" class="relative">
              <div class="fixed inset-0 z-30" @click="showSettingsMenu = false" />
              <div 
                :class="[
                  collapsed 
                    ? 'fixed left-16 bottom-2 w-52' 
                    : 'absolute left-1 right-1 bottom-12'
                ]"
                class="z-[45] bg-white border border-stone-200 rounded-2xl shadow-xl p-1.5 min-w-[200px] transition-all duration-300"
              >
                <div class="text-[10px] text-stone-400 font-bold px-3 py-1.5 select-none border-b border-stone-100 mb-1 flex items-center justify-between">
                  <span>系统版本</span>
                  <span class="text-[9px] bg-blue-50 text-blue-500 px-1.5 py-0.5 rounded-sm font-extrabold">v1.2.6</span>
                </div>

                 <!-- Option 1: 切换单位 -->
                <button
                  @click="triggerAction('unit')"
                  class="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-semibold text-stone-600 hover:text-blue-500 hover:bg-blue-50/40 transition-colors cursor-pointer"
                >
                  <div class="size-4 shrink-0 transition-transform duration-300 group-hover:scale-110 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full text-stone-400 group-hover:text-blue-500"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>
                  </div>
                  <span>切换工作单位</span>
                </button>

                <!-- Option 2: 切换至自然人工作台 -->
                <button
                  @click="triggerAction('natural')"
                  class="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-semibold text-stone-600 hover:text-blue-500 hover:bg-blue-50/40 transition-colors cursor-pointer"
                >
                  <div class="size-4 shrink-0 transition-transform duration-300 group-hover:scale-110 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full text-stone-400 group-hover:text-blue-500"><path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"/></svg>
                  </div>
                  <span>切换至自然人工作台</span>
                </button>

                <!-- Option 2.5: 系统设置 -->
                <button
                  @click="triggerAction('settings')"
                  class="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-semibold text-stone-600 hover:text-blue-500 hover:bg-blue-50/40 transition-colors cursor-pointer"
                >
                  <div class="size-4 shrink-0 transition-transform duration-300 group-hover:scale-110 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full text-stone-400 group-hover:text-blue-500"><path d="M12 20v-6M6 20V10M18 20V4"/></svg>
                  </div>
                  <span>系统设置</span>
                </button>

                <div class="border-t border-stone-100 my-1" />

                <!-- Option 3: 安全退出 -->
                <button
                  @click="triggerAction('logout')"
                  class="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-semibold text-rose-600 hover:bg-rose-50/60 transition-colors cursor-pointer"
                >
                  <div class="size-4 shrink-0 transition-transform duration-300 group-hover:scale-110 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full text-rose-500"><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><line x1="12" y1="2" x2="12" y2="12"/></svg>
                  </div>
                  <span>安全退出系统</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Highly exquisite Drag-over Sidebar drop zone overlay -->
      <div 
        v-if="isDragOverSidebar"
        class="absolute inset-0 bg-blue-50/95 backdrop-blur-xs border-2 border-dashed border-blue-500 m-2 rounded-2xl flex flex-col items-center justify-center text-center p-4 z-[45] transition-all duration-300 pointer-events-none select-none"
      >
        <div class="bg-blue-600 text-white p-3 rounded-2xl shadow-lg shadow-blue-500/20 mb-2.5 animate-bounce">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
        </div>
        <p class="text-xs font-black text-blue-950 font-sans tracking-tight">添加为导航快捷方式</p>
      </div>
    </aside>

    <!-- ==================== UNIT SWITCH DIALOG ==================== -->
    <el-dialog
      :visible.sync="showUnitModal"
      width="440px"
      custom-class="rounded-[2rem] font-sans overflow-hidden border border-stone-200/60 shadow-2xl"
      append-to-body
    >
      <div slot="title" class="flex items-center gap-3 select-none pb-1">
        <div class="bg-blue-600 text-white rounded-2xl p-2.5 flex items-center justify-center shadow-lg shadow-blue-500/10">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-building-2"><path d="M4 22V4c0-.5.2-1 .6-1.4C5 2.2 5.5 2 6 2h12c.5 0 1 .2 1.4.6.4.4.6.9.6 1.4v18"/><path d="M6 18h12"/><path d="M6 14h12"/><path d="M6 10h12"/><path d="M6 6h12"/><path d="M10 22v-4h4v4"/></svg>
        </div>
        <div>
          <div class="flex items-center gap-2">
            <span class="text-base font-black text-stone-900 tracking-tight">切换工作单位</span>
          </div>
        </div>
      </div>

      <div class="text-stone-500 text-[11px] leading-relaxed mb-4 font-bold select-none flex items-center gap-1">
        <span class="size-1.5 bg-blue-500 rounded-full"></span>
        您当前的工作身份及管理权限已绑定至工作台，请选择：
      </div>

      <div class="flex flex-col gap-2 max-h-[300px] overflow-y-auto pr-1">
        <button
          v-for="unit in unitsList"
          :key="unit"
          type="button"
          @click="handleUnitChange(unit)"
          :class="[
            unit === currentUnitName 
              ? 'bg-blue-50/70 border-blue-200 text-blue-700 ring-2 ring-blue-100/30' 
              : 'bg-stone-50/50 hover:bg-stone-100/50 border-stone-200 text-stone-600'
          ]"
          class="w-full flex items-center justify-between px-4.5 py-3.5 rounded-2xl text-[11.5px] font-black text-left transition-all border cursor-pointer active:scale-98"
        >
          <div class="flex items-center gap-2.5 min-w-0">
            <div :class="[
              unit === currentUnitName ? 'bg-blue-600 text-white' : 'bg-stone-200 text-stone-500'
            ]" class="size-6 rounded-lg flex items-center justify-center transition-all shadow-3xs">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-briefcase"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/></svg>
            </div>
            <span class="truncate">{{ unit }}</span>
          </div>
          <div class="flex items-center gap-2" v-if="unit === currentUnitName">
            <span class="text-[9px] bg-blue-600 text-white font-black px-2 py-0.5 rounded-full uppercase tracking-wider scale-90">当前激活</span>
            <div class="size-5 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-3xs">
              <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check"><path d="M20 6 9 17l-5-5"/></svg>
            </div>
          </div>
        </button>
      </div>

      <span slot="footer" class="dialog-footer flex items-center justify-end border-t border-stone-100 pt-5 select-none gap-2">
        <button 
          type="button"
          @click="showUnitModal = false" 
          class="px-5 py-2 hover:bg-stone-100 rounded-xl text-stone-550 text-xs font-extrabold tracking-wide transition-colors cursor-pointer"
        >
          取消
        </button>
      </span>
    </el-dialog>

    <el-dialog
      title="系统设置中心"
      :visible.sync="showSystemSettingsModal"
      width="640px"
      custom-class="rounded-[2rem]"
      append-to-body
    >
      <div class="flex flex-col md:flex-row h-[360px] overflow-hidden -mx-5 -my-6">
        <!-- Tabs Menu Left -->
        <div class="w-full md:w-44 bg-stone-50 border-r border-stone-100 p-4 shrink-0 flex flex-col justify-between">
          <div class="space-y-2">
            <button
              v-for="tab in settingsTabs"
              :key="tab.key"
              @click="activeSettingTab = tab.key"
              :class="[
                activeSettingTab === tab.key 
                  ? 'bg-white text-blue-500 border border-stone-200/40 shadow-xs' 
                  : 'text-stone-500 hover:bg-stone-100 hover:text-stone-800'
              ]"
              class="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-left text-xs font-bold transition-all cursor-pointer"
            >
              <i :class="tab.icon"></i>
              <span>{{ tab.label }}</span>
            </button>
          </div>
          <div class="text-[9px] text-stone-400 font-extrabold">
            <div>系统版本: v2.4.1</div>
            <div>安全信道: TLS 1.3 SEC</div>
          </div>
        </div>

        <!-- Content Right -->
        <div class="flex-1 p-5 overflow-y-auto space-y-4">
          <!-- General -->
          <div v-if="activeSettingTab === 'general'" class="space-y-4">
            <div class="flex flex-col gap-1.5">
              <label class="text-xs font-black text-stone-700">系统默认显示语言</label>
              <div class="grid grid-cols-2 gap-2 mt-1">
                <button
                  @click="settingLanguage = 'zh'; triggerToast('已设置语言为：简体中文')"
                  :class="[settingLanguage === 'zh' ? 'bg-blue-50/50 text-blue-500 border-blue-200' : 'bg-white text-stone-600 border-stone-200']"
                  class="px-3 py-2 rounded-xl border text-xs font-bold transition-all flex items-center justify-between cursor-pointer"
                >
                  <span>简体中文</span>
                  <i v-if="settingLanguage === 'zh'" class="el-icon-check"></i>
                </button>
                <button
                  @click="settingLanguage = 'en'; triggerToast('System language: English')"
                  :class="[settingLanguage === 'en' ? 'bg-blue-50/50 text-blue-500 border-blue-200' : 'bg-white text-stone-600 border-stone-200']"
                  class="px-3 py-2 rounded-xl border text-xs font-bold transition-all flex items-center justify-between cursor-pointer"
                >
                  <span>English</span>
                  <i v-if="settingLanguage === 'en'" class="el-icon-check"></i>
                </button>
              </div>
            </div>

            <div class="flex items-center justify-between py-2 border-t border-stone-100">
              <div class="flex flex-col gap-0.5">
                <span class="text-xs font-black text-stone-700">默认启用紧凑侧边栏</span>
                <span class="text-[10px] text-stone-404 text-stone-400 font-medium">适合低分辨率设备展示</span>
              </div>
              <el-switch :value="collapsed" @change="$emit('set-collapsed', $event)"></el-switch>
            </div>
          </div>

          <!-- Notifications -->
          <div v-if="activeSettingTab === 'notifications'" class="space-y-4">
            <div class="flex items-center justify-between py-2">
              <div class="flex flex-col gap-0.5">
                <span class="text-xs font-black text-stone-700">系统声音与提示配音</span>
                <span class="text-[10px] text-stone-400 font-medium">收到消息或待审批呈报时发出音效</span>
              </div>
              <el-switch v-model="settingNotifyBell"></el-switch>
            </div>

            <div class="flex items-center justify-between py-2 border-t border-stone-100">
              <div class="flex flex-col gap-0.5">
                <span class="text-xs font-black text-stone-700">AI通知助手智能语音</span>
                <span class="text-[10px] text-stone-400 font-medium">实时合成重要公告摘要并语音朗读</span>
              </div>
              <el-switch v-model="settingSpeakVoice"></el-switch>
            </div>
          </div>

          <!-- Security -->
          <div v-if="activeSettingTab === 'privacy'" class="space-y-4">
            <div class="flex items-center justify-between py-2">
              <div class="flex flex-col gap-0.5">
                <span class="text-xs font-black text-stone-700">自动离线安全存储备份</span>
                <span class="text-[10px] text-stone-400 font-medium">定时存储各类表格与草稿至本地缓存</span>
              </div>
              <el-switch v-model="settingAutoBackup"></el-switch>
            </div>

            <div class="flex items-center justify-between py-2 border-t border-stone-100">
              <div class="flex flex-col gap-0.5">
                <span class="text-xs font-black text-stone-700">本地缓存管理 (12.8 KB)</span>
                <span class="text-[10px] text-stone-400 font-medium">重置本地所有日志、审批、临时数据</span>
              </div>
              <el-button size="mini" type="danger" plain @click="clearSystemCache">清理缓存</el-button>
            </div>
          </div>
        </div>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button size="small" @click="showSystemSettingsModal = false">取 消</el-button>
        <el-button size="small" type="primary" @click="saveSystemSettings">确 定</el-button>
      </span>
    </el-dialog>

    <el-dialog
      :visible.sync="showLogoutConf"
      width="380px"
      custom-class="rounded-[1.8rem] font-sans overflow-hidden border border-stone-200/40 shadow-xl"
      append-to-body
    >
      <div slot="title" class="flex items-center gap-3 select-none pb-1">
        <div class="bg-rose-50 text-rose-500 rounded-xl p-2.5 flex items-center justify-center border border-rose-100/50">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-log-out"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
        </div>
        <div class="text-left">
          <span class="text-base font-black text-stone-900 tracking-tight block">安全退出</span>
        </div>
      </div>

      <div class="space-y-3.5 text-left font-sans select-none px-1">
        <p class="text-sm font-extrabold text-stone-800 leading-relaxed">
          您确定要退出当前登录的账号吗？
        </p>
        <p class="text-xs text-stone-500 font-medium leading-relaxed">
          别担心，您的日程待办、尚未提交的申请草稿都已妥善保存，下次登录后即可直接恢复。
        </p>
      </div>

      <span slot="footer" class="dialog-footer flex items-center justify-end border-t border-stone-100 pt-4.5 select-none gap-2">
        <button
          type="button"
          @click="showLogoutConf = false"
          class="px-4 py-2 rounded-xl hover:bg-stone-100 text-stone-600 text-xs font-black tracking-wide transition-all duration-200 cursor-pointer active:scale-95"
        >
          取消
        </button>
        <button
          type="button"
          @click="confirmLogout"
          class="px-5 py-2 bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white rounded-xl text-xs font-black tracking-wide transition-all duration-300 shadow-md shadow-rose-500/10 active:scale-95 cursor-pointer"
        >
          确认退出
        </button>
      </span>
    </el-dialog>
  </div>
</template>

<script lang="ts">
import Vue, { defineComponent, ref, watch } from 'vue';

export default defineComponent({
  name: 'Sidebar',
  props: {
    currentTab: {
      type: String,
      required: true,
    },
    collapsed: {
      type: Boolean,
      required: true,
    },
  },
  setup(props, { emit }) {
    const showSettingsMenu = ref(false);
    const showUnitModal = ref(false);
    const showSystemSettingsModal = ref(false);
    const showLogoutConf = ref(false);

    // 侧边栏拖拽调宽及收起交互状态
    const isDragging = ref(false);
    const defaultExpandedWidth = ref(250);
    const sidebarWidth = ref(props.collapsed ? 72 : 250);

    // 监听 props.collapsed 变化
    watch(() => props.collapsed, (newVal) => {
      if (newVal) {
        sidebarWidth.value = 72;
      } else {
        // 如果当前拉到的宽度仍然等于折叠态，重置为默认宽
        if (sidebarWidth.value <= 72) {
          sidebarWidth.value = defaultExpandedWidth.value;
        }
      }
    });

    // 鼠标按下右边缘手柄事件
    const onMouseDown = (event: MouseEvent) => {
      event.preventDefault();
      isDragging.value = true;
      const startX = event.clientX;
      const startWidth = sidebarWidth.value;

      const onMouseMove = (moveEvent: MouseEvent) => {
        if (!isDragging.value) return;
        const deltaX = moveEvent.clientX - startX;
        let newWidth = startWidth + deltaX;

        // 判定折叠还是拉开
        if (newWidth < 130) {
          sidebarWidth.value = 72;
          emit('set-collapsed', true);
        } else {
          newWidth = Math.max(180, Math.min(250, newWidth));
          sidebarWidth.value = newWidth;
          defaultExpandedWidth.value = newWidth;
          emit('set-collapsed', false);
        }
      };

      const onMouseUp = () => {
        isDragging.value = false;
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
      };

      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
      document.body.style.cursor = 'ew-resize';
      document.body.style.userSelect = 'none';
    };

    // 双击右边界手柄快速切换折叠状态
    const toggleCollapseDblClick = () => {
      const nextFoldState = !props.collapsed;
      emit('set-collapsed', nextFoldState);
    };

    const currentUnitName = ref('大陆通科技创新总部营地');
    const settingLanguage = ref('zh');
    const settingNotifyBell = ref(true);
    const settingSpeakVoice = ref(false);
    const settingAutoBackup = ref(true);
    const activeSettingTab = ref('general');

    const sidebarItems = [
      { key: 'dashboard', label: '数据大屏', icon: 'dashboard' },
      { key: 'workbench', label: '工作台', icon: 'workbench' },
      { key: 'messages', label: '消息', icon: 'messages' },
      { key: 'schedule', label: '日程安排', icon: 'schedule' },
      { key: 'logs', label: '日志分享', icon: 'logs' },
      { key: 'approvals', label: '审批办理', icon: 'approvals' },
      { key: 'roster', label: '花名册', icon: 'roster' },
      { key: 'knowledge', label: '知识库', icon: 'knowledge' },
      { key: 'requirements', label: '需求管理', icon: 'requirements' },
    ];

      const settingsTabs = [
      { key: 'general', label: '通用偏好', icon: 'el-icon-s-tools' },
      { key: 'notifications', label: '通知订阅', icon: 'el-icon-message-solid' },
      { key: 'privacy', label: '系统安全', icon: 'el-icon-s-check' },
    ];

    const unitsList = [
      '大陆通科技创新总部营地',
      '大陆通（北京）智能产品研发基地',
      '大陆通（深圳）供应链协同创新中心',
      '两江新区数字经济示范产业联合部'
    ];

    const getIconSpec = (icon: string) => {
      const svgBase = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full opacity-90 group-hover:opacity-100">`;
      switch (icon) {
        case 'dashboard':
          return `${svgBase}<rect x="3" y="3" width="7" height="9" rx="2" fill="currentColor" fill-opacity="0.1"/><rect x="14" y="3" width="7" height="5" rx="2" fill="currentColor" fill-opacity="0.1"/><rect x="14" y="12" width="7" height="9" rx="2" fill="currentColor" fill-opacity="0.1"/><rect x="3" y="16" width="7" height="5" rx="2" fill="currentColor" fill-opacity="0.1"/></svg>`;
        case 'workbench':
          return `${svgBase}<rect x="3" y="3" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.1"/><path d="M3 8h18"/><path d="M9 8v13"/><path d="M13 12h5"/><path d="M13 16h3"/></svg>`;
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
        case 'requirements':
          return `${svgBase}<rect x="3" y="3" width="18" height="18" rx="5" fill="currentColor" fill-opacity="0.08"/><path d="M9 17h6M9 12h6M9 7h3" stroke-width="2.2" stroke-linecap="round"/><circle cx="15" cy="7" r="1.5" fill="currentColor"/><circle cx="15" cy="7" r="3.5" fill="none" stroke-width="1.2"/></svg>`;
        default:
          return `${svgBase}<circle cx="12" cy="12" r="10" fill="currentColor" fill-opacity="0.1"/></svg>`;
      }
    };

    const isTabActive = (itemKey: string) => {
      return props.currentTab === itemKey;
    };

    const handleNavClick = (key: string) => {
      emit('set-current-tab', key);
    };

    const triggerAction = (action: string) => {
      showSettingsMenu.value = false;
      if (action === 'unit') {
        showUnitModal.value = true;
      } else if (action === 'natural') {
        // Vue Element helper message
        (Vue as any).prototype.$message({
          message: '已切换至自然人工作台模式',
          type: 'success'
        });
      } else if (action === 'settings') {
        showSystemSettingsModal.value = true;
      } else if (action === 'logout') {
        showLogoutConf.value = true;
      }
    };

    const handleUnitChange = (name: string) => {
      currentUnitName.value = name;
      showUnitModal.value = false;
      (Vue as any).prototype.$message({
        message: `已切换单位至：${name}`,
        type: 'success'
      });
    };

    const triggerToast = (msg: string) => {
      (Vue as any).prototype.$message({
        message: msg,
        type: 'success'
      });
    };

    const clearSystemCache = () => {
      (Vue as any).prototype.$message({
        message: '正在清理本地会话并更新系统存储块...',
        type: 'info'
      });
      setTimeout(() => {
        (Vue as any).prototype.$message({
          message: '缓存清理完毕，大陆通已被初始化为高可用出厂状态',
          type: 'success'
        });
      }, 800);
    };

    const saveSystemSettings = () => {
      showSystemSettingsModal.value = false;
      (Vue as any).prototype.$message({
        message: '系统偏好已成功固化保存并全局应用',
        type: 'success'
      });
    };

    const customShortcuts = ref<any[]>([]);
    const isDragOverSidebar = ref(false);
    let dragCounter = 0;

    const loadCustomShortcuts = () => {
      try {
        const stored = localStorage.getItem('sidebar_custom_shortcuts');
        if (stored) {
          customShortcuts.value = JSON.parse(stored);
        } else {
          customShortcuts.value = [];
        }
      } catch (err) {
        console.error("加载自定义快捷方式失败", err);
        customShortcuts.value = [];
      }
    };

    // Load initial custom shortcuts
    loadCustomShortcuts();

    const onSidebarDragEnter = (e: DragEvent) => {
      e.preventDefault();
      dragCounter++;
      isDragOverSidebar.value = true;
    };

    const onSidebarDragOver = (e: DragEvent) => {
      e.preventDefault();
      if (e.dataTransfer) {
        e.dataTransfer.dropEffect = 'copy';
      }
    };

    const onSidebarDragLeave = () => {
      dragCounter--;
      if (dragCounter <= 0) {
        isDragOverSidebar.value = false;
        dragCounter = 0;
      }
    };

    const onSidebarDrop = (e: DragEvent) => {
      e.preventDefault();
      isDragOverSidebar.value = false;
      dragCounter = 0;

      if (!e.dataTransfer) return;

      try {
        const jsonStr = e.dataTransfer.getData('application/json');
        let appData: any = null;
        if (jsonStr) {
          const parsed = JSON.parse(jsonStr);
          if (parsed && parsed.type === 'add-sidebar-shortcut') {
            appData = parsed.app;
          }
        } else {
          const fallbackStr = e.dataTransfer.getData('text/plain');
          if (fallbackStr && fallbackStr.startsWith('APP_SHORTCUT:')) {
            const parts = fallbackStr.split(':');
            appData = {
              id: parts[1],
              name: parts[2]
            };
          }
        }

        if (appData) {
          addShortcut(appData);
        }
      } catch (err) {
        console.error("解析拖拽落点数据失败", err);
      }
    };

    const addShortcut = (app: any) => {
      const exists = customShortcuts.value.find((item: any) => item.id === app.id);
      if (exists) {
        (Vue as any).prototype.$message({
          message: `“${app.name}”已在侧边栏导航中！`,
          type: 'warning'
        });
        return;
      }

      customShortcuts.value.push({
        id: app.id,
        name: app.name,
        category: app.category || ''
      });

      localStorage.setItem('sidebar_custom_shortcuts', JSON.stringify(customShortcuts.value));

      (Vue as any).prototype.$message({
        message: `已成功添加“${app.name}”快捷入口到侧边栏！`,
        type: 'success'
      });
    };

    const removeShortcut = (id: string) => {
      customShortcuts.value = customShortcuts.value.filter((item: any) => item.id !== id);
      localStorage.setItem('sidebar_custom_shortcuts', JSON.stringify(customShortcuts.value));
      (Vue as any).prototype.$message({
        message: '已移除该侧边栏应用快捷方式',
        type: 'info'
      });
    };

    const handleShortcutClick = (shortcut: any) => {
      (Vue as any).prototype.$message({
        message: `正在引导并登录到中台应用: ${shortcut.name}...`,
        type: 'info'
      });
      setTimeout(() => {
        if (shortcut.name === '日志管理' || shortcut.name === '写日志') emit('set-current-tab', 'logs');
        else if (shortcut.name === '知识库') emit('set-current-tab', 'knowledge');
        else if (shortcut.name === '统计汇报') emit('set-current-tab', 'dashboard');
        else if (shortcut.name === '工时管理') emit('set-current-tab', 'schedule');
        else if (shortcut.name === '排班看板') emit('set-current-tab', 'schedule');
        else if (shortcut.name === '花名册') emit('set-current-tab', 'roster');
        else if (shortcut.name === '印章管理' || shortcut.name === '费用报销') emit('set-current-tab', 'approvals');
        else {
          emit('set-current-tab', 'workbench');
        }
      }, 400);
    };

    const getAppIconSpecLocal = (name: string) => {
      const svgBase = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full opacity-85 group-hover:opacity-100 transition-all">`;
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

    const confirmLogout = () => {
      showLogoutConf.value = false;
      emit('logout');
    };

    return {
      showSettingsMenu,
      showUnitModal,
      showSystemSettingsModal,
      showLogoutConf,
      currentUnitName,
      settingLanguage,
      settingNotifyBell,
      settingSpeakVoice,
      settingAutoBackup,
      activeSettingTab,
      sidebarItems,
      settingsTabs,
      unitsList,
      getIconSpec,
      isTabActive,
      handleNavClick,
      triggerAction,
      handleUnitChange,
      triggerToast,
      clearSystemCache,
      saveSystemSettings,
      confirmLogout,
      isDragging,
      sidebarWidth,
      onMouseDown,
      toggleCollapseDblClick,

      // drag & drop and shortcuts
      customShortcuts,
      isDragOverSidebar,
      onSidebarDragEnter,
      onSidebarDragOver,
      onSidebarDragLeave,
      onSidebarDrop,
      removeShortcut,
      handleShortcutClick,
      getAppIconSpecLocal
    };
  }
});
</script>

<style scoped>
/* Highly polished entry/leave transition for collapsed state nodes */
.sidebar-fade-enter-active,
.sidebar-fade-leave-active {
  transition: all 0.25s ease-in-out;
}
.sidebar-fade-enter,
.sidebar-fade-leave-to {
  opacity: 0;
  transform: scale(0.92) translateY(3px);
}
</style>

