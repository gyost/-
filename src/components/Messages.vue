<template>
  <div class="space-y-4">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 class="text-xl font-bold text-stone-800">企业即时通联</h2>
        <p class="text-sm text-stone-500 mt-0.5">跨部门即时通信、文件传输及速回指令分发架</p>
      </div>

      <!-- Quick stats badge -->
      <span class="bg-blue-50 text-blue-500 border border-blue-150 px-3.5 py-1.5 rounded-full text-xs font-extrabold select-none self-start">
        当前在线同事：5 位在岗 &bull; 会信通道安全加密
      </span>
    </div>

    <!-- Main Message Shell Layout Grid (3 / 9 columns split) -->
    <div class="grid grid-cols-1 md:grid-cols-12 gap-5 h-[580px] items-stretch">
      
      <!-- Part 1: Channel/Contact list selection (3 cols) -->
      <div class="md:col-span-4 bg-white border border-stone-200 rounded-[2rem] p-4 shadow-xs flex flex-col justify-between overflow-hidden">
        <div class="space-y-4 h-full flex flex-col">
          <!-- Member Search Input -->
          <div class="relative shrink-0 select-none">
            <i class="el-icon-search absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 font-bold"></i>
            <input
              type="text"
              v-model="contactSearchQuery"
              placeholder="快速检索同事姓名..."
              class="w-full pl-9 pr-3 py-1.5 bg-stone-50 border border-stone-200 rounded-xl text-xs outline-none focus:bg-white"
            />
          </div>

          <!-- Channel groups lists -->
          <div class="flex-1 overflow-y-auto space-y-2 pr-1.5 scrollbar-hide">
            <div
              v-for="ch in filteredConversations"
              :key="ch.id"
              @click="activeChannelId = ch.id"
              :class="[
                activeChannelId === ch.id
                  ? 'bg-blue-50/50 border-blue-200 shadow-3xs'
                  : 'hover:bg-stone-50/40 border-transparent'
              ]"
              class="flex items-center gap-3 p-3 rounded-2xl border transition-all cursor-pointer relative"
            >
              <div class="relative shrink-0 select-none">
                <img
                  :src="ch.avatar"
                  alt="Avatar"
                  class="size-11 rounded-2xl object-cover border border-stone-150"
                  referrerPolicy="no-referrer"
                />
                <!-- Online stat overlay dot -->
                <span class="absolute -bottom-1 -right-1 size-3.5 border-2 border-white rounded-full" :class="ch.isOnline ? 'bg-green-500' : 'bg-stone-300'" />
              </div>

              <!-- Content briefing -->
              <div class="flex-1 min-w-0 text-left">
                <div class="flex justify-between items-baseline">
                  <h4 class="text-xs font-black text-stone-850 truncate">{{ ch.name }}</h4>
                  <span class="text-[9px] text-stone-400 font-semibold">{{ ch.lastTime }}</span>
                </div>
                <p class="text-[10px] text-stone-450 font-medium truncate mt-1">{{ ch.lastMessage }}</p>
              </div>

              <!-- Unread notification flag -->
              <span v-if="ch.unread" class="absolute top-3.5 right-3.5 size-2 bg-red-500 rounded-full animate-pulse" />
            </div>

            <div v-if="filteredConversations.length === 0" class="text-center py-10 text-stone-400 text-xs font-semibold italic">
              未检索到匹配的同事会话。
            </div>
          </div>
        </div>
      </div>

      <!-- Part 2: Active message communication board (8 cols) -->
      <div class="md:col-span-8 bg-white border border-stone-200 rounded-[2rem] p-4.5 shadow-xs flex flex-col justify-between h-full overflow-hidden">
        
        <!-- Thread Header details -->
        <div class="border-b border-light-stone pb-3 shrink-0 flex justify-between items-center select-none" v-if="activeChannel">
          <div class="flex items-center gap-3">
            <img :src="activeChannel.avatar" alt="Active avatar" class="size-11 rounded-xl object-cover border border-stone-150" referrerPolicy="no-referrer" />
            <div class="text-left">
              <h3 class="text-xs font-black text-stone-850">{{ activeChannel.name }}</h3>
              <p class="text-[9px] text-[#22c55e] font-extrabold flex items-center gap-0.5 mt-0.5 leading-none">
                <span class="size-1.5 bg-green-500 rounded-full" />
                {{ activeChannel.isOnline ? '联机在线在岗（随时提呈）' : '离线/外勤' }}
              </p>
            </div>
          </div>

          <button class="size-9 bg-stone-50 hover:bg-stone-100 rounded-full flex items-center justify-center transition-colors border border-stone-150 cursor-pointer text-stone-500">
            <i class="el-icon-phone-outline text-md"></i>
          </button>
        </div>

        <!-- Thread scroll bubbles body -->
        <div class="flex-1 overflow-y-auto py-5 px-1 space-y-4.5" id="chat-scroller">
          <div
            v-for="msg in activeMessages"
            :key="msg.id"
            :class="[msg.isSelf ? 'flex-row-reverse' : '']"
            class="flex items-start gap-3 text-left"
          >
            <!-- Avatar node -->
            <img
              :src="msg.isSelf ? selfAvatar : activeChannel.avatar"
              alt="Avatar"
              class="size-9 rounded-xl object-cover border border-stone-150 select-none shrink-0"
              referrerPolicy="no-referrer"
            />

            <!-- Message container -->
            <div :class="[msg.isSelf ? 'items-end' : 'items-start']" class="flex flex-col gap-1 min-w-0 max-w-[70%]">
              
              <!-- Creator timestamp info -->
              <span class="text-[9px] text-stone-400 font-extrabold select-none">
                {{ msg.isSelf ? '我' : activeChannel.name }} &bull; {{ msg.time }}
              </span>

              <!-- Bubble body text -->
              <div
                :class="[
                  msg.isSelf
                    ? 'bg-blue-500 text-white rounded-br-none font-medium'
                    : 'bg-stone-50 text-stone-850 rounded-bl-none border border-stone-200/50'
                ]"
                class="px-4 py-2.5 rounded-2xl text-xs leading-relaxed break-words"
              >
                <div v-html="msg.text" class="whitespace-pre-line" />

                <!-- Uploaded attachments mock placeholder -->
                <div v-if="msg.attachment" class="mt-2.5 bg-white/10 p-2 rounded-xl flex items-center justify-between border border-white/5 gap-4 min-w-[150px]">
                  <div class="flex items-center gap-2 min-w-0">
                    <i class="el-icon-document text-white text-base"></i>
                    <div class="min-w-0 text-left">
                      <p class="text-[10px] font-black tracking-tight text-white truncate">{{ msg.attachment.name }}</p>
                      <p class="text-[8px] text-white/70 font-semibold leading-none mt-0.5">{{ msg.attachment.size }}</p>
                    </div>
                  </div>
                  <i class="el-icon-download text-white opacity-80 hover:opacity-100 cursor-pointer"></i>
                </div>
              </div>

            </div>
          </div>

          <div v-if="activeMessages.length === 0" class="text-center py-20 text-stone-400 text-xs italic select-none">
            开始一段全新的数字化讨论。所有聊天将被自动存档。
          </div>
        </div>

        <!-- Quick short replies toolbar -->
        <div class="border-t border-stone-100/70 pt-2.5 space-y-3 shrink-0">
          <div class="flex items-center gap-2 overflow-x-auto pb-1 select-none scrollbar-hide">
            <span class="text-[9px] text-stone-400 font-extrabold text-stone-400 shrink-0 uppercase tracking-widest leading-none">
              🚀 快速回复：
            </span>
            <button
              v-for="rec in quickReplies"
              :key="rec"
              @click="insertQuickReplyContent(rec)"
              class="text-[10px] font-black text-stone-600 bg-stone-50 hover:bg-blue-50/50 hover:text-blue-500 border border-stone-200/60 rounded-lg px-2.5 py-1 shrink-0 cursor-pointer transition-colors"
            >
              {{ rec }}
            </button>
          </div>

          <!-- Bottom rich text entry controls -->
          <div class="flex gap-2">
            <!-- Files Attachment simulator trigger -->
            <div class="relative shrink-0 select-none">
              <input type="file" id="chatroom-uploader" class="hidden" @change="submitFileInChat" />
              <label
                for="chatroom-uploader"
                class="size-10 bg-stone-50 hover:bg-stone-100 rounded-xl flex items-center justify-center border border-stone-150 text-stone-400 cursor-pointer hover:text-stone-700 transition-colors"
                title="选择传送机密附件"
              >
                <i class="el-icon-paperclip text-lg"></i>
              </label>
            </div>

            <!-- Message text input block -->
            <input
              type="text"
              v-model="userDraftText"
              @keypress.enter="submitUserMessage"
              placeholder="请输入您的通联信息，回车直接发送..."
              class="flex-1 bg-stone-50 border border-stone-200 rounded-xl px-4 text-xs outline-none focus:bg-white focus:ring-1 focus:ring-blue-105"
            />

            <button
              @click="submitUserMessage"
              class="bg-blue-500 hover:bg-blue-600 text-white font-extrabold text-xs rounded-xl px-5 py-2.5 scroll-none transition-transform active:scale-[0.98] cursor-pointer shadow-md shadow-blue-100"
            >
              发送
            </button>
          </div>
        </div>

      </div>

    </div>
  </div>
