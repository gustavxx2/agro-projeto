import React, { useState } from 'react';
import {
  Tractor, Sprout, Sun, CloudRain, ShieldAlert, CheckCircle, 
  AlertTriangle, BarChart3, LayoutDashboard, HardDriveDownload,
  Wifi, WifiOff, LogOut, Plus, Search, ChevronRight,
  TrendingUp, TrendingDown, Package, Layers, FileText
} from 'lucide-react';

const mockTalhoes = [
  { id: 'TL-01', nome: 'Talhão Norte - Soja', cultura: 'Soja Conquista', area: '120 ha', saude: 'Excelente', ndvi: 0.84, umidade: '78%', status: 'Saudável', proximaAcao: 'Monitoramento de Pragas' },
  { id: 'TL-02', nome: 'Talhão Sul - Milho', cultura: 'Milho Híbrido K95', area: '85 ha', saude: 'Alerta', ndvi: 0.62, umidade: '54%', status: 'Atenção', proximaAcao: 'Irrigação Suplementar' },
  { id: 'TL-03', nome: 'Talhão Leste - Algodão', cultura: 'Algodão Safra B2', area: '150 ha', saude: 'Excelente', ndvi: 0.88, umidade: '82%', status: 'Saudável', proximaAcao: 'Aplicação de Defensivo' },
  { id: 'TL-04', nome: 'Talhão Oeste - Café', cultura: 'Café Catuaí Amarelo', area: '45 ha', saude: 'Crítico', ndvi: 0.45, umidade: '40%', status: 'Crítico', proximaAcao: 'Correção de Adubação' },
];

const mockInsumos = [
  { id: 'INS-01', nome: 'Fertilizante NPK 10-10-10', categoria: 'Fertilizantes', estoque: 1450, unidade: 'kg', nivel: 'Normal', custoUnitario: 4.50 },
  { id: 'INS-02', nome: 'Fungicida Proteção Total', categoria: 'Defensivos', estoque: 85, unidade: 'L', nivel: 'Baixo', custoUnitario: 120.00 },
  { id: 'INS-03', nome: 'Semente Soja Certificada', categoria: 'Sementes', estoque: 320, unidade: 'sacas', nivel: 'Normal', custoUnitario: 280.00 },
  { id: 'INS-04', nome: 'Herbicida Pós-Emergente', categoria: 'Defensivos', estoque: 15, unidade: 'L', nivel: 'Crítico', custoUnitario: 95.00 },
];

const mockAlertas = [
  { id: 1, tipo: 'critico', mensagem: 'Talhão Oeste necessita de correção urgente de irrigação.', tempo: 'Há 15 min' },
  { id: 2, tipo: 'atencao', mensagem: 'Estoque de Herbicida atingiu o nível mínimo configurado (15L).', tempo: 'Há 1 hora' },
  { id: 3, tipo: 'info', mensagem: 'Previsão de chuva acumulada de 35mm nos próximos 2 dias em Salvador/BA.', tempo: 'Há 3 horas' },
];

