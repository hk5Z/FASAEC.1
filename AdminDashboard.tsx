
import React, { useState, useMemo } from 'react';
import { Agent, PayrollRecord, UnknownRecord } from '../types';
import { 
  TrendingUp, 
  Users, 
  ShieldAlert, 
  DollarSign, 
  FileSearch,
  CheckCircle2,
  Sparkles,
  AlertTriangle,
  RefreshCw,
  Download,
  FileText,
  UploadCloud,
  Trash2,
  Eye,
  FileUp,
  Palette,
  Drum,
  History,
  Landmark,
  GanttChart,
  Printer,
  X,
  ShieldCheck
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';
import { generateHRAnaisis } from '../services/geminiService';

interface AdminDashboardProps {
  agents: Agent[];
  records: PayrollRecord[];
  unknowns: UnknownRecord[];
  setAgents: React.Dispatch<React.SetStateAction<Agent[]>>;
  setRecords: React.Dispatch<React.SetStateAction<PayrollRecord[]>>;
}

const FichePaieModal: React.FC<{ record: PayrollRecord; onClose: () => void }> = ({ record, onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden border-4 border-[#002164] flex flex-col max-h-[90vh]">
        <div className="bg-[#002164] p-8 text-white flex justify-between items-center no-print">
          <h3 className="font-black uppercase tracking-widest text-sm flex items-center gap-3">
            <Printer size={18} className="text-[#FDD100]" /> Aperçu Fiche Officielle
          </h3>
          <button onClick={onClose} className="hover:bg-white/10 p-2 rounded-full transition-colors"><X /></button>
        </div>
        
        <div id="fiche-paie" className="p-12 overflow-y-auto bg-white text-slate-900 font-serif">
          {/* Header Fiche */}
          <div className="text-center mb-12 border-b-2 border-slate-100 pb-8">
            <div className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-2">RÉPUBLIQUE DÉMOCRATIQUE DU CONGO</div>
            <h4 className="text-xl font-bold uppercase text-[#002164] leading-tight">Ministère de la Culture, des Arts et du Patrimoine</h4>
            <div className="w-16 h-1 bg-[#CE1126] mx-auto my-4"></div>
            <div className="text-[12px] font-black uppercase text-slate-600">Fonds d'Assistance Sociale aux Artistes (FASAEC)</div>
          </div>

          <div className="flex justify-between items-start mb-10">
            <div>
              <h2 className="text-3xl font-black text-[#002164] tracking-tighter uppercase mb-2">Fiche de Prestation</h2>
              <div className="text-xs text-slate-400 font-bold uppercase tracking-widest">Référence : {record.id.toUpperCase()}</div>
            </div>
            <div className="text-right">
              <div className="text-xs font-black uppercase text-slate-400">Date d'émission</div>
              <div className="text-sm font-bold">{new Date().toLocaleDateString('fr-FR')}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-12 mb-12">
            <div className="bg-slate-50 p-6 rounded-2xl">
              <div className="text-[9px] font-black uppercase text-slate-400 mb-4 tracking-widest">Identité de l'Agnat</div>
              <div className="text-lg font-black text-[#002164]">{record.agentName}</div>
              <div className="text-sm font-bold text-slate-500 mt-1">Matricule : {record.agentId}</div>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl">
              <div className="text-[9px] font-black uppercase text-slate-400 mb-4 tracking-widest">Détails de la Paie</div>
              <div className="text-2xl font-black text-[#CE1126]">{record.dailyPay}€</div>
              <div className="text-xs font-bold text-slate-500 mt-1 uppercase">Allocation Journalière</div>
            </div>
          </div>

          <div className="space-y-6 mb-12 border-l-4 border-[#FDD100] pl-8">
            <div className="text-[9px] font-black uppercase text-slate-400 tracking-widest">Nature de l'œuvre / Prestation</div>
            <p className="text-lg leading-relaxed italic text-slate-700">"{record.activity}"</p>
          </div>

          <div className="mt-20 flex justify-between items-end border-t-2 border-slate-100 pt-10">
            <div className="text-center">
              <div className="w-24 h-24 border-2 border-slate-100 rounded-full mx-auto flex items-center justify-center opacity-20">
                <ShieldCheck size={48} className="text-[#002164]" />
              </div>
              <div className="text-[8px] font-black uppercase text-slate-400 mt-4 tracking-widest">Sceau Officiel FASAEC</div>
            </div>
            <div className="text-right">
              <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-12">Le Directeur Général</div>
              <div className="w-40 h-[1px] bg-slate-900 ml-auto"></div>
              <div className="text-[9px] font-bold text-slate-300 mt-2 uppercase">Signature et Mention</div>
            </div>
          </div>
        </div>

        <div className="p-8 bg-slate-50 flex gap-4 no-print">
          <button 
            onClick={() => window.print()}
            className="flex-1 bg-[#002164] text-white py-4 rounded-2xl font-black uppercase text-xs tracking-widest flex items-center justify-center gap-3 shadow-xl shadow-blue-900/20"
          >
            <Printer size={18} /> Imprimer la Fiche
          </button>
          <button 
            onClick={onClose}
            className="flex-1 bg-white border-2 border-slate-200 text-slate-500 py-4 rounded-2xl font-black uppercase text-xs tracking-widest"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  agents, 
  records, 
  unknowns,
  setAgents,
  setRecords
}) => {
  const [aiReport, setAiReport] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<PayrollRecord | null>(null);

  const stats = useMemo(() => {
    const totalPayroll = records.reduce((acc, curr) => acc + curr.dailyPay, 0);
    const uniqueActiveAgents = new Set(records.map(r => r.agentId)).size;
    return {
      totalPayroll,
      activeAgents: uniqueActiveAgents,
      alertsCount: unknowns.length,
      rosterSize: agents.length
    };
  }, [records, unknowns, agents]);

  const chartData = useMemo(() => {
    return agents.map(agent => ({
      name: agent.name.split(' ')[0],
      gain: records.filter(r => r.agentId === agent.id).reduce((acc, curr) => acc + curr.dailyPay, 0)
    }));
  }, [agents, records]);

  const handleAiAnalysis = async () => {
    setIsGenerating(true);
    const analysis = await generateHRAnaisis(records, unknowns, agents);
    setAiReport(analysis || "Aucune analyse disponible.");
    setIsGenerating(false);
  };

  const exportCSV = () => {
    const headers = "ID,Agent,Matricule,Date,Activite,Montant\n";
    const csvContent = records.map(r => `${r.id},${r.agentName},${r.agentId},${r.date},"${r.activity}",${r.dailyPay}`).join("\n");
    const blob = new Blob([headers + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `fasaec_audit_${new Date().getTime()}.csv`);
    link.click();
  };

  return (
    <div className="space-y-12 pb-24">
      {selectedRecord && <FichePaieModal record={selectedRecord} onClose={() => setSelectedRecord(null)} />}

      {/* Official Audit Dashboard Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <StatCard 
          label="Budget Subsides" 
          value={`${stats.totalPayroll}€`} 
          icon={<DollarSign className="text-[#002164]" />} 
          trend="Engagement Financier" 
          color="blue"
        />
        <StatCard 
          label="Agnats Actifs" 
          value={stats.activeAgents.toString()} 
          icon={<History className="text-[#002164]" />} 
          trend="Prestations Validées"
          color="blue"
        />
        <StatCard 
          label="Effectif Social" 
          value={stats.rosterSize.toString()} 
          icon={<Users className="text-[#002164]" />} 
          trend="Agents Répertoriés"
          color="blue"
        />
        <StatCard 
          label="Menaces Audit" 
          value={stats.alertsCount.toString()} 
          icon={<ShieldAlert className="text-[#CE1126]" />} 
          trend="Tentatives Bloquées"
          color="red"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 glass-panel p-12 rounded-[3.5rem] border-t-8 border-[#002164] shadow-2xl">
          <div className="flex justify-between items-center mb-12">
            <div>
               <h3 className="font-black text-[#002164] flex items-center gap-6 uppercase tracking-tight text-2xl">
                Flux des Subsides
              </h3>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-2 ml-1">Analyse des décaissements</p>
            </div>
            <div className="flex gap-4">
               <button 
                onClick={exportCSV}
                className="bg-[#002164] text-white p-4 rounded-2xl hover:bg-blue-800 transition-all shadow-xl shadow-blue-900/10 flex items-center gap-3 font-black uppercase text-[10px] tracking-widest"
               >
                 <Download size={16} className="text-[#FDD100]" /> Export Audit (.csv)
               </button>
            </div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#002164', fontSize: 11, fontWeight: 900}} dy={20} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} />
                <Tooltip 
                  cursor={{fill: '#f1f5f9'}}
                  contentStyle={{ borderRadius: '32px', border: 'none', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15)', padding: '20px' }}
                />
                <Bar dataKey="gain" radius={[12, 12, 0, 0]} barSize={55}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#002164' : '#FDD100'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#002164] text-white p-12 rounded-[3.5rem] shadow-2xl flex flex-col relative overflow-hidden border-t-8 border-[#FDD100] border-b-8 border-[#CE1126]">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Landmark size={220} />
          </div>
          <div className="flex items-center gap-6 mb-10 relative z-10">
            <div className="bg-[#FDD100] p-4 rounded-2xl shadow-xl">
              <Sparkles size={28} className="text-[#002164]" />
            </div>
            <div>
              <h3 className="font-black uppercase tracking-[0.3em] text-xs">Rapport Stratégique IA</h3>
              <p className="text-[9px] font-black text-white/50 uppercase mt-1 tracking-widest">Généré par Gemini Direction</p>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto space-y-8 pr-4 relative z-10 mb-10 scrollbar-thin scrollbar-thumb-white/20">
            {aiReport ? (
              <div className="text-sm text-blue-50 leading-relaxed font-medium whitespace-pre-wrap bg-white/5 p-8 rounded-3xl border border-white/10">
                {aiReport}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-8 opacity-20 py-16">
                <FileSearch size={80} className="text-[#FDD100]" />
                <p className="text-[11px] font-black uppercase tracking-[0.4em] leading-relaxed">Prêt pour audit<br/>Gouvernemental...</p>
              </div>
            )}
          </div>

          <button 
            onClick={handleAiAnalysis}
            disabled={isGenerating}
            className={`w-full py-6 rounded-3xl font-black uppercase tracking-[0.3em] text-[11px] flex items-center justify-center gap-4 transition-all relative z-10 ${
              isGenerating ? 'bg-white/10 text-white/50 cursor-not-allowed' : 'bg-[#CE1126] hover:bg-red-700 text-white shadow-2xl active:scale-[0.98]'
            }`}
          >
            {isGenerating ? <RefreshCw className="animate-spin" size={20} /> : <Sparkles size={20} />}
            {isGenerating ? 'Analyse en cours...' : 'Lancer Audit Cabinet'}
          </button>
        </div>
      </div>

      {/* Journal des Prestations avec Action de Génération de Fiche */}
      <div className="glass-panel rounded-[3.5rem] border-t-[12px] border-[#002164] overflow-hidden shadow-2xl">
        <div className="p-12 flex flex-col md:flex-row justify-between items-center gap-8 bg-blue-50/20 border-b border-blue-100/50">
          <div className="flex items-center gap-8">
            <div className="bg-[#002164] p-5 rounded-2xl shadow-xl shadow-blue-900/30">
              <FileText className="text-white" size={32} />
            </div>
            <div>
              <h3 className="font-black text-[#002164] uppercase tracking-tight text-2xl">Journal des Prestations Certifiées</h3>
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.4em] mt-2 bg-white px-6 py-2 rounded-full w-fit">Registre Quotidien des Activités</p>
            </div>
          </div>
          <button 
            onClick={() => window.print()}
            className="hidden md:flex items-center gap-3 bg-white border-2 border-slate-200 px-6 py-3 rounded-2xl text-[10px] font-black text-slate-500 uppercase tracking-widest hover:bg-slate-50"
          >
             <Printer size={16} /> Imprimer Tout le Journal
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50/50 text-slate-400 text-[11px] uppercase font-black tracking-[0.3em] border-b border-slate-100">
              <tr>
                <th className="px-12 py-8">Agnat</th>
                <th className="px-12 py-8">Matricule</th>
                <th className="px-12 py-8">Date</th>
                <th className="px-12 py-8">Prestation</th>
                <th className="px-12 py-8">Montant</th>
                <th className="px-12 py-8 text-right">Fiche Officielle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {records.length > 0 ? records.map(record => (
                <tr key={record.id} className="hover:bg-blue-50/30 transition-colors group">
                  <td className="px-12 py-8">
                    <div className="font-black text-[#002164] text-lg tracking-tight">{record.agentName}</div>
                  </td>
                  <td className="px-12 py-8 text-sm font-black text-slate-400 font-mono">{record.agentId}</td>
                  <td className="px-12 py-8 text-sm font-bold text-slate-600 tabular-nums">{record.date}</td>
                  <td className="px-12 py-8 text-sm font-medium text-slate-500 italic max-w-xs truncate">"{record.activity}"</td>
                  <td className="px-12 py-8">
                     <span className="font-black text-[#CE1126]">{record.dailyPay}€</span>
                  </td>
                  <td className="px-12 py-8 text-right">
                    <button 
                      onClick={() => setSelectedRecord(record)}
                      className="inline-flex items-center gap-3 px-6 py-3 rounded-xl text-[9px] font-black bg-[#FDD100] text-[#002164] uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-yellow-900/10"
                    >
                      <Printer size={14} /> Générer Fiche (.exe)
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={6} className="px-12 py-32 text-center">
                    <div className="flex flex-col items-center space-y-6 opacity-30">
                       <FileSearch size={64} className="text-slate-400" />
                       <p className="text-[11px] font-black uppercase tracking-[0.6em]">Aucune prestation enregistrée</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

interface StatCardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  trend: string;
  color: 'blue' | 'red';
}

const StatCard: React.FC<StatCardProps> = ({ label, value, icon, trend, color }) => {
  const colorMap = {
    blue: 'border-[#002164]/10 bg-white hover:border-[#002164]',
    red: 'border-red-100 bg-white hover:border-[#CE1126]'
  };

  return (
    <div className={`p-10 rounded-[3rem] border-2 ${colorMap[color]} shadow-xl hover:shadow-2xl transition-all duration-500 group cursor-default relative overflow-hidden`}>
      <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-bl-[4rem] -mr-8 -mt-8 opacity-50"></div>
      <div className="flex justify-between items-start mb-8 relative z-10">
        <div className="p-5 bg-slate-50 rounded-2xl group-hover:scale-110 group-hover:bg-white transition-all shadow-inner group-hover:shadow-lg">{icon}</div>
        <div className={`w-3 h-3 rounded-full ${color === 'blue' ? 'bg-[#002164]' : 'bg-[#CE1126]'} animate-pulse`}></div>
      </div>
      <div className="relative z-10">
        <p className="text-slate-400 text-[11px] font-black uppercase tracking-[0.3em]">{label}</p>
        <h4 className={`text-4xl font-black ${color === 'blue' ? 'text-[#002164]' : 'text-[#CE1126]'} mt-3 tracking-tighter`}>{value}</h4>
        <div className="h-1 w-12 bg-[#FDD100] mt-6 group-hover:w-20 transition-all duration-500"></div>
        <p className="text-[10px] mt-4 font-black uppercase tracking-[0.2em] text-slate-400">
          {trend}
        </p>
      </div>
    </div>
  );
}

export default AdminDashboard;
