"use client";
import React, { useState, useEffect } from 'react';
import { 
  Calculator, PiggyBank, Search, ChevronRight, Plus, Minus, 
  Target, Phone, AlertTriangle, ShieldCheck, Globe, Mail, 
  MessageSquare, User, Edit3, X, Trash2, Fingerprint, Database, Hash
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';



// --- BACKGROUND ---
const BackgroundGraphics = () => (
  <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden opacity-30">
    <motion.svg viewBox="0 0 1000 400" initial={{ x: -100, opacity: 0 }} animate={{ x: [ -100, 0, -100 ], opacity: [ 0.2, 0.5, 0.2 ] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute top-1/4 w-[200%] h-auto text-blue-500/20">
      <path d="M0,200 Q150,50 300,200 T600,200 T900,100 T1200,250" fill="none" stroke="currentColor" strokeWidth="2" />
    </motion.svg>
    <div className="absolute top-[-10%] left-[-10%] w-1/2 h-1/2 bg-blue-900/20 blur-[120px] rounded-full" />
    <div className="absolute bottom-[-10%] right-[-10%] w-1/2 h-1/2 bg-purple-900/10 blur-[120px] rounded-full" />
  </div>
);

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [activeTab, setActiveTab] = useState('calc');
  
  // --- CALCULATOR ---
  const [depo, setDepo] = useState('10000');
  const [usdtRate, setUsdtRate] = useState('78');
  const [tonPrice, setTonPrice] = useState('1.4');
  const [sellPrice, setSellPrice] = useState('125');
  const [displayProfit, setDisplayProfit] = useState(0);
  const [displaySpread, setDisplaySpread] = useState(0);

  // --- BANK ---
  const [goal, setGoal] = useState(100000);
  const [goalTitle, setGoalTitle] = useState('На капитал');
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [newTransAmount, setNewTransAmount] = useState('');
  const [newTransDesc, setNewTransDesc] = useState('');
  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);

  // --- SHERLOCK OSINT ---
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState('phone'); // phone, nick, email
  const [isSearching, setIsSearching] = useState(false);
  const [searchResult, setSearchResult] = useState(null);

  useEffect(() => {
    const savedBalance = localStorage.getItem('hub_balance');
    const savedTrans = localStorage.getItem('hub_trans');
    const savedGoal = localStorage.getItem('hub_goal');
    const savedGoalTitle = localStorage.getItem('hub_goal_title');
    if (savedBalance) setBalance(parseFloat(savedBalance));
    if (savedTrans) setTransactions(JSON.parse(savedTrans));
    if (savedGoal) setGoal(parseFloat(savedGoal));
    if (savedGoalTitle) setGoalTitle(savedGoalTitle);
  }, []);

  useEffect(() => {
    localStorage.setItem('hub_balance', balance.toString());
    localStorage.setItem('hub_trans', JSON.stringify(transactions));
    localStorage.setItem('hub_goal', goal.toString());
    localStorage.setItem('hub_goal_title', goalTitle);
  }, [balance, transactions, goal, goalTitle]);

  const calculateResult = (e: React.FormEvent) => {
    e.preventDefault();
    const d = parseFloat(depo), ur = parseFloat(usdtRate), tp = parseFloat(tonPrice), sp = parseFloat(sellPrice);
    if (d > 0 && ur > 0 && tp > 0 && sp > 0) {
      const profit = ((d / ur / tp) * sp) - d;
      setDisplayProfit(Math.floor(profit));
      setDisplaySpread(Number(((profit / d) * 100).toFixed(2)));
    }
  };

  const addTransaction = (type: 'plus' | 'minus') => {
    if (!newTransAmount || !newTransDesc) return;
    const amount = parseFloat(newTransAmount);
    const newTrans = {
      id: Date.now(), type, amount, desc: newTransDesc,
      date: new Date().toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
    };
    setTransactions([newTrans, ...transactions] as any);
    setBalance(prev => type === 'plus' ? prev + amount : prev - amount);
    setNewTransAmount(''); setNewTransDesc('');
  };

  // --- ЛОГИКА ГЛУБОКОГО OSINT ПОИСКА ---
  const startSherlock = () => {
    if (searchQuery.length < 3) return;
    setIsSearching(true);
    setSearchResult(null);
    
    setTimeout(() => {
      setIsSearching(false);
      if (searchType === 'phone') {
        setSearchResult({
          title: "Phone Report",
          owner: "Дмитрий А. К.",
          details: [
            { label: "Оператор", value: "ПАО МТС" },
            { label: "Регион", value: "Москва и МО" },
            { label: "GetContact", value: "Дима Крипто, Работа TON, Дима МТС" }
          ],
          social: ["Telegram (ID: 4821...)", "WhatsApp", "Viber"],
          leaks: ["Delivery Club (2022)", "VK.com (2020)", "CDEK (2023)"]
        } as any);
      } else if (searchType === 'nick') {
        setSearchResult({
          title: "Username Report",
          owner: searchQuery,
          details: [
            { label: "Maigret Search", value: "Found on 14 platforms" },
            { label: "Active", value: "GitHub, Instagram, Steam" }
          ],
          social: ["://github.com" + searchQuery, "T.me/" + searchQuery],
          leaks: ["No direct leaks found"]
        } as any);
      } else {
        setSearchResult({
          title: "Email Intelligence",
          owner: searchQuery,
          details: [
            { label: "Domain", value: searchQuery.split('@')[1] },
            { label: "Holehe Scan", value: "Registered on: Twitter, Netflix, Spotify" }
          ],
          social: ["Linked Account: +7 901 *** ** 40"],
          leaks: ["Canva Leak (2019)", "Dropbox Leak"]
        } as any);
      }
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-[#0a0c14] text-slate-100 overflow-x-hidden relative font-sans">
      <BackgroundGraphics />

      {/* MODAL: GOAL */}
      <AnimatePresence>
        {isGoalModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsGoalModalOpen(false)} className="absolute inset-0 bg-black/80 backdrop-blur-md" />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative w-full max-w-xs bg-[#141724] border border-white/10 p-8 rounded-[40px] shadow-2xl">
              <h3 className="text-xl font-black mb-6 uppercase tracking-tighter">Настройка цели</h3>
              <div className="space-y-4">
                <input type="text" value={goalTitle} onChange={(e) => setGoalTitle(e.target.value)} className="w-full bg-[#0a0c14] p-4 rounded-2xl border border-white/5 outline-none text-white text-sm" />
                <input type="number" value={goal} onChange={(e) => setGoal(parseFloat(e.target.value) || 0)} className="w-full bg-[#0a0c14] p-4 rounded-2xl border border-white/5 outline-none text-white text-sm font-bold" />
                <button onClick={() => setIsGoalModalOpen(false)} className="w-full bg-blue-600 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-lg">Сохранить</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {showWelcome ? (
          <motion.div key="welcome" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }} className="relative z-10 min-h-screen flex flex-col items-center justify-center p-6 text-center">
            <div className="space-y-4 mb-12">
              <h1 className="text-5xl md:text-7xl font-black bg-gradient-to-b from-white via-white to-slate-600 bg-clip-text text-transparent leading-[1.1]">Приветствую дорогой друг, <br/> пользуйся на здоровье!</h1>
              <p className="text-blue-500/50 font-mono text-xs tracking-[0.4em] uppercase font-bold">by .inplodex</p>
            </div>
            <button onClick={() => setShowWelcome(false)} className="bg-blue-600 text-white px-12 py-5 rounded-2xl font-black shadow-xl text-sm tracking-widest uppercase flex items-center gap-3">ОТКРЫТЬ ТЕРМИНАЛ <ChevronRight size={18} /></button>
          </motion.div>
        ) : (
          <motion.div key="app" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative z-10 p-4 pb-40 max-w-md mx-auto min-h-screen">
            <header className="flex justify-between items-center py-8 px-2">
               <h2 className="text-3xl font-black tracking-tighter italic">HUB<span className="text-blue-600">.</span></h2>
               <div className="flex flex-col items-end opacity-50 font-mono text-[9px] uppercase tracking-widest text-blue-500">v2.1.0-build</div>
            </header>

            <AnimatePresence mode="wait">
              {activeTab === 'calc' && (
                <motion.div key="calc" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-[#141724]/80 backdrop-blur-md p-8 rounded-[40px] border border-white/5 shadow-2xl">
                  <form onSubmit={calculateResult} className="space-y-6">
                    <div className="space-y-5">
                      {[ ['Депозит (RUB)', depo, setDepo], ['Курс покупки USDT', usdtRate, setUsdtRate], ['Курс TON/USDT', tonPrice, setTonPrice], ['Цена продажи (RUB)', sellPrice, setSellPrice] ].map(([label, val, set]) => (
                        <div key={label as string}>
                          <label className="text-[10px] text-slate-500 uppercase tracking-widest ml-1 mb-2 block font-black">{label as string}</label>
                          <input type="number" step="any" value={val as string} onChange={(e) => (set as any)(e.target.value)} className="w-full bg-[#0a0c14]/50 p-4 rounded-2xl outline-none border border-white/5 text-white" />
                        </div>
                      ))}
                    </div>
                    <button type="submit" className="w-full bg-blue-600 py-5 rounded-2xl font-black uppercase tracking-widest text-xs shadow-lg">Рассчитать профит</button>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-green-500/5 p-5 rounded-3xl border border-green-500/10">
                        <p className="text-[9px] text-green-500/50 uppercase font-black mb-1">Прибыль</p>
                        <p className="text-2xl font-black text-green-400">{displayProfit.toLocaleString()} ₽</p>
                      </div>
                      <div className="bg-blue-500/5 p-5 rounded-3xl border border-blue-500/10">
                        <p className="text-[9px] text-blue-500/50 uppercase font-black mb-1">Спред</p>
                        <p className="text-2xl font-black text-blue-400">{displaySpread}%</p>
                      </div>
                    </div>
                  </form>
                </motion.div>
              )}

              {activeTab === 'bank' && (
                <motion.div key="bank" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                  <div className="bg-[#141724]/80 p-8 rounded-[40px] border border-white/5 shadow-2xl relative">
                    <div className="flex justify-between items-start mb-6">
                      <div><p className="text-[10px] text-slate-500 uppercase font-black mb-1">Накоплено</p><h3 className="text-4xl font-black text-white">{balance.toLocaleString()} <span className="text-blue-600 text-xl">₽</span></h3></div>
                      <button onClick={() => setIsGoalModalOpen(true)} className="p-4 bg-blue-600 rounded-3xl text-white relative shadow-xl"><PiggyBank size={28} /><Edit3 size={10} className="absolute top-2 right-2" /></button>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-[10px] font-black uppercase text-blue-500 tracking-widest"><span>{goalTitle}</span><span>{Math.floor((balance/goal)*100)}%</span></div>
                      <div className="w-full bg-white/5 h-3 rounded-full overflow-hidden"><motion.div animate={{ width: `${Math.min((balance/goal)*100, 100)}%` }} className="h-full bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.4)]" /></div>
                    </div>
                  </div>

                  <div className="bg-[#141724]/80 p-6 rounded-[35px] border border-white/5 space-y-4">
                    <input placeholder="Описание транзакции" value={newTransDesc} onChange={e => setNewTransDesc(e.target.value)} className="w-full bg-[#0a0c14]/50 p-4 rounded-2xl text-sm border border-white/5 outline-none text-white" />
                    <div className="flex gap-3">
                      <input type="number" placeholder="Сумма" value={newTransAmount} onChange={e => setNewTransAmount(e.target.value)} className="flex-1 bg-[#0a0c14]/50 p-4 rounded-2xl text-sm border border-white/5 outline-none text-white font-bold" />
                      <button onClick={() => addTransaction('plus')} className="p-4 bg-green-600 text-white rounded-2xl active:scale-90"><Plus size={20}/></button>
                      <button onClick={() => addTransaction('minus')} className="p-4 bg-red-600 text-white rounded-2xl active:scale-90"><Minus size={20}/></button>
                    </div>
                  </div>

                  <div className="space-y-3 max-h-[250px] overflow-y-auto pr-1">
                    <div className="flex justify-between items-center px-2"><p className="text-[10px] text-slate-600 font-black uppercase tracking-widest">История</p><button onClick={() => {setTransactions([]); setBalance(0);}} className="text-red-500/50"><Trash2 size={16}/></button></div>
                    {transactions.map((t: any) => (
                      <div key={t.id} className="bg-white/5 p-4 rounded-2xl flex justify-between items-center border border-white/5">
                        <div className="flex items-center gap-3"><div className={`p-2 rounded-xl ${t.type === 'plus' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>{t.type === 'plus' ? <Plus size={14}/> : <Minus size={14}/>}</div><div><p className="text-sm font-bold text-slate-200">{t.desc}</p><p className="text-[9px] text-slate-500 uppercase font-black">{t.date}</p></div></div>
                        <p className={`font-black ${t.type === 'plus' ? 'text-green-400' : 'text-red-400'}`}>{t.type === 'plus' ? '+' : '-'}{t.amount.toLocaleString()} ₽</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'search' && (
                <motion.div key="search" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                  <div className="bg-[#141724]/80 p-8 rounded-[40px] border border-white/5 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-5 rotate-12"><Fingerprint size={80}/></div>
                    
                    {/* OSINT TYPE SELECTOR */}
                    <div className="flex gap-2 mb-6 bg-[#0a0c14]/50 p-1 rounded-2xl">
                      {[ {id:'phone', icon:Phone}, {id:'nick', icon:Hash}, {id:'email', icon:Mail} ].map(t => (
                        <button key={t.id} onClick={() => setSearchType(t.id)} className={`flex-1 flex items-center justify-center py-3 rounded-xl transition-all ${searchType === t.id ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500'}`}>
                          <t.icon size={16}/>
                        </button>
                      ))}
                    </div>

                    <div className="relative mb-6">
                       <input 
                         placeholder={searchType === 'phone' ? "7900..." : searchType === 'nick' ? "username" : "email@mail.com"} 
                         value={searchQuery} onChange={e => setSearchQuery(e.target.value)} 
                         className="w-full bg-[#0a0c14]/50 p-5 rounded-2xl border border-white/5 outline-none text-white font-mono text-center text-sm" 
                       />
                    </div>
                    
                    <button onClick={startSherlock} disabled={isSearching} className="w-full bg-blue-600 py-5 rounded-2xl font-black uppercase text-xs shadow-xl active:scale-95 transition-all">
                      {isSearching ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto" /> : "Глубокое сканирование"}
                    </button>
                  </div>

                  {searchResult && (
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-4 font-mono">
                      {/* Section 1: Profile */}
                      <div className="bg-white/5 p-6 rounded-[30px] border border-white/5 relative overflow-hidden">
                        <div className="absolute top-4 right-4 text-blue-500/20"><User size={24}/></div>
                        <p className="text-[10px] text-blue-500 font-black uppercase mb-4 tracking-widest italic">{(searchResult as any).title}</p>
                        <div className="space-y-3">
                          <div className="pb-2 border-b border-white/5 flex justify-between items-center"><span className="text-[9px] text-slate-500 uppercase font-black">Subject</span><span className="text-xs text-white">{(searchResult as any).owner}</span></div>
                          {(searchResult as any).details.map((d:any) => (
                            <div key={d.label} className="pb-2 border-b border-white/5 flex justify-between items-center"><span className="text-[9px] text-slate-500 uppercase font-black">{d.label}</span><span className="text-xs text-white text-right max-w-[60%]">{d.value}</span></div>
                          ))}
                        </div>
                      </div>

                      {/* Section 2: Digital Trace */}
                      <div className="bg-white/5 p-6 rounded-[30px] border border-white/5">
                        <p className="text-[10px] text-cyan-500 font-black uppercase mb-4 tracking-widest italic">Digital Trace Scan</p>
                        <div className="flex flex-wrap gap-2">
                           {(searchResult as any).social.map((s:string) => (
                             <div key={s} className="bg-cyan-500/10 border border-cyan-500/20 px-3 py-2 rounded-xl text-[10px] text-cyan-400 flex items-center gap-2">
                               <Globe size={10}/> {s}
                             </div>
                           ))}
                        </div>
                      </div>

                      {/* Section 3: Leaks */}
                      <div className="bg-red-500/5 p-6 rounded-[30px] border border-red-500/10 relative">
                        <div className="absolute top-4 right-4 text-red-500/20"><Database size={20}/></div>
                        <p className="text-[10px] text-red-500 font-black uppercase mb-4 tracking-widest italic flex items-center gap-2"><AlertTriangle size={12}/> OSINT Leak Intel</p>
                        <div className="space-y-2">
                          {(searchResult as any).leaks.map((l:string) => (
                            <div key={l} className="bg-red-500/10 p-3 rounded-xl border border-red-500/10 flex justify-between text-[10px]">
                              <span className="text-red-400">[EXPOSURE]</span><span className="text-white font-black">{l}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            <nav className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-[#0a0c14]/80 backdrop-blur-2xl border border-white/5 p-2 rounded-[3rem] flex gap-1 z-50 shadow-2xl">
              {[ {id:'calc', icon:Calculator, label:'Расчет'}, {id:'bank', icon:PiggyBank, label:'Копилка'}, {id:'search', icon:Search, label:'Sherlock'} ].map((item) => (
                <button key={item.id} onClick={() => setActiveTab(item.id)} className="relative px-8 py-4 rounded-[2rem] transition-all">
                  {activeTab === item.id && <motion.div layoutId="nav" className="absolute inset-0 bg-blue-600 rounded-[2rem]" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />}
                  <div className={`relative z-10 flex flex-col items-center gap-1 transition-all ${activeTab === item.id ? 'text-white scale-110' : 'text-slate-600'}`}>
                    <item.icon size={18} />
                    <span className="text-[7px] uppercase font-black">{item.label}</span>
                  </div>
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
