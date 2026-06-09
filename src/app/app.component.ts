import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Tache } from './Tache';

@Component({
  selector: 'app-root',
  imports: [FormsModule,CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
 
   title:string = 'Mes taches à faire';

  tacheInsert:string = "";

  listeTaches: Tache[] = [];

  tailleTableau : number = 0;

  getTacheNonTermine():number{
    return this.listeTaches.filter(r=>!r.isChecked()).length;
  }

  finirTache(id:number):void{
      const trouve= this.listeTaches.find(r=>(r.getId()===id));
      if(trouve){
        if(trouve.isChecked()){
          trouve.checking(false);
        }else{
          trouve.checking(true);
        }
      }
  }

ajouterTache(event?: KeyboardEvent): void {

  if (event && event.key !== "Enter") {
    return; 
  }

  if (this.tacheInsert.trim() !== "") {
    this.listeTaches.push(new Tache(this.tacheInsert.trim()));
    this.tailleTableau = this.listeTaches.length;
    this.tacheInsert = "";
  } else {
    alert("Pas de chaine vide acceptable!");
  }
}


enleverTache(id: number): void {
  const index = this.listeTaches.findIndex(t => t.getId() === id);
  if (index !== -1) {
    this.listeTaches.splice(index, 1);
    this.tailleTableau = this.listeTaches.length;
  }
}
}
