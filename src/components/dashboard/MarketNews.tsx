import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MOCK_NEWS } from '@/lib/mock-data';
import { Newspaper, ExternalLink } from 'lucide-react';

export function MarketNews() {
  return (
    <Card className="h-full">
      <CardHeader className="pb-3 border-b bg-muted/30">
        <div className="flex justify-between items-center">
          <CardTitle className="text-lg flex items-center gap-2">
            <Newspaper className="w-5 h-5" />
            Market Insights
          </CardTitle>
          <Badge variant="outline" className="text-[10px] uppercase">Real-time</Badge>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y">
          {MOCK_NEWS.map((item) => (
            <div key={item.id} className="p-4 hover:bg-muted/50 transition-colors cursor-pointer group">
              <div className="flex justify-between items-start mb-1">
                <span className="text-[10px] font-bold text-primary uppercase tracking-wider">{item.source}</span>
                <span className="text-[10px] text-muted-foreground">{item.time}</span>
              </div>
              <h4 className="text-sm font-semibold leading-snug group-hover:text-primary transition-colors mb-2">
                {item.title}
              </h4>
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <Badge className={
                    item.sentiment === 'positive' ? 'bg-green-500/10 text-green-600' : 
                    item.sentiment === 'negative' ? 'bg-red-500/10 text-red-600' : 
                    'bg-blue-500/10 text-blue-600'
                  } variant="secondary">
                    {item.sentiment}
                  </Badge>
                  <Badge variant="outline" className={
                    item.impact === 'high' ? 'border-orange-500 text-orange-600' : 'text-muted-foreground'
                  }>
                    {item.impact} impact
                  </Badge>
                </div>
                <ExternalLink className="w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>
        <div className="p-4 border-t">
          <button className="text-xs font-semibold text-primary hover:underline w-full text-center">
            View All News
          </button>
        </div>
      </CardContent>
    </Card>
  );
}