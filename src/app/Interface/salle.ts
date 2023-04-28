import { Produit } from "./produit";

export interface Salle {
    idSalle: Number;
    timeLeft: Number,
    price : Number,
    product : Produit,

}
export interface EndAuction{
    winner : string,
    produit : Produit,
    finalBid : number
}
