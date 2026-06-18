<template>
  <div class="space-y-6">
    <!-- Overview Header -->
    <div class="select-none">
      <h2 class="text-xl font-bold text-stone-800">企业工作审批中心</h2>
      <p class="text-sm text-stone-500 mt-0.5">多级联动财务、印章及行政审批工具。支持添加、实时批复、同意及驳回管理。</p>
    </div>

    <!-- Main Grid: Form Submission on Left, Pending List on Right -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      <!-- Left side: Form submission (Spans 5 cols) -->
      <div class="lg:col-span-5 bg-white border border-stone-200 p-5 rounded-3xl h-fit">
        <h3 class="text-sm font-extrabold text-stone-800 flex items-center gap-2 mb-4 pb-2 border-b border-stone-100 select-none">
          <i class="el-icon-document-add text-blue-600 text-lg"></i>
          发起/呈请新公开发布事项流程
        </h3>

        <!-- Form category tabs switch -->
        <div class="flex bg-stone-100 p-1 rounded-xl mb-4 gap-1 select-none">
          <button
            v-for="tab in ['leave', 'expense', 'stamp']"
            :key="tab"
            @click="activeFormTab = tab"
            :class="[
              activeFormTab === tab
                ? 'bg-white text-blue-600 shadow-xs'
                : 'text-stone-500 hover:text-stone-850'
            ]"
            class="flex-1 py-1.5 text-[11px] font-bold rounded-lg transition-all cursor-pointer"
          >
            {{ tab === 'leave' ? '调休请假 🗓️' : tab === 'expense' ? '差旅报账 💰' : '用印公盖 🔑' }}
          </button>
        </div>

        <form @submit.prevent="submitRequest" class="space-y-4">
          <!-- LEAVE -->
          <div v-if="activeFormTab === 'leave'" class="space-y-3 text-left">
            <div class="grid grid-cols-2 gap-3">
              <div class="space-y-1">
                <label class="text-[10px] font-bold text-stone-500 uppercase">休假折算天数 *</label>
                <input
                  type="text"
                  v-model="leaveDays"
                  class="w-full bg-stone-50 border border-stone-200 rounded-xl text-xs px-3 py-2.5 outline-none focus:bg-white"
                />
              </div>
              <div class="space-y-1">
                <label class="text-[10px] font-bold text-stone-500 uppercase">请假时段节点 *</label>
                <input
                  type="text"
                  v-model="leaveDates"
                  class="w-full bg-stone-50 border border-stone-200 rounded-xl text-xs px-3 py-2.5 outline-none focus:bg-white"
                />
              </div>
            </div>

            <div class="space-y-1">
              <label class="text-[10px] font-bold text-stone-500 uppercase font-sans">调休假具体原因要求主述 *</label>
              <textarea
                required
                rows="3"
                v-model="leaveReason"
                placeholder="请输入请假说明，安排好轮班保障交付..."
                class="w-full bg-stone-50 border border-stone-200 rounded-xl text-xs p-3 outline-none focus:bg-white font-medium"
              />
            </div>
          </div>

          <!-- EXPENSE -->
          <div v-if="activeFormTab === 'expense'" class="space-y-3 text-left">
            <div class="space-y-1">
              <label class="text-[10px] font-bold text-stone-500 uppercase">核销报账总金额 (元) *</label>
              <input
                type="text"
                required
                v-model="expenseAmount"
                class="w-full bg-stone-50 border border-stone-200 rounded-xl text-xs px-3 py-2.5 outline-none focus:bg-white"
              />
            </div>

            <div class="space-y-1">
              <label class="text-[10px] font-bold text-stone-500 uppercase">报销科目款说明及备注说明 *</label>
              <textarea
                required
                rows="3"
                v-model="expenseReason"
                placeholder="请输入款项购买流转细节，发票附件及目数..."
                class="w-full bg-stone-50 border border-stone-200 rounded-xl text-xs p-3 outline-none focus:bg-white font-medium"
              />
            </div>
          </div>

          <!-- STAMP -->
          <div v-if="activeFormTab === 'stamp'" class="space-y-3 text-left">
            <div class="space-y-1">
              <label class="text-[10px] font-bold text-stone-500 uppercase">印章加盖种类 *</label>
              <select
                v-model="stampType"
                class="w-full bg-stone-50 border border-stone-200 rounded-xl text-xs px-3 py-2.5 outline-none focus:bg-white cursor-pointer"
              >
                <option value="公司公章">公司公章 (法人印章主章)</option>
                <option value="财务专用章">财务专用章 (发税签章核实)</option>
                <option value="合同专用章">合同专用章 (销售契约签署)</option>
                <option value="法定代表人名章">法人私印签章</option>
              </select>
            </div>

            <div class="space-y-1">
              <label class="text-[10px] font-bold text-stone-500 uppercase">合同契约文件名称主目 *</label>
              <input
                type="text"
                required
                v-model="stampDocName"
                placeholder="例如: 《2026年广州仓库补充物料供销契约双份》..."
                class="w-full bg-stone-50 border border-stone-200 rounded-xl text-xs px-3 py-2.5 outline-none focus:bg-white"
              />
            </div>
          </div>

          <button
            type="submit"
            class="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-[12px] rounded-2xl cursor-pointer shadow-md shadow-blue-150 transition-colors"
          >
            发布提聘公示请示
          </button>
        </form>
      </div>

      <!-- Right side: Workflows tracking checklist (Spans 7 cols) -->
      <div class="lg:col-span-7 bg-white border border-stone-200 p-5 rounded-3xl shadow-sm space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-100 pb-3 select-none">
          <h3 class="text-xs font-extrabold text-stone-400 uppercase tracking-widest flex items-center gap-1.5">
            <i class="el-icon-time text-[#ccc] text-sm"></i>
            全线审批提报追踪
          </h3>

          <div class="flex bg-stone-100 p-0.5 rounded-xl border border-stone-200/50 scale-95 font-sans">
            <button
              v-for="status in ['all', 'pending', 'approved', 'rejected']"
              :key="status"
              @click="filterStatus = status"
              :class="[
                filterStatus === status
                  ? 'bg-blue-500 text-white shadow-xs font-black'
                  : 'text-stone-500 hover:text-stone-850'
              ]"
              class="px-2.5 py-1 text-[10px] font-extrabold rounded-lg whitespace-nowrap cursor-pointer transition-colors"
            >
              {{ status === 'all' ? '全部' : status === 'pending' ? '待理' : status === 'approved' ? '已过' : '已驳' }}
            </button>
          </div>
        </div>

        <div class="space-y-4 max-h-[580px] overflow-y-auto pr-1">
          <div
            v-for="apr in filteredApprovals"
            :key="apr.id"
            class="p-4 bg-stone-50/70 border border-stone-200 rounded-2xl space-y-3 hover:bg-blue-50/5 hover:border-blue-200 transition-all text-left font-sans"
          >
            <div class="flex justify-between items-start select-none">
              <div class="flex items-center gap-2.5">
                <img
                  :src="apr.applicantAvatar"
                  :alt="apr.applicant"
                  class="size-9 rounded-2xl border border-stone-202 object-cover shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 class="text-xs font-extrabold text-stone-850">
                    {{ apr.applicant }} &bull;
                    <span class="font-extrabold text-blue-600 ml-1">{{ apr.typeName }}</span>
                  </h4>
                  <span class="text-[10px] text-stone-400 font-bold block mt-0.5">提报时间: {{ apr.time }}</span>
                </div>
              </div>

              <span
                :class="[
                  apr.status === 'pending'
                    ? 'bg-amber-50 text-amber-600 border-amber-100'
                    : apr.status === 'approved'
                    ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                    : 'bg-rose-50 text-rose-600 border-rose-100'
                ]"
                class="text-[9px] font-extrabold px-2 py-0.5 rounded border"
              >
                {{ apr.status === 'pending' ? '待主管批复' : apr.status === 'approved' ? '审核通过' : '已驳回' }}
              </span>
            </div>

            <!-- Details body block -->
            <div class="bg-white rounded-xl p-3 border border-stone-200/50 text-xs text-stone-605 shadow-inner">
              <p class="whitespace-pre-wrap leading-relaxed font-semibold text-stone-600">{{ apr.details }}</p>
              <div v-if="apr.amount" class="text-[10px] text-blue-500 font-black mt-2 bg-blue-50/70 py-1 px-2 rounded-lg w-fit flex items-center gap-1 border border-blue-100/40 select-none">
                <i class="el-icon-tickets text-xs"></i>
                <span>数项参数: {{ apr.amount }}</span>
              </div>
            </div>

            <!-- Approver actions buttons -->
            <div v-if="apr.status === 'pending'" class="flex justify-end gap-2 pt-1 select-none">
              <button
                @click="decideApproval(apr.id, 'rejected')"
                class="flex cursor-pointer items-center gap-1 p-2 border border-stone-250 hover:bg-rose-50 text-rose-600 font-bold text-xs rounded-xl transition-all"
              >
                <i class="el-icon-close text-xs text-rose-500"></i>
                <span>驳回申请</span>
              </button>
              
              <button
                @click="decideApproval(apr.id, 'approved')"
                class="flex cursor-pointer items-center gap-1 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <i class="el-icon-check text-xs text-white"></i>
                <span>同意批复</span>
              </button>
            </div>
          </div>

          <div v-if="filteredApprovals.length === 0" class="text-center py-12 font-bold text-stone-400 text-xs italic select-none">
            未寻找到契合该分类栏目的呈报公文流程。
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script lang="ts">
import Vue, { defineComponent, ref, computed } from 'vue';