export default function App() {
  const [usuario, setUsuario] = useState(null);
  const [emailInput, setEmailInput] = useState('');
  const [senhaInput, setSenhaInput] = useState('');
  const [abaAtiva, setAbaAtiva] = useState('dashboard');
  const [isOnline, setIsOnline] = useState(true);
  const [talhoes, setTalhoes] = useState(mockTalhoes);
  const [insumos, setInsumos] = useState(mockInsumos);
  const [filtroSaude, setFiltroSaude] = useState('Todos');
  const [busca, setBusca] = useState('');
  const [showModalTalhao, setShowModalTalhao] = useState(false);
  const [novoTalhao, setNovoTalhao] = useState({ nome: '', cultura: '', area: '', umidade: '70%' });

  const loginRapido = (role, email) => {
    setUsuario({ email, role, nome: email.split('@')[0].toUpperCase() });
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (emailInput && senhaInput) {
      let role = 'Produtor Rural';
      if (emailInput.includes('agronoma')) role = 'Engenheira Agrônoma';
      if (emailInput.includes('admin')) role = 'Administrador';
      setUsuario({ email: emailInput, role, nome: emailInput.split('@')[0].toUpperCase() });
    }
  };

  const adicionarTalhao = (e) => {
    e.preventDefault();
    if (novoTalhao.nome && novoTalhao.cultura) {
      const item = {
        id: `TL-0${talhoes.length + 1}`,
        nome: novoTalhao.nome,
        cultura: novoTalhao.cultura,
        area: `${novoTalhao.area || 50} ha`,
        saude: 'Excelente',
        ndvi: 0.85,
        umidade: novoTalhao.umidade,
        status: 'Saudável',
        proximaAcao: 'Vistoria Inicial'
      };
      setTalhoes([...talhoes, item]);
      setNovoTalhao({ nome: '', cultura: '', area: '', umidade: '70%' });
      setShowModalTalhao(false);
    }
  };

  if (!usuario) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">
          <div className="flex flex-col items-center mb-8 text-center">
            <div className="h-16 w-16 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-center justify-center text-emerald-400 mb-4 shadow-lg shadow-emerald-500/10">
              <Tractor size={36} />
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">AgroTech Lab</h1>
            <p className="text-sm text-slate-400 mt-1">Plataforma de Gestão Agrícola & Tomada de Decisão</p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">E-mail de Acesso</label>
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="seu.email@agrotech.com"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Senha</label>
              <input
                type="password"
                required
                value={senhaInput}
                onChange={(e) => setSenhaInput(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 rounded-xl transition duration-200 text-sm shadow-lg shadow-emerald-600/20"
            >
              Entrar na Plataforma
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-800">
            <p className="text-xs font-semibold text-slate-400 mb-3 text-center uppercase tracking-wider">Acesso Rápido de Teste (1-Clique)</p>
            <div className="grid grid-cols-1 gap-2">
              <button
                onClick={() => loginRapido('Produtor Rural', 'produtor@agrotech.com')}
                className="w-full bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-200 text-xs py-2.5 px-3 rounded-lg text-left flex items-center justify-between"
              >
                <span>👨‍🌾 <strong>Produtor:</strong> produtor@agrotech.com</span>
                <span className="text-emerald-400 text-[10px] uppercase tracking-wider font-bold">Acessar</span>
              </button>

              <button
                onClick={() => loginRapido('Engenheira Agrônoma', 'agronoma@agrotech.com')}
                className="w-full bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-200 text-xs py-2.5 px-3 rounded-lg text-left flex items-center justify-between"
              >
                <span>👩‍🔬 <strong>Agrônoma:</strong> agronoma@agrotech.com</span>
                <span className="text-emerald-400 text-[10px] uppercase tracking-wider font-bold">Acessar</span>
              </button>

              <button
                onClick={() => loginRapido('Administrador', 'admin@agrotech.com')}
                className="w-full bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-200 text-xs py-2.5 px-3 rounded-lg text-left flex items-center justify-between"
              >
                <span>🛡️ <strong>Admin:</strong> admin@agrotech.com</span>
                <span className="text-emerald-400 text-[10px] uppercase tracking-wider font-bold">Acessar</span>
              </button>
            </div>
            <p className="text-[11px] text-slate-500 text-center mt-4">Senha padrão de teste: <code className="text-emerald-400">123456</code></p>
          </div>
        </div>
      </div>
    );
  }

  const talhoesFiltrados = talhoes.filter(t => {
    const matchBusca = t.nome.toLowerCase().includes(busca.toLowerCase()) || t.cultura.toLowerCase().includes(busca.toLowerCase());
    const matchFiltro = filtroSaude === 'Todos' || t.status === filtroSaude;
    return matchBusca && matchFiltro;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row">
      <aside className="w-full md:w-64 bg-slate-900 border-b md:border-b-0 md:border-r border-slate-800 flex flex-col justify-between shrink-0">
        <div>
          <div className="p-6 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center justify-center text-emerald-400">
                <Tractor size={22} />
              </div>
              <div>
                <h2 className="font-bold text-white text-base leading-none">AgroTech</h2>
                <span className="text-[10px] font-semibold text-emerald-400 tracking-widest uppercase">Lab Edition v1.0</span>
              </div>
            </div>
          </div>

          <div className="p-4 mx-4 my-4 bg-slate-850 border border-slate-800 rounded-xl">
            <p className="text-xs text-slate-400">Usuário Autenticado</p>
            <p className="text-sm font-semibold text-white truncate">{usuario.nome}</p>
            <span className="inline-block mt-1 text-[10px] font-medium bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-md border border-emerald-500/30">
              {usuario.role}
            </span>
          </div>

          <nav className="px-4 space-y-1">
            <button
              onClick={() => setAbaAtiva('dashboard')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition ${abaAtiva === 'dashboard' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}
            >
              <LayoutDashboard size={18} />
              <span>Painel Geral</span>
            </button>

            <button
              onClick={() => setAbaAtiva('talhoes')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition ${abaAtiva === 'talhoes' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}
            >
              <Sprout size={18} />
              <span>Talhões & Culturas</span>
            </button>

            <button
              onClick={() => setAbaAtiva('insumos')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition ${abaAtiva === 'insumos' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}
            >
              <Package size={18} />
              <span>Insumos & Estoque</span>
            </button>

            <button
              onClick={() => setAbaAtiva('relatorios')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition ${abaAtiva === 'relatorios' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}
            >
              <BarChart3 size={18} />
              <span>Indicadores & Relatórios</span>
            </button>
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800 space-y-3">
          <button
            onClick={() => setIsOnline(!isOnline)}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs border transition ${isOnline ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-400' : 'bg-amber-950/40 border-amber-500/30 text-amber-400'}`}
          >
            <span className="flex items-center space-x-2">
              {isOnline ? <Wifi size={14} /> : <WifiOff size={14} />}
              <span>{isOnline ? 'Conexão Online' : 'Modo Offline'}</span>
            </span>
            <span className="text-[10px] underline">{isOnline ? 'Simular Offline' : 'Reconectar'}</span>
          </button>

          <button
            onClick={() => setUsuario(null)}
            className="w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition"
          >
            <LogOut size={16} />
            <span>Sair do Sistema</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 p-6 md:p-8 overflow-y-auto max-w-7xl">
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white capitalize">
              {abaAtiva === 'dashboard' && 'Visão Operacional Integrada'}
              {abaAtiva === 'talhoes' && 'Gestão de Talhões e Monitoramento'}
              {abaAtiva === 'insumos' && 'Controle de Insumos & Suprimentos'}
              {abaAtiva === 'relatorios' && 'Relatórios e Análise de Produtividade'}
            </h1>
            <p className="text-sm text-slate-400">Salvador - BA • Safra 2026/2027 • AgroTech Lab MVP</p>
          </div>

          <div className="flex items-center space-x-3">
            <div className="bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl flex items-center space-x-2 text-xs text-slate-300">
              <Sun className="text-amber-400" size={16} />
              <span>28°C Sol Ensolarado</span>
            </div>
            {!isOnline && (
              <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs px-3 py-1.5 rounded-xl font-medium">
                Sincronização Pendente (3)
              </span>
            )}
          </div>
        </header>

        {abaAtiva === 'dashboard' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Área Total Cultivada</p>
                    <h3 className="text-2xl font-bold text-white mt-1">400 ha</h3>
                  </div>
                  <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
                    <Layers size={20} />
                  </div>
                </div>
                <p className="text-xs text-slate-400 mt-3 flex items-center">
                  <span className="text-emerald-400 font-semibold mr-1 flex items-center"><TrendingUp size={12} className="mr-0.5" /> +12%</span> em relação à safra anterior
                </p>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Produtividade Média</p>
                    <h3 className="text-2xl font-bold text-white mt-1">68 sc/ha</h3>
                  </div>
                  <div className="p-2.5 bg-blue-500/10 text-blue-400 rounded-xl border border-blue-500/20">
                    <Sprout size={20} />
                  </div>
                </div>
                <p className="text-xs text-slate-400 mt-3 flex items-center">
                  <span className="text-emerald-400 font-semibold mr-1 flex items-center"><TrendingUp size={12} className="mr-0.5" /> +5%</span> acima da meta esperada
                </p>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Índice NDVI Médio</p>
                    <h3 className="text-2xl font-bold text-white mt-1">0.70</h3>
                  </div>
                  <div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-xl border border-purple-500/20">
                    <Sun size={20} />
                  </div>
                </div>
                <p className="text-xs text-slate-400 mt-3 flex items-center">
                  <span className="text-slate-300 font-semibold">Vigor vegetativo estável</span>
                </p>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Custo Operacional</p>
                    <h3 className="text-2xl font-bold text-white mt-1">R$ 3.240 /ha</h3>
                  </div>
                  <div className="p-2.5 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
                    <BarChart3 size={20} />
                  </div>
                </div>
                <p className="text-xs text-slate-400 mt-3 flex items-center">
                  <span className="text-rose-400 font-semibold mr-1 flex items-center"><TrendingDown size={12} className="mr-0.5" /> -3%</span> economia com uso eficiente
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-white text-base flex items-center gap-2">
                    <ShieldAlert size={18} className="text-amber-400" />
                    Alertas Operacionais Recentes
                  </h3>
                  <span className="text-xs text-slate-400">Atualizado agora</span>
                </div>
                <div className="space-y-3">
                  {mockAlertas.map(alerta => (
                    <div
                      key={alerta.id}
                      className={`p-4 rounded-xl border flex items-start space-x-3 ${alerta.tipo === 'critico' ? 'bg-rose-950/20 border-rose-500/30 text-rose-200' : alerta.tipo === 'atencao' ? 'bg-amber-950/20 border-amber-500/30 text-amber-200' : 'bg-slate-800/50 border-slate-700 text-slate-200'}`}
                    >
                      {alerta.tipo === 'critico' && <AlertTriangle size={18} className="text-rose-400 shrink-0 mt-0.5" />}
                      {alerta.tipo === 'atencao' && <AlertTriangle size={18} className="text-amber-400 shrink-0 mt-0.5" />}
                      {alerta.tipo === 'info' && <CheckCircle size={18} className="text-blue-400 shrink-0 mt-0.5" />}
                      <div className="flex-1 text-xs">
                        <p className="font-medium leading-relaxed">{alerta.mensagem}</p>
                        <span className="text-[10px] opacity-70 mt-1 block">{alerta.tempo}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-white text-base mb-4 flex items-center gap-2">
                    <CloudRain size={18} className="text-blue-400" />
                    Monitoramento Climático
                  </h3>
                  <div className="bg-slate-850 border border-slate-800 p-4 rounded-xl text-center mb-4">
                    <p className="text-xs text-slate-400">Previsão Salvador / BA</p>
                    <p className="text-3xl font-extrabold text-white mt-1">28°C</p>
                    <p className="text-xs text-emerald-400 font-medium mt-1">Condições favoráveis para pulverização</p>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between py-1.5 border-b border-slate-800 text-slate-400">
                      <span>Umidade Relativa:</span>
                      <span className="text-white font-medium">72%</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-slate-800 text-slate-400">
                      <span>Velocidade do Vento:</span>
                      <span className="text-white font-medium">12 km/h E</span>
                    </div>
                    <div className="flex justify-between py-1.5 text-slate-400">
                      <span>Precipitação Estimada:</span>
                      <span className="text-white font-medium">15 mm amanhã</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {abaAtiva === 'talhoes' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-900 p-4 rounded-2xl border border-slate-800">
              <div className="flex items-center space-x-2 w-full sm:w-auto">
                <div className="relative w-full sm:w-64">
                  <Search size={16} className="absolute left-3 top-3 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Buscar por talhão ou cultura..."
                    value={busca}
                    onChange={(e) => setBusca(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <select
                  value={filtroSaude}
                  onChange={(e) => setFiltroSaude(e.target.value)}
                  className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                >
                  <option value="Todos">Todos os Status</option>
                  <option value="Saudável">Saudável</option>
                  <option value="Atenção">Atenção</option>
                  <option value="Crítico">Crítico</option>
                </select>
              </div>

              <button
                onClick={() => setShowModalTalhao(true)}
                className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-4 py-2 rounded-xl text-xs flex items-center justify-center space-x-2 shadow-lg shadow-emerald-600/20"
              >
                <Plus size={16} />
                <span>Cadastrar Novo Talhão</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {talhoesFiltrados.map(item => (
                <div key={item.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{item.id}</span>
                      <h3 className="text-base font-bold text-white mt-0.5">{item.nome}</h3>
                      <p className="text-xs text-emerald-400 font-medium">{item.cultura}</p>
                    </div>
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${item.status === 'Saudável' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : item.status === 'Atenção' ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' : 'bg-rose-500/10 border-rose-500/30 text-rose-400'}`}>
                      {item.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 bg-slate-850 p-3 rounded-xl border border-slate-800 text-center mb-4 text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 block">Área</span>
                      <span className="font-semibold text-white">{item.area}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">NDVI</span>
                      <span className="font-semibold text-purple-400">{item.ndvi}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">Umidade Solo</span>
                      <span className="font-semibold text-blue-400">{item.umidade}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 text-xs border-t border-slate-800 text-slate-400">
                    <span>Próxima Ação: <strong className="text-slate-200">{item.proximaAcao}</strong></span>
                    <button className="text-emerald-400 hover:text-emerald-300 font-medium flex items-center space-x-1">
                      <span>Detalhar</span>
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {abaAtiva === 'insumos' && (
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h3 className="font-bold text-white text-base mb-4">Estoque Atual de Insumos</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-850 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
                    <tr>
                      <th className="p-3">Código</th>
                      <th className="p-3">Insumo</th>
                      <th className="p-3">Categoria</th>
                      <th className="p-3">Quantidade</th>
                      <th className="p-3">Custo Unit.</th>
                      <th className="p-3">Status Estoque</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {insumos.map(insumo => (
                      <tr key={insumo.id} className="hover:bg-slate-850/50">
                        <td className="p-3 font-mono text-slate-400">{insumo.id}</td>
                        <td className="p-3 font-semibold text-white">{insumo.nome}</td>
                        <td className="p-3 text-slate-400">{insumo.categoria}</td>
                        <td className="p-3 font-medium text-white">{insumo.estoque} {insumo.unidade}</td>
                        <td className="p-3 text-emerald-400 font-medium">R$ {insumo.custoUnitario.toFixed(2)}</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${insumo.nivel === 'Normal' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : insumo.nivel === 'Baixo' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'}`}>
                            {insumo.nivel}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {abaAtiva === 'relatorios' && (
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h3 className="font-bold text-white text-base mb-2">Relatório Executivo AgroTech Lab</h3>
              <p className="text-xs text-slate-400 mb-6">Resumo gerencial compilado para apresentação académica e validação de resultados operacionais.</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-850 border border-slate-800 p-5 rounded-xl">
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">Distribuição de Custos da Safra</h4>
                  <div className="space-y-3 text-xs">
                    <div>
                      <div className="flex justify-between text-slate-300 mb-1">
                        <span>Fertilizantes e Adubação</span>
                        <span className="font-semibold text-emerald-400">42%</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-emerald-500 h-full w-[42%]"></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-slate-300 mb-1">
                        <span>Defensivos Agrícolas</span>
                        <span className="font-semibold text-blue-400">28%</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-blue-500 h-full w-[28%]"></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-slate-300 mb-1">
                        <span>Combustível e Maquinário</span>
                        <span className="font-semibold text-purple-400">18%</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-purple-500 h-full w-[18%]"></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-slate-300 mb-1">
                        <span>Mão de Obra e Serviços</span>
                        <span className="font-semibold text-amber-400">12%</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-amber-500 h-full w-[12%]"></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-850 border border-slate-800 p-5 rounded-xl flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">Exportação de Relatórios</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Faça o download consolidado dos dados de produtor, insumos e mapa de talhões em formato estruturado.
                    </p>
                  </div>
                  <div className="space-y-2 mt-4">
                    <button
                      onClick={() => alert('Simulação: Relatório em PDF gerado com sucesso!')}
                      className="w-full bg-slate-800 hover:bg-slate-750 border border-slate-700 text-white font-medium py-2.5 px-4 rounded-xl text-xs flex items-center justify-center space-x-2"
                    >
                      <FileText size={16} className="text-emerald-400" />
                      <span>Exportar PDF Completo</span>
                    </button>
                    <button
                      onClick={() => alert('Simulação: Planilha CSV exportada com sucesso!')}
                      className="w-full bg-slate-800 hover:bg-slate-750 border border-slate-700 text-white font-medium py-2.5 px-4 rounded-xl text-xs flex items-center justify-center space-x-2"
                    >
                      <HardDriveDownload size={16} className="text-blue-400" />
                      <span>Exportar Dados em CSV</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {showModalTalhao && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4">Cadastrar Novo Talhão</h3>
            <form onSubmit={adicionarTalhao} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Nome do Talhão</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Talhão Centro-Sul"
                  value={novoTalhao.nome}
                  onChange={(e) => setNovoTalhao({ ...novoTalhao, nome: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Cultura / Variedade</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Soja BRS 5601"
                  value={novoTalhao.cultura}
                  onChange={(e) => setNovoTalhao({ ...novoTalhao, cultura: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Área (hectares)</label>
                <input
                  type="number"
                  placeholder="Ex: 95"
                  value={novoTalhao.area}
                  onChange={(e) => setNovoTalhao({ ...novoTalhao, area: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowModalTalhao(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-750 text-slate-300 rounded-xl text-xs font-medium"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-emerald-600/20"
                >
                  Salvar Talhão
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
