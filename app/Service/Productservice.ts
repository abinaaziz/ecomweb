import { Servicebase } from "./Servicebase";

export class Productservice extends Servicebase{
   static async getAllProducts(){
    const res =await fetch(`${this.API_URL}/products`) 
    const data= await res.json()
    //It returns an object containing the array----So the array is actually inside products.products.
    return data.products;

    }

    static async getproductbyid(id:any){
    const res =await fetch(`${this.API_URL}/products/${id}`) 
    const data= await res.json()
    return data;

    }


}