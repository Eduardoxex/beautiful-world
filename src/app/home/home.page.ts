import { Component } from '@angular/core';
import {Apiserv} from '../apiserv'
import { ModalController } from '@ionic/angular';
import { SeeMorePage } from '../see-more/see-more.page';
import { FormsModule } from '@angular/forms';
import { Todothere } from '../todothere';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  constructor(private http: Apiserv, public modalctrl: ModalController) {
  }
  countries: any[] = [];
  visibel: boolean = true;
  buttontext: string = "  Show me the countries!";
  datosayervar: any = {};
  todo: any[] = [];
 

  visibell: boolean = false;
  visibelll: boolean = false;

  cargarcountries() {
  // toggle de visibilidad
  this.visibelll = !this.visibelll;
  
  // toggle del texto del botón
  this.buttontext = this.visibelll ? "  Take me back!" : "  Show me the countries!";

  // cargar países solo si aún no los tenemos
  if (!this.countries || this.countries.length === 0) {
    this.http.loadcountries?.subscribe((data: any) => {
      this.countries = data;
      console.log(data);
    });
  }
}


 
   async countryDetailsNewPage(i: number){
    this.datosayervar = this.countries[i];
    const modal = await this.modalctrl.create({
      component: SeeMorePage,
      componentProps: {
       datos: this.datosayervar
      }
    });

    modal.onDidDismiss().then((datagot) =>{
      this.todo.push(datagot.data);
      console.log(this.todo);
    })
    return await modal.present();
    
   }

   
showtodo(){
  this.visibell = this.visibell? false: true; 
  this.visibel = this.visibell? false: true;
  this.visibelll = this.visibell? false: true;
}


}
