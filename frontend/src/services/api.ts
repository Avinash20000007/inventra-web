import { getIdToken } from 'firebase/auth'
import { firebaseAuth } from './firebase'

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined) || 'http://127.0.0.1:8787'

export async function api<T=unknown>(path:string, options:RequestInit={}):Promise<T>{
  const headers:Record<string,string>={'Content-Type':'application/json'}
  if((import.meta.env.VITE_AUTH_MODE as string|undefined)==='firebase'&&firebaseAuth.currentUser){
    const token=await getIdToken(firebaseAuth.currentUser,true)
    headers.Authorization=`Bearer ${token}`
  }
  const response=await fetch(`${API_BASE}${path}`,{...options,headers:{...headers,...(options.headers as Record<string,string>|undefined)}})
  let payload:any=null
  try{payload=await response.json()}catch{}
  if(!response.ok||payload?.success===false){
    const message=payload?.error?.message||payload?.message||`Request failed (${response.status})`
    throw new Error(message)
  }
  return payload?.data as T
}

export type ProductRow={id:number;sku:string;name:string;description?:string;category_id?:number;category?:string;brand?:string;supplier_id?:number;supplier?:string;warehouse_id?:number;warehouse?:string;purchase_price_paise:number;selling_price_paise:number;quantity:number;reserved_quantity:number;reorder_threshold:number;max_stock:number;unit:string;gst_percent:number;barcode?:string;status:string}
export type Category={id:number;name:string}
export type Supplier={id:number;name:string;email?:string;phone?:string;status:string;lead_time_days:number}
export type Customer={id:number;name:string;email?:string;phone?:string;outstanding_paise:number}
export type Warehouse={id:number;name:string;location:string}
