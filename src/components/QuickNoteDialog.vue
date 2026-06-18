<template>
  <el-dialog
    :visible.sync="visible"
    width="540px"
    top="6vh"
    custom-class="rounded-[2rem] font-sans overflow-hidden border border-stone-200/60 shadow-2xl"
    append-to-body
    @close="handleClose"
  >
    <!-- Custom Header Title Slot to raise standard to extreme polished tier -->
    <div slot="title" class="flex items-center gap-3 select-none pb-1">
      <div class="bg-blue-600 text-white rounded-2xl p-2.5 flex items-center justify-center shadow-lg shadow-blue-500/10">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-edit"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
      </div>
      <div>
        <div class="flex items-center gap-2">
          <span class="text-base font-black text-stone-900 tracking-tight">快捷工作速记</span>
        </div>
      </div>
    </div>

    <!-- Main Content Area -->
    <div class="flex flex-col gap-5 text-left font-sans -mt-2">
      
      <!-- Content Area (快速记录) -->
      <div class="flex flex-col gap-1.5">
        <div class="flex items-center justify-between">
          <label class="text-[10px] font-extrabold text-stone-400 uppercase tracking-widest flex items-center gap-1 select-none">
            <span class="size-1.5 bg-blue-600 rounded-full"></span>
            快速记录 <span class="text-rose-500">*</span>
          </label>
          <button 
            type="button"
            @click="insertTimestamp"
            class="text-[10px] text-blue-600 hover:text-blue-800 font-bold hover:underline cursor-pointer flex items-center gap-0.5 transition-colors select-none"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            插入当前时间戳
          </button>
        </div>
        <div class="relative">
          <textarea
            rows="8"
            placeholder="随时记录突发灵感、待办要点或会议摘要..."
            v-model="form.content"
            class="w-full bg-stone-50/70 border border-stone-200 hover:border-stone-300 rounded-2xl text-xs outline-none focus:bg-white focus:border-blue-600 focus:shadow-3xs focus:ring-4 focus:ring-blue-100/50 font-medium px-4 py-3.5 resize-none transition-all duration-200"
          ></textarea>
        </div>
      </div>

      <!-- File Drag and Drop Attachment styled for supreme aesthetics -->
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
          :on-change="handleFileChange"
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
          name="list" 
          tag="div" 
          class="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1"
          v-if="form.attachments.length > 0"
        >
          <div
            v-for="(att, idx) in form.attachments"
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
              @click="removeAttachment(idx)"
              class="size-6 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center transition-colors cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash-2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
            </button>
          </div>
        </transition-group>
      </div>

      <!-- Share with colleagues segment (分享给同事) -->
      <div class="flex flex-col gap-2.5">
        <label class="text-[10px] font-extrabold text-stone-400 uppercase tracking-widest flex items-center gap-1 select-none">
          <span class="size-1.5 bg-blue-500 rounded-full"></span>
          分享给同事
        </label>

        <!-- Frequently Shared Colleagues Quick Selection panel -->
        <div class="flex flex-col gap-2">
          <span class="text-[9px] font-black text-stone-400 uppercase tracking-wider select-none">
            常常分享的联系人 (点击快速加入/撤回)
          </span>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="person in frequentColleagues"
              :key="person.value"
              type="button"
              @click="toggleColleague(person.value)"
              :class="[
                'flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-black transition-all cursor-pointer select-none active:scale-95',
                isColleagueSelected(person.value)
                  ? 'bg-blue-50/80 border-blue-200 text-blue-700 shadow-3xs ring-1 ring-blue-100'
                  : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50/50 hover:border-stone-300'
              ]"
            >
              <div class="relative shrink-0">
                <img :src="person.avatar" class="size-5 rounded-full ring-1 ring-stone-100" />
                <span 
                  v-if="isColleagueSelected(person.value)"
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
          v-model="form.shareWith"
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

    <!-- Actions Footer Panel, perfectly separating core states -->
    <span slot="footer" class="dialog-footer flex items-center justify-between border-t border-stone-100 pt-5 pb-1 select-none">
      <button 
        type="button"
        @click="handleCancel" 
        class="px-5 py-2 hover:bg-stone-100 rounded-xl text-stone-550 text-xs font-extrabold tracking-wide transition-colors cursor-pointer"
      >
        取消
      </button>

      <!-- Realtime Saving Status Bar -->
      <div class="flex items-center gap-1.5 transition-all duration-300 opacity-70 hover:opacity-100">
        <span class="relative flex h-1.5 w-1.5 items-center justify-center">
          <span v-if="saveStatus === 'saving'" class="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400/60 opacity-75"></span>
          <span :class="[
            'relative inline-flex rounded-full h-1 w-1 transition-colors duration-300',
            saveStatus === 'saving' ? 'bg-blue-500' : saveStatus === 'saved' ? 'bg-emerald-400' : 'bg-stone-300/80'
          ]"></span>
        </span>
        <span class="text-[10.5px] text-stone-400 font-medium tracking-wide font-sans flex items-center gap-1">
          <span v-if="saveStatus === 'saving'" class="text-blue-500/95 font-semibold">草稿保存中...</span>
          <span v-else-if="saveStatus === 'saved'" class="flex items-center">
            草稿已自动保存 <span class="font-mono text-stone-300/90 font-medium ml-1">{{ lastSavedTime }}</span>
          </span>
          <span v-else class="text-stone-300">无草稿变更</span>
        </span>
      </div>

      <div class="flex items-center gap-2">
        <button 
          type="button"
          @click="handleSaveDraft" 
          class="px-4.5 py-2 rounded-xl text-[11px] text-stone-700 font-extrabold bg-white border border-stone-200 hover:border-stone-400 hover:bg-stone-50 transition-colors cursor-pointer"
        >
          暂存为草稿
        </button>
        <button 
          type="button"
          @click="handlePublish" 
          class="px-5.5 py-2 rounded-xl text-[11.5px] font-black text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/10 active:scale-95 transition-all cursor-pointer flex items-center gap-1"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-send-horizontal"><line x1="22" x2="11" y1="2" y2="13"/><polyline points="22 2 15 22 11 13 2 9 22 2"/></svg>
          发布
        </button>
      </div>
    </span>
  </el-dialog>
