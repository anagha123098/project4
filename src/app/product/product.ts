import { Component } from '@angular/core';
import { Api } from '../api';
import { Card } from '../card/card';

@Component({
  selector: 'app-product',
  imports: [Card],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Product {
  constructor(private api:Api ){}
  
  
    items:any=[]
  
    ngOnInit(){
  
  
      this.api.getProducts().then(res=>this.items=res.products)
     

}
}