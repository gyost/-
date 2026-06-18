<template>
  <div class="flex flex-col border border-stone-200 rounded-2xl overflow-hidden focus-within:border-blue-400 focus-within:ring-1 focus-within:ring-blue-100 transition-all bg-white">
    <!-- 格式工具栏 (完美契合截图 layout) -->
    <div class="bg-stone-50 px-3 py-1.5 flex flex-wrap items-center gap-1 sm:gap-1.5 select-none border-b border-stone-150 relative z-30">
      
      <!-- 格式选择 (正文/H1/H2/H3) -->
      <div class="relative" @mouseleave="showFormatDropdown = false">
        <button
          type="button"
          @click="showFormatDropdown = !showFormatDropdown"
          class="px-2.5 py-1 bg-white border border-stone-200 rounded-lg flex items-center gap-1 text-stone-700 hover:bg-stone-50 active:bg-stone-100 transition-colors shadow-2xs cursor-pointer h-7"
        >
          <span class="text-[11px] font-black text-stone-800 leading-none">{{ currentFormatLabel }}</span>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="size-2.5 text-stone-500 shrink-0 transition-transform" :class="[showFormatDropdown ? 'rotate-180' : '']">
            <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
          </svg>
        </button>
        
        <!-- 格式下拉菜单 (正文，H1，H2，H3) -->
        <div
          v-if="showFormatDropdown"
          class="absolute left-0 mt-1 w-36 bg-white border border-stone-200 rounded-xl shadow-xl z-50 py-1.5 animate-in fade-in slide-in-from-top-1 duration-150 text-left"
        >
          <button
            v-for="opt in formatOptions"
            :key="opt.value"
            type="button"
            @click="selectFormat(opt.value)"
            class="w-full text-left px-3 py-2 hover:bg-stone-50 text-stone-800 text-[11px] font-bold flex items-center justify-between cursor-pointer"
          >
            <span :class="opt.class">{{ opt.label }}</span>
            <span v-if="currentFormat === opt.value" class="size-3.5 rounded-full bg-blue-500 flex items-center justify-center text-white text-[8px] shrink-0 font-bold">✓</span>
          </button>
        </div>
      </div>

      <span class="h-4.5 w-px bg-stone-200 mx-0.5"></span>

      <!-- 加粗 (B) -->
      <button
        type="button"
        @click="execRichCmd('bold')"
        title="加粗"
        class="size-7 rounded-lg flex items-center justify-center text-stone-700 hover:bg-stone-150 active:bg-stone-200 hover:text-stone-950 transition-colors cursor-pointer h-7"
      >
        <span class="font-extrabold text-[12px] font-sans">B</span>
      </button>

      <!-- 文本颜色 A -->
      <div class="relative" @mouseleave="showColorDropdown = false">
        <button
          type="button"
          @click="showColorDropdown = !showColorDropdown"
          title="字体颜色"
          class="size-7 rounded-lg flex flex-col items-center justify-center text-stone-700 hover:bg-stone-150 active:bg-stone-200 transition-colors cursor-pointer relative h-7"
        >
          <span class="font-bold text-[11px] font-sans leading-tight">A</span>
          <span class="w-3.5 h-[2px] rounded-full mt-[2px]" :style="{ backgroundColor: currentTextColor }"></span>
        </button>
        
        <!-- 文本颜色选择菜单 -->
        <div
          v-if="showColorDropdown"
          class="absolute left-0 mt-1 w-[124px] bg-white border border-stone-200 rounded-xl shadow-xl z-50 p-2 grid grid-cols-4 gap-1.5 animate-in fade-in duration-100 text-left"
        >
          <button
            v-for="color in colorOptions"
            :key="color"
            type="button"
            @click="selectColor(color)"
            class="size-5 rounded-md border border-stone-200/60 flex items-center justify-center cursor-pointer transition-transform hover:scale-110 active:scale-95"
            :style="{ backgroundColor: color }"
          >
            <span v-if="currentTextColor === color" class="text-white text-[7px] font-black">✓</span>
          </button>
        </div>
      </div>

      <!-- 斜体 (I) -->
      <button
        type="button"
        @click="execRichCmd('italic')"
        title="斜体"
        class="size-7 rounded-lg flex items-center justify-center text-stone-700 hover:bg-stone-150 active:bg-stone-200 hover:text-stone-950 transition-colors cursor-pointer h-7"
      >
        <span class="italic font-serif font-black text-[12px]">I</span>
      </button>

      <!-- 删除线 (S) -->
      <button
        type="button"
        @click="execRichCmd('strikeThrough')"
        title="删除线"
        class="size-7 rounded-lg flex items-center justify-center text-stone-700 hover:bg-stone-150 active:bg-stone-200 hover:text-stone-950 transition-colors cursor-pointer h-7"
      >
        <span class="line-through text-[11px] font-bold font-sans">S</span>
      </button>

      <span class="h-4.5 w-px bg-stone-200 mx-0.5"></span>

      <!-- 无序列表 (UL) -->
      <button
        type="button"
        @click="execRichCmd('insertUnorderedList')"
        title="无序列表"
        class="size-7 rounded-lg flex items-center justify-center text-stone-700 hover:bg-stone-150 active:bg-stone-200 hover:text-stone-950 transition-colors cursor-pointer h-7"
      >
        <svg viewBox="0 0 24 24" class="size-4.5 fill-none stroke-current" stroke-width="2.2" stroke-linecap="round">
          <line x1="8" y1="6" x2="21" y2="6"></line>
          <line x1="8" y1="12" x2="21" y2="12"></line>
          <line x1="8" y1="18" x2="21" y2="18"></line>
          <circle cx="4" cy="6" r="1.2" fill="currentColor"></circle>
          <circle cx="4" cy="12" r="1.2" fill="currentColor"></circle>
          <circle cx="4" cy="18" r="1.2" fill="currentColor"></circle>
        </svg>
      </button>

      <!-- 有序列表 (OL) -->
      <button
        type="button"
        @click="execRichCmd('insertOrderedList')"
        title="有序列表"
        class="size-7 rounded-lg flex items-center justify-center text-stone-700 hover:bg-stone-150 active:bg-stone-200 hover:text-stone-950 transition-colors cursor-pointer h-7"
      >
        <svg viewBox="0 0 24 24" class="size-4.5 fill-none stroke-current" stroke-width="2.2" stroke-linecap="round">
          <line x1="9" y1="6" x2="21" y2="6"></line>
          <line x1="9" y1="12" x2="21" y2="12"></line>
          <line x1="9" y1="18" x2="21" y2="18"></line>
          <text x="3" y="8" font-size="7.5" font-family="sans-serif" font-weight="900" fill="currentColor" stroke="none">1</text>
          <text x="3" y="14" font-size="7.5" font-family="sans-serif" font-weight="900" fill="currentColor" stroke="none">2</text>
          <text x="3" y="20" font-size="7.5" font-family="sans-serif" font-weight="900" fill="currentColor" stroke="none">3</text>
        </svg>
      </button>

      <!-- 减少缩进 outdent -->
      <button
        type="button"
        @click="execRichCmd('outdent')"
        title="减少缩进"
        class="size-7 rounded-lg flex items-center justify-center text-stone-600 hover:bg-stone-150 active:bg-stone-200 hover:text-stone-950 transition-colors cursor-pointer h-7"
      >
        <svg viewBox="0 0 24 24" class="size-4.5 fill-none stroke-current" stroke-width="2.2" stroke-linecap="round">
          <polyline points="7 10 3 12 7 14"></polyline>
          <line x1="21" y1="12" x2="11" y2="12"></line>
          <line x1="21" y1="6" x2="11" y2="6"></line>
          <line x1="21" y1="18" x2="11" y2="18"></line>
          <line x1="3" y1="12" x2="11" y2="12"></line>
        </svg>
      </button>

      <!-- 增加缩进 indent -->
      <button
        type="button"
        @click="execRichCmd('indent')"
        title="增加缩进"
        class="size-7 rounded-lg flex items-center justify-center text-stone-600 hover:bg-stone-150 active:bg-stone-200 hover:text-stone-950 transition-colors cursor-pointer h-7"
      >
        <svg viewBox="0 0 24 24" class="size-4.5 fill-none stroke-current" stroke-width="2.2" stroke-linecap="round">
          <polyline points="11 10 15 12 11 14"></polyline>
          <line x1="21" y1="12" x2="15" y2="12"></line>
          <line x1="21" y1="6" x2="7" y2="6"></line>
          <line x1="21" y1="18" x2="7" y2="18"></line>
          <line x1="3" y1="12" x2="15" y2="12"></line>
        </svg>
      </button>

      <!-- 快速段落模板套用 -->
      <button 
        v-if="showTemplateButton"
        type="button" 
        @click="insertTemplate" 
        class="px-2 py-1 rounded-lg text-[9px]/none font-black bg-gradient-to-r from-blue-50 to-indigo-50 text-[#1D81FF] border border-blue-150/40 hover:from-blue-100 hover:to-indigo-100 transition-all cursor-pointer flex items-center gap-1 shrink-0 ml-auto leading-none h-7"
      >
        ✨ {{ templateButtonText }}
      </button>
    </div>

    <!-- 可编辑输入区 (完美适配样式与高度) -->
    <div
      ref="richEditorRef"
      contenteditable="true"
      class="w-full min-h-[140px] max-h-[220px] overflow-y-auto outline-none focus:bg-white font-medium px-3.5 py-3 text-stone-750 font-sans leading-relaxed whitespace-normal relative input-rich-editor text-xs"
      :placeholder="placeholder"
      @blur="syncRichContent"
      @input="syncRichContent"
    ></div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, computed, watch, onMounted } from 'vue';

