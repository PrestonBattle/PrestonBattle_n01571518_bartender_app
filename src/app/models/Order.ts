export class Order{

    id: number;
    drinkType: string;
    status: "Pending" | "In Progress" | "Complete";

    constructor(id:number, drinkType:string){

        this.id = id;
        this.drinkType = drinkType;
        this.status = "Pending";
    }
}