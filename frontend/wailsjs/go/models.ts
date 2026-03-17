export namespace models {
	
	export class Category {
	    id: number;
	    name: string;
	
	    static createFrom(source: any = {}) {
	        return new Category(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	    }
	}
	export class Product {
	    id: string;
	    barcode: string;
	    name: string;
	    type: string;
	    cost: number;
	    price: number;
	    wholesalePrice: number;
	    stock: number;
	    requiredInventory: boolean;
	    category: Category;
	
	    static createFrom(source: any = {}) {
	        return new Product(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.barcode = source["barcode"];
	        this.name = source["name"];
	        this.type = source["type"];
	        this.cost = source["cost"];
	        this.price = source["price"];
	        this.wholesalePrice = source["wholesalePrice"];
	        this.stock = source["stock"];
	        this.requiredInventory = source["requiredInventory"];
	        this.category = this.convertValues(source["category"], Category);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}

}