export default defineComponent({
  name: 'RichTextEditor',
  props: {
    modelValue: {
      type: String,
      default: ''
    },
    placeholder: {
      type: String,
      default: '请输入内容...'
    },
    showTemplateButton: {
      type: Boolean,
      default: true
    },
    templateButtonText: {
      type: String,
      default: '套用规范文档模板'
    },
    templateHtml: {
      type: String,
      default: '<div><strong>【业务现状与具体困扰】</strong></div><div>主要在系统录入、或者日常多部门交叉汇总时遇到由于数据无法批量实时导入，造成手工翻看等流程阻塞，每月大约累计为此耗费4-5个工时。</div><div><br></div><div><strong>【期望达到的改造效果】</strong></div><div>希望在原列表一键打通即时搜索/智能比对纠偏检测/异常警示卡点提示，整体效率达到秒级同步反馈。</div>'
    }
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const richEditorRef = ref<HTMLElement | null>(null);
    const showFormatDropdown = ref(false);
    const showColorDropdown = ref(false);
    const currentFormat = ref('p');
    const currentTextColor = ref('#1E293B');

    const formatOptions = [
      { value: 'p', label: '正文', class: 'font-normal text-[11px] text-stone-700' },
      { value: 'h1', label: '标题 1', class: 'font-extrabold text-[15px] text-stone-900' },
      { value: 'h2', label: '标题 2', class: 'font-bold text-[13px] text-stone-850' },
      { value: 'h3', label: '标题 3', class: 'font-semibold text-xs text-stone-800' }
    ];

    const colorOptions = [
      '#1E293B', '#1D81FF', '#10B981', '#EF4444', 
      '#F59E0B', '#8B5CF6', '#EC4899', '#000000'
    ];

    const currentFormatLabel = computed(() => {
      const found = formatOptions.find(o => o.value === currentFormat.value);
      return found ? found.label : '正文';
    });

    const execRichCmd = (cmd: string, val: string | undefined = undefined) => {
      document.execCommand(cmd, false, val);
      syncRichContent();
    };

    const syncRichContent = () => {
      if (richEditorRef.value) {
        emit('update:modelValue', richEditorRef.value.innerHTML);
      }
    };

    const selectFormat = (tag: string) => {
      currentFormat.value = tag;
      showFormatDropdown.value = false;
      const tagWithBrackets = `<${tag}>`;
      execRichCmd('formatBlock', tagWithBrackets);
    };

    const selectColor = (color: string) => {
      currentTextColor.value = color;
      showColorDropdown.value = false;
      execRichCmd('foreColor', color);
    };

    const insertTemplate = () => {
      if (richEditorRef.value) {
        richEditorRef.value.innerHTML = props.templateHtml;
        syncRichContent();
      }
    };

    // Watch for external modelValue updates (e.g., component reset or initial load)
    watch(
      () => props.modelValue,
      (newVal) => {
        if (richEditorRef.value && richEditorRef.value.innerHTML !== newVal) {
          richEditorRef.value.innerHTML = newVal || '';
        }
      }
    );

    onMounted(() => {
      if (richEditorRef.value) {
        richEditorRef.value.innerHTML = props.modelValue || '';
      }
    });

    return {
      richEditorRef,
      showFormatDropdown,
      showColorDropdown,
      currentFormat,
      currentTextColor,
      formatOptions,
      colorOptions,
      currentFormatLabel,
      execRichCmd,
      syncRichContent,
      selectFormat,
      selectColor,
      insertTemplate
    };
  }
});
</script>

