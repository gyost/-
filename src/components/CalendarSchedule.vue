<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none">
      <div>
        <h2 class="text-xl font-bold text-stone-800">团队日常与看板计划</h2>
        <p class="text-sm text-stone-500 mt-0.5">多栏式可视看板，帮助张总以及团队跟踪运营核心成果</p>
      </div>

      <div class="flex items-center gap-2">
        <div class="relative">
          <i class="el-icon-search absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 font-bold"></i>
          <input
            type="text"
            v-model="taskSearch"
            placeholder="检索计划关键词..."
            class="pl-9 pr-3 py-1.5 bg-white border border-stone-200/80 rounded-xl text-xs outline-none focus:ring-1 focus:ring-blue-100"
          />
        </div>

        <button
          @click="showAddForm = !showAddForm"
          class="flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-sm cursor-pointer transition-all hover:-translate-y-0.5"
        >
          <i class="el-icon-plus"></i>
          分配新任务
        </button>
      </div>
    </div>

    <!-- Task creation form collapsible template -->
    <div
      v-if="showAddForm"
      class="bg-white border border-blue-200/80 rounded-3xl p-5 shadow-md flex flex-col gap-4 animate-fade-in text-left"
    >
      <div class="flex justify-between items-center pb-2 border-b border-stone-100 font-sans select-none">
        <h3 class="text-sm font-extrabold text-stone-800 flex items-center gap-2">
          <i class="el-icon-document-add text-blue-600 text-lg"></i>
          指派/分配新任务项
        </h3>
        <button
          type="button"
          @click="showAddForm = false"
          class="size-7 flex items-center justify-center text-stone-400 hover:text-stone-700 bg-stone-50 hover:bg-stone-100 rounded-full cursor-pointer"
        >
          <i class="el-icon-close"></i>
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="space-y-1">
          <label class="text-[11px] font-bold text-stone-500">任务名称或标题 *</label>
          <input
            type="text"
            required
            v-model="title"
            placeholder="例如：审核一季度财务报账凭据单..."
            class="w-full bg-stone-50 border border-stone-200 rounded-xl text-xs px-3.5 py-2.5 outline-none focus:bg-white"
          />
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="space-y-1">
            <label class="text-[11px] font-bold text-stone-500">截止日期 *</label>
            <input
              type="date"
              v-model="dueDate"
              class="w-full bg-stone-50 border border-stone-200 rounded-xl text-xs px-3 py-2 outline-none focus:bg-white"
            />
          </div>

          <div class="space-y-1">
            <label class="text-[11px] font-bold text-stone-500">优先级划分</label>
            <select
              v-model="priority"
              class="w-full bg-stone-50 border border-stone-200 rounded-xl text-xs px-3 py-2.5 outline-none focus:bg-white cursor-pointer"
            >
              <option value="high">❌ 高优 (Priority HR)</option>
              <option value="medium">⚡ 中级 (Medium)</option>
              <option value="low">☕ 备用/低 (Low)</option>
            </select>
          </div>
        </div>
      </div>

      <div class="space-y-1">
        <label class="text-[11px] font-bold text-stone-500">具体任务要求及协作人说明</label>
        <textarea
          v-model="description"
          placeholder="请输入相关操作规范或参与会诊名单信息..."
          rows="2"
          class="w-full bg-stone-50 border border-stone-200 rounded-xl text-xs p-3 outline-none focus:bg-white"
        />
      </div>

      <div class="flex justify-end gap-2">
        <button
          type="button"
          @click="showAddForm = false"
          class="bg-stone-100 hover:bg-stone-200 text-stone-600 font-bold text-xs rounded-xl px-4 py-2 transition-colors cursor-pointer"
        >
          取消
        </button>
        <button
          @click="handleCreateTask"
          class="bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl px-5 py-2 transition-colors cursor-pointer"
        >
          确立分配
        </button>
      </div>
    </div>

    <!-- Kanban columns list -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- TODO -->
      <div class="bg-stone-50 border border-stone-200/50 p-4 rounded-3xl flex flex-col min-h-[450px]">
        <div class="flex justify-between items-center mb-3 px-1 select-none">
          <div class="flex items-center gap-1.5">
            <span class="size-2.5 bg-rose-500 rounded-full" />
            <span class="text-xs font-black text-stone-800">待处理项目 ({{ todoTasks.length }})</span>
          </div>
          <span class="text-[10px] bg-stone-100 text-stone-650 font-extrabold px-2 py-0.5 rounded-md">待开启</span>
        </div>

        <div class="space-y-3 flex-1 overflow-y-auto max-h-[500px] pr-1">
          <div v-for="t in todoTasks" :key="t.id" class="bg-white border border-stone-200/60 p-4 rounded-2xl hover:border-blue-300 transition-all shadow-sm group relative text-left">
            <div class="flex justify-between items-start gap-2 mb-1.5 select-none">
              <span :class="getPriorityClass(t.priority)" class="text-[9px] font-extrabold px-1.5 py-0.5 rounded-md">
                {{ priorityLabel(t.priority) }}
              </span>
              <button @click="deleteTask(t.id)" class="opacity-0 group-hover:opacity-100 text-stone-300 hover:text-rose-500 transition-opacity cursor-pointer">
                <i class="el-icon-delete"></i>
              </button>
            </div>
            <h4 class="text-xs font-extrabold text-stone-850 leading-normal mb-1">{{ t.title }}</h4>
            <p class="text-[10px] text-stone-500 font-bold leading-relaxed mb-3.5 whitespace-pre-line">{{ t.description }}</p>
            <div class="flex items-center justify-between border-t border-stone-100 pt-2.5 select-none">
              <span class="text-[9px] text-stone-400 font-bold flex items-center gap-1">
                <i class="el-icon-time text-stone-300 text-xs"></i>
                截止: {{ t.dueDate }}
              </span>
              <button @click="moveTask(t.id, 'doing')" class="bg-blue-50 hover:bg-blue-500 text-blue-500 hover:text-white size-6 rounded-lg flex items-center justify-center cursor-pointer border border-blue-100 transition-colors">
                <i class="el-icon-right"></i>
              </button>
            </div>
          </div>
          <p v-if="todoTasks.length === 0" class="text-center py-8 font-bold text-stone-400 text-[11px] italic select-none">占时没有安排项目。</p>
        </div>
      </div>

      <!-- DOING -->
      <div class="bg-stone-50 border border-stone-200/50 p-4 rounded-3xl flex flex-col min-h-[450px]">
        <div class="flex justify-between items-center mb-3 px-1 select-none">
          <div class="flex items-center gap-1.5">
            <span class="size-2.5 bg-blue-500 rounded-full animate-ping" />
            <span class="text-xs font-black text-stone-800">进行中推进 ({{ doingTasks.length }})</span>
          </div>
          <span class="text-[10px] bg-blue-50 text-blue-650 font-extrabold px-2 py-0.5 rounded-md">执行中</span>
        </div>

        <div class="space-y-3 flex-1 overflow-y-auto max-h-[500px] pr-1">
          <div v-for="t in doingTasks" :key="t.id" class="bg-white border border-stone-200/60 p-4 rounded-2xl hover:border-blue-300 transition-all shadow-sm group relative text-left">
            <div class="flex justify-between items-start gap-2 mb-1.5 select-none">
              <span :class="getPriorityClass(t.priority)" class="text-[9px] font-extrabold px-1.5 py-0.5 rounded-md">
                {{ priorityLabel(t.priority) }}
              </span>
              <button @click="deleteTask(t.id)" class="opacity-0 group-hover:opacity-100 text-stone-300 hover:text-rose-500 transition-opacity cursor-pointer">
                <i class="el-icon-delete"></i>
              </button>
            </div>
            <h4 class="text-xs font-extrabold text-stone-850 leading-normal mb-1">{{ t.title }}</h4>
            <p class="text-[10px] text-stone-500 font-bold leading-relaxed mb-3.5 whitespace-pre-line">{{ t.description }}</p>
            <div class="flex items-center justify-between border-t border-stone-100 pt-2.5 select-none">
              <span class="text-[9px] text-stone-400 font-bold flex items-center gap-1">
                <i class="el-icon-time text-stone-300 text-xs"></i>
                截止: {{ t.dueDate }}
              </span>
              <div class="flex gap-1.5">
                <button @click="moveTask(t.id, 'todo')" class="bg-stone-50 hover:bg-stone-100 size-6 rounded-lg text-stone-500 flex items-center justify-center cursor-pointer border border-[#eee]">
                  <i class="el-icon-back"></i>
                </button>
                <button @click="moveTask(t.id, 'done')" class="bg-blue-50 hover:bg-blue-500 text-blue-500 hover:text-white size-6 rounded-lg flex items-center justify-center cursor-pointer border border-blue-100 transition-colors">
                  <i class="el-icon-check"></i>
                </button>
              </div>
            </div>
          </div>
          <p v-if="doingTasks.length === 0" class="text-center py-8 font-bold text-stone-400 text-[11px] italic select-none">暂无执行任务中。</p>
        </div>
      </div>

      <!-- DONE -->
      <div class="bg-stone-50 border border-stone-200/50 p-4 rounded-3xl flex flex-col min-h-[450px]">
        <div class="flex justify-between items-center mb-3 px-1 select-none">
          <div class="flex items-center gap-1.5">
            <span class="size-2.5 bg-emerald-500 rounded-full" />
            <span class="text-xs font-black text-stone-850">已完成归档 ({{ doneTasks.length }})</span>
          </div>
          <span class="text-[10px] bg-emerald-50 text-emerald-650 font-extrabold px-2 py-0.5 rounded-md">归底完成</span>
        </div>

        <div class="space-y-3 flex-1 overflow-y-auto max-h-[500px] pr-1">
          <div v-for="t in doneTasks" :key="t.id" class="bg-white border border-stone-200/60 p-4 rounded-2xl hover:border-blue-300 transition-all shadow-sm group relative text-left">
            <div class="flex justify-between items-start gap-2 mb-1.5 select-none">
              <span :class="getPriorityClass(t.priority)" class="text-[9px] font-extrabold px-1.5 py-0.5 rounded-md">
                {{ priorityLabel(t.priority) }}
              </span>
              <button @click="deleteTask(t.id)" class="opacity-0 group-hover:opacity-100 text-stone-300 hover:text-rose-500 transition-opacity cursor-pointer">
                <i class="el-icon-delete"></i>
              </button>
            </div>
            <h4 class="text-xs font-extrabold text-stone-850 leading-normal mb-1 line-through text-stone-400 font-sans">{{ t.title }}</h4>
            <p class="text-[10px] text-stone-400 font-bold leading-relaxed mb-3.5 whitespace-pre-line">{{ t.description }}</p>
            <div class="flex items-center justify-between border-t border-stone-100 pt-2.5 select-none">
              <span class="text-[9px] text-stone-400 font-bold flex items-center gap-1">
                <i class="el-icon-time text-stone-300 text-xs"></i>
                截止: {{ t.dueDate }}
              </span>
              <button @click="moveTask(t.id, 'doing')" class="bg-stone-50 hover:bg-stone-100 size-6 rounded-lg text-stone-500 flex items-center justify-center cursor-pointer border border-[#eee]">
                <i class="el-icon-back"></i>
              </button>
            </div>
          </div>
          <p v-if="doneTasks.length === 0" class="text-center py-8 font-bold text-stone-400 text-[11px] italic select-none">暂无归档事务。</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue, { defineComponent, ref, computed } from 'vue';

