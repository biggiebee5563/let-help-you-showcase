import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CurrencyPair } from '@/types';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

interface MarketOverviewProps {
  pairs: CurrencyPair[];
}

export function MarketOverview({ pairs }: MarketOverviewProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {pairs.map((pair) => (
        <Card key={pair.symbol} className="overflow-hidden hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex justify-between items-start mb-2">
              <div>
                <p className="text-xs text-muted-foreground font-medium">{pair.symbol}</p>
                <p className="text-xl font-bold">{pair.price}</p>
              </div>
              <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
                pair.change >= 0 ? 'bg-green-500/10 text-green-600' : 'bg-red-500/10 text-red-600'
              }`}>
                {pair.change >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {pair.changePercent}%
              </div>
            </div>
            
            <div className="h-[60px] -mx-4 -mb-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={pair.history}>
                  <defs>
                    <linearGradient id={`gradient-${pair.symbol}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={pair.change >= 0 ? '#22c55e' : '#ef4444'} stopOpacity={0.3}/>
                      <stop offset="95%" stopColor={pair.change >= 0 ? '#22c55e' : '#ef4444'} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area 
                    type="monotone" 
                    dataKey="price" 
                    stroke={pair.change >= 0 ? '#22c55e' : '#ef4444'} 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill={`url(#gradient-${pair.symbol})`} 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}