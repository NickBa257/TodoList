export class Tache{
    
    private static compteurId:number = 0;
    private id:number=0;
    private libelle:string="";
    private checked:boolean=false;

    public constructor(libelle:string){
     this.id = ++Tache.compteurId;
     this.libelle=libelle;
     this.checked=false;
    }

    public getId():number{
        return this.id;
    }

    public getLibelle():string{
        return this.libelle;
    }

    public setLibelle(libelle:string):void{
       this.libelle=libelle;
    }

    public isChecked():boolean{
        return this.checked;
    }

    public checking(c:boolean):void{
        this.checked=c;
    }
}