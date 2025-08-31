import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Apiserv {

  constructor(private Http: HttpClient) { }
  private apiurl: string = "https://restcountries.com/v3.1/all?fields=name,flags,capital,region";
  
  get loadcountries(){
    return this.Http.get(this.apiurl);
  }  
}
