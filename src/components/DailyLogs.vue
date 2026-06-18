<template>
  <div class="space-y-6">
    <!-- Top action header bar -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none">
      <div>
        <h2 class="text-xl font-bold text-stone-800">团队日志分享交流</h2>
        <p class="text-sm text-stone-500 mt-0.5">推进跨部门透明沟通，大家可在日志区内点赞讨论与协作改进</p>
      </div>

      <div class="flex items-center gap-2">
        <div class="relative">
          <i class="el-icon-search absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 font-bold"></i>
          <input
            type="text"
            v-model="logSearch"
            placeholder="检索日志发表人与内容..."
            class="pl-9 pr-3 py-1.5 bg-white border border-stone-200/80 rounded-xl text-xs outline-none focus:ring-1 focus:ring-blue-100"
          />
        </div>

        <button
          @click="showEditor = !showEditor"
          class="flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-xs cursor-pointer transition-all hover:-translate-y-0.5"
        >
          <i class="el-icon-plus"></i>
          撰写日志
        </button>
      </div>
    </div>

    <!-- Editor Block Form -->
    <div
      v-if="showEditor"
      class="bg-white border border-blue-200 rounded-3xl p-5 shadow-lg flex flex-col gap-4 animate-fade-in text-left font-sans"
    >
      <div class="flex justify-between items-center pb-2 border-b border-stone-100 select-none">
        <h3 class="text-sm font-extrabold text-stone-800 flex items-center gap-2">
          <i class="el-icon-edit text-blue-600 text-lg"></i>
          今天又是奋斗的一天 &bull; 撰写并公开发布工作总结
        </h3>
        <button
          type="button"
          @click="showEditor = false"
          class="size-7 flex items-center justify-center text-stone-400 hover:text-stone-700 bg-stone-50 hover:bg-stone-100 rounded-full cursor-pointer"
        >
          <i class="el-icon-close"></i>
        </button>
      </div>

      <!-- Log unit period toggle buttons -->
      <div class="flex bg-stone-100 p-1 rounded-xl self-start gap-1 select-none">
        <button
          v-for="type in ['daily', 'weekly', 'monthly']"
          :key="type"
          type="button"
          @click="selectedType = type"
          :class="[
            selectedType === type
              ? 'bg-white text-blue-600 shadow-xs'
              : 'text-stone-500 hover:text-stone-850'
          ]"
          class="px-3 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer"
        >
          {{ type === 'daily' ? '工作日报 📝' : type === 'weekly' ? '部门周报 📊' : '月度总结 🏆' }}
        </button>
      </div>

      <div class="space-y-4">
        <div class="space-y-1">
          <label class="text-[11px] font-bold text-stone-500 uppercase tracking-wider block">1. 今日已完成工作与产出 *</label>
          <textarea
            required
            rows="3"
            v-model="doneText"
            placeholder="例如: 1. 校对一车间QMS质量传感器状态。\n2. 完成财务二季度福利结底会商..."
            class="w-full bg-stone-50 border border-stone-200 rounded-xl text-xs p-3 outline-none focus:bg-white"
          />
        </div>

        <div class="space-y-1">
          <label class="text-[11px] font-bold text-stone-500 uppercase tracking-wider block">2. 明日计划推进安排</label>
          <textarea
            rows="2"
            v-model="todoText"
            placeholder="例如: 沟通质检部看板工艺参数打通，优化IoT释放状态..."
            class="w-full bg-stone-50 border border-stone-200 rounded-xl text-xs p-3 outline-none focus:bg-white"
          />
        </div>

        <div class="space-y-1">
          <label class="text-[11px] font-bold text-stone-500 uppercase tracking-wider block">3. 需协调卡点或工作备注</label>
          <textarea
            rows="2"
            v-model="problemsText"
            placeholder="例如: 暂且无外部卡点，车间触屏待保养..."
            class="w-full bg-stone-50 border border-stone-200 rounded-xl text-xs p-3 outline-none focus:bg-white"
          />
        </div>
      </div>

      <div class="flex justify-end gap-2 border-t border-stone-100 pt-3">
        <button
          type="button"
          @click="showEditor = false"
          class="bg-stone-100 hover:bg-stone-200 text-stone-605 font-bold text-xs rounded-xl px-4 py-2 transition-colors cursor-pointer"
        >
          取消
        </button>
        <button
          @click="handleCreateLog"
          class="bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl px-5 py-2 transition-colors cursor-pointer shadow-sm shadow-blue-100"
        >
          公开发布
        </button>
      </div>
    </div>

    <!-- Tab filter lists -->
    <div class="flex bg-white p-1 rounded-2xl border border-stone-200/60 overflow-x-auto scrollbar-hide gap-1 select-none font-sans">
      <button
        v-for="type in ['all', 'daily', 'weekly', 'monthly']"
        :key="type"
        @click="logType = type"
        :class="[
          logType === type
            ? 'bg-blue-600 text-white shadow-sm'
            : 'text-stone-500 hover:text-stone-850 hover:bg-stone-50'
        ]"
        class="px-4 py-2 text-xs font-extrabold rounded-xl transition-all cursor-pointer whitespace-nowrap"
      >
        {{ type === 'all' ? '全部日志 📁' : type === 'daily' ? '今日日报 📝' : type === 'weekly' ? '部门周报 📊' : '月度总结 🏆' }}
      </button>
    </div>

    <!-- Logs feed stream list -->
    <div class="space-y-4">
      <div
        v-for="log in filteredLogs"
        :key="log.id"
        class="bg-white border border-stone-200/65 rounded-3xl p-5 shadow-sm space-y-4 hover:shadow-md transition-shadow text-left"
      >
        <div class="flex justify-between items-start">
          <div class="flex items-center gap-3">
            <img
              :src="log.authorAvatar"
              :alt="log.author"
              class="size-11 rounded-full border border-stone-200 object-cover select-none"
              referrerPolicy="no-referrer"
            />
            <div>
              <h4 class="text-sm font-extrabold text-stone-850 select-none">
                {{ log.author }}
                <span class="text-stone-400 text-[10px] font-bold">&bull; {{ log.authorTitle }}</span>
              </h4>
              <p class="text-[10px] text-stone-400 font-bold mt-0.5 select-none animate-none">
                发布于：{{ log.date }} &bull; {{ getLogCategoryLabel(log.type) }}
              </p>
            </div>
          </div>

          <span class="text-[9px] bg-stone-100 text-stone-500 font-extrabold px-2 py-1 rounded-md tracking-wider select-none">
            安全提呈
          </span>
        </div>

        <!-- content elements -->
        <div class="bg-stone-50 rounded-2xl p-4 border border-stone-150/40 text-xs space-y-3 font-sans">
          <div v-if="log.content.done">
            <span class="font-extrabold text-[#111] block mb-1">✅ 核心工作产出：</span>
            <div
              v-if="isHtmlContent(log.content.done)"
              v-html="log.content.done"
              class="text-stone-600 leading-relaxed font-bold space-y-1"
            />
            <p v-else class="text-stone-606 leading-relaxed font-bold whitespace-pre-wrap">{{ log.content.done }}</p>
          </div>

          <div v-if="log.content.todo" class="border-t border-stone-200/40 my-2 pt-2">
            <span class="font-extrabold text-stone-855 block mb-1">🚀 明日日程计划：</span>
            <div
              v-if="isHtmlContent(log.content.todo)"
              v-html="log.content.todo"
              class="text-stone-650 leading-relaxed font-bold space-y-1"
            />
            <p v-else class="text-stone-606 leading-relaxed font-bold whitespace-pre-wrap">{{ log.content.todo }}</p>
          </div>

          <div v-if="log.content.problems" class="border-t border-stone-200/40 my-2 pt-2">
            <span class="font-extrabold text-rose-600 block mb-1">⚠️ 协调卡点与问题解决：</span>
            <div
              v-if="isHtmlContent(log.content.problems)"
              v-html="log.content.problems"
              class="text-stone-650 leading-relaxed font-bold space-y-1"
            />
            <p v-else class="text-stone-606 leading-relaxed font-bold whitespace-pre-wrap">{{ log.content.problems }}</p>
          </div>
        </div>

        <!-- Interaction actions row -->
        <div class="flex items-center justify-between border-t border-stone-100 pt-3 select-none">
          <div class="flex items-center gap-4 text-xs font-bold font-sans">
            <button
              @click="toggleLikeLog(log.id)"
              :class="[log.likedByMe ? 'text-rose-500 scale-105' : 'text-stone-400 hover:text-rose-500']"
              class="flex items-center gap-1 transition-all cursor-pointer"
            >
              <i class="el-icon-star-on text-base" :class="[log.likedByMe ? 'text-rose-500' : 'text-stone-300']"></i>
              <span>{{ log.likes }} 赞同</span>
            </button>

            <span class="flex items-center gap-1 text-stone-400">
              <i class="el-icon-chat-square text-base text-stone-300"></i>
              <span>{{ log.comments.length }} 条对谈评论</span>
            </span>
          </div>
        </div>

        <!-- Dialog commenting panel -->
        <div v-if="log.comments && log.comments.length > 0" class="bg-stone-50/50 rounded-2xl p-3 border border-stone-150/40 space-y-3 text-left">
          <div v-for="com in log.comments" :key="com.id" class="flex gap-2.5 text-xs border-b border-stone-100/40 pb-2 last:border-0 last:pb-0">
            <img :src="com.avatar" alt="Avatar-com" class="size-6 rounded-full self-start object-cover" referrerPolicy="no-referrer" />
            <div>
              <p class="font-extrabold text-stone-800">
                {{ com.author }}
                <span class="text-[10px] text-stone-400 font-bold ml-1.5">{{ com.time }}</span>
              </p>
              <p class="text-stone-600 font-semibold mt-0.5">{{ com.text }}</p>
            </div>
          </div>
        </div>

        <!-- Fast Add Comment Field -->
        <form @submit.prevent="submitComment(log.id)" class="flex gap-2">
          <input
            type="text"
            v-model="commentDrafts[log.id]"
            placeholder="写一句鼓励的话或针对该日志发表意见..."
            class="flex-1 bg-stone-50 border border-stone-200 rounded-xl text-[11px] px-3 py-2 outline-none focus:bg-white"
          />
          <button
            type="submit"
            class="bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-[11px] rounded-xl px-4 py-1.5 transition-colors cursor-pointer shrink-0"
          >
            评论
          </button>
        </form>
      </div>

      <div v-if="filteredLogs.length === 0" class="text-center py-12 font-bold text-stone-400 text-xs italic select-none">
        未搜索到匹配类别或检索内容的同僚日志。
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue, { defineComponent, ref, computed, watch } from 'vue';

