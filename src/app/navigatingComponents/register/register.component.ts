import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  formgroup!: FormGroup;
  constructor(private service:ProductService,private fb:FormBuilder) { 
    this.formgroup=this.fb.group({
      productId:['',[Validators.required]],
      productName:['',[Validators.required,Validators.minLength(3),Validators.maxLength(20)]],
      productAddress:['',[Validators.required,Validators.minLength(3)]],
      productRating:['',[Validators.required,Validators.min(1),Validators.max(5)]],
      productPrice:['',[Validators.required,Validators.min(10)]]
    })
  }
    onsubmit(){
      if(this.formgroup.valid){
       this.service.addProduct(this.formgroup.value).subscribe(()=>{
  
       }
      )
      }else{
        alert("Invalid Credentials");
      }}
      
    }
  

