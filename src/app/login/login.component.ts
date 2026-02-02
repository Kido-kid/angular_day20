import { Component, inject, NgModule } from '@angular/core';
import { AuthService } from '../auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  email:string='';
  password:string='';
  error='';
  isSignup = false;

  private authService = inject(AuthService);
  private router = inject(Router);

  async login(){
    try{
      const user= await this.authService.login(this.email,this.password);
      console.log('Logged in user:', user);
      if(user?.role === 'admin'){
        this.router.navigate(['/admin']);
      } else if (user?.role === 'user') { 
        this.router.navigate(['/user']); 
      } else { 
        this.error = 'No role assigned. Contact administrator.'; 
      }
    }catch(err:any){
      this.error = err.message;
    }
  }

  async signup(){
    try{
      const user = await this.authService.signup(this.email,this.password);
      console.log('Signed up:',user);
      this.router.navigate(['/user']);
    }catch(err:any){
      this.error=err.message;
    }
  }

}
