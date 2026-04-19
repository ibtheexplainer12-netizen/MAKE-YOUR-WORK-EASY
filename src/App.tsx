/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  BookOpen, 
  Users, 
  Layers, 
  Settings, 
  Printer, 
  Download,
  Database,
  CheckCircle2,
  Loader2,
  ChevronRight,
  School
} from 'lucide-react';
// @ts-ignore
import html2pdf from 'html2pdf.js';
import { MathText } from './components/MathText';
import { AppStep, QuestionPaperData } from './types';

// Components
const Header = () => (
  <nav className="flex items-center justify-between px-10 py-6 border-b border-slate-800/50 bg-brand-bg relative overflow-hidden z-20">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-blue-600/5 blur-[120px] rounded-full -z-10"></div>
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white">V</div>
      <span className="text-xl font-semibold tracking-tight text-white">IB Science Academy</span>
    </div>
    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
      <a href="#" className="hover:text-blue-400 transition-colors">হোম</a>
      <a href="#" className="hover:text-blue-400 transition-colors">ফিচার্স</a>
      <a href="#" className="hover:text-blue-400 transition-colors">সাবস্ক্রিপশন</a>
    </div>
    <button className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-full text-sm font-semibold transition-colors">
      Launch App
    </button>
  </nav>
);

const QuestionForm = ({ onGenerate, viewMode }: { onGenerate: (data: any) => void, viewMode: 'CQ' | 'MCQ' | 'SQ' | 'ANSWER' }) => {
  const [formData, setFormData] = useState({
    institutionName: 'IB Science Academy',
    className: 'দশম শ্রেণি',
    subject: 'সাধারণ গণিত',
    chapter: 'অধ্যায় ২ - সেট ও ফাংশন',
    questionCount: 7,
    manualQuestions: ''
  });

  const getPlaceholder = () => {
    if (viewMode === 'SQ') return "০১. রসায়নের ধারণা ব্যাখ্যা করো।\n০২. রসায়নাগারে জারক পদার্থ ব্যবহারে সাবধানতা অবলম্বন করতে হয় কেন?\n০৩. পরিবেশের পুন:চক্রে উদ্ভিদ ও প্রাণীর মৃতদেহের রাসায়নিক পরিবর্তনের গুরুত্বকী?";
    return `**সৃজনশীল প্রশ্ন - ৪**\n\nএকটি সমকোণী ত্রিভুজের লম্ব ভূমির ১/২ অংশ থেকে ২ সে.মি. কম...\n\nক) ভূমি x হলে ত্রিভুজটির ক্ষেত্রফল x এর মাধ্যমে প্রকাশ করো।\nখ) ভূমির দৈর্ঘ্য নির্ণয় করো।\nগ) সমাহু ত্রিভুজের ক্ষেত্রফল নির্ণয় করো।`;
  };

  const getLabel = () => {
    if (viewMode === 'SQ') return "সংক্ষিপ্ত প্রশ্নগুলো এখানে লিখুন";
    return "সৃজনশীল প্রশ্নগুলো এখানে লিখুন";
  };

  return (
    <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl shadow-2xl border border-slate-700/50 max-w-2xl mx-auto overflow-hidden text-left">
      <div className="p-8 space-y-6">
        <div className="space-y-2 mb-8 border-b border-slate-800 pb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-widest mb-2">
            <span className="flex h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse"></span>
            Professional {viewMode} Builder
          </div>
          <h2 className="text-3xl font-bold text-white tracking-tight">{viewMode === 'SQ' ? 'সংক্ষিপ্ত প্রশ্ন তৈরি' : 'সৃজনশীল প্রশ্ন তৈরি'}</h2>
          <p className="text-slate-400 text-sm">আপনার প্রশ্নগুলো নিচে লিখে সরাসরি প্রিভিউ দেখুন।</p>
        </div>
        
        {/* ... institutionName etc ... */}
        {/* I'll just keep the rest as it was but ensure onGenerate takes viewMode if needed, or handle it in parent */}
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-slate-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
              <School className="w-3 h-3 text-blue-500" /> প্রতিষ্ঠানের নাম
            </label>
            <input 
              value={formData.institutionName}
              onChange={(e) => setFormData({...formData, institutionName: e.target.value})}
              className="w-full bg-slate-800/40 border border-slate-700/30 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-slate-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
              <Users className="w-3 h-3 text-blue-500" /> শ্রেণি
            </label>
            <input 
              value={formData.className}
              onChange={(e) => setFormData({...formData, className: e.target.value})}
              className="w-full bg-slate-800/40 border border-slate-700/30 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-slate-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
              <BookOpen className="w-3 h-3 text-blue-500" /> বিষয়
            </label>
            <input 
              value={formData.subject}
              onChange={(e) => setFormData({...formData, subject: e.target.value})}
              className="w-full bg-slate-800/40 border border-slate-700/30 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <div className="space-y-2">
            <label className="text-slate-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-3 h-3 text-blue-500" /> অধ্যায়সমূহ
            </label>
            <input 
              value={formData.chapter}
              onChange={(e) => setFormData({...formData, chapter: e.target.value})}
              className="w-full bg-slate-800/40 border border-slate-700/30 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-slate-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
            <FileText className="w-3 h-3 text-blue-500" /> {getLabel()}
          </label>
          <textarea 
            rows={10}
            value={formData.manualQuestions}
            onChange={(e) => setFormData({...formData, manualQuestions: e.target.value})}
            className="w-full bg-slate-800/40 border border-slate-700/30 rounded-xl px-4 py-4 text-white outline-none transition-all focus:border-blue-500 font-serif leading-relaxed"
            placeholder={getPlaceholder()}
          />
        </div>

        <button 
          onClick={() => onGenerate(formData)}
          className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-5 rounded-xl flex items-center justify-center gap-2 shadow-xl shadow-blue-600/20 transition-all hover:-translate-y-0.5"
        >
          {viewMode} প্রশ্ন জেনারেট ও প্রিভিউ <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

const LoadingScreen = () => (
  <div className="max-w-2xl mx-auto bg-slate-900/50 backdrop-blur-md rounded-2xl shadow-2xl border border-slate-700/50 overflow-hidden p-16 text-center space-y-8">
    <div className="relative inline-block">
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="w-24 h-24 border-4 border-slate-800 border-t-blue-500 rounded-full"
      />
      <div className="absolute inset-0 flex items-center justify-center text-blue-500">
        <Loader2 className="w-10 h-10 animate-pulse" />
      </div>
    </div>
    
    <div className="space-y-2">
      <h3 className="text-2xl font-bold text-white tracking-tight">প্রশ্নপত্র তৈরি হচ্ছে...</h3>
      <p className="text-slate-400">আমাদের উন্নত ব্যবস্থা প্রশ্নগুলো সাজাচ্ছে।</p>
    </div>
  </div>
);

const QuestionPaper = ({ data, onBack, viewMode }: { data: QuestionPaperData, onBack: () => void, viewMode: 'CQ' | 'MCQ' | 'SQ' | 'ANSWER' }) => {
  const [options, setOptions] = useState({
    showHeader: true,
    showFooter: true,
    showMarks: true,
    showBorder: true,
    fontFamily: 'font-serif' 
  });

  const handleDownloadPdf = () => {
    const element = document.getElementById('question-paper');
    if (!element) return;
    element.classList.add('pdf-rendering');
    const opt: any = {
      margin: [10, 10, 10, 10],
      filename: `Question_${data.institutionName}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    html2pdf().from(element).set(opt).save().then(() => {
        element.classList.remove('pdf-rendering');
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto px-4 mt-8 pb-20 text-left">
      <div className="lg:w-80 space-y-6 flex-shrink-0 order-2 lg:order-1 sidebar-controls relative z-10">
        <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl shadow-xl border border-slate-700/50 overflow-hidden">
          <div className="p-4 bg-slate-800/40 border-b border-slate-700/50 flex items-center justify-between">
            <h4 className="font-bold text-white text-sm flex items-center gap-2">
              <Settings className="w-4 h-4 text-blue-500" /> কন্ট্রোল প্যানেল
            </h4>
            <span className="text-[10px] bg-blue-500/10 text-blue-400 font-bold px-2 py-1 rounded ring-1 ring-blue-400/20 uppercase tracking-widest">Version 4.5</span>
          </div>
          <div className="p-4 space-y-4">
            <div className="space-y-2">
                <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">ফন্ট সিলেক্ট করুন</span>
                <select 
                    value={options.fontFamily}
                    onChange={(e) => setOptions({...options, fontFamily: e.target.value})}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-blue-500"
                >
                    <option value="font-serif">Hind Siliguri (Default)</option>
                    <option value="font-noto">Noto Sans Bengali (Standard)</option>
                    <option value="font-tiro">Tiro Bangla (Professional)</option>
                    <option value="font-mina">Mina (Playful)</option>
                </select>
            </div>
            <label className="flex items-center justify-between cursor-pointer group">
              <span className="text-sm text-slate-400 transition-colors group-hover:text-white">হেডার দেখান</span>
              <input type="checkbox" checked={options.showHeader} onChange={() => setOptions({...options, showHeader: !options.showHeader})} className="w-4 h-4 rounded border-slate-700 bg-slate-800 text-blue-600 focus:ring-blue-500" />
            </label>
            <label className="flex items-center justify-between cursor-pointer group">
              <span className="text-sm text-slate-400 transition-colors group-hover:text-white">নম্বর দেখান</span>
              <input type="checkbox" checked={options.showMarks} onChange={() => setOptions({...options, showMarks: !options.showMarks})} className="w-4 h-4 rounded border-slate-700 bg-slate-800 text-blue-600 focus:ring-blue-500" />
            </label>
            <label className="flex items-center justify-between cursor-pointer group">
              <span className="text-sm text-slate-400 transition-colors group-hover:text-white">বর্ডার দিন</span>
              <input type="checkbox" checked={options.showBorder} onChange={() => setOptions({...options, showBorder: !options.showBorder})} className="w-4 h-4 rounded border-slate-700 bg-slate-800 text-blue-600 focus:ring-blue-500" />
            </label>
          </div>
        </div>

        <div className="space-y-3">
          <button onClick={handlePrint} className="w-full bg-white text-black font-bold py-4 px-4 rounded-xl flex items-center justify-center gap-2 shadow-2xl transition-all hover:bg-slate-200"><Printer className="w-5 h-5" /> প্রিন্ট করুন</button>
          <button onClick={onBack} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-4 rounded-xl flex items-center justify-center gap-2 shadow-xl transition-all hover:-translate-y-0.5"><FileText className="w-5 h-5" /> নতুন প্রশ্ন তৈরি করুন</button>
          <button onClick={handleDownloadPdf} className="w-full bg-slate-800/40 border border-slate-700/50 hover:bg-slate-800/80 text-white font-bold py-4 px-4 rounded-xl flex items-center justify-center gap-2 transition-all"><Download className="w-5 h-5" /> PDF ফাইল ডাউনলোড</button>
        </div>
      </div>

      <div className="flex-grow order-1 lg:order-2">
        <div className={`bg-white shadow-2xl p-10 min-h-[1100px] ${options.fontFamily} ${options.showBorder ? 'border border-slate-300' : ''}`} id="question-paper" style={{ color: '#1a202c' }}>
          {options.showHeader && (
            <div className="text-center border-b-2 border-slate-800 pb-6 mb-8">
              <h2 className="text-4xl font-bold mb-1 tracking-tight">{data.institutionName}</h2>
              <p className="text-lg font-medium text-slate-600 mb-6 uppercase tracking-wider">{data.className}</p>
              <div className="grid grid-cols-3 text-sm font-bold border-y border-slate-200 py-3">
                <div className="text-left flex items-center gap-2"><BookOpen className="w-4 h-4" /> বিষয়: {data.subject}</div>
                <div className="text-center">অধ্যায়: {data.chapter}</div>
                <div className="text-right">পূর্ণমান: {data.fullMarks}</div>
              </div>
              <div className="flex justify-between text-sm font-bold mt-3">
                <div className="text-slate-500">সময়: {data.timeLimit}</div>
                <div className="text-slate-500 italic text-[10px] uppercase tracking-tighter">GENERATED BY VELOCITY QUESTION ENGINE</div>
              </div>
            </div>
          )}

          <div className="space-y-12 text-slate-900 mt-10">
            <div className="text-center space-y-1 mb-10">
              <p className="italic text-[13px] font-medium border-b border-slate-100 pb-1 text-left">
                {viewMode === 'SQ' ? (
                  <div className="flex justify-between items-center w-full">
                    <span className="font-bold underline">সংক্ষিপ্ত প্রশ্ন গুলোর উত্তর লিখ:</span>
                    <span className="font-bold shrink-0">{data.questionCount} X ২ = {data.fullMarks}</span>
                  </div>
                ) : (
                  "দ্রষ্টব্যঃ ডান পাশের সংখ্যা প্রশ্নের পূর্ণমান জ্ঞাপক। যেকোনো ____ টি প্রশ্নের উত্তর দাও।"
                )}
              </p>
              {viewMode !== 'SQ' && <p className="font-bold text-[14px] uppercase tracking-wide">প্রশ্নপত্রে কোনো প্রকার দাগ/চিহ্ন দেয়া যাবেনা।</p>}
            </div>
            
            {data.questions.map((q) => {
              return (
                <div key={q.id} className="space-y-4">
                    <div className="leading-relaxed text-lg">
                      <MathText text={q.stimulus} />
                    </div>
                    {viewMode !== 'SQ' && (
                      <div className="space-y-2 mt-4 ml-6">
                          {q.subQuestions.a && <div className="flex justify-between items-start gap-4"><span className="text-lg">(ক) <MathText text={q.subQuestions.a} /></span>{options.showMarks && <span className="text-base font-medium flex-shrink-0 pt-1">১</span>}</div>}
                          {q.subQuestions.b && <div className="flex justify-between items-start gap-4"><span className="text-lg">(খ) <MathText text={q.subQuestions.b} /></span>{options.showMarks && <span className="text-base font-medium flex-shrink-0 pt-1">২</span>}</div>}
                          {q.subQuestions.c && <div className="flex justify-between items-start gap-4"><span className="text-lg">(গ) <MathText text={q.subQuestions.c} /></span>{options.showMarks && <span className="text-base font-medium flex-shrink-0 pt-1">৩</span>}</div>}
                          {q.subQuestions.d && <div className="flex justify-between items-start gap-4"><span className="text-lg">(ঘ) <MathText text={q.subQuestions.d} /></span>{options.showMarks && <span className="text-base font-medium flex-shrink-0 pt-1">৪</span>}</div>}
                      </div>
                    )}
                </div>
              );
            })}
          </div>

          <div className="mt-20 pt-10 border-t border-slate-100 text-center flex justify-between items-center">
            <div className="text-slate-400 text-xs italic">&copy; ২০২৬ {data.institutionName} | প্রফেশনাল ব্যবহারের জন্য প্রস্তুতকৃত</div>
            <div className="flex gap-2">
               <div className="w-2 h-2 rounded-full bg-slate-200"></div>
               <div className="w-2 h-2 rounded-full bg-slate-200"></div>
               <div className="w-2 h-2 rounded-full bg-slate-200"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [step, setStep] = useState<AppStep>('FORM');
  const [paperData, setPaperData] = useState<QuestionPaperData | null>(null);
  const [viewMode, setViewMode] = useState<'CQ' | 'MCQ' | 'SQ' | 'ANSWER'>('CQ');
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = (formData: any) => {
    setError(null);
    let parsedQuestions: any[] = [];

    if (viewMode === 'SQ') {
      const lines = formData.manualQuestions.split('\n').map((l: string) => l.trim()).filter((l: string) => l.length > 0);
      parsedQuestions = lines.map((line, idx) => ({
        id: (idx + 1).toString(),
        stimulus: line,
        subQuestions: { a: '', b: '', c: '', d: '' },
        marks: 2
      }));
    } else {
        const questionBlocks = formData.manualQuestions.split(/(\*\*সৃজনশীল.*?\*\*|\*\*Creative.*?\*\*)/).filter((block: string) => block.trim().length > 0);
        if (questionBlocks.length === 0) { setError("দয়া করে অন্তত একটি প্রশ্ন লিখুন।"); return; }
        
        const structuredQuestions: any[] = [];
        for(let i=0; i < questionBlocks.length; i++) {
            const block = questionBlocks[i].trim();
            if(block.startsWith('**') && (i+1) < questionBlocks.length) {
                structuredQuestions.push({ title: block, content: questionBlocks[i+1] });
                i++;
            } else if(!block.startsWith('**')) {
                structuredQuestions.push({ title: '', content: block });
            }
        }

        parsedQuestions = structuredQuestions.map((qObj, idx) => {
          const cleanTitle = qObj.title.replace(/####/g, '').trim();
          const cleanContent = qObj.content.replace(/####/g, '').trim();
          const lines = cleanContent.split('\n').map((l: string) => l.trim()).filter((l: string) => l.length > 0);
          const stimulusLines: string[] = [];
          const subQs = { a: '', b: '', c: '', d: '' };
          
          lines.forEach((line: string) => {
            if (line.match(/^[ক][\.\)]/)) subQs.a = line.replace(/^[ক][\.\)]/, '').trim();
            else if (line.match(/^[খ][\.\)]/)) subQs.b = line.replace(/^[খ][\.\)]/, '').trim();
            else if (line.match(/^[গ][\.\)]/)) subQs.c = line.replace(/^[গ][\.\)]/, '').trim();
            else if (line.match(/^[ঘ][\.\)]/)) subQs.d = line.replace(/^[ঘ][\.\)]/, '').trim();
            else stimulusLines.push(line);
          });

          const finalStimulus = (cleanTitle ? cleanTitle + "\n" : "") + 
                               stimulusLines.join(' ').replace(/\*\*/g, '').replace(/\*/g, '');

          return {
            id: (idx + 1).toString(),
            stimulus: finalStimulus.trim(),
            subQuestions: subQs,
            marks: 10
          };
        }).filter(q => q.stimulus.length > 0 || q.subQuestions.a.length > 0); // Remove empty ghost questions
    }

    if (parsedQuestions.length === 0) {
      setError("সঠিক ফরম্যাটে কোনো প্রশ্ন পাওয়া যায়নি। দয়া করে প্রশ্নের শুরু এবং উপ-প্রশ্নগুলো (ক, খ, গ) চেক করুন।");
      return;
    }

    const data: QuestionPaperData = {
      institutionName: formData.institutionName,
      className: formData.className,
      subject: formData.subject,
      chapter: formData.chapter,
      questionCount: parsedQuestions.length,
      timeLimit: "২ ঘণ্টা ৩০ মিনিট",
      fullMarks: viewMode === 'SQ' ? parsedQuestions.length * 2 : parsedQuestions.length * 10,
      questions: parsedQuestions
    };
    setPaperData(data);
    setStep('RESULT');
  };

  return (
    <div className="min-h-screen bg-brand-bg font-sans selection:bg-blue-500/30 selection:text-white relative overflow-hidden">
      <div className="absolute top-20 right-0 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-40 left-0 w-80 h-80 bg-blue-500/5 blur-[100px] rounded-full pointer-events-none"></div>
      <Header />
      <main className="container mx-auto px-4 py-12">
        {error && <div className="max-w-2xl mx-auto mb-6 bg-red-50 border border-red-100 text-red-600 p-4 rounded-xl flex items-center gap-3"><span className="font-bold">Error:</span> {error}</div>}
        <AnimatePresence mode="wait">
          {step === 'FORM' && (
            <motion.div
              key="form"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.4 }}
            >
              <div className="max-w-2xl mx-auto mb-8 flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
                {['CQ', 'MCQ', 'SQ', 'ANSWER'].map((tab) => (
                   <button
                     key={tab}
                     onClick={() => setViewMode(tab as any)}
                     className={`px-8 py-3 rounded-xl font-bold text-sm transition-all shadow-lg min-w-[100px] ${
                       tab === viewMode 
                        ? 'bg-blue-600 text-white shadow-blue-600/20' 
                        : 'bg-slate-800 text-slate-400 hover:text-white border border-slate-700 hover:border-slate-600'
                     }`}
                   >
                     {tab}
                   </button>
                ))}
              </div>
              <QuestionForm onGenerate={handleGenerate} viewMode={viewMode} />
            </motion.div>
          )}

          {step === 'RESULT' && paperData && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="max-w-7xl mx-auto px-4 mb-4 flex items-center justify-between">
                <div className="flex gap-2">
                   {['CQ', 'MCQ', 'SQ', 'ANSWER'].map((tab) => (
                     <button
                       key={tab}
                       onClick={() => {
                         setViewMode(tab as any);
                         setStep('FORM'); 
                       }}
                       className={`px-6 py-2 rounded-lg font-bold text-sm transition-all shadow-lg ${
                         tab === viewMode 
                          ? 'bg-blue-600 text-white shadow-blue-600/20' 
                          : 'bg-slate-800 text-slate-400 hover:text-white border border-slate-700'
                       }`}
                     >
                       {tab}
                     </button>
                   ))}
                </div>
                <div className="flex items-center gap-2 text-blue-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="font-bold text-sm text-slate-300">সাজানো হয়েছে!</span>
                </div>
              </div>
              {viewMode === 'CQ' || viewMode === 'SQ' ? (
                <QuestionPaper data={paperData} onBack={() => setStep('FORM')} viewMode={viewMode} />
              ) : (
                <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl p-20 text-center border border-slate-800">
                  <Database className="w-20 h-20 text-blue-500 mx-auto mb-6 animate-pulse" />
                  <h2 className="text-3xl font-bold text-white mb-2">{viewMode} মুড আসছে...</h2>
                  <p className="text-slate-400 max-w-md mx-auto">{viewMode} এর জন্য ডাটাবেস এবং অটোমেশন প্রসেস হচ্ছে। খুব শীঘ্রই এটি কার্যকর হবে। আপাতত আপনি CQ ব্যবহার করতে পারেন।</p>
                  <button onClick={() => setViewMode('CQ')} className="mt-8 text-blue-400 font-bold hover:underline">CQ মুডে ফিরে যান</button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
