export type Product = { id:number;sku:string;name:string;category:string;brand?:string;quantity:number;reorderLevel:number;purchasePricePaise:number;sellingPricePaise:number;unitsSold:number;warehouse?:string;supplier?:string };
export type Role='ADMIN'|'MANAGER'|'STAFF';