export default defineComponent({
  name: 'CalendarSchedule',
  props: {
    tasks: {
      type: Array,
      required: true,
    }
  },
  setup(props, { emit }) {
    const taskSearch = ref('');
    const showAddForm = ref(false);

    // Form entries
    const title = ref('');
    const description = ref('');
    const priority = ref<'low' | 'medium' | 'high'>('medium');
    const dueDate = ref('2026-06-03');

    const filteredTasks = computed(() => {
      const search = taskSearch.value.trim().toLowerCase();
      const list = (props.tasks as any[]);
      if (!search) return list;
      return list.filter(t => t.title.toLowerCase().includes(search) || t.description.toLowerCase().includes(search));
    });

    const todoTasks = computed(() => filteredTasks.value.filter(t => t.status === 'todo'));
    const doingTasks = computed(() => filteredTasks.value.filter(t => t.status === 'doing'));
    const doneTasks = computed(() => filteredTasks.value.filter(t => t.status === 'done'));

    const moveTask = (id: string, newStatus: 'todo' | 'doing' | 'done') => {
      const list = (props.tasks as any[]).map(t => {
        if (t.id === id) {
          return { ...t, status: newStatus };
        }
        return t;
      });
      emit('update-tasks', list);
      (Vue as any).prototype.$message({
        message: '计划状态已同步更新',
        type: 'success'
      });
    };

    const deleteTask = (id: string) => {
      const list = (props.tasks as any[]).filter(t => t.id !== id);
      emit('update-tasks', list);
      (Vue as any).prototype.$message({
        message: '计划已被扣减销项',
        type: 'info'
      });
    };

    const handleCreateTask = () => {
      if (!title.value.trim()) {
        (Vue as any).prototype.$message({
          message: '请输入任务标题！',
          type: 'error'
        });
        return;
      }

      const newTask = {
        id: 'task_' + Date.now(),
        title: title.value.trim(),
        description: description.value.trim(),
        status: 'todo',
        priority: priority.value,
        dueDate: dueDate.value
      };

      const list = [newTask, ...(props.tasks as any[])];
      emit('update-tasks', list);

      // Reset
      title.value = '';
      description.value = '';
      priority.value = 'medium';
      dueDate.value = '2026-06-03';
      showAddForm.value = false;

      (Vue as any).prototype.$message({
        message: '指派新任务成功，已告知相关责任人！',
        type: 'success'
      });
    };

    const getPriorityClass = (pri: string) => {
      if (pri === 'high') return 'bg-rose-50 text-rose-600 border border-rose-100';
      if (pri === 'medium') return 'bg-blue-50 text-blue-600 border border-blue-100';
      return 'bg-stone-100 text-stone-605 border border-stone-200';
    };

    const priorityLabel = (pri: string) => {
      if (pri === 'high') return '高阶紧急';
      if (pri === 'medium') return '中等正常';
      return '低/备选';
    };

    return {
      taskSearch,
      showAddForm,
      title,
      description,
      priority,
      dueDate,
      todoTasks,
      doingTasks,
      doneTasks,
      moveTask,
      deleteTask,
      handleCreateTask,
      getPriorityClass,
      priorityLabel
    };
  }
});
</script>
