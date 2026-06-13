import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TOOLS } from '../constants';
import ToolCard from '../components/ToolCard';
import FileUploader from '../components/FileUploader';
import { FileState, ToolCategory } from '../types';
import { ArrowRight, Sparkles, Files, Layers } from 'lucide-react';
import FAQSection from '../components/FAQSection';

const Home: React.FC = () => {
  const [files, setFiles] = useState<FileState[]>([]);
  const pdfTools = TOOLS.filter(t => t.category === ToolCategory.PDF);
  const wordTools = TOOLS.filter(t => t.category === ToolCategory.WORD);
  const navigate = useNavigate();

  // App & Ad Unit Configurations
  const ADMOB_APP_ID = "Ca-app-pub-5457728037768344~7693827185";
  const ADMOB_AD_UNIT = "ca-app-pub-5457728037768344/8108760156";

  const handleHeroUpload = (files: FileState[]) => {
    setFiles(files);
    navigate('/tools/img-to-pdf', { state: { initialFiles: files } });
  };

  return (
    <div className="pb-32 relative overflow-hidden bg-slate-950">
      {/* Premium Ambient Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] pointer-events-none select-none overflow-hidden z-0">
        <div className="absolute -top-40 left-1/4 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[150px] animate-pulse duration-[6000ms]" />
        <div className="absolute -top-20 right-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[130px]" />
      </div>

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 px-6 md:px-12 max-w-7xl mx-auto text-center z-10">
        {/* Pill Tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-medium text-slate-300 mb-6 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>Lightning-fast cloud document engine</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-[1.15]">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
            Convert your documents
          </span>
          <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400">
            effortlessly in seconds
          </span>
        </h1>
        
        <p className="text-slate-400 text-base md:text-xl max-w-2xl mx-auto mb-14 font-normal leading-relaxed">
          Streamlined, secure, and completely free tools to transform your PDFs and documents between formats instantly.
        </p>

        {/* Hero Dropzone Card Container */}
        <div className="relative group max-w-4xl mx-auto">
          {/* Card Ambient Glow Effect */}
          <div className="absolute -inset-px rounded-3xl bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 opacity-40 group-hover:opacity-70 transition duration-500 blur-sm pointer-events-none" />
          
          <div className="relative bg-slate-900/40 backdrop-blur-xl rounded-3xl p-6 md:p-10 border border-slate-800/80 shadow-2xl shadow-slate-950/50 overflow-hidden">
            <div 
              className="absolute inset-0 opacity-5 pointer-events-none mix-blend-overlay"
              style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '32px 32px' }}
            />

            {files.length === 0 ? (
              <div className="relative z-10">
                <FileUploader
                  onFilesSelected={handleHeroUpload}
                  accept="image/*"
                  multiple={true}
                />
                
                {/* --- AD LAYOUT POSITION 1: Mid-Dashboard Card Banner --- */}
                <div className="mt-8 mx-auto max-w-[728px] p-1 bg-slate-950/80 border border-slate-800/60 rounded-2xl shadow-inner overflow-hidden">
                  <div className="w-full min-h-[90px] flex flex-col items-center justify-center relative">
                    {/* Tiny Ad ID label badge to keep design looking clean */}
                    <span className="absolute top-1 right-2 text-[9px] font-mono text-slate-600 tracking-wider select-none uppercase">Advertisement</span>
                    
                    {/* Live Ad Integration Slot */}
                    <div className="text-xs text-slate-500 font-mono text-center px-4 py-2">
                      <p className="text-slate-400 font-semibold mb-0.5">Google Ad Banner Unit Active</p>
                      <p className="text-[10px] text-slate-600">{ADMOB_AD_UNIT}</p>
                      
                      {/* Script tags or Web AdSense elements should be un-commented and placed here: */}
                      {/* <ins className="adsbygoogle"
                           style={{display:"block"}}
                           data-ad-client="ca-pub-5457728037768344"
                           data-ad-slot="8108760156"
                           data-ad-format="auto"
                           data-full-width-responsive="true"></ins>
                      */}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-800/60">
                  <Link to="/tools" className="inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 transition-colors font-semibold tracking-wide group/link">
                    Explore all conversion tools 
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="text-center py-10 relative z-10">
                <div className="mx-auto w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mb-4">
                  <Files className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Files Processed Successfully</h3>
                <p className="text-slate-400 text-sm mb-8">You have staged <span className="text-cyan-400 font-semibold">{files.length}</span> file(s) for adjustment.</p>
                
                <Link
                  to="/tools/img-to-pdf"
                  className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-slate-950 font-bold rounded-xl transition-all shadow-lg shadow-cyan-500/20 active:scale-[0.98]"
                >
                  Proceed to Conversion
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Tools Grid Section */}
      <section className="relative max-w-7xl mx-auto px-6 md:px-12 mt-16 z-10">
        {/* PDF Tools */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-8 border-b border-slate-900 pb-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3 tracking-tight">
              <span className="p-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
                <Layers className="w-4 h-4 text-indigo-400" />
              </span>
              PDF Power Utilities
            </h2>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800">
              {pdfTools.length} Features
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pdfTools.map(tool => <ToolCard key={tool.id} tool={tool} />)}
          </div>
        </div>

        {/* Word Tools */}
        <div className="mb-24">
          <div className="flex items-center justify-between mb-8 border-b border-slate-900 pb-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3 tracking-tight">
              <span className="p-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                <Files className="w-4 h-4 text-cyan-400" />
              </span>
              Microsoft Word Integration
            </h2>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800">
              {wordTools.length} Features
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wordTools.map(tool => <ToolCard key={tool.id} tool={tool} />)}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <div className="border-t border-slate-900/60 bg-slate-950/50">
        <FAQSection />
      </div>

      {/* --- AD LAYOUT POSITION 2: Fixed Sticky Footer Banner --- */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-slate-950/80 backdrop-blur-md border-t border-slate-900/80 p-2.5 hidden sm:flex justify-center items-center">
        <div className="w-full max-w-[728px] h-[90px] bg-slate-900/40 border border-slate-800/80 rounded-xl flex items-center justify-center relative shadow-xl">
          <span className="absolute top-1 right-2 text-[8px] font-mono text-slate-600 tracking-widest uppercase">Sticky Anchor Ad</span>
          <div className="text-[11px] font-mono text-slate-500 text-center">
            <span className="text-cyan-400 font-semibold">Smart Banner Slot Asset:</span> {ADMOB_AD_UNIT}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
