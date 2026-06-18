<template>
  <div class="space-y-6">
    <!-- Overview Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none">
      <div>
        <h2 class="text-xl font-bold text-stone-800">数智企业标准知识库</h2>
        <p class="text-sm text-stone-500 mt-0.5">面向全员公开的企业标准规范、质量检验标准与考勤细则汇总</p>
      </div>

      <div class="relative">
        <i class="el-icon-search absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 font-bold"></i>
        <input
          type="text"
          v-model="docSearch"
          placeholder="搜索规范、考勤细则或品鉴指引..."
          class="w-full sm:w-64 pl-9 pr-3 py-1.5 bg-white border border-stone-200/80 rounded-xl text-xs outline-none focus:ring-1 focus:ring-blue-100"
        />
      </div>
    </div>

    <!-- Main Grid Layout -->
    <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <!-- Categories Sidebar -->
      <div class="bg-white border border-stone-200 p-4 rounded-3xl shadow-xs h-fit space-y-1 select-none font-sans text-left">
        <h3 class="text-[10px] font-extrabold text-stone-405 uppercase tracking-widest px-2 mb-3 flex items-center gap-1.5">
          <i class="el-icon-folder text-stone-400 text-sm"></i>
          知识库标准大类
        </h3>
        <button
          v-for="cat in categories"
          :key="cat"
          @click="selectedCategory = cat"
          :class="[
            selectedCategory === cat
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-stone-505 hover:text-stone-850 hover:bg-stone-50'
          ]"
          class="w-full text-left px-3.5 py-3 text-xs font-bold rounded-xl transition-all flex items-center justify-between cursor-pointer"
        >
          <span>{{ cat }}</span>
          <span :class="[selectedCategory === cat ? 'text-blue-100 font-extrabold' : 'text-stone-400 font-bold']" class="text-[10px]">
            {{ getDocCountByCat(cat) }}
          </span>
        </button>
      </div>

      <!-- Docs grid (3 cols right side) -->
      <div class="lg:col-span-3 space-y-4 font-sans">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            v-for="doc in filteredDocs"
            :key="doc.id"
            @click="activeDocId = doc.id"
            class="bg-white border border-stone-200 hover:border-blue-300 p-5 rounded-3xl shadow-xs hover:shadow-sm transition-all cursor-pointer flex flex-col justify-between duration-300 group text-left"
          >
            <div>
              <div class="flex justify-between items-center mb-3 select-none">
                <span class="text-[9px] font-extrabold text-blue-500 bg-blue-50 px-2.5 py-0.5 rounded-md uppercase tracking-wider">
                  {{ doc.category }}
                </span>
                <span class="text-[9px] text-stone-400 font-bold flex items-center gap-0.5">
                  <i class="el-icon-view text-xs"></i>
                  已阅读: {{ doc.readCount }} 次
                </span>
              </div>

              <h3 class="text-xs font-extrabold text-stone-800 group-hover:text-blue-600 transition-colors leading-normal mb-2">
                {{ doc.title }}
              </h3>
              <p class="text-[10px] text-stone-500 font-bold leading-relaxed line-clamp-3 mb-4">
                {{ doc.content.replace(/[#*`\-]/g, '').trim() }}
              </p>
            </div>

            <div class="flex justify-between items-center border-t border-stone-100 pt-3.5 text-[10px] text-stone-400 font-bold select-none">
              <span class="flex items-center gap-1">
                <i class="el-icon-date text-xs text-stone-300"></i>
                发布：{{ doc.time }}
              </span>
              <span class="text-blue-600 font-extrabold flex items-center gap-0.5 group-hover:translate-x-1 transition-all">
                点击阅读全文 ➔
              </span>
            </div>
          </div>
        </div>

        <div v-if="filteredDocs.length === 0" class="text-center py-12 font-bold text-stone-400 text-xs italic select-none">
          知识库中未检索到契合筛选要求与检索目标的文件制度。
        </div>
      </div>
    </div>

    <!-- Article Detail overlay dialog modal popup -->
    <div
      v-if="activeDoc"
      class="fixed inset-0 bg-stone-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in font-sans"
    >
      <div class="bg-white max-w-2xl w-full rounded-2xl p-6 shadow-2xl relative flex flex-col max-h-[85vh]">
        <button
          @click="activeDocId = null"
          class="absolute top-4 right-4 size-7.5 flex items-center justify-center text-stone-450 hover:text-stone-700 bg-stone-50 hover:bg-stone-100 rounded-full border border-stone-150 cursor-pointer"
        >
          <i class="el-icon-close"></i>
        </button>

        <div class="pb-4 border-b border-stone-200 text-left select-none">
          <span class="text-[9px] font-extrabold text-blue-500 bg-blue-50 px-2.5 py-0.5 rounded-md uppercase tracking-wider block w-fit mb-2">
            {{ activeDoc.category }}
          </span>
          <h3 class="text-sm font-extrabold text-stone-850 leading-normal flex items-center gap-1.5">
            <i class="el-icon-document text-blue-600 font-semibold text-lg"></i>
            {{ activeDoc.title }}
          </h3>
          <p class="text-[10px] text-stone-400 font-bold mt-1.5">
            信息发布：{{ activeDoc.time }} &bull; 合规内审办签署 &bull; 终审固化
          </p>
        </div>

        <!-- Scrollable text entry -->
        <div class="flex-1 overflow-y-auto py-5 pr-2 border-b border-stone-100 text-left scrollbar-hide">
          <div class="text-xs text-stone-600 leading-relaxed space-y-4 whitespace-pre-line font-bold font-sans">
            {{ activeDoc.content }}
          </div>
        </div>

        <div class="flex gap-2 justify-end pt-4 select-none">
          <button
            @click="activeDocId = null"
            class="bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl px-5 py-2.5 transition-colors cursor-pointer"
          >
            我已知晓，关闭页面
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, computed } from 'vue';
import { initialKnowledgeBase } from '../mockData';

export default defineComponent({
  name: 'KnowledgeBase',
  setup() {
    const docSearch = ref('');
    const selectedCategory = ref('全部');
    const activeDocId = ref<string | null>(null);

    const categories = ['全部', '员工规范', '财务制度', '安全与质检'];

    const filteredDocs = computed(() => {
      const search = docSearch.value.trim().toLowerCase();
      const cat = selectedCategory.value;

      return initialKnowledgeBase.filter(doc => {
        const matchesCategory = cat === '全部' || doc.category === cat;
        const matchesSearch = doc.title.toLowerCase().includes(search) ||
                            doc.content.toLowerCase().includes(search);
        return matchesCategory && matchesSearch;
      });
    });

    const activeDoc = computed(() => {
      return initialKnowledgeBase.find(doc => doc.id === activeDocId.value) || null;
    });

    const getDocCountByCat = (cat: string) => {
      if (cat === '全部') return initialKnowledgeBase.length;
      return initialKnowledgeBase.filter(d => d.category === cat).length;
    };

    return {
      docSearch,
      selectedCategory,
      activeDocId,
      categories,
      filteredDocs,
      activeDoc,
      getDocCountByCat
    };
  }
});
</script>
