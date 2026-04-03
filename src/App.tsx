/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Crown, BookOpen, Palette, Heart, Send, Loader2, Calendar, CheckSquare, Target, Lightbulb, AlertOctagon, Trophy, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

// --- CONFIGURATION ---
const BOT_TOKEN = "8260200134:AAFlf6xMu9DAYAKWDJVoLFczYRRzWVqijnY";
const CHAT_ID = "6789535208";

const ARCHETYPES = [
 { id: 'warrior', name: 'Warrior', icon: <Shield className="w-8 h-8" />, color: 'bg-red-500' },
 { id: 'leader', name: 'Leader', icon: <Crown className="w-8 h-8" />, color: 'bg-yellow-500' },
 { id: 'sage', name: 'Sage', icon: <BookOpen className="w-8 h-8" />, color: 'bg-blue-500' },
 { id: 'creator', name: 'Creator', icon: <Palette className="w-8 h-8" />, color: 'bg-purple-500' }
];

// --- UPDATED SECTIONS DATA ---
const SECTIONS = [
  {
    id: "s1",
    title: "🌪️ PHẦN 1: BẪY 'TỪ NGOÀI VÀO TRONG' & ẢO TƯỞNG LƯỢT VIEWS",
    icon: <AlertOctagon className="w-6 h-6 text-red-500" />,
    content: `Sai lầm của mình là thương hiệu của mình không rõ ràng nên người mới bắt đầu nên hỏi là: “Tôi cần đăng thông tin gì để viral, có nhiều views?”\nCâu hỏi sai lầm thứ 2 (khi chưa có định hướng rõ ràng về thương hiệu cá nhân): Mình nên tạo nội dung gì để nhiều người thích nội dung của mình?\nVí dụ có sự kiện chưa được ok về thời tiết, nhiều anh chị đăng video kiểu này để câu views trong một thời điểm nhất định. Rồi đến một lúc những dạng videos này không lên nữa vì hết trend.\nChính vì nhu cầu như vậy nên có nhiều khoá học cung cấp cho anh chị các content chỉ để câu views.\nKhi xu hướng qua đi, người ta không nhớ anh chị là ai nữa.\nKhi mình xây kênh theo cách từ ngoài vào thì dễ bị bí ý tưởng. Và điểm trừ tiếp theo của hướng đi này là mình sẽ đổi chủ đề liên tục và không có sự nhất quán.\nKhi mình tận dụng thuật toán, thì thuật toán của các nền tảng thay đổi liên tục. Dẫn đến mình phải thay đổi bài đăng liên tục dẫn đến mất cái màu sắc của mình.`,
    actions: [
      "Quán triệt tư duy: Lượt xem (views) chỉ là 'dòng tiền ngắn hạn', sự trung thành mới là 'tài sản dài hạn'.",
      "Ngừng đuổi theo thuật toán để không biến mình thành 'nô lệ' của nền tảng.",
      "Tập trung xây dựng 'Substance' (giá trị thực chất) thay vì tìm kiếm các khóa học dạy 'câu view'."
    ]
  },
  {
    id: "s2",
    title: "🏛️ PHẦN 2: ĐỊNH NGHĨA THỰC SỰ & XÂY DỰNG 'TỪ TRONG RA NGOÀI'",
    icon: <Target className="w-6 h-6 text-emerald-500" />,
    content: `Đằng sau bài đăng đó, người ta có biết mình là ai không? Khi mình rời nền tảng đó, người xem có tìm đến mình để xem bài đăng của mình không? Đó mới là thương hiệu thực sự.\nDo đó cách đi đúng là xây dựng từ trong ra ngoài, từ chính giá trị nội tại, giá trị cốt lõi của mình.\nGiá trị nội tại không chỉ là những bài đăng, không phải những bằng cấp, những thành công về tài chính. Giá trị nội tại là niềm tin mình thực sự tin vào điều đó, những trải nghiệm mà chính mình trải qua.\nCó một anh A chia sẻ về dậy đọc sách mỗi ngày, mà người đó chưa dậy đọc sách mỗi ngày thì tiềm thức của khách hàng sẽ nhận ra.\nCòn chị B dậy đọc sách thật và chia sẻ sự không thoải mái của mình lúc đầu và làm sao chị vượt qua được điều đó.\nDo đó có videos chia sẻ cùng mục đích là muốn chạm đến cộng đồng nhưng có video chạm được người nghe, có videos không chạm được người nghe.`,
    actions: [
      "Phát ra 'tần số kết nối' bằng sự chân thật (Khách hàng mua bằng tiềm thức).",
      "Xây dựng thương hiệu ngự trị trong 'tâm trí' khách hàng, đề phòng khi nền tảng sập.",
      "Giữ vững năng lượng và niềm tin tuyệt đối vào con đường mình chọn dù chưa có kết quả hiển hiện."
    ]
  },
  {
    id: "s3",
    title: "❤️ PHẦN 3: KẾT NỐI TRÁI TIM BẰNG CÂU CHUYỆY TRẢI NGHIỆM",
    icon: <Heart className="w-6 h-6 text-pink-500" />,
    content: `Giống như chủ tịch Minh Châu hồi còn trẻ đứng giữa ngã 3 là đi làm và tham gia Liên Minh để phát triển trí tuệ. Và chủ tịch Minh Châu lúc đó thực sự tin rằng mình nên ưu tiên học phát triển tư duy cùng Liên Minh thay vì đi làm (mặc dù đi làm lúc đó được 4 triệu một tháng) vì chủ tịch Minh Châu lúc đó nghĩ rằng nếu mình không phát triển tư duy thì sau này không có gì để ăn.\nVà chủ tịch Minh Châu quyết định mình ăn ít lại một ít để có thời gian học tập phát triển tư duy.\nHồi đấy chủ tịch Minh Châu chia sẻ cơ hội cho một người chị (thành công hơn chủ tịch Minh Châu) và chị hỏi lại là: “Em đã có kết quả gì chưa?”. CT Minh Châu lúc đó cảm thấy chưa được tự tin.\nLúc đấy chủ tịch Minh Châu tự hỏi: “Mình đã có kết quả gì nhỉ?”. CT Minh Châu mới nói về các ứng dụng của mình ở Liên Minh và có nói với chị là: “Thế giới bên trong tạo ra thế giới bên ngoài, em có dừng lại mãi ở đây đâu. Thế nên khi em bằng tuổi chị, em sẽ vượt chị.”\nKhi đăng anh chị có thể lồng vào thêm câu chuyện của mình, những trải nghiệm anh chị đã trải qua. Trải nghiệm của anh chị là vô giá, không ai giống ai hết. Người bạn đó có sự gắn kết với mình.\nNghệ thuật bán hàng là kết nối từ trái tim đến trái tim.\nBài học mình học được ghép với câu chuyện (một trải nghiệm nào đó) của mình.\nGiống như bài học đọc sách hôm nay là về làm chủ thời gian, mình có thể link với câu chuyện hồi xưa của mình lúc đi bán hàng, mà có anh chị khác cũng đi bán hàng mà doanh số lại cao hơn mình.`,
    actions: [
      "Sử dụng sự 'không hoàn hảo' trong quá khứ làm mỏ neo đồng cảm với khách hàng.",
      "Cài đặt vị thế làm chủ tương lai (VD: 'Khi em bằng tuổi chị, em sẽ vượt chị') để xóa bỏ tự ti.",
      "Đóng gói bài học thành một 'món quà câu chuyện' để phá vỡ sự phòng thủ của người nghe."
    ]
  },
  {
    id: "s4",
    title: "🚀 PHẦN 4: SỨC MẠNH DÀI HẠN & BỘ CÂU HỎI ĐỊNH VỊ",
    icon: <Crown className="w-6 h-6 text-yellow-500" />,
    content: `Xây từ trong ra thì không bị cạn ý tưởng, vì câu chuyện của mình mà. Cùng một câu chuyện nhưng có nhiều diễn biến trong hành trình đó. Có nhiều diễn biến mà không bao giờ cạn ý tưởng hết.\nKhi xây dựng từ bên trong, mình sẽ không bị gãy thương hiệu. Câu chuyện của mình giống y chang nhau, nó nhất quán.\nLàm cho thương hiệu của mình càng xây thì càng mạnh, càng làm thì càng rõ nét hơn, càng ngày càng có màu sắc riêng. Những người có cùng niềm tin với mình đi theo mình và kết nối rất dài hạn.\nCàng về sau này thương hiệu của mình càng mạnh lên. Sau này thì thương hiệu của mình là một tài sản, nhiều người tìm đến mình.\nMình đã có tư duy hay niềm tin đúng hay chưa?\nCâu hỏi thứ hai: Mình đã trải qua điều gì? Từng chặng, từng chặng, Mình gặp thử thách gì khi mình đi qua hành trình đó? ví dụ năm cấp 2, năm cấp 3, đại học. Mình đã học được gì trong những thử thách gì?`,
    actions: [
      "Tận dụng quy luật lãi kép của thương hiệu: Giữ sự nhất quán lặp đi lặp lại để tạo lực hút.",
      "Khai thác 'bản quyền' vô tận từ chính câu chuyện cá nhân (không ai copy được).",
      "Chia nhỏ cuộc đời thành 'từng chặng' để trích xuất dữ liệu thiết kế kịch bản Video 40 ngày."
    ]
  },
  {
    id: "s5",
    title: "👑 GÓC 'AHA' TUYỆT ĐỈNH: DI SẢN CỦA THUYỀN TRƯỞNG TRƯỜNG",
    icon: <Lightbulb className="w-6 h-6 text-cyan-500" />,
    content: `• (Ghi chú của Trường: tạo ra thẻ xây dựng tài sản thương hiệu để tài sản này sinh ra tiền cho mình).\n• (Ghi chú của Trường: Tạo một new gemini chat giúp tạo video kết nối với một điều học được và câu chuyện bản thân).\n• (Ghi chú của Trường: liệt kê các chặng hành trình và bài học trong notion).\n• Tài sản thương hiệu tuân theo quy luật lãi kép: Sự nhất quán lặp đi lặp lại tạo ra lực hút mạnh mẽ.\n• Câu chuyện cá nhân là kho tàng vô tận, không một đối thủ nào có thể copy được "bản quyền" này của anh.\n• Chia nhỏ cuộc đời thành "từng chặng" giúp não bộ dễ dàng trích xuất dữ liệu để thiết kế kịch bản chuỗi Video 40 ngày.\n• Lượt xem (views) chỉ là "dòng tiền ngắn hạn", còn sự trung thành của khán giả mới là "tài sản dài hạn".\n• Đuổi theo thuật toán là tự biến mình thành "nô lệ" của nền tảng, đánh mất đi quyền làm chủ cuộc chơi.`,
    actions: [
      "Tạo ra 'Thẻ xây dựng tài sản thương hiệu' để tài sản này tự động sinh ra tiền.",
      "Tạo một New Gemini Chat chuyên dụng giúp làm kịch bản Video kết nối (Bài học + Câu chuyện bản thân).",
      "Liệt kê các chặng hành trình cuộc đời và bài học rút ra vào trong Notion."
    ]
  }
];

