import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { useState } from 'react';

export function TradingTerminal() {
  const [amount, setAmount] = useState('1000');
  const [loading, setLoading] = useState(false);

  const handleTrade = (type: 'buy' | 'sell') => {
    setLoading(true);
    setTimeout(() => {
      toast.success(`${type === 'buy' ? 'Buy' : 'Sell'} order executed for ${amount} EUR/USD`);
      setLoading(false);
    }, 1000);
  };

  return (
    <Card className="h-full">
      <CardHeader className="pb-3 border-b bg-muted/30">
        <div className="flex justify-between items-center">
          <CardTitle className="text-lg">Trading Terminal</CardTitle>
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Live</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-4 space-y-6">
        <div className="space-y-2">
          <Label>Select Pair</Label>
          <Select defaultValue="eurusd">
            <SelectTrigger>
              <SelectValue placeholder="Select pair" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="eurusd">EUR / USD</SelectItem>
              <SelectItem value="gbpusd">GBP / USD</SelectItem>
              <SelectItem value="usdjpy">USD / JPY</SelectItem>
              <SelectItem value="audusd">AUD / USD</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Tabs defaultValue="market" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="market">Market</TabsTrigger>
            <TabsTrigger value="limit">Limit</TabsTrigger>
          </TabsList>
          <TabsContent value="market" className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label>Amount (Lots)</Label>
              <div className="relative">
                <Input 
                  type="number" 
                  value={amount} 
                  onChange={(e) => setAmount(e.target.value)}
                  className="pr-12"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-muted-foreground">USD</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label className="text-xs">Stop Loss</Label>
                <Input type="number" placeholder="1.0800" step="0.0001" />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Take Profit</Label>
                <Input type="number" placeholder="1.0900" step="0.0001" />
              </div>
            </div>

            <div className="pt-2">
              <div className="flex justify-between text-xs mb-2 text-muted-foreground">
                <span>Est. Margin Required</span>
                <span className="font-semibold">$12.50</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Button 
                  className="bg-red-500 hover:bg-red-600 text-white font-bold h-12"
                  onClick={() => handleTrade('sell')}
                  disabled={loading}
                >
                  SELL
                </Button>
                <Button 
                  className="bg-green-500 hover:bg-green-600 text-white font-bold h-12"
                  onClick={() => handleTrade('buy')}
                  disabled={loading}
                >
                  BUY
                </Button>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="limit" className="pt-4 text-center text-sm text-muted-foreground">
            Limit orders coming soon
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}