export default defineComponent({
  name: 'DailyLogs',
  props: {
    logs: {
      type: Array,
      required: true,
    },
    autoOpenEditor: {
      type: Boolean,
      default: false,
    }
  },
  setup(props, { emit }) {
    const logType = ref<'all' | 'daily' | 'weekly' | 'monthly'>('all');
    const logSearch = ref('');
    const showEditor = ref(false);

    // Form states
    const doneText = ref('');
    const todoText = ref('');
    const problemsText = ref('');
    const selectedType = ref<'daily' | 'weekly' | 'monthly'>('daily');

    // comment models indexed by logId
    const commentDrafts = ref<{ [key: string]: string }>({});

    // Watch autoOpenEditor shortcut trigger from sidebar
    watch(() => props.autoOpenEditor, (newVal) => {
      if (newVal) {
        showEditor.value = true;
        emit('reset-editor-trigger');
      }
    }, { immediate: true });

    const filteredLogs = computed(() => {
      const search = logSearch.value.trim().toLowerCase();
      const type = logType.value;
      const list = (props.logs as any[]);

      return list.filter(log => {
        const matchesType = type === 'all' || log.type === type;
        const matchesSearch = log.author.toLowerCase().includes(search) ||
                            log.content.done.toLowerCase().includes(search);
        return matchesType && matchesSearch;
      });
    });

    const getLogCategoryLabel = (type: string) => {
      if (type === 'daily') return '工作日报';
      if (type === 'weekly') return '部门周报';
      return '月度工作总结';
    };

    const isHtmlContent = (text: string) => {
      return /<[a-z][\s\S]*>/i.test(text);
    };

    const toggleLikeLog = (logId: string) => {
      const list = (props.logs as any[]).map(log => {
        if (log.id === logId) {
          const liked = !log.likedByMe;
          return {
            ...log,
            likedByMe: liked,
            likes: liked ? log.likes + 1 : log.likes - 1
          };
        }
        return log;
      });
      emit('update-logs', list);
    };

    const submitComment = (logId: string) => {
      const text = (commentDrafts.value[logId] || '').trim();
      if (!text) return;

      const newComment = {
        id: 'com_' + Date.now(),
        author: '张建国',
        avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=John&backgroundColor=f5f5f4',
        text,
        time: '刚刚'
      };

      const list = (props.logs as any[]).map(log => {
        if (log.id === logId) {
          return {
            ...log,
            comments: [...log.comments, newComment]
          };
        }
        return log;
      });

      emit('update-logs', list);
      
      // Clear draft
      Vue.set(commentDrafts.value, logId, '');
      (Vue as any).prototype.$message({
        message: '对对谈留言已成功固化发布！',
        type: 'success'
      });
    };

    const handleCreateLog = () => {
      if (!doneText.value.trim()) {
        (Vue as any).prototype.$message({
          message: '工作总结内容不能为空！',
          type: 'error'
        });
        return;
      }

      const newLog = {
        id: 'log_' + Date.now(),
        author: '张建国',
        authorTitle: '运营总监',
        authorAvatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=John&backgroundColor=f5f5f4',
        type: selectedType.value,
        date: new Date().toISOString().split('T')[0],
        content: {
          done: doneText.value.trim(),
          todo: todoText.value.trim(),
          problems: problemsText.value.trim()
        },
        likes: 0,
        likedByMe: false,
        comments: []
      };

      const list = [newLog, ...(props.logs as any[])];
      emit('update-logs', list);

      // Reset
      doneText.value = '';
      todoText.value = '';
      problemsText.value = '';
      showEditor.value = false;

      (Vue as any).prototype.$message({
        message: '全新日志已成功提报并同步给各归宿部门成员！',
        type: 'success'
      });
    };

    return {
      logType,
      logSearch,
      showEditor,
      doneText,
      todoText,
      problemsText,
      selectedType,
      commentDrafts,
      filteredLogs,
      getLogCategoryLabel,
      isHtmlContent,
      toggleLikeLog,
      submitComment,
      handleCreateLog
    };
  }
});
</script>
