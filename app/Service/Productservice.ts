import { Servicebase } from "./Servicebase";

export class Productservice extends Servicebase{
   static async getAllProducts(){
    const res =await fetch(`${this.API_URL}/products`) 
    const data= await res.json()
    return data;

    }

    static async getproductbyid(id:any){
    const res =await fetch(`${this.API_URL}/products/${id}`) 
    const data= await res.json()
    return data;

    }


}