import { useState } from 'react';
import { Wallet, Plus, Moon, Sun, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [transactions, setTransactions] = useState([
    { id: 1, title: 'Salário', amount: 5000, type: 'entrada', date: '2024-12-15', icon: TrendingUp },
    { id: 2, title: 'Supermercado', amount: 350, type: 'saida', date: '2024-12-14', icon: TrendingDown },
    { id: 3, title: 'Freelance', amount: 800, type: 'entrada', date: '2024-12-13', icon: TrendingUp },
    { id: 4, title: 'Conta de Luz', amount: 180, type: 'saida', date: '2024-12-12', icon: TrendingDown },
    { id: 5, title: 'Restaurante', amount: 95, type: 'saida', date: '2024-12-11', icon: TrendingDown },
  ]);

  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    type: 'saida',
    date: new Date().toISOString().split('T')[0],
  });

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddTransaction = (e) => {
    e.preventDefault();
    if (formData.title && formData.amount) {
      const newTransaction = {
        id: Math.max(...transactions.map(t => t.id), 0) + 1,
        ...formData,
        amount: parseFloat(formData.amount),
        icon: formData.type === 'entrada' ? TrendingUp : TrendingDown,
      };
      setTransactions([newTransaction, ...transactions]);
      setFormData({
        title: '',
        amount: '',
        type: 'saida',
        date: new Date().toISOString().split('T')[0],
      });
      setIsModalOpen(false);
    }
  };

  // Cálculos
  const totalEntrada = transactions
    .filter(t => t.type === 'entrada')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalSaida = transactions
    .filter(t => t.type === 'saida')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const saldo = totalEntrada - totalSaida;

  const chartData = [
    { name: 'Entradas', value: totalEntrada, fill: '#10b981' },
    { name: 'Saídas', value: totalSaida, fill: '#ef4444' },
  ];

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const formatDate = (dateString) => {
    return new Date(dateString + 'T00:00:00').toLocaleDateString('pt-BR');
  };

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-40 glass border-b border-white/10 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3 animate-fade-in">
            <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-400 to-blue-500">
              <Wallet className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent">
              KOIN
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-blue-500 text-white rounded-lg hover:shadow-lg hover:shadow-emerald-500/50 transition-smooth animate-fade-in"
            >
              <Plus className="w-5 h-5" />
              <span className="hidden sm:inline">Nova Transação</span>
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 glass rounded-lg hover:bg-white/20 dark:hover:bg-white/10 transition-smooth"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-yellow-400" />
              ) : (
                <Moon className="w-5 h-5 text-gray-700" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {/* Saldo */}
          <div className="glass p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Saldo Total</span>
              <div className="p-2 rounded-lg bg-blue-500/20">
                <Wallet className="w-5 h-5 text-blue-500" />
              </div>
            </div>
            <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
              {formatCurrency(saldo)}
            </p>
            <p className={`text-xs mt-2 ${saldo >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              {saldo >= 0 ? '↑ Positivo' : '↓ Negativo'}
            </p>
          </div>

          {/* Receitas */}
          <div className="glass p-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Receitas</span>
              <div className="p-2 rounded-lg bg-green-500/20">
                <ArrowUpRight className="w-5 h-5 text-green-500" />
              </div>
            </div>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400">
              {formatCurrency(totalEntrada)}
            </p>
            <p className="text-xs mt-2 text-gray-500 dark:text-gray-400">
              +{transactions.filter(t => t.type === 'entrada').length} entradas
            </p>
          </div>

          {/* Despesas */}
          <div className="glass p-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Despesas</span>
              <div className="p-2 rounded-lg bg-red-500/20">
                <ArrowDownLeft className="w-5 h-5 text-red-500" />
              </div>
            </div>
            <p className="text-3xl font-bold text-red-600 dark:text-red-400">
              {formatCurrency(totalSaida)}
            </p>
            <p className="text-xs mt-2 text-gray-500 dark:text-gray-400">
              -{transactions.filter(t => t.type === 'saida').length} saídas
            </p>
          </div>
        </div>

        {/* Charts and Activity Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Donut Chart */}
          <div className="lg:col-span-2 glass p-8 animate-scale-in">
            <h2 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">
              Entradas vs Saídas
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(30, 41, 59, 0.9)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                  formatter={(value) => formatCurrency(value)}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Recent Activity */}
          <div className="glass p-6 animate-scale-in">
            <h2 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">
              Atividade Recente
            </h2>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {transactions.map((transaction) => {
                const Icon = transaction.type === 'entrada' ? ArrowUpRight : ArrowDownLeft;
                const isEntrada = transaction.type === 'entrada';
                return (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between p-3 glass-sm hover:bg-white/10 dark:hover:bg-white/5 transition-smooth"
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <div className={`p-2 rounded-lg ${isEntrada ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
                        <Icon className={`w-4 h-4 ${isEntrada ? 'text-green-500' : 'text-red-500'}`} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {transaction.title}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {formatDate(transaction.date)}
                        </p>
                      </div>
                    </div>
                    <p className={`font-semibold text-sm ${isEntrada ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                      {isEntrada ? '+' : '-'}{formatCurrency(transaction.amount)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      {/* Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 modal-backdrop"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="bg-light-card dark:bg-dark-card w-full max-w-md p-8 rounded-2xl border border-light-border dark:border-dark-border modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
              Nova Transação
            </h2>

            <form onSubmit={handleAddTransaction} className="space-y-5">
              {/* Descrição */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Descrição
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Ex: Salário, Compras..."
                  className="w-full px-4 py-2 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-smooth"
                />
              </div>

              {/* Valor */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Valor (R$)
                </label>
                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleInputChange}
                  placeholder="0,00"
                  step="0.01"
                  className="w-full px-4 py-2 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-smooth"
                />
              </div>

              {/* Tipo */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Tipo
                </label>
                <div className="flex gap-3">
                  <label className="flex-1 flex items-center gap-2 px-4 py-2 rounded-lg border-2 cursor-pointer transition-smooth"
                    style={{
                      borderColor: formData.type === 'entrada' ? '#10b981' : 'transparent',
                      backgroundColor: formData.type === 'entrada' ? 'rgba(16, 185, 129, 0.1)' : 'transparent',
                    }}>
                    <input
                      type="radio"
                      name="type"
                      value="entrada"
                      checked={formData.type === 'entrada'}
                      onChange={handleInputChange}
                      className="w-4 h-4"
                    />
                    <span className="text-sm font-medium text-green-600 dark:text-green-400">Entrada</span>
                  </label>
                  <label className="flex-1 flex items-center gap-2 px-4 py-2 rounded-lg border-2 cursor-pointer transition-smooth"
                    style={{
                      borderColor: formData.type === 'saida' ? '#ef4444' : 'transparent',
                      backgroundColor: formData.type === 'saida' ? 'rgba(239, 68, 68, 0.1)' : 'transparent',
                    }}>
                    <input
                      type="radio"
                      name="type"
                      value="saida"
                      checked={formData.type === 'saida'}
                      onChange={handleInputChange}
                      className="w-4 h-4"
                    />
                    <span className="text-sm font-medium text-red-600 dark:text-red-400">Saída</span>
                  </label>
                </div>
              </div>

              {/* Data */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Data
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-smooth"
                />
              </div>

              {/* Botões */}
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 py-2 rounded-lg border border-light-border dark:border-dark-border text-gray-900 dark:text-white hover:bg-light-bg dark:hover:bg-dark-bg transition-smooth"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-emerald-500 to-blue-500 text-white rounded-lg hover:shadow-lg hover:shadow-emerald-500/50 transition-smooth font-medium"
                >
                  Adicionar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