</template>

<script lang="ts">
import Vue, { defineComponent, ref, watch } from 'vue';

export default defineComponent({
  name: 'QuickNoteDialog',
  props: {
    value: {
      type: Boolean,
      default: false
    }
  },
  setup(props, { emit }) {
    const visible = ref(props.value);
    const saveStatus = ref<'saved' | 'saving' | 'idle'>('idle');
    const lastSavedTime = ref('');
    let saveTimeout: any = null;
    
    watch(() => props.value, (newVal) => {
      visible.value = newVal;
    });

    const form = ref({
      content: '',
      attachments: [] as any[],
      shareWith: [] as string[]
    });

    watch(visible, (newVal) => {
      emit('input', newVal);
      if (newVal) {
        const savedDraft = localStorage.getItem('quick_note_draft');
        if (savedDraft) {
          form.value.content = savedDraft;
          saveStatus.value = 'saved';
          const now = new Date();
          const pad = (n: number) => n.toString().padStart(2, '0');
          lastSavedTime.value = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
        } else {
          resetForm();
          saveStatus.value = 'idle';
        }
      }
    });

    watch(() => form.value.content, (newVal) => {
      if (!newVal) {
        if (saveTimeout) clearTimeout(saveTimeout);
        localStorage.removeItem('quick_note_draft');
        saveStatus.value = 'idle';
        return;
      }
      
      saveStatus.value = 'saving';
      
      if (saveTimeout) clearTimeout(saveTimeout);
      saveTimeout = setTimeout(() => {
        localStorage.setItem('quick_note_draft', newVal);
        const now = new Date();
        const pad = (n: number) => n.toString().padStart(2, '0');
        lastSavedTime.value = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
        saveStatus.value = 'saved';
      }, 800); // 800ms debounce
    });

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
      }
    ]);

    const frequentColleagues = ref([
      { value: 'EMP_001', label: '李大壮', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Liam&backgroundColor=f5f5f4' },
      { value: 'EMP_002', label: '王小红', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Olivia&backgroundColor=f5f5f4' },
      { value: 'EMP_004', label: '孙美丽', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Emma&backgroundColor=f5f5f4' }
    ]);

    const isColleagueSelected = (id: string) => {
      return form.value.shareWith.includes(id);
    };

    const toggleColleague = (id: string) => {
      const idx = form.value.shareWith.indexOf(id);
      if (idx > -1) {
        form.value.shareWith.splice(idx, 1);
      } else {
        form.value.shareWith.push(id);
      }
    };

    const resetForm = () => {
      form.value = {
        content: '',
        attachments: [],
        shareWith: []
      };
    };

    const handleFileChange = (file: any) => {
      if (file && file.raw) {
        form.value.attachments.push({
          uid: file.uid,
          name: file.name,
          size: file.size,
          raw: file.raw
        });
        Vue.prototype.$message.success(`成功载入附件：${file.name}`);
      }
    };

    const removeAttachment = (index: number) => {
      form.value.attachments.splice(index, 1);
    };

    const insertTimestamp = () => {
      const now = new Date();
      const pad = (n: number) => n.toString().padStart(2, '0');
      const stamp = `[${now.getFullYear()}/${pad(now.getMonth() + 1)}/${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}] `;
      form.value.content = stamp + form.value.content;
    };

    const handleClose = () => {
      visible.value = false;
    };

    const handleCancel = () => {
      visible.value = false;
    };

    const handleSaveDraft = () => {
      if (!form.value.content.trim()) {
        Vue.prototype.$message.warning('草稿内容不能为空');
        return;
      }
      localStorage.setItem('quick_note_draft', form.value.content);
      saveStatus.value = 'saved';
      Vue.prototype.$message.success('已安全离线保存，已记录暂存稿');
      visible.value = false;
    };

    const handlePublish = () => {
      if (!form.value.content.trim()) {
        Vue.prototype.$message.warning('请填写速记内容');
        return;
      }
      localStorage.removeItem('quick_note_draft');
      saveStatus.value = 'idle';
      Vue.prototype.$message.success('工作速记已同步中台并即刻通达相关人员');
      visible.value = false;
    };

    return {
      visible,
      form,
      orgTree,
      saveStatus,
      lastSavedTime,
      frequentColleagues,
      isColleagueSelected,
      toggleColleague,
      handleFileChange,
      removeAttachment,
      insertTimestamp,
      handleClose,
      handleCancel,
      handleSaveDraft,
      handlePublish
    };
  }
});
</script>

