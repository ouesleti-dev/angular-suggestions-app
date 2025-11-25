import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'] 
})
export class HomeComponent {
  title: string = 'Welcome to the home 4Se1';
  
  products = [
    { name: 'iPhone 15', price: 1500, quantity: 10, nbrLike: 0 },
    { name: 'iPhone 12', price: 1200, quantity: 8, nbrLike: 0 },
    { name: 'iPhone 13', price: 1400, quantity: 7, nbrLike: 0 }
  ];
  save(){
    alert('hellofrom savemethod!')}
   likeProduct(product: any) :void{
    product.nbrLike++;
  }
  buyProduct(product: any) :void{
    if(product.quantity > 0){
      product.quantity--;
    }else{
        alert('out of stock');
      }
    }
   filteredProducts = [...this.products];


}