export default defineComponent({
  name: 'Approvals',
  props: {
    approvals: {
      type: Array,
      required: true,
    }
  },
  setup(props, { emit }) {
    const filterStatus = ref<'all' | 'pending' | 'approved' | 'rejected'>('all');
    const activeFormTab = ref<'leave' | 'expense' | 'stamp'>('leave');

    // Fields
    const leaveDays = ref('2.5');
    const leaveDates = ref('2026-06-04 至 2026-06-06');
    const leaveReason = ref('');

    const expenseAmount = ref('1,250');
    const expenseReason = ref('');

    const stampType = ref('公司公章');
    const stampDocName = ref('');

    const filteredApprovals = computed(() => {
      const list = (props.approvals as any[]);
      const status = filterStatus.value;
      if (status === 'all') return list;
      return list.filter(a => a.status === status);
    });

    const decideApproval = (id: string, decision: 'approved' | 'rejected') => {
      const list = (props.approvals as any[]).map(a => {
        if (a.id === id) {
          return { ...a, status: decision };
        }
        return a;
      });
      emit('update-approvals', list);
      (Vue as any).prototype.$message({
        message: decision === 'approved' ? '公文流程核准通过通过！' : '该流程已被安全封存驳回。',
        type: decision === 'approved' ? 'success' : 'info'
      });
    };

    const submitRequest = () => {
      let type: 'leave' | 'expense' | 'stamp' = 'leave';
      let typeName = '休假调请说明';
      let amount = '';
      let details = '';

      if (activeFormTab.value === 'leave') {
        type = 'leave';
        typeName = '调休休假说明';
        amount = `${leaveDays.value}天`;
        details = `调休事由: ${leaveReason.value.trim() || '日常休假申请调整说明'}。约定休假天数共: ${leaveDays.value}天。预计请假期间：${leaveDates.value}。`;
      } else if (activeFormTab.value === 'expense') {
        type = 'expense';
        typeName = '差旅报销核对';
        amount = `${expenseAmount.value}元`;
        details = `报账事由: ${expenseReason.value.trim() || '日常出差会客户拜访核记'}。报账金额：${expenseAmount.value}元人民币（含普票与车程发票）。`;
      } else {
        type = 'stamp';
        typeName = '公司印章加盖申请';
        amount = stampDocName.value.trim() || '未加盖文件';
        details = `文件名称：${stampDocName.value.trim()}。印章挑选：${stampType.value}。申请对该主合同条款加盖受章备案。`;
      }

      const newApproval = {
        id: 'apr_' + Date.now(),
        applicant: '张建国',
        applicantAvatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=John&backgroundColor=f5f5f4',
        type,
        typeName,
        details,
        amount,
        status: 'pending',
        time: new Date().toISOString().replace('T', ' ').substring(0, 19)
      };

      const list = [newApproval, ...(props.approvals as any[])];
      emit('update-approvals', list);

      // Reset
      leaveReason.value = '';
      expenseReason.value = '';
      stampDocName.value = '';

      (Vue as any).prototype.$message({
        message: '您的工作呈请已分发给各部门会签领导核准！',
        type: 'success'
      });
    };

    return {
      filterStatus,
      activeFormTab,
      leaveDays,
      leaveDates,
      leaveReason,
      expenseAmount,
      expenseReason,
      stampType,
      stampDocName,
      filteredApprovals,
      decideApproval,
      submitRequest
    };
  }
});
</script>
