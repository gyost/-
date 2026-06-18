<template>
  <div class="min-h-screen bg-[#f8fafc] flex flex-col md:flex-row font-sans overflow-y-auto">
    <!-- Left Hand: Brand Illustration Panel (Hidden on mobile for sleek centering) -->
    <div class="hidden md:flex md:w-1/2 bg-gradient-to-tr from-[#eef2f6] via-[#f1f5f9] to-[#e0f2fe] relative overflow-hidden flex-col justify-between p-16 select-none border-r border-slate-100">
      <!-- Decorative Atmospheric light spots -->
      <div class="absolute -top-40 -left-40 size-[500px] rounded-full bg-blue-100/40 blur-[120px] pointer-events-none"></div>
      <div class="absolute -bottom-40 -right-20 size-[600px] rounded-full bg-indigo-100/30 blur-[130px] pointer-events-none"></div>
      
      <!-- Top Title Group -->
      <div class="relative z-10 space-y-4">
        <h1 class="text-[36px] font-black tracking-tight text-slate-800 leading-tight">
          大 陆 通
        </h1>
        <p class="text-sm font-semibold tracking-wider text-slate-500/90 pr-12">
          通向数字化，拥抱先进和未来
        </p>
      </div>

      <!-- Central Mockup Visual Board (3D Overlapping Window Mockup with rich colors and playful animations) -->
      <div class="relative w-full max-w-[420px] aspect-square mx-auto my-auto flex items-center justify-center select-none" style="perspective: 1200px;">
        <!-- Neon Ambient Glow behind the panel -->
        <div class="absolute w-[80%] h-[60%] rounded-full bg-gradient-to-tr from-sky-400/20 to-purple-400/10 blur-[80px] pointer-events-none animate-pulse" style="animation-duration: 8s;"></div>

        <!-- 3D Float Accessory A: Elegant Floating Blue Star Bubble (Right Top) -->
        <div class="absolute top-[8%] right-[4%] size-20 rounded-full bg-gradient-to-br from-blue-500 via-sky-400 to-indigo-600 shadow-[0_12px_30px_rgba(37,99,235,0.35)] flex items-center justify-center p-0.5 pointer-events-none animate-[orbit_7s_ease-in-out_infinite] z-50">
          <div class="w-full h-full rounded-full bg-white/10 backdrop-blur-[2px] flex items-center justify-center relative">
            <svg class="size-10 text-amber-300 drop-shadow-[0_2px_8px_rgba(251,191,36,0.5)] fill-current animate-bounce" style="animation-duration: 3s;" viewBox="0 0 24 24">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
            </svg>
            <span class="absolute top-2 right-2 size-3 bg-rose-500 border-2 border-white rounded-full animate-ping"></span>
            <span class="absolute top-2 right-2 size-3 bg-rose-500 border-2 border-white rounded-full"></span>
          </div>
        </div>

        <!-- 3D Float Accessory B: Soft Amber Glassy Orb (Left Bottom) -->
        <div class="absolute bottom-[10%] -left-[6%] size-12 rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 shadow-[0_10px_20px_rgba(245,158,11,0.25)] border border-amber-300/30 flex items-center justify-center pointer-events-none animate-[floatDown_5s_ease-in-out_infinite] z-50">
          <div class="size-6 rounded-full bg-white/20 blur-[1px]"></div>
        </div>

        <!-- 3D Float Accessory C: Indigo Glass Octahedron (Left Top) -->
        <div class="absolute top-[35%] -left-[8%] size-8 rounded-xl bg-gradient-to-br from-indigo-500/70 to-purple-600/80 shadow-md border border-indigo-300/20 rotate-45 pointer-events-none animate-[spinSlow_16s_linear_infinite] z-10 flex items-center justify-center">
          <div class="size-3.5 border border-white/40 rounded-sm"></div>
        </div>

        <!-- Layer 1: Base Dashboard browser window mockup -->
        <div class="absolute w-[92%] h-[72%] bg-white border border-slate-200/70 rounded-[2.2rem] shadow-[0_30px_70px_rgba(148,163,184,0.18)] flex flex-col overflow-hidden transition-all duration-300 animate-[floatUp_11s_ease-in-out_infinite] z-20">
          <!-- Window Titlebar -->
          <div class="h-10 px-5 bg-slate-50/80 border-b border-slate-100 flex items-center justify-between shrink-0">
            <div class="flex items-center gap-1.5">
              <span class="size-2 rounded-full bg-rose-400 shadow-sm"></span>
              <span class="size-2 rounded-full bg-amber-400 shadow-sm"></span>
              <span class="size-2 rounded-full bg-emerald-400 shadow-sm"></span>
            </div>
            <!-- Interactive URL search bar indicator -->
            <div class="bg-slate-200/50 rounded-md py-0.5 px-4 text-[9px] text-slate-400 font-semibold tracking-wider font-mono">
              大陆通服务大厅
            </div>
            <div class="size-2.5 rounded bg-slate-300/60"></div>
          </div>
          <!-- Mock grid Content components -->
          <div class="flex-1 p-5.5 grid grid-cols-3 gap-4 bg-gradient-to-b from-slate-50/30 to-white">
            <div class="col-span-2 space-y-4 text-left">
              <div class="flex gap-3">
                <!-- Color-rich micro analytics circle widget -->
                <div class="size-14 rounded-2xl bg-gradient-to-tr from-blue-50 to-indigo-100/40 flex items-center justify-center text-blue-600 border border-blue-100 shadow-3xs relative overflow-hidden shrink-0">
                  <div class="absolute inset-[8%] rounded-full border-4 border-slate-100/40 border-t-blue-500/90 animate-spin" style="animation-duration: 4s;"></div>
                  <svg class="size-5 text-indigo-500 shadow-sm" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                    <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
                    <path d="M22 12A10 10 0 0 0 12 2v10z" />
                  </svg>
                </div>
                <!-- Mini indicators progress -->
                <div class="flex-1 min-w-0 space-y-2 pt-1">
                  <div class="flex items-center justify-between">
                    <div class="h-3.5 w-20 bg-slate-800 rounded-md"></div>
                    <span class="size-3 bg-emerald-500 rounded-full animate-ping" style="animation-duration: 2.2s;"></span>
                  </div>
                  <div class="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div class="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" style="width: 72%;"></div>
                  </div>
                </div>
              </div>
              <div class="space-y-2">
                <div class="h-2 w-[90%] bg-slate-100 rounded-md"></div>
                <div class="flex items-center gap-1.5">
                  <span class="px-2 py-0.5 bg-blue-50/80 border border-blue-150 rounded text-[9px] font-black text-blue-600">高效提速</span>
                  <span class="px-2 py-0.5 bg-purple-50/80 border border-purple-150 rounded text-[9px] font-black text-purple-600">多端集成</span>
                  <span class="px-2 py-0.5 bg-emerald-50/80 border border-emerald-150 rounded text-[9px] font-black text-emerald-600">云合规</span>
                </div>
                <div class="h-2 w-[45%] bg-slate-100 rounded-md"></div>
              </div>
            </div>
            <!-- Sidebar list widget mockup -->
            <div class="bg-gradient-to-b from-white to-slate-50/80 border border-slate-200/50 rounded-2.5rem p-3.5 flex flex-col items-center justify-center gap-2.5 shadow-3xs">
              <div class="size-9 rounded-2xl bg-amber-50 border border-amber-200/70 flex items-center justify-center text-amber-500 shadow-sm">
                <svg class="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              </div>
              <div class="h-2 w-14 bg-slate-350 rounded-sm"></div>
              <div class="h-1.5 w-10 bg-slate-200 rounded-sm"></div>
              <div class="h-1.5 w-6 bg-slate-100 rounded-sm"></div>
            </div>
          </div>
        </div>

        <!-- Layer 2: Overlapping Active Window Mockup (Foreground Layer - Charts & Live statistics) -->
        <div class="absolute bottom-[4%] right-[0%] w-[70%] h-[52%] bg-white/95 backdrop-blur-md border border-slate-200/80 rounded-[2rem] shadow-[0_30px_60px_rgba(100,116,139,0.22)] flex flex-col overflow-hidden animate-[floatDown_8s_ease-in-out_infinite] z-30 transform hover:scale-[1.02] transition duration-300">
          <div class="h-9 px-4.5 bg-slate-50 border-b border-slate-100 flex items-center justify-between shrink-0">
            <div class="flex items-center gap-1">
              <span class="size-1.5 rounded-full bg-rose-400"></span>
              <span class="size-1.5 rounded-full bg-amber-400"></span>
              <span class="size-1.5 rounded-full bg-emerald-400"></span>
            </div>
            <!-- Title with sparkle -->
            <span class="text-[9px] font-black text-slate-800 flex items-center gap-1 uppercase">
              <i class="el-icon-odometer text-blue-500 font-black"></i> 企业效率追踪
            </span>
            <div class="size-1.5 rounded-full bg-sky-400"></div>
          </div>
          <!-- Bar charts and active stats elements -->
          <div class="flex-1 p-4.5 flex flex-col justify-between bg-white text-left gap-3">
            <div class="flex items-center justify-between">
              <div class="flex flex-col">
                <span class="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider">实时生产力提升率</span>
                <span class="text-base font-black text-slate-800 leading-tight">+359.8%</span>
              </div>
              <!-- +28.4% badge graphic -->
              <span class="px-2 py-0.5 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 text-[10px] font-black text-white shadow-3xs flex items-center gap-0.5">
                <i class="el-icon-caret-top"></i> 28.4%
              </span>
            </div>

            <div class="flex items-end justify-between gap-3 h-[45px] pb-1.5">
              <!-- Ring chart mockup inside foreground -->
              <div class="size-10 rounded-full border-[6px] border-slate-100 border-t-indigo-500 border-r-amber-400 flex items-center justify-center shrink-0 shadow-3xs">
                <div class="size-1.5 rounded-full bg-indigo-500 animate-ping"></div>
              </div>
              
              <!-- Color elements list bar graphs with breathing animations -->
              <div class="flex items-end gap-2 flex-1 justify-end h-full">
                <div class="w-2 bg-gradient-to-t from-blue-200 to-blue-400 rounded-full shadow-3xs" style="animation: barPulse 3s ease-in-out infinite;"></div>
                <div class="w-2.5 bg-gradient-to-t from-emerald-300 to-teal-400 rounded-full shadow-3xs" style="animation: barPulseSecond 3.8s ease-in-out infinite;"></div>
                <div class="w-2 bg-gradient-to-t from-orange-300 to-amber-400 rounded-full shadow-3xs animate-pulse" style="animation: barPulseThird 2.5s ease-in-out infinite;"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Layer 3: Overlapping Multiple Folders Element (Lower Left - matching original yellow folder but stacked colorful index cards) -->
        <div class="absolute bottom-[6%] left-[-4%] bg-amber-50/95 border border-amber-200/80 rounded-[1.5rem] p-4.5 flex items-center gap-3.5 shadow-md animate-[floatUp_7s_ease-in-out_infinite] z-40 transform hover:rotate-3 transition duration-300">
          <!-- Stacked colorful virtual paper index cards behind folder -->
          <div class="absolute -top-1.5 left-6 w-14 h-4 bg-teal-400/90 rounded-t-lg shadow-sm -z-10 rotate-[-15deg] flex items-center justify-center text-[7px] text-white font-extrabold px-1 truncate border border-teal-300/30">报告</div>
          <div class="absolute -top-2 left-14 w-12 h-4 bg-rose-400/90 rounded-t-lg shadow-sm -z-20 rotate-[12deg] flex items-center justify-center text-[7px] text-white font-extrabold px-1 truncate border border-rose-300/30">申请</div>
          
          <!-- Primary yellow Folder graphics -->
          <div class="size-9 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-400 flex items-center justify-center text-white shrink-0 shadow-md">
            <svg class="size-5.5 drop-shadow-sm" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
            </svg>
          </div>
          <!-- Left tags with text micro mockup -->
          <div class="text-left font-sans">
            <div class="h-2.5 w-16 bg-amber-900/60 rounded-md mb-1.5"></div>
            <div class="flex items-center gap-1">
              <span class="size-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <div class="h-1.5 w-10 bg-amber-900/35 rounded-xs"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Left Foot Note -->
      <div class="relative z-10 text-slate-400 text-[11px] font-medium">
        © 2026 大陆通数字有限公司. 版权所有
      </div>
    </div>

    <!-- Right Hand: Authentication Form Panel -->
    <div class="flex-1 flex flex-col justify-center items-center px-6 py-12 md:p-16 bg-slate-50/20 backdrop-blur-3xl relative overflow-hidden">
      <!-- High-tech grid overlay and radiant light aura typical of futuristic dashboards -->
      <div class="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:32px_32px] opacity-60 pointer-events-none"></div>
      <div class="absolute -top-32 -right-32 size-96 bg-blue-100/30 rounded-full blur-[100px] pointer-events-none"></div>
      <div class="absolute -bottom-30 -left-10 size-80 bg-indigo-100/20 rounded-full blur-[90px] pointer-events-none"></div>

      <!-- Top edge info helper in mobile / Brand Header at the Top -->
      <div class="md:absolute md:top-12 md:left-12 lg:left-16 flex items-center gap-3 text-left w-full max-w-[360px] md:max-w-none mb-8 md:mb-0 select-none">
        <div class="size-9 rounded-xl bg-[#1e293b] flex items-center justify-center text-white shadow-sm ring-4 ring-slate-150">
          <svg class="size-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-.554-8.243-1.557m0 0A8.96 8.96 0 003 12c0 .894.131 1.758.375 2.583m15.686-2.583A8.96 8.96 0 0121 12c0 .894-.131 1.758-.375 2.583m-17.25 0a11.95 11.95 0 0117.25 0" />
          </svg>
        </div>
        <div>
          <span class="text-sm font-black tracking-wide text-slate-800 uppercase block">大陆通 · 数字化智能管控平台</span>
        </div>
      </div>

      <div class="w-full max-w-[360px] space-y-8 flex flex-col text-left z-10 relative">
        <!-- Main Form Headline with dynamic security state -->
        <div class="space-y-2 select-none">
          <h2 class="text-[24px] font-black tracking-tight text-slate-900">
            欢迎登录系统
          </h2>
          <p class="text-[12px] text-slate-400 font-medium">输入账号和密码即可直接进入数字化工作台。</p>
        </div>

        <!-- Form fields and credentials -->
        <div class="space-y-5">
          <!-- Username Input Row -->
          <div class="space-y-1.5 flex flex-col text-left group">
            <span class="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5 select-none">
              <i class="el-icon-user text-xs text-blue-500 font-bold"></i> 账户名称
            </span>
            <div class="relative flex items-center">
              <input
                type="text"
                v-model="username"
                placeholder="请输入您的账号"
                id="username-field"
                class="w-full bg-white/60 border border-slate-200 rounded-2xl py-3 pl-4 pr-10 text-slate-800 text-[13px] font-bold outline-none transition-all duration-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 shadow-3xs hover:border-slate-300"
                :class="username ? 'border-blue-200/80 bg-white/90 shadow-[0_4px_16px_rgba(59,130,246,0.06)]' : ''"
              />
              <!-- Real-time Validation Checkmark when filled -->
              <span v-if="username" class="absolute right-4 text-emerald-500 flex items-center justify-center text-xs">
                <i class="el-icon-circle-check font-black"></i>
              </span>
            </div>
          </div>

          <!-- Password Input Row -->
          <div class="space-y-1.5 flex flex-col text-left group">
            <span class="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5 select-none">
              <i class="el-icon-lock text-xs text-blue-500 font-bold"></i> 登录密码
            </span>
            <div class="relative flex items-center">
              <input
                :type="showPassword ? 'text' : 'password'"
                v-model="password"
                placeholder="请输入您的密码"
                id="password-field"
                class="w-full bg-white/60 border border-slate-200 rounded-2xl py-3 pl-4 pr-10 text-slate-800 text-[13px] outline-none transition-all duration-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 shadow-3xs hover:border-slate-300"
                :class="password ? 'border-blue-200/80 bg-white/90 shadow-[0_4px_16px_rgba(59,130,246,0.06)] font-mono font-bold' : 'font-sans'"
              />
              <!-- Toggle password visibility button overlay -->
              <button
                @click="showPassword = !showPassword"
                class="absolute right-3 top-2.5 size-7 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700 flex items-center justify-center transition-colors cursor-pointer select-none"
              >
                <i :class="showPassword ? 'el-icon-view' : 'el-icon-minus'" class="text-sm"></i>
              </button>
            </div>
          </div>

          <!-- Terms Agreement checkbox row -->
          <div class="flex items-start gap-2.5 select-none pt-1">
            <input
              type="checkbox"
              id="agreement"
              v-model="agreed"
              class="mt-[2px] accent-blue-600 rounded text-blue-600 size-3.5 border-slate-200 focus:ring-0 cursor-pointer transition-all hover:scale-105"
            />
            <label for="agreement" class="text-[11px] text-slate-500 font-medium leading-relaxed cursor-pointer">
              我已阅读并同意
              <a href="javascript:void(0)" class="text-blue-600 font-extrabold hover:underline">《服务使用指南》</a> 和 
              <a href="javascript:void(0)" class="text-blue-600 font-extrabold hover:underline">《隐私保护政策》</a>
            </label>
          </div>

          <!-- Active actions / login button -->
          <div class="space-y-4 pt-3">
            <button
              @click="handleManualLogin"
              :disabled="loading"
              class="w-full py-3 px-5 rounded-2xl text-center text-[12px] font-black transition-all duration-300 focus:outline-none flex items-center justify-center gap-2 select-none"
              :class="canLoginBtn 
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-500/20 active:scale-98 cursor-pointer' 
                : 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200/50'"
            >
              <span v-if="loading" class="flex items-center gap-2">
                <i class="el-icon-loading animate-spin"></i> 安全验证中...
              </span>
              <span v-else class="flex items-center gap-1.5">
                登录到数字化控制台 <i class="el-icon-right font-black"></i>
              </span>
            </button>

            <!-- Divider or text -->
            <div class="relative flex py-1 items-center select-none">
              <div class="flex-grow border-t border-slate-100/80"></div>
              <span class="flex-shrink mx-4 text-[9px] text-slate-400 font-extrabold tracking-widest uppercase">快捷通道</span>
              <div class="flex-grow border-t border-slate-100/80"></div>
            </div>

            <!-- Mobile quick OTP entry -->
            <button
              @click="handleAlternativeLogin"
              class="w-full py-2.5 px-4 rounded-xl border border-slate-200 text-center text-slate-700 text-[11px] font-extrabold bg-white hover:bg-slate-50 hover:border-slate-350 hover:shadow-3xs transition-all duration-200 cursor-pointer active:scale-98 flex items-center justify-center gap-1.5"
            >
              <i class="el-icon-mobile-phone text-slate-500"></i>
              短信验证码快速登录
            </button>
          </div>
        </div>

        <!-- Forget password link -->
        <div class="flex items-center justify-between select-none pt-2 text-[11px]">
          <span class="text-slate-400 font-medium flex items-center gap-1">
            <i class="el-icon-info text-xs"></i>
            测试账号: like1998
          </span>
          <a
            href="javascript:void(0)"
            @click="handleForgetPass"
            class="text-slate-400 hover:text-blue-600 font-extrabold transition-all hover:underline"
          >
            无法登录或忘记密码？
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue, { defineComponent, ref, computed } from 'vue';

