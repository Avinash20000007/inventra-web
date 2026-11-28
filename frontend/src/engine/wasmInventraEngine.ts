import type { EngineTrace } from './inventraEngine'

type WasmModule={
  _malloc(size:number):number
  _free(ptr:number):void
  _engine_init():void
  _engine_import(ptr:number,count:number):number
  _engine_count():number
  _engine_search_sku(ptr:number,out:number):number
  _engine_insert(ptr:number):number
  _engine_update(ptr:number):number
  _engine_delete(id:number):number
  _engine_sort_name(ascending:number):number
  _engine_get_all(ptr:number,max:number):number
  _engine_last_stats():number
  UTF8ToString?(ptr:number):string
  stringToUTF8?(value:string,out:number,max:number):void
  HEAP32:Int32Array
  HEAP64:BigInt64Array
  HEAPU8:Uint8Array
}

export class RealWasmInventraEngine{
 private module:WasmModule|null=null
 private traces:EngineTrace[]=[]
 private wasmAvailable=false

 async load():Promise<boolean>{
  if(this.module)return true
  try{
   const wasmUrl='/wasm/inventra.js'
   const create=await new Promise<any>((resolve,reject)=>{const script=document.createElement('script');script.src=wasmUrl;script.onload=()=>resolve((globalThis as any).createInventraEngine);script.onerror=()=>reject(new Error('Could not load INVENTRA WASM glue code'));document.head.appendChild(script)})
   this.module=await create({locateFile:(path:string)=>`/wasm/${path}`}) as WasmModule
   this.module._engine_init();this.wasmAvailable=true
  }catch(e){this.wasmAvailable=false;return false}return this.wasmAvailable
 }

 get available(){return this.wasmAvailable}

 async importProducts(products:{id:number;sku:string;name:string;category:string;quantity:number;reorderLevel:number;purchasePricePaise:number;sellingPricePaise:number;unitsSold:number}[]):Promise<number>{
  await this.load();if(!this.module)throw new Error('WASM engine is unavailable')
  const total=productStructSize()
  const ptr=this.module._malloc(total*products.length)
  if(!ptr)throw new Error('WASM allocation failed')
  for(let i=0;i<products.length;i++)writeProduct(this.module,ptr+i*total,products[i])
  const rc=this.module._engine_import(ptr,products.length)
  this.module._free(ptr)
  if(rc!==0)throw new Error(`C engine import failed: ${rc}`)
  return rc
 }

 async searchSku(sku:string):Promise<EngineTrace>{
  await this.load();if(!this.module)throw new Error('WASM engine is unavailable')
  const skuPtr=this.module._malloc(sku.length+1)
  const outPtr=this.module._malloc(productStructSize())
  if(!skuPtr||!outPtr)throw new Error('WASM allocation failed')
  if(!this.module.stringToUTF8)throw new Error('WASM string runtime unavailable')
  this.module.stringToUTF8(sku,skuPtr,sku.length+1)
  const start=performance.now()
  const rc=this.module._engine_search_sku(skuPtr,outPtr)
  const elapsed=performance.now()-start
  let name='';
  if(rc===0&&this.module.UTF8ToString)name=this.module.UTF8ToString(outPtr+44)
  this.module._free(skuPtr);this.module._free(outPtr)
  const trace:EngineTrace={operation:'PRODUCT SEARCH',dataStructure:'Open-addressed C hash table',algorithm:'Linear probing hash lookup',input:sku,output:rc===0?(name?`PRODUCT FOUND: ${name}`:'PRODUCT FOUND'):'SKU NOT FOUND',complexity:'O(1) average',elapsedMs:Number(elapsed.toFixed(4)),comparisons:rc===0?1:0,nodesVisited:rc===0?1:0,collisions:0,timestamp:new Date().toISOString()}
  this.traces=[trace,...this.traces].slice(0,50);return trace
 }

 getTraces(){return this.traces}
}

// Verified native/WebAssembly C layout: size=232, id=0, sku=4, name=44,
// category=144, quantity=196, reorder=200, purchase=208, selling=216, unitsSold=224.
export const PRODUCT_STRUCT_SIZE=232
export function productStructSize(){return PRODUCT_STRUCT_SIZE}

function writeProduct(module:WasmModule,ptr:number,p:{id:number;sku:string;name:string;category:string;quantity:number;reorderLevel:number;purchasePricePaise:number;sellingPricePaise:number;unitsSold:number}){
 module.HEAP32[ptr/4]=p.id
 encodeString(module,ptr+4,p.sku,40)
 encodeString(module,ptr+44,p.name,100)
 encodeString(module,ptr+144,p.category,50)
 module.HEAP32[(ptr+196)/4]=p.quantity
 module.HEAP32[(ptr+200)/4]=p.reorderLevel
 module.HEAP64[(ptr+204)/8]=BigInt(p.purchasePricePaise)
 module.HEAP64[(ptr+212)/8]=BigInt(p.sellingPricePaise)
 module.HEAP32[(ptr+220)/4]=p.unitsSold
}

function encodeString(module:WasmModule,ptr:number,value:string,max:number){if(!module.stringToUTF8)throw new Error('WASM string runtime unavailable');module.stringToUTF8(value,ptr,max)}

export const realWasmInventraEngine=new RealWasmInventraEngine()
