import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  constructor(private route: Router) { }

  isStatus: boolean = true

  user: any = {
    username: "",
    email: "",
    password: ""

  }

  register() {
    if (this.user.username && this.user.email && this.user.password) {
      alert("Register Successful...")
      sessionStorage.setItem('userData', JSON.stringify(this.user))
      this.route.navigateByUrl('login')
    } else {
      alert("Please fill the form")
    }
  }

}
