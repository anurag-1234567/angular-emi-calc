import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor(private route:Router) {}

  isStatus: boolean = true

  email: string = ""
  password: string = ""

  user: any = {}

  login() {

    this.user = JSON.parse(sessionStorage.getItem('userData') || "")
    if (this.email === this.user.email) {
      if (this.password === this.user.password) {
        alert("Login Successful")
        this.route.navigateByUrl('emicalculator')
      }
      else {
        alert("Password Mismatch!")
      }
    }
    else {
      alert("Invalid user")
    }

  }

}