<style scoped>
::v-deep .el-upload-dragger {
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
::v-deep .el-upload-dragger:hover {
  border-color: #1D81FF;
  background-color: #f5f9ff;
  border-style: solid;
}

::v-deep .el-select .el-input__inner {
  background-color: #fafaf9;
  border-radius: 14px;
  border-color: #e2e0df;
  font-size: 0.75rem;
  padding: 10px 14px;
  font-weight: 500;
  transition: all 0.2s;
}
::v-deep .el-select .el-input.is-focus .el-input__inner {
  border-color: #1D81FF;
  background-color: #ffffff;
}

::v-deep .el-select .el-tag {
  border-radius: 8px;
  background-color: #eff6ff; /* soft selection blue */
  border: 1px solid #dbeafe;
  color: #1D81FF;
  font-weight: 700;
  padding: 0 8px;
  height: 24px;
  line-height: 22px;
}
::v-deep .el-select .el-tag .el-tag__close.el-icon-close {
  background-color: #1D81FF;
  color: #ffffff;
}
::v-deep .el-select .el-tag .el-tag__close.el-icon-close:hover {
  background-color: #006ce6;
}

/* Custom Dropdown list */
::v-deep .el-select-dropdown {
  border: 1px solid rgba(229, 231, 235, 0.8) !important;
  border-radius: 16px !important;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05) !important;
  overflow: hidden !important;
  background-color: #ffffff !important;
  margin-top: 4px !important;
}

::v-deep .el-select-dropdown__wrap {
  max-height: 240px !important;
}

::v-deep .el-select-dropdown__list {
  padding: 6px !important;
}

::v-deep .el-select-group__title {
  font-size: 9px !important;
  font-weight: 950 !important;
  color: #78716c !important;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  padding: 10px 12px 6px !important;
}

::v-deep .el-select-dropdown__item {
  font-size: 0.75rem !important;
  border-radius: 10px !important;
  margin: 2px 0;
  padding: 0 12px !important;
  height: 38px !important;
  line-height: 38px !important;
  color: #44403c !important;
  transition: all 0.15s ease;
}

::v-deep .el-select-dropdown__item.hover,
::v-deep .el-select-dropdown__item:hover {
  background-color: #f5f5f4 !important;
  color: #1c1917 !important;
}

::v-deep .el-select-dropdown__item.selected {
  background-color: #eff6ff !important;
  color: #1D81FF !important;
  font-weight: 700;
}

/* Animations for files attachment list items */
.list-enter-active, .list-leave-active {
  transition: all 0.3s;
}
.list-enter {
  opacity: 0;
  transform: translateY(10px);
}
.list-leave-to {
  opacity: 0;
  transform: scale(0.9);
}
</style>
