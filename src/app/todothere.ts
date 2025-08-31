import { Injectable } from '@angular/core';
import {Storage} from '@ionic/storage-angular'

@Injectable({
  providedIn: 'root'
})
export class Todothere {
  constructor( private storage: Storage) {

    this.init();
   }

   addTask(key: any, value: any){
    this.storage.set(key, value);
   }

   deleTask(key: any){
    this.storage.remove(key);
   }

   updateTask(key: any, newValue: any){
    this.storage.set(key, newValue);
    this.getAllTasks();
   }

   getAllTasks(){
    let task: any = [];
    this.storage.forEach((value, key, index) => 
  {task.push({"key": value, "value": key})})
    return task;
   }

   async init(){

   }
  
}
