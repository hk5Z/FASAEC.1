
import React, { useState } from 'react';
import { Fingerprint, ClipboardCheck, Send, Info, ExternalLink, Layout, Palette, PenTool, Drum, ShieldCheck } from 'lucide-react';

interface UserPortalProps {
  onClockIn: (matricule: string, activity: string) => { success: boolean, message: string };
}

const UserPortal: React.FC<UserPortalProps> = ({ onClockIn }) => {
  const [viewMode, setViewMode] = useState<'internal' | 'external'>('internal');
  const [matricule, setMatricule] = useState('');
  const [activity, setActivity] = useState('');
  const [notification, setNotification] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  const googleFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLSeKuFJmChysw_mJSDlXlZFEflLs3WnkGSVCVFfAW-aBWiExWw/viewform?embedded=true";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!matricule || !activity) return;

    const result = onClockIn(matricule, activity);
    setNotification({
      type: result.success ? 'success' : 'error',
      message: result.message
    });
    
    if (result.success) {
      setMatricule('');
      setActivity('');
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-24">
      {/* Official Tab Navigation */}
      <div className="flex bg-white/50 backdrop-blur-md p-3 rounded-[2.5rem] w-fit mx-auto shadow-xl border-2 border-[#002164]/5">
        <button 
          onClick={() => setViewMode('internal')}
          className={`px-10 py-4 rounded-[2rem] text-[11px] font-black uppercase tracking-[0.2em] transition-all flex items-center gap-4 ${viewMode === 'internal' ? 'bg-[#002164] text-white shadow-xl scale-105' : 'text-[#002164] hover:bg-white'}`}
        >
          <Fingerprint size={16} /> Système National
        </button>
        <button 
          onClick={() => setViewMode('external')}
          className={`px-10 py-4 rounded-[2rem] text-[11px] font-black uppercase tracking-[0.2em] transition-all flex items-center gap-4 ${viewMode === 'external' ? 'bg-[#CE1126] text-white shadow-xl scale-105' : 'text-[#002164] hover:bg-white'}`}
        >
          <ExternalLink size={16} /> Archive Google
        </button>
      </div>

      {viewMode === 'internal' ? (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
          {/* Presidential/Ministerial Banner */}
          <div className="bg-white border-l-[12px] border-[#002164] p-10 rounded-[2.5rem] flex flex-col md:flex-row gap-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 h-full w-4 bg-[#FDD100]"></div>
            <div className="bg-[#002164]/5 p-5 rounded-2xl h-fit">
               <Info className="text-[#002164] w-10 h-10" />
            </div>
            <div className="flex-1">
              <p className="font-black text-[#002164] uppercase tracking-[0.3em] mb-3 text-lg">Instruction Ministérielle aux Artistes :</p>
              <p className="text-slate-500 font-medium leading-relaxed text-sm md:text-base">
                Conformément aux directives du cabinet du Ministre, tout agnat doit s'identifier via son matricule officiel FASAEC. 
                L'exactitude de votre saisie garantit l'octroi de vos subsides sociaux et la pérennité de votre statut d'artiste d'État.
              </p>
            </div>
          </div>

          <div className="glass-panel rounded-[4rem] shadow-2xl border border-white/50 overflow-hidden">
            <div className="bg-[#002164] px-16 py-14 text-white flex flex-col md:flex-row items-center justify-between gap-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-10 opacity-[0.03] rotate-12">
                <ShieldCheck size={300} />
              </div>

              <div className="flex items-center gap-10 relative z-10">
                <div className="bg-[#CE1126] p-7 rounded-[2rem] shadow-2xl shadow-red-900/50">
                  <PenTool className="w-12 h-12 text-[#FDD100]" />
                </div>
                <div>
                  <h3 className="text-4xl font-black tracking-tight uppercase">Saisie Officielle</h3>
                  <p className="text-[#FDD100] text-[11px] font-black uppercase tracking-[0.4em] mt-3 bg-white/10 px-6 py-2 rounded-full w-fit">
                    Prestation de l'Agnat
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-16 space-y-12 bg-white/80">
              <div className="grid grid-cols-1 gap-12">
                <div className="space-y-5">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] block ml-4">VOTRE MATRICULE OFFICIEL (AG-XXX)</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Matricule Agnat"
                    value={matricule}
                    onChange={(e) => setMatricule(e.target.value.toUpperCase())}
                    className="w-full px-10 py-8 rounded-[2.5rem] bg-slate-50 border-4 border-slate-100 focus:border-[#002164] focus:bg-white outline-none transition-all font-mono font-black text-3xl text-[#002164] shadow-inner placeholder:text-slate-200"
                  />
                </div>

                <div className="space-y-5">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] block ml-4">NATURE DE LA PRESTATION / TITRE DE L'ŒUVRE</label>
                  <textarea 
                    required
                    rows={4}
                    placeholder="Détaillez votre prestation artistique pour le compte du Fonds..."
                    value={activity}
                    onChange={(e) => setActivity(e.target.value)}
                    className="w-full px-10 py-8 rounded-[2.5rem] bg-slate-50 border-4 border-slate-100 focus:border-[#002164] focus:bg-white outline-none transition-all resize-none font-medium text-lg text-slate-700 shadow-inner placeholder:text-slate-200"
                  />
                </div>
              </div>

              <div className="pt-6">
                <button 
                  type="submit"
                  className="w-full bg-[#002164] hover:bg-[#CE1126] text-white font-black py-10 px-10 rounded-[3rem] flex items-center justify-center gap-6 transition-all shadow-2xl shadow-blue-900/30 active:scale-[0.98] uppercase tracking-[0.4em] text-sm"
                >
                  <ClipboardCheck className="w-8 h-8 text-[#FDD100]" />
                  Transmettre au Ministère
                </button>
                <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-[0.3em] mt-8">
                  Session sécurisée sous surveillance cryptographique • DG-FASAEC
                </p>
              </div>
            </form>
          </div>

          {notification && (
            <div className={`p-12 rounded-[4rem] border-l-[16px] flex flex-col md:flex-row gap-10 animate-in fade-in zoom-in duration-500 shadow-2xl ${
              notification.type === 'success' 
                ? 'bg-emerald-50 border-emerald-500 text-emerald-900' 
                : 'bg-red-50 border-[#CE1126] text-[#CE1126]'
            }`}>
              <div className={`p-6 rounded-3xl h-fit shadow-2xl shrink-0 mx-auto md:mx-0 ${notification.type === 'success' ? 'bg-emerald-500 text-white' : 'bg-[#CE1126] text-white'}`}>
                <Send size={32} />
              </div>
              <div className="flex-1 text-center md:text-left">
                <p className="text-[11px] font-black uppercase tracking-[0.4em] mb-4 opacity-60">
                  {notification.type === 'success' ? 'TRANSMISSION CERTIFIÉE' : 'AVIS D\'AUTHENTIFICATION'}
                </p>
                <p className="font-black text-2xl md:text-3xl tracking-tight leading-tight">{notification.message}</p>
                {notification.type === 'success' && (
                  <p className="mt-4 text-sm font-bold opacity-60 uppercase tracking-widest">Référence : {Math.random().toString(36).substring(7).toUpperCase()}</p>
                )}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="glass-panel rounded-[4rem] shadow-2xl border-4 border-[#CE1126] overflow-hidden h-[900px] animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="bg-[#CE1126] px-10 py-6 text-white flex justify-between items-center">
            <span className="font-black text-[11px] uppercase tracking-[0.4em] flex items-center gap-6">
              <div className="w-4 h-4 rounded-full bg-[#FDD100] animate-pulse"></div>
              Relais Externe Certifié Google Cloud
            </span>
            <div className="flex gap-2">
               <div className="w-3 h-3 rounded-full bg-white/20"></div>
               <div className="w-3 h-3 rounded-full bg-white/20"></div>
               <div className="w-3 h-3 rounded-full bg-white/20"></div>
            </div>
          </div>
          <iframe src={googleFormUrl} width="100%" height="100%" frameBorder="0" title="Google Form">Chargement de l'interface…</iframe>
        </div>
      )}
    </div>
  );
};

export default UserPortal;
