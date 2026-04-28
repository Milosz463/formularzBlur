import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {FormsModule} from '@angular/forms'

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'zadanie';
  numerPaszportu="";
  imie="";
  nazwisko="";
  kolor="niebieskie"
  zgoda=false
  komnikat="*Należy wyrazić zgodę na przetwarzanie danych"
  zdjecieUrl=""
  odciskUrl=""
  zatwierdzenie=""


zatwierdzZgode(){
  if(this.zgoda==true){
    this.zgoda=false
   this.komnikat="*Należy wyrazić zgodę na przetwarzanie danych"
  }else{
    this.zgoda=true
    this.komnikat=""
  }
  
}

zmianaZdjecia(){
       this.zdjecieUrl=`${this.numerPaszportu}-zdjecie.jpg`
       this.odciskUrl=`${this.numerPaszportu}-odcisk.jpg`
}

  zatwierdz(){
  if(this.numerPaszportu!=""&&this.imie!=""&&this.nazwisko!=""){
 this.zatwierdzenie="imie: "+this.imie+" nazwisko:"+this.nazwisko+" kolor oczu: "+this.kolor
 console.log(this.zatwierdzenie)
  }else{
    this.zatwierdzenie="Wprowadz dane"
  }
}
}
