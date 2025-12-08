import { Component, EventEmitter, Output, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-hero-section',
  standalone: false,
  templateUrl: './hero-section.html',
  styleUrls: ['./hero-section.css'],
})
export class HeroSection implements OnInit, OnDestroy {

  @Output() heroClicked = new EventEmitter<string>();

  sendMessage() {
    this.heroClicked.emit("Hero button Pressed");
  }

  ngOnInit() {
    console.log("hero component initialized");
  }

  ngOnDestroy() {
    console.log("hero component Destroyed");
  }
}
