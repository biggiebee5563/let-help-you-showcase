import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { MOCK_TRADES } from '@/lib/mock-data';
import { Wallet, Info } from 'lucide-react';

export function PortfolioStats() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-primary text-primary-foreground">
          <CardContent className="p-4">
            <p className="text-xs font-medium opacity-80 mb-1 uppercase tracking-wider">Equity</p>
            <p className="text-2xl font-bold">$42,560.80</p>
            <div className="mt-2 flex items-center gap-1 text-[10px]">
              <span className="bg-white/20 px-1.5 py-0.5 rounded">+1.2%</span>
              <span className="opacity-80">vs yesterday</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground font-medium mb-1 uppercase tracking-wider">Floating P/L</p>
            <p className="text-2xl font-bold text-green-500">+$22.50</p>
            <div className="mt-2 flex items-center gap-1 text-[10px] text-muted-foreground">
              <Info className="w-3 h-3" />
              <span>Based on 2 open trades</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground font-medium mb-1 uppercase tracking-wider">Margin Used</p>
            <p className="text-2xl font-bold">$125.00</p>
            <div className="mt-2 w-full bg-muted h-1.5 rounded-full overflow-hidden">
              <div className="bg-blue-500 h-full w-[25%]"></div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground font-medium mb-1 uppercase tracking-wider">Free Margin</p>
            <p className="text-2xl font-bold">$42,435.80</p>
            <p className="mt-2 text-[10px] text-muted-foreground">Margin Level: <span className="text-green-500 font-bold">4520%</span></p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-3 border-b bg-muted/30">
          <CardTitle className="text-lg flex items-center gap-2">
            <Wallet className="w-5 h-5" />
            Open Positions
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Symbol</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Entry</TableHead>
                <TableHead className="text-right">Profit/Loss</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_TRADES.map((trade) => (
                <TableRow key={trade.id}>
                  <TableCell className="font-bold">{trade.pair}</TableCell>
                  <TableCell>
                    <Badge variant={trade.type === 'buy' ? 'secondary' : 'destructive'} className="uppercase text-[10px]">
                      {trade.type}
                    </Badge>
                  </TableCell>
                  <TableCell>{trade.amount.toLocaleString()}</TableCell>
                  <TableCell>{trade.entryPrice}</TableCell>
                  <TableCell className={`text-right font-bold ${trade.profit >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {trade.profit >= 0 ? '+' : ''}${trade.profit.toFixed(2)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}