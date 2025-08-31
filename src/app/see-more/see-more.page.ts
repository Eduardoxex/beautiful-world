import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { Apiserv } from '../apiserv';
import { FormsModule } from '@angular/forms';
import { Input } from '@angular/core';
import { Todothere } from '../todothere';

@Component({
  selector: 'app-see-more',
  templateUrl: './see-more.page.html',
  styleUrls: ['./see-more.page.scss'],
  standalone: false,
})
export class SeeMorePage implements OnInit {
  @Input() datos: any;

  constructor( public modalctrl: ModalController, private apiser: Apiserv) { 
  }

  ngOnInit() {
      this.countryDetails(this.datos);

  }

   capital: string = "";
  region: string = "";
  fullname: string = "";
  nativename: string = "";
  isvisibel: boolean = false;
  fistNative: any = {};
  flag: string = "";

  isvvisibel: boolean = false;
  exite: string[] = ["I wanna go there", "I can't wait to get there", "It's the palce of my dreans"];

  textboxt: string = "";
  datee:  string = "";
  exitet: string = "";

  dataf: any[] = [];

   countryDetails(a: any){
    this.capital = a.capital;
    this.region = a.region;
    this.fullname = a.name.official;
    this.fistNative = Object.values(a.name.nativeName ?? {})[0];
    this.flag = a.flags.png;
    //console.log(this.nativename);
  
  }

  back(){
    this.modalctrl.dismiss();
  }

yoyoyoyo(){
  this.isvvisibel = false;
const totake ={
   textinfo: this.textboxt,
   dateinfo: this.datee, 
   ganasinfo: this.exitet,
   coutryname: this.fullname,
   countryflag: this.flag
 }
     this.modalctrl.dismiss(totake);

}

  

}
