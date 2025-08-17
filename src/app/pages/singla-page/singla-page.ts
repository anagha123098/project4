import { Component } from '@angular/core';
import { Api } from '../../api';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-singla-page',
  imports: [CommonModule,RouterModule],
  templateUrl: './singla-page.html',
  styleUrl: './singla-page.css'
})
export class SinglaPage {

 constructor(private api:Api, private router:ActivatedRoute ){}


  product:any

  ngOnInit(){


    let id = this.router.snapshot.params['id']

    this.api.getProductsById(id).then(res=>this.product=res)
   
    


  }


}
