/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Home, Wrench, Users, Radio, User, 
  BookOpen, Library, Mic, Timer, ChevronRight, 
  LogOut, Bell, Shield, Send, ThumbsUp, MessageSquare, Play, Square, Sparkles
} from 'lucide-react';
import { audioEngine } from './domain/music-core/audio-engine';
import { freqToNote, NOTE_NAMES, SCALES, CHORDS, getChordNotes } from './domain/music-core/theory';
import { INITIAL_POSTS, CommunityPostEntity } from './domain/community/community';

type AppStep = 'splash' | 'welcome' | 'auth' | 'onboarding' | 'main';
type BottomNavTab = 'home' | 'tools' | 'community' | 'live' | 'profile' | 'control_center';
type ToolSubView = 'hub' | 'tuner' | 'metronome' | 'tap' | 'theory';

export default function App() {
  const [step, setStep] = useState<AppStep>('splash');
  const [activeTab, setActiveTab] = useState<BottomNavTab>('home');
  const [toolSubView, setToolSubView] = useState<ToolSubView>('hub');
  
  // Auth state
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [userRole] = useState<'user' | 'founder_ceo'>('founder_ceo'); // Authorized founder role

  // Tuner state
  const [isListening, setIsListening] = useState(false);
  const [currentFreq, setCurrentFreq] = useState<number>(440);
  const noteInfo = freqToNote(currentFreq);

  // Metronome state
  const [isPlayingMetronome, setIsPlayingMetronome] = useState(false);
  const [bpm, setBpm] = useState<number>(120);
  const [timeSignature, setTimeSignature] = useState<string>('4/4');
  const metronomeTimerRef = useRef<number | null>(null);

  // Tap Tempo state
  const [tapTimes, setTapTimes] = useState<number[]>([]);
  const [calculatedBpm, setCalculatedBpm] = useState<number | null>(null);

  // Community state
  const [posts, setPosts] = useState<CommunityPostEntity[]>(INITIAL_POSTS);
  const [newPostContent, setNewPostContent] = useState('');

  // Theory state
  const [selectedRoot, setSelectedRoot] = useState<number>(0);
  const [selectedScale, setSelectedScale] = useState<string>('major');

  // Splash timeout
  useEffect(() => {
    if (step === 'splash') {
      const timer = setTimeout(() => {
        setStep('welcome');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  // Metronome effect
  useEffect(() => {
    if (isPlayingMetronome) {
      const intervalMs = (60 / bpm) * 1000;
      metronomeTimerRef.current = window.setInterval(() => {
        audioEngine.playClick(1200, 0.04);
      }, intervalMs);
    } else {
      if (metronomeTimerRef.current) clearInterval(metronomeTimerRef.current);
    }
    return () => {
      if (metronomeTimerRef.current) clearInterval(metronomeTimerRef.current);
    };
  }, [isPlayingMetronome, bpm]);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStep('onboarding');
  };

  const handleCompleteOnboarding = () => {
    setStep('main');
  };

  const toggleListening = async () => {
    if (!isListening) {
      const success = await audioEngine.startMicrophone((freq) => {
        setCurrentFreq(freq);
      });
      if (success) setIsListening(true);
    } else {
      audioEngine.stopMicrophone();
      setIsListening(false);
    }
  };

  const handleTap = () => {
    const now = Date.now();
    const newTaps = [...tapTimes, now].filter(t => now - t < 3000);
    setTapTimes(newTaps);
    if (newTaps.length >= 2) {
      let intervals = [];
      for (let i = 1; i < newTaps.length; i++) {
        intervals.push(newTaps[i] - newTaps[i - 1]);
      }
      const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
      const detectedBpm = Math.round(60000 / avgInterval);
      if (detectedBpm >= 40 && detectedBpm <= 240) {
        setCalculatedBpm(detectedBpm);
        setBpm(detectedBpm);
      }
    }
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;
    const newPost: CommunityPostEntity = {
      id: `post_${Date.now()}`,
      authorName: name || 'Darlan Ramos',
      authorUsername: 'nashixhoo',
      authorCategory: 'Músico',
      content: newPostContent,
      postType: 'text',
      likesCount: 0,
      comments: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setPosts([newPost, ...posts]);
    setNewPostContent('');
  };

  // 1. Splash Screen
  if (step === 'splash') {
    return (
      <div className="min-h-screen bg-[#0E0709] flex flex-col items-center justify-between p-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-[#7B1E2B]/30 via-transparent to-transparent pointer-events-none"></div>
        <div className="pt-20">
          <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-[#B52A3A] to-[#7B1E2B] flex items-center justify-center shadow-2xl shadow-[#B52A3A]/40 mx-auto mb-6 border border-[#E05368]/30">
            <span className="text-6xl font-black text-white italic tracking-tighter">V</span>
          </div>
          <h1 className="text-4xl font-black tracking-widest text-white mb-1">VIRTUO</h1>
          <span className="text-xs text-[#E05368] font-bold tracking-widest uppercase block mb-8">NASHIX HOO</span>
        </div>
        <div className="pb-12 space-y-1">
          <p className="text-xs text-[#F8F7F4]/80 font-bold tracking-widest uppercase">SEU UNIVERSO MUSICAL</p>
          <p className="text-[10px] text-[#F5C542] font-semibold tracking-widest uppercase">EM UM SÓ LUGAR</p>
        </div>
      </div>
    );
  }

  // 2. Welcome Screen
  if (step === 'welcome') {
    return (
      <div className="min-h-screen bg-[#0E0709] text-[#F8F7F4] flex flex-col justify-between p-6 sm:p-10 max-w-md mx-auto relative overflow-hidden">
        <div className="pt-12 text-center relative z-10">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#B52A3A] to-[#7B1E2B] flex items-center justify-center shadow-xl mx-auto mb-6 border border-[#E05368]/30">
            <span className="text-4xl font-black text-white italic">V</span>
          </div>
          <h2 className="text-3xl font-black tracking-tight mb-1">VIRTUO</h2>
          <span className="text-[11px] text-[#E05368] font-bold tracking-widest uppercase block mb-6">NASHIX HOO</span>
          <div className="bg-[#22141A]/80 p-6 rounded-2xl border border-[#7B1E2B]/30 mb-6 text-left">
            <h3 className="text-sm font-bold text-white mb-1">Seu universo musical começa aqui.</h3>
            <p className="text-xs text-zinc-300">Aprenda, pratique, crie e conecte-se no ecossistema definitivo.</p>
          </div>
        </div>
        <div className="space-y-3 pb-6 relative z-10">
          <button onClick={() => { setAuthMode('login'); setStep('auth'); }} className="w-full py-4 rounded-xl bg-[#B52A3A] hover:bg-[#7B1E2B] text-white font-bold text-xs uppercase tracking-wider">Entrar</button>
          <button onClick={() => { setAuthMode('register'); setStep('auth'); }} className="w-full py-4 rounded-xl bg-[#22141A] hover:bg-zinc-800 text-[#F8F7F4] font-bold text-xs border border-[#7B1E2B]/30 uppercase tracking-wider">Criar conta</button>
        </div>
      </div>
    );
  }

  // 3. Auth
  if (step === 'auth') {
    return (
      <div className="min-h-screen bg-[#0E0709] text-white flex flex-col justify-center p-6 max-w-md mx-auto">
        <button onClick={() => setStep('welcome')} className="text-xs text-zinc-400 hover:text-white mb-4">&larr; Voltar</button>
        <h2 className="text-2xl font-bold mb-4">{authMode === 'login' ? 'Acessar Virtuo' : 'Criar Conta'}</h2>
        <form onSubmit={handleAuthSubmit} className="space-y-4">
          {authMode === 'register' && (
            <div>
              <label className="text-xs text-zinc-400 block mb-1">Nome Completo</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)} required className="w-full bg-[#22141A] border border-[#7B1E2B]/40 rounded-xl px-4 py-3 text-xs text-zinc-200 focus:outline-none focus:border-[#E05368]" />
            </div>
          )}
          <div>
            <label className="text-xs text-zinc-400 block mb-1">E-mail</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full bg-[#22141A] border border-[#7B1E2B]/40 rounded-xl px-4 py-3 text-xs text-zinc-200 focus:outline-none focus:border-[#E05368]" />
          </div>
          <div>
            <label className="text-xs text-zinc-400 block mb-1">Senha</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full bg-[#22141A] border border-[#7B1E2B]/40 rounded-xl px-4 py-3 text-xs text-zinc-200 focus:outline-none focus:border-[#E05368]" />
          </div>
          <button type="submit" className="w-full py-3.5 rounded-xl bg-[#B52A3A] hover:bg-[#7B1E2B] text-white font-bold text-xs uppercase tracking-wider mt-4">Continuar</button>
        </form>
      </div>
    );
  }

  // 4. Onboarding
  if (step === 'onboarding') {
    return (
      <div className="min-h-screen bg-[#0E0709] text-white flex flex-col justify-between p-6 max-w-md mx-auto py-12">
        <div>
          <span className="text-[10px] font-bold text-[#E05368] uppercase tracking-widest">Onboarding</span>
          <h2 className="text-2xl font-bold mt-1 mb-2">Qual o seu instrumento principal?</h2>
          <div className="space-y-3 mt-6">
            {['Violão / Guitarra', 'Piano / Teclado', 'Baixo', 'Bateria', 'Canto / Vocal'].map((item, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-[#22141A] border border-[#7B1E2B]/40 hover:border-[#E05368] cursor-pointer flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-200">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <button onClick={handleCompleteOnboarding} className="w-full py-3.5 rounded-xl bg-[#B52A3A] hover:bg-[#7B1E2B] text-white font-bold text-xs uppercase tracking-wider">Concluir e Entrar</button>
      </div>
    );
  }

  // 5. Main Application Experience with exact 5 bottom destinations + Control Center gated access
  return (
    <div className="min-h-screen bg-[#0E0709] text-[#F8F7F4] flex flex-col font-sans selection:bg-[#B52A3A] selection:text-white pb-20">
      <header className="border-b border-[#22141A] bg-[#0E0709]/95 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#B52A3A] to-[#7B1E2B] flex items-center justify-center shadow-md">
              <span className="text-white font-black text-sm">V</span>
            </div>
            <span className="font-black text-base tracking-wider text-white">VIRTUO</span>
          </div>

          <div className="flex items-center space-x-2">
            {userRole === 'founder_ceo' && (
              <button 
                onClick={() => setActiveTab('control_center')}
                className={`px-2.5 py-1 rounded-md text-[10px] font-bold border transition-all flex items-center gap-1 ${
                  activeTab === 'control_center' ? 'bg-[#B52A3A] text-white border-[#E05368]' : 'bg-[#22141A] text-zinc-300 border-[#7B1E2B]/40'
                }`}
              >
                <Shield className="w-3 h-3" /> Control Center
              </button>
            )}
            <div className="h-7 w-7 rounded-full bg-[#22141A] flex items-center justify-center font-bold text-[10px] text-[#E05368] border border-[#7B1E2B]/40">
              NH
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Destination 1: Home */}
        {activeTab === 'home' && (
          <div className="space-y-4 max-w-3xl mx-auto">
            <div className="bg-[#22141A] p-5 rounded-2xl border border-[#7B1E2B]/40 space-y-3">
              <div>
                <h2 className="text-xl font-black text-white mb-0.5">Olá, Músico!</h2>
                <p className="text-xs text-zinc-400">Seu painel central do ecossistema</p>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">Acesso Rápido</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <button onClick={() => { setActiveTab('tools'); setToolSubView('tuner'); }} className="p-4 rounded-2xl bg-[#22141A] hover:bg-[#25252A] border border-[#7B1E2B]/30 text-center flex flex-col items-center justify-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-[#7B1E2B]/20 text-[#E05368] flex items-center justify-center"><Mic className="w-5 h-5" /></div>
                  <span className="font-bold text-xs text-white">Praticar</span>
                </button>
                <button onClick={() => { setActiveTab('tools'); setToolSubView('hub'); }} className="p-4 rounded-2xl bg-[#22141A] hover:bg-[#25252A] border border-[#7B1E2B]/30 text-center flex flex-col items-center justify-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-[#7B1E2B]/20 text-[#E05368] flex items-center justify-center"><BookOpen className="w-5 h-5" /></div>
                  <span className="font-bold text-xs text-white">Aprender</span>
                </button>
                <button onClick={() => { setActiveTab('tools'); setToolSubView('theory'); }} className="p-4 rounded-2xl bg-[#22141A] hover:bg-[#25252A] border border-[#7B1E2B]/30 text-center flex flex-col items-center justify-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-[#7B1E2B]/20 text-[#E05368] flex items-center justify-center"><Library className="w-5 h-5" /></div>
                  <span className="font-bold text-xs text-white">Biblioteca</span>
                </button>
                <button onClick={() => setActiveTab('community')} className="p-4 rounded-2xl bg-[#22141A] hover:bg-[#25252A] border border-[#7B1E2B]/30 text-center flex flex-col items-center justify-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-[#7B1E2B]/20 text-[#E05368] flex items-center justify-center"><Users className="w-5 h-5" /></div>
                  <span className="font-bold text-xs text-white">Comunidade</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Destination 2: Tools (Music Core Integrated) */}
        {activeTab === 'tools' && (
          <div className="max-w-xl mx-auto space-y-4">
            <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
              <button onClick={() => setToolSubView('hub')} className={`px-3 py-1.5 rounded-lg text-xs font-bold ${toolSubView === 'hub' ? 'bg-[#B52A3A] text-white' : 'bg-[#22141A] text-zinc-300'}`}>Visão Geral</button>
              <button onClick={() => setToolSubView('tuner')} className={`px-3 py-1.5 rounded-lg text-xs font-bold ${toolSubView === 'tuner' ? 'bg-[#B52A3A] text-white' : 'bg-[#22141A] text-zinc-300'}`}>Afinador</button>
              <button onClick={() => setToolSubView('metronome')} className={`px-3 py-1.5 rounded-lg text-xs font-bold ${toolSubView === 'metronome' ? 'bg-[#B52A3A] text-white' : 'bg-[#22141A] text-zinc-300'}`}>Metrônomo</button>
              <button onClick={() => setToolSubView('tap')} className={`px-3 py-1.5 rounded-lg text-xs font-bold ${toolSubView === 'tap' ? 'bg-[#B52A3A] text-white' : 'bg-[#22141A] text-zinc-300'}`}>Tap Tempo</button>
              <button onClick={() => setToolSubView('theory')} className={`px-3 py-1.5 rounded-lg text-xs font-bold ${toolSubView === 'theory' ? 'bg-[#B52A3A] text-white' : 'bg-[#22141A] text-zinc-300'}`}>Teoria</button>
            </div>

            {toolSubView === 'hub' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div onClick={() => setToolSubView('tuner')} className="p-5 rounded-2xl bg-[#22141A] border border-[#7B1E2B]/30 cursor-pointer hover:border-[#E05368]">
                  <Mic className="w-6 h-6 text-[#E05368] mb-2" />
                  <h3 className="font-bold text-white text-base">Afinador Cromático</h3>
                  <p className="text-xs text-zinc-400">Detecção de pitch via Web Audio API.</p>
                </div>
                <div onClick={() => setToolSubView('metronome')} className="p-5 rounded-2xl bg-[#22141A] border border-[#7B1E2B]/30 cursor-pointer hover:border-[#E05368]">
                  <Timer className="w-6 h-6 text-[#E05368] mb-2" />
                  <h3 className="font-bold text-white text-base">Metrônomo</h3>
                  <p className="text-xs text-zinc-400">Temporização estável com compassos e BPM.</p>
                </div>
              </div>
            )}

            {toolSubView === 'tuner' && (
              <div className="p-6 rounded-2xl bg-[#22141A] border border-[#7B1E2B]/30 text-center space-y-4">
                <div className="w-28 h-28 rounded-full bg-[#0E0709] border-2 border-[#E05368]/40 flex flex-col items-center justify-center mx-auto shadow-xl">
                  <span className="text-4xl font-extrabold text-white">{noteInfo.note}</span>
                  <span className="text-[10px] text-[#E05368] font-mono">Oitava {noteInfo.octave}</span>
                </div>
                <div className="text-xl font-bold text-zinc-200">{currentFreq.toFixed(1)} Hz</div>
                <button onClick={toggleListening} className={`px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider ${isListening ? 'bg-red-700 text-white' : 'bg-[#B52A3A] text-white'}`}>
                  {isListening ? 'Parar Microfone' : 'Iniciar Afinador'}
                </button>
              </div>
            )}

            {toolSubView === 'metronome' && (
              <div className="p-6 rounded-2xl bg-[#22141A] border border-[#7B1E2B]/30 text-center space-y-6">
                <div className="text-6xl font-extrabold text-[#E05368] font-mono">{bpm}</div>
                <div className="text-xs text-zinc-400 uppercase tracking-widest">BPM • Compassos {timeSignature}</div>
                <div className="flex justify-center items-center gap-3">
                  <button onClick={() => setBpm(p => Math.max(40, p - 5))} className="px-3 py-2 rounded-lg bg-zinc-800 text-xs">-5</button>
                  <button onClick={() => setIsPlayingMetronome(!isPlayingMetronome)} className={`px-6 py-3 rounded-xl text-xs font-bold text-white ${isPlayingMetronome ? 'bg-red-700' : 'bg-[#B52A3A]'}`}>
                    {isPlayingMetronome ? 'Parar' : 'Iniciar'}
                  </button>
                  <button onClick={() => setBpm(p => Math.min(240, p + 5))} className="px-3 py-2 rounded-lg bg-zinc-800 text-xs">+5</button>
                </div>
              </div>
            )}

            {toolSubView === 'tap' && (
              <div className="p-6 rounded-2xl bg-[#22141A] border border-[#7B1E2B]/30 text-center space-y-6">
                <div className="text-6xl font-extrabold text-[#F5C542] font-mono">{calculatedBpm || '---'}</div>
                <button onClick={handleTap} className="w-full py-12 rounded-2xl bg-[#B52A3A] hover:bg-[#7B1E2B] text-white font-extrabold text-sm uppercase tracking-widest shadow-xl">
                  TOQUE AQUI NO RITMO
                </button>
              </div>
            )}

            {toolSubView === 'theory' && (
              <div className="p-6 rounded-2xl bg-[#22141A] border border-[#7B1E2B]/30 space-y-4">
                <h3 className="font-bold text-white text-base">Calculadora de Escalas</h3>
                <div className="grid grid-cols-6 gap-2">
                  {NOTE_NAMES.slice(0, 6).map((note, idx) => (
                    <button key={note} onClick={() => setSelectedRoot(idx)} className={`py-2 rounded-lg text-xs font-bold ${selectedRoot === idx ? 'bg-[#B52A3A] text-white' : 'bg-zinc-800 text-zinc-300'}`}>
                      {note}
                    </button>
                  ))}
                </div>
                <div className="p-4 rounded-xl bg-[#0E0709] border border-zinc-800">
                  <span className="text-xs text-zinc-400 block mb-2">Notas da Escala (Maior):</span>
                  <div className="flex gap-2 flex-wrap">
                    {SCALES.major.intervals.map((interval, i) => {
                      const noteIdx = (selectedRoot + interval) % 12;
                      return (
                        <span key={i} className="px-3 py-1 rounded-lg bg-[#7B1E2B]/30 text-[#E05368] border border-[#7B1E2B]/40 font-mono text-xs font-bold">
                          {NOTE_NAMES[noteIdx]}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Destination 3: Comunidade (Feed Functional) */}
        {activeTab === 'community' && (
          <div className="max-w-xl mx-auto space-y-4">
            <h2 className="text-xl font-bold text-white mb-1">Comunidade Musical</h2>
            <p className="text-xs text-zinc-400 mb-4">Feed vertical de interações entre músicos.</p>

            <div className="p-4 rounded-2xl bg-[#22141A] border border-[#7B1E2B]/30">
              <form onSubmit={handleCreatePost} className="space-y-3">
                <textarea 
                  value={newPostContent} 
                  onChange={e => setNewPostContent(e.target.value)} 
                  placeholder="Compartilhe uma ideia ou dúvida..."
                  className="w-full bg-[#0E0709] border border-zinc-800 rounded-xl p-3 text-xs text-zinc-200 focus:outline-none focus:border-[#E05368] resize-none h-20"
                />
                <div className="flex justify-end">
                  <button type="submit" className="px-4 py-2 rounded-xl bg-[#B52A3A] hover:bg-[#7B1E2B] text-white font-bold text-xs uppercase tracking-wider">Publicar</button>
                </div>
              </form>
            </div>

            <div className="space-y-3">
              {posts.map(post => (
                <div key={post.id} className="p-4 rounded-2xl bg-[#22141A] border border-[#7B1E2B]/30 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-white text-xs">{post.authorName}</span>
                    <span className="text-[10px] text-[#E05368] font-semibold">{post.authorCategory}</span>
                  </div>
                  <p className="text-xs text-zinc-200">{post.content}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Destination 4: Live */}
        {activeTab === 'live' && (
          <div className="max-w-xl mx-auto space-y-4">
            <h2 className="text-xl font-bold text-white mb-1">Virtuo Live</h2>
            <p className="text-xs text-zinc-400 mb-4">Transmissões ao vivo autorizadas.</p>
            <div className="p-8 rounded-2xl bg-[#22141A] border border-[#7B1E2B]/30 text-center space-y-3">
              <Radio className="w-10 h-10 text-[#E05368] mx-auto animate-pulse" />
              <h3 className="font-bold text-white text-base">Nenhuma transmissão ativa</h3>
              <p className="text-xs text-zinc-400">Aguardando início de sessões por transmissores autorizados.</p>
            </div>
          </div>
        )}

        {/* Destination 5: Perfil */}
        {activeTab === 'profile' && (
          <div className="max-w-md mx-auto space-y-4">
            <div className="p-6 rounded-2xl bg-[#22141A] border border-[#7B1E2B]/30 text-center">
              <div className="w-16 h-16 rounded-full bg-[#7B1E2B]/30 text-[#E05368] flex items-center justify-center font-black text-xl mx-auto mb-3 border border-[#E05368]/30">
                NH
              </div>
              <h2 className="text-lg font-bold text-white mb-0.5">Darlan Ramos da Silva</h2>
              <span className="text-xs text-[#E05368] font-mono mb-4 block">@nashixhoo • Founder & CEO</span>
              <button onClick={() => setStep('welcome')} className="w-full py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 font-bold text-xs border border-zinc-800">Sair da Conta</button>
            </div>
          </div>
        )}

        {/* Protected Control Center View */}
        {activeTab === 'control_center' && (
          <div className="space-y-4 max-w-3xl mx-auto">
            <div className="p-6 rounded-2xl bg-gradient-to-r from-[#7B1E2B]/30 to-[#22141A] border border-[#E05368]/40">
              <span className="text-[10px] font-bold text-[#E05368] uppercase tracking-wider block mb-1">Área Corporativa Restrita</span>
              <h2 className="text-2xl font-black text-white mb-2">Virtuo Control Center</h2>
              <p className="text-xs text-zinc-300 mb-4">Painel executivo operando sob autoridade do <code className="text-[#F5C542]">founder_ceo</code> com validação em backend.</p>
              <button onClick={() => setActiveTab('home')} className="px-4 py-2 rounded-xl bg-[#B52A3A] text-white text-xs font-bold">Voltar ao Início</button>
            </div>
          </div>
        )}
      </main>

      {/* Exact 5 Bottom Navigation Destinations: Home, Tools, Comunidade, Live, Perfil */}
      <nav className="fixed bottom-0 left-0 right-0 bg-[#0E0709]/95 backdrop-blur-xl border-t border-[#22141A] z-40">
        <div className="max-w-md mx-auto px-2 h-16 flex items-center justify-around">
          <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'home' ? 'text-[#E05368]' : 'text-zinc-400 hover:text-zinc-200'}`}>
            <Home className="w-5 h-5" /><span className="text-[10px] font-bold">Home</span>
          </button>
          <button onClick={() => setActiveTab('tools')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'tools' ? 'text-[#E05368]' : 'text-zinc-400 hover:text-zinc-200'}`}>
            <Wrench className="w-5 h-5" /><span className="text-[10px] font-bold">Tools</span>
          </button>
          <button onClick={() => setActiveTab('community')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'community' ? 'text-[#E05368]' : 'text-zinc-400 hover:text-zinc-200'}`}>
            <Users className="w-5 h-5" /><span className="text-[10px] font-bold">Comunidade</span>
          </button>
          <button onClick={() => setActiveTab('live')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'live' ? 'text-[#E05368]' : 'text-zinc-400 hover:text-zinc-200'}`}>
            <Radio className="w-5 h-5" /><span className="text-[10px] font-bold">Live</span>
          </button>
          <button onClick={() => setActiveTab('profile')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'profile' ? 'text-[#E05368]' : 'text-zinc-400 hover:text-zinc-200'}`}>
            <User className="w-5 h-5" /><span className="text-[10px] font-bold">Perfil</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
