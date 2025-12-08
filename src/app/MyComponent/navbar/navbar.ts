import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css'],
})
export class Navbar implements OnInit {

  @Input() brandName: string = '';

  ngOnInit() {
    console.log('navbar loaded:', this.brandName);
  }
}
