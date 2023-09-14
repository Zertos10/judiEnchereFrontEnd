import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AppService {

  constructor(private http:HttpClient) {
  }
  refreshToken(){
    const token = localStorage.getItem("token")
    const refresh_token = localStorage.getItem("refreshtoken")
    if(token == null && refresh_token == null) return console.log("not connected")
    else{
      this.http.post('http://localhost:3000/auth/refreshToken',{
        access_token: token,
        refresh_token : localStorage.getItem("refreshtoken")
      }).subscribe((res:any)=>{
        if(res != null){
          localStorage.setItem("token",res.access_token)
          localStorage.setItem("refreshtoken",res.refresh_token)
        }
      })
    }
  }
  handleError(error:HttpErrorResponse){
    return error
  }
}
