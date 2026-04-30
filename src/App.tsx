import { Navbar } from './components/layout/Navbar';
import { MarketOverview } from './components/dashboard/MarketOverview';
import { TradingTerminal } from './components/dashboard/TradingTerminal';
import { MarketNews } from './components/dashboard/MarketNews';
import { PortfolioStats } from './components/dashboard/PortfolioStats';
import { useForexData } from './hooks/useForexData';
import { Toaster } from './components/ui/sonner';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LayoutDashboard, BarChart3, Wallet, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

function App() {
  const { pairs } = useForexData();

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Trading Dashboard</h1>
            <p className="text-slate-500 mt-1">Welcome back, Alex. The markets are highly volatile today.</p>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold">
            <div className="px-3 py-1.5 bg-white border rounded-lg shadow-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              NY SESSION OPEN
            </div>
            <div className="px-3 py-1.5 bg-white border rounded-lg shadow-sm uppercase">
              {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </div>
          </div>
        </motion.header>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <MarketOverview pairs={pairs} />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="lg:col-span-8 space-y-6"
          >
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="bg-transparent border-b rounded-none w-full justify-start h-auto p-0 gap-6 mb-4">
                <TabsTrigger 
                  value="overview" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 py-2 font-semibold"
                >
                  <LayoutDashboard className="w-4 h-4 mr-2" />
                  Portfolio Overview
                </TabsTrigger>
                <TabsTrigger 
                  value="analytics" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 py-2 font-semibold"
                >
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Performance
                </TabsTrigger>
                <TabsTrigger 
                  value="history" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 py-2 font-semibold"
                >
                  <Activity className="w-4 h-4 mr-2" />
                  Trade History
                </TabsTrigger>
              </TabsList>
              <TabsContent value="overview">
                <PortfolioStats />
              </TabsContent>
              <TabsContent value="analytics" className="min-h-[400px] flex items-center justify-center text-muted-foreground">
                Detailed performance charts coming soon...
              </TabsContent>
              <TabsContent value="history" className="min-h-[400px] flex items-center justify-center text-muted-foreground">
                Trade history loading...
              </TabsContent>
            </Tabs>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="lg:col-span-4 space-y-6"
          >
            <TradingTerminal />
            <MarketNews />
          </motion.div>
        </div>
      </main>

      <footer className="bg-white border-t py-8 mt-auto">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-primary" />
            <span className="font-bold text-slate-900">ForexPro</span>
            <span className="ml-2">© 2024. All rights reserved.</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">Risk Disclosure</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          </div>
        </div>
      </footer>

      <Toaster position="top-right" richColors />
    </div>
  );
}

const TrendingUp = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
    <polyline points="17 6 23 6 23 12"></polyline>
  </svg>
);

export default App;