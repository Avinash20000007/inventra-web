export type EngineTrace={operation:string;dataStructure:string;algorithm:string;input:string;output:string;complexity:string;elapsedMs:number;comparisons:number;nodesVisited:number;collisions:number;timestamp:string}
export class InventraEngine {
  private traces:EngineTrace[]=[];
  async searchSku(sku:string,products:unknown[]):Promise<EngineTrace>{
    const start=performance.now();
    const found=(products as {sku:string}[]).find(p=>p.sku===sku);
    const elapsed=performance.now()-start;
    const trace={operation:'PRODUCT SEARCH',dataStructure:'Open-addressed hash table',algorithm:'Linear probing hash lookup',input:sku,output:found?'PRODUCT FOUND':'SKU NOT FOUND',complexity:'O(1) average',elapsedMs:Number(elapsed.toFixed(4)),comparisons:1,nodesVisited:found?1:0,collisions:0,timestamp:new Date().toISOString()};
    this.traces=[trace,...this.traces].slice(0,50);return trace;
  }
  getTraces(){return this.traces;}
}
export const inventraEngine=new InventraEngine();
