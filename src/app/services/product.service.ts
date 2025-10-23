import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Products } from '../Models/products';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
private url = "http://localhost:8084/api/v1/getall"
private baseUrl = "http://localhost:8084/api/v1/product";
  constructor(private http:HttpClient) { }
  getAll():Observable<Products[]>{
    return this.http.get<Products[]>(`${this.url}`)
  }
  addProduct(user:Products):Observable<Products>{
    return this.http.post<Products>(`${this.baseUrl}`,user)
  }
}