</template>

<script lang="ts">
import Vue, { defineComponent, ref, computed, nextTick } from 'vue';

export default defineComponent({
  name: 'Messages',
  setup() {
    const activeChannelId = ref('ch_1');
    const userDraftText = ref('');
    const contactSearchQuery = ref('');
    
    const selfAvatar = 'https://api.dicebear.com/7.x/notionists/svg?seed=John&backgroundColor=f5f5f4';

    const conversations = ref([
      { id: 'ch_1', name: '车间质检现场例会群组', avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=qms&backgroundColor=eff6ff', lastMessage: '张总，QMS系统的检测装置正在重置', lastTime: '上午 11:20', isOnline: true, unread: true },
      { id: 'ch_2', name: '李娜 (产品部主管)', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Aria&backgroundColor=f5f5f4', lastMessage: '二季度核心零件清单已重新归底', lastTime: '上午 10:45', isOnline: true, unread: false },
      { id: 'ch_3', name: '赵强 (生产主任)', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=George&backgroundColor=f5f5f4', lastMessage: '主合同章需要您批复呈报一下', lastTime: '昨日 18:30', isOnline: true, unread: false },
      { id: 'ch_4', name: '王小明 (财务专员)', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Max&backgroundColor=f5f5f4', lastMessage: '第二季福利金与公积金已经核算好', lastTime: '06-01', isOnline: false, unread: false },
    ]);

    const activeChannel = computed(() => {
      return conversations.value.find(c => c.id === activeChannelId.value) || conversations.value[0];
    });

    const filteredConversations = computed(() => {
      const search = contactSearchQuery.value.trim().toLowerCase();
      if (!search) return conversations.value;
      return conversations.value.filter(c => c.name.toLowerCase().includes(search));
    });

    // Chat history state indexer matching conversations
    const chatsHistory = ref<{ [id: string]: any[] }>({
      ch_1: [
        { id: '1', text: '诸位在生产一处的，请把最新的检测设备校准基数报一下。', time: '上午 09:12', isSelf: false },
        { id: '2', text: '张总，最新的校准参数已发在QMS终端系统，K-480D正在跑检测测试。', time: '上午 09:30', isSelf: false },
        { id: '3', text: '收到，数据大屏已看到反馈，合格率很平稳。', time: '上午 09:40', isSelf: true },
        { id: '4', text: '张总，QMS系统的检测装置正在重置，大概5分钟后完成', time: '上午 11:20', isSelf: false },
      ],
      ch_2: [
        { id: '5', text: '李娜，二季度核心零配件供应商的预算限额定了吗？', time: '下午 16:00', isSelf: true },
        { id: '6', text: '定好了张总，已经向总经理提交了公章审批呈报。二季度核心零件清单已重新归底，您可以查对。', time: '上午 10:45', isSelf: false },
      ],
      ch_3: [
        { id: '7', text: '主合同公章盖印审核材料齐备了吗？', time: '昨日 17:00', isSelf: true },
        { id: '8', text: '全部齐备了张总，直接在【审批办理】呈交了，主合同章需要您批复呈报一下。', time: '昨日 18:30', isSelf: false },
      ]
    });

    const activeMessages = computed(() => {
      return chatsHistory.value[activeChannelId.value] || [];
    });

    const quickReplies = [
      '收到，马上跟进处理',
      '材料已在【审批办理】提呈，请查阅',
      '主合同盖章已确认无误',
      '车间一处工艺质检均达标',
      '感谢提醒，下午会诊研讨会我准时到'
    ];

    const insertQuickReplyContent = (text: string) => {
      userDraftText.value = text;
    };

    const scrollChatToBottom = () => {
      nextTick(() => {
        const pane = document.getElementById('chat-scroller');
        if (pane) {
          pane.scrollTop = pane.scrollHeight;
        }
      });
    };

    const submitUserMessage = () => {
      const text = userDraftText.value.trim();
      if (!text) return;

      const newMsg = {
        id: 'user_msg_' + Date.now(),
        text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isSelf: true
      };

      if (!chatsHistory.value[activeChannelId.value]) {
        chatsHistory.value[activeChannelId.value] = [];
      }
      chatsHistory.value[activeChannelId.value].push(newMsg);

      // Update last message brief
      const ch = conversations.value.find(c => c.id === activeChannelId.value);
      if (ch) {
        ch.lastMessage = text;
        ch.lastTime = '刚刚';
        ch.unread = false;
      }

      userDraftText.value = '';
      scrollChatToBottom();
    };

    const submitFileInChat = (e: Event) => {
      const input = e.target as HTMLInputElement;
      if (!input.files || input.files.length === 0) return;
      const file = input.files[0];

      const newMsg = {
        id: 'file_msg_' + Date.now(),
        text: `📎 传输了业务机密文件`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isSelf: true,
        attachment: {
          name: file.name,
          size: file.size > 1024 * 1024
            ? (file.size / (1024 * 1024)).toFixed(1) + ' MB'
            : (file.size / 1024).toFixed(0) + ' KB'
        }
      };

      if (!chatsHistory.value[activeChannelId.value]) {
        chatsHistory.value[activeChannelId.value] = [];
      }
      chatsHistory.value[activeChannelId.value].push(newMsg);

      const ch = conversations.value.find(c => c.id === activeChannelId.value);
      if (ch) {
        ch.lastMessage = `[文件] ${file.name}`;
        ch.lastTime = '刚刚';
      }

      scrollChatToBottom();
      (Vue as any).prototype.$message({
        message: `安全附件“${file.name}”发送成功，已通过TLS 1.3安全信道。`,
        type: 'success'
      });
    };

    return {
      activeChannelId,
      userDraftText,
      contactSearchQuery,
      selfAvatar,
      activeChannel,
      filteredConversations,
      activeMessages,
      quickReplies,
      insertQuickReplyContent,
      submitUserMessage,
      submitFileInChat
    };
  }
});
</script>