type AppState = 'WELCOME' | 'DASHBOARD' | 'COMPLETION';

export default function App() {
  const [state, setState] = useState<AppState>('WELCOME');
  const [name, setName] = useState('');
  const [selectedArchetype, setSelectedArchetype] = useState<any>(null);
  
  // Store actions: sectionId -> selected date
  const [actionDates, setActionDates] = useState<Record<string, string>>({});
  // Store checked actions: sectionId -> list of action indices
  const [checkedActions, setCheckedActions] = useState<Record<string, number[]>>({});
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleStart = () => {
    if (!name.trim() || !selectedArchetype) {
      alert("Chiến binh cần danh tính và hệ nhân vật!");
      return;
    }
    // Set default date to today for all sections
    const today = new Date().toISOString().split('T')[0];
    const initialDates: Record<string, string> = {};
    SECTIONS.forEach(s => initialDates[s.id] = today);
    setActionDates(initialDates);
    
    setState('DASHBOARD');
  };

  const handleActionToggle = (sectionId: string, actionIndex: number) => {
    setCheckedActions(prev => {
      const current = prev[sectionId] || [];
      if (current.includes(actionIndex)) {
        return { ...prev, [sectionId]: current.filter(i => i !== actionIndex) };
      } else {
        return { ...prev, [sectionId]: [...current, actionIndex] };
      }
    });
  };

  const handleDateChange = (sectionId: string, date: string) => {
    setActionDates(prev => ({ ...prev, [sectionId]: date }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);

    let reportText = `🚨 BÁO CÁO TÁC CHIẾN: XÂY DỰNG THƯƠNG HIỆU\n👤 Thuyền trưởng: ${name}\n🎭 Hệ: ${selectedArchetype.name}\n\n`;

    SECTIONS.forEach(s => {
      const date = actionDates[s.id];
      const checked = checkedActions[s.id] || [];
      if (checked.length > 0) {
        reportText += `🗓 ${s.title.substring(0, 20)}... (Ngày: ${date})\n`;
        checked.forEach(idx => {
          reportText += `   ✅ ${s.actions[idx]}\n`;
        });
        reportText += `\n`;
      }
    });

    if (Object.keys(checkedActions).length === 0) {
      reportText += `⚠️ LỖI: Chưa có hành động cam kết nào được chọn!`;
    }

    try {
      await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: CHAT_ID, text: reportText }),
      });
      setState('COMPLETION');
      confetti({ particleCount: 200, spread: 90, origin: { y: 0.6 }, colors: ['#ef4444', '#3b82f6', '#eab308'] });
    } catch (err) { 
      console.error(err); 
      setState('COMPLETION'); 
    }
    finally { setIsSubmitting(false); }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-100 font-sans selection:bg-red-500/30 overflow-x-hidden">
      <AnimatePresence mode="wait">
        
        {state === 'WELCOME' && (
          <motion.div key="welcome" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center justify-center min-h-screen p-6 max-w-4xl mx-auto">
            <div className="bg-[#111111] border border-white/5 p-10 rounded-[2.5rem] shadow-2xl text-center backdrop-blur-md w-full">
              <Shield className="w-20 h-20 text-red-600 mx-auto mb-6 animate-pulse" />
              <h1 className="text-5xl font-black tracking-tighter mb-2 uppercase text-white leading-none">HONOR CRM <span className="text-red-500">1A</span></h1>
              <p className="text-zinc-500 font-bold uppercase tracking-[0.3em] text-xs mb-10">Module: Xây Dựng Thương Hiệu Cá Nhân Từ Bên Trong</p>

              <div className="max-w-md mx-auto space-y-8 text-left">
                <div>
                  <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Nhập tên thuyền trưởng..." className="w-full bg-black border border-zinc-800 rounded-2xl px-6 py-4 text-center focus:border-red-600 outline-none transition-all font-black text-red-500 text-xl uppercase placeholder:text-zinc-800" />
                </div>
                
                <div className="grid grid-cols-4 gap-3">
                  {ARCHETYPES.map(a => (
                    <button key={a.id} onClick={() => setSelectedArchetype(a)} className={`p-4 rounded-2xl border-2 transition-all flex items-center justify-center ${selectedArchetype?.id === a.id ? 'border-red-600 bg-red-600/10 shadow-[0_0_20px_rgba(239,68,68,0.3)]' : 'border-zinc-800'}`}>
                      <div className={selectedArchetype?.id === a.id ? 'text-red-500' : 'text-zinc-600'}>{a.icon}</div>
                    </button>
                  ))}
                </div>

                <div className="bg-red-950/20 p-5 rounded-2xl border border-red-900/50">
                  <p className="text-red-500 font-black text-xs uppercase mb-2">Chỉ thị chiến lược:</p>
                  <p className="text-zinc-400 text-xs leading-relaxed italic">"Tài sản thương hiệu tuân theo quy luật lãi kép. Hãy chọn ngày Deadline và tick cam kết hành động để đưa kiến thức vào thực tế!"</p>
                </div>

                <button onClick={handleStart} className="w-full bg-red-600 hover:bg-red-500 py-5 rounded-2xl font-black uppercase tracking-widest transition-all active:scale-95 shadow-lg shadow-red-900/40 text-lg">Truy cập Bảng điều khiển</button>
              </div>
            </div>
          </motion.div>
        )}

        {state === 'DASHBOARD' && (
          <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-5xl mx-auto px-4 py-8">
            {/* HUD HEADER */}
            <header className="sticky top-4 z-50 bg-[#111111]/90 backdrop-blur-xl p-5 rounded-3xl border border-white/5 flex flex-wrap gap-4 justify-between items-center mb-8 shadow-2xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center text-white">{selectedArchetype.icon}</div>
                <div>
                  <h2 className="text-lg font-black uppercase leading-none">{name}</h2>
                  <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest">Brand Building Dashboard</p>
                </div>
              </div>
              <button onClick={handleSubmit} disabled={isSubmitting} className="bg-blue-600 hover:bg-blue-500 text-white font-black px-8 py-3 rounded-2xl uppercase tracking-widest text-xs transition-all flex items-center gap-2 shadow-lg shadow-blue-900/20">
                {isSubmitting ? <Loader2 className="animate-spin w-4 h-4" /> : <><Send size={16}/> Nộp Cam Kết Hành Động</>}
              </button>
            </header>

            <div className="space-y-12 pb-32">
              {SECTIONS.map((section) => (
                <section key={section.id} className="bg-[#111111] rounded-[2.5rem] border border-white/5 shadow-xl overflow-hidden flex flex-col lg:flex-row">
                  {/* Left: Theory */}
                  <div className="lg:w-3/5 p-8 border-b lg:border-b-0 lg:border-r border-zinc-800">
                    <div className="flex items-center gap-3 mb-6">
                      {section.icon}
                      <h3 className="text-xl font-black uppercase text-white leading-tight">{section.title}</h3>
                    </div>
                    <div className="text-zinc-400 text-sm leading-loose font-serif whitespace-pre-line">
                      {section.content}
                    </div>
                  </div>

                  {/* Right: Actions & Calendar */}
                  <div className="lg:w-2/5 p-8 bg-black/40 flex flex-col">
                    <div className="flex items-center gap-2 mb-6">
                      <CheckSquare className="text-red-500 w-5 h-5" />
                      <h4 className="text-sm font-black uppercase text-red-500 tracking-widest">Kế Hoạch Tác Chiến</h4>
                    </div>

                    <div className="bg-zinc-900/80 p-4 rounded-2xl border border-zinc-800 mb-6 flex items-center gap-4">
                      <Calendar className="text-zinc-400 w-5 h-5" />
                      <div className="flex-1">
                        <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1">Chọn Deadline thực hiện</label>
                        <input 
                          type="date" 
                          value={actionDates[section.id] || ''} 
                          onChange={(e) => handleDateChange(section.id, e.target.value)}
                          className="w-full bg-black border border-zinc-700 text-zinc-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-red-500 transition-colors cursor-pointer"
                        />
                      </div>
                    </div>

                    <div className="space-y-3 flex-1">
                      {section.actions.map((action, idx) => {
                        const isChecked = (checkedActions[section.id] || []).includes(idx);
                        return (
                          <label key={idx} className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${isChecked ? 'bg-red-500/10 border-red-500/50' : 'bg-black border-zinc-800 hover:border-zinc-700'}`}>
                            <input 
                              type="checkbox" 
                              checked={isChecked}
                              onChange={() => handleActionToggle(section.id, idx)}
                              className="mt-1 w-4 h-4 rounded border-zinc-700 bg-zinc-900 checked:bg-red-500 cursor-pointer shrink-0" 
                            />
                            <span className={`text-sm ${isChecked ? 'text-red-400 font-bold' : 'text-zinc-400'}`}>{action}</span>
                          </label>
                        )
                      })}
                    </div>
                  </div>
                </section>
              ))}
            </div>
          </motion.div>
        )}

        {state === 'COMPLETION' && (
          <motion.div key="result" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center min-h-screen p-6 text-center w-full">
             <Trophy size={100} className="text-yellow-500 mb-6 drop-shadow-[0_0_30px_rgba(234,179,8,0.3)]" />
             <h2 className="text-5xl font-black mb-4 uppercase tracking-tighter text-white">CAM KẾT ĐÃ LÊN NÒNG</h2>
             <p className="text-zinc-500 mb-10 max-w-md mx-auto text-lg italic tracking-tight">Kế hoạch tác chiến của bạn đã được ghi nhận tại Bộ Chỉ Huy.</p>
             
             <div className="bg-[#111111] border border-white/5 rounded-[2.5rem] p-10 mb-12 w-full max-w-2xl shadow-2xl text-left">
                <h3 className="text-red-500 font-black uppercase tracking-widest mb-6 border-b border-zinc-800 pb-4">Tổng hợp Mục tiêu Tác chiến</h3>
                <div className="space-y-6 max-h-[40vh] overflow-y-auto custom-scrollbar pr-4">
                  {SECTIONS.map(s => {
                    const checked = checkedActions[s.id] || [];
                    if (checked.length === 0) return null;
                    return (
                      <div key={s.id} className="bg-black p-4 rounded-xl border border-zinc-800">
                        <div className="flex justify-between items-center mb-3">
                          <p className="text-xs font-black text-zinc-500 uppercase line-clamp-1 flex-1 pr-4">{s.title}</p>
                          <span className="text-[10px] bg-zinc-900 text-red-400 px-3 py-1 rounded-full border border-zinc-700 whitespace-nowrap">⏳ {actionDates[s.id]}</span>
                        </div>
                        <ul className="space-y-2">
                          {checked.map(idx => (
                            <li key={idx} className="text-sm text-zinc-300 flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                              <span className="leading-tight">{s.actions[idx]}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )
                  })}
                  {Object.keys(checkedActions).length === 0 && (
                    <p className="text-red-500 text-center font-bold italic">Bạn chưa cam kết thực hiện hành động nào!</p>
                  )}
                </div>
             </div>

             <button onClick={() => window.location.reload()} className="text-zinc-600 hover:text-white font-bold uppercase tracking-widest underline underline-offset-8 transition-all hover:scale-110">Đăng xuất Hệ thống</button>
          </motion.div>
        )}

      </AnimatePresence>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #222; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #ef4444; }
        
        /* Dark mode calendar icon fix for some browsers */
        ::-webkit-calendar-picker-indicator {
            filter: invert(1);
            cursor: pointer;
        }
      `}</style>
    </div>
  );
}