<style scoped>
/* 富文本内容展示微调 */
.input-rich-editor :deep(h1) {
  font-size: 1.45rem;
  font-weight: 800;
  margin-top: 0.65rem;
  margin-bottom: 0.4rem;
  line-height: 1.3;
  color: #0f172a;
}
.input-rich-editor :deep(h2) {
  font-size: 1.25rem;
  font-weight: 750;
  margin-top: 0.55rem;
  margin-bottom: 0.35rem;
  line-height: 1.35;
  color: #1e293b;
}
.input-rich-editor :deep(h3) {
  font-size: 1.1rem;
  font-weight: 700;
  margin-top: 0.45rem;
  margin-bottom: 0.3rem;
  line-height: 1.4;
  color: #334155;
}
.input-rich-editor :deep(ul) {
  list-style-type: disc !important;
  padding-left: 1.25rem !important;
  margin-top: 0.25rem;
  margin-bottom: 0.4rem;
}
.input-rich-editor :deep(ol) {
  list-style-type: decimal !important;
  padding-left: 1.25rem !important;
  margin-top: 0.25rem;
  margin-bottom: 0.4rem;
}
.input-rich-editor :deep(p) {
  margin-bottom: 0.35rem;
}
.input-rich-editor :deep(div) {
  margin-bottom: 0.2rem;
}

/* Placeholder behavior inside contenteditable */
.input-rich-editor:empty::before {
  content: attr(placeholder);
  color: #a8a29e;
  font-weight: 500;
  cursor: text;
}
</style>