export default defineComponent({
  name: 'LoginPage',
  setup(props, { emit }) {
    // Fill credentials as represented in the screenshot for supreme ease of use
    const username = ref('like1998');
    const password = ref('•••••••••');
    const agreed = ref(false);
    const showPassword = ref(false);
    const loading = ref(false);

    // Dynamic color change based on filling
    const canLoginBtn = computed(() => {
      return username.value.trim().length > 0 && password.value.trim().length > 0;
    });

    const handleManualLogin = () => {
      // Validate Agreement Checkbox
      if (!agreed.value) {
        (Vue as any).prototype.$message({
          message: '请阅读并勾选同意《服务协议》和《隐私政策》',
          type: 'warning'
        });
        return;
      }

      if (!username.value.trim() || !password.value.trim()) {
        (Vue as any).prototype.$message({
          message: '请输入有效账户名和登录密码',
          type: 'error'
        });
        return;
      }

      loading.value = true;
      setTimeout(() => {
        loading.value = false;
        // Broadcast local storage setting
        localStorage.setItem('isLoggedIn', 'true');
        emit('login-success');

        (Vue as any).prototype.$message({
          message: '登录成功，欢迎使用大陆通！已为您恢复高可用工作流',
          type: 'success'
        });
      }, 1000);
    };

    const handleAlternativeLogin = () => {
      if (!agreed.value) {
        (Vue as any).prototype.$message({
          message: '请阅读并勾选同意《服务协议》和《隐私政策》',
          type: 'warning'
        });
        return;
      }

      (Vue as any).prototype.$message({
        message: '极速短信登录模块准备中... 已为您快捷登录当前缓存会话',
        type: 'info'
      });
      
      loading.value = true;
      setTimeout(() => {
        loading.value = false;
        localStorage.setItem('isLoggedIn', 'true');
        emit('login-success');
      }, 800);
    };

    const handleForgetPass = () => {
      (Vue as any).prototype.$message({
        message: '密码找回与重置功能请联系您所在级组的企业网络安全中心 (SOC)',
        type: 'info'
      });
    };

    return {
      username,
      password,
      agreed,
      showPassword,
      loading,
      canLoginBtn,
      handleManualLogin,
      handleAlternativeLogin,
      handleForgetPass
    };
  }
});
</script>

<style scoped>
/* Custom advanced luxury floating & tracking animations overrides */

@keyframes floatUp {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-14px) rotate(1.5deg);
  }
}

@keyframes floatDown {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(12px) rotate(-1.5deg);
  }
}

@keyframes orbit {
  0% {
    transform: translate(0, 0) scale(1) rotate(0deg);
  }
  50% {
    transform: translate(8px, -12px) scale(1.04) rotate(4deg);
  }
  100% {
    transform: translate(0, 0) scale(1) rotate(0deg);
  }
}

@keyframes barPulse {
  0%, 100% {
    height: 35%;
  }
  50% {
    height: 65%;
  }
}

@keyframes barPulseSecond {
  0%, 100% {
    height: 75%;
  }
  50% {
    height: 95%;
  }
}

@keyframes barPulseThird {
  0%, 100% {
    height: 60%;
  }
  50% {
    height: 38%;
  }
}

@keyframes spinSlow {
  from {
    transform: rotate(45deg);
  }
  to {
    transform: rotate(405deg);
  }
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(-8%) rotate(12deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: translateY(0) rotate(12deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
}
</style>
