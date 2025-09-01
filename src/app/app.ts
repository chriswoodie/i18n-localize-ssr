import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppService } from './app.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly appService = inject(AppService);

  ngOnInit() {
    
    this.appService.getData().subscribe((data) => {
      // console.log(data);
    });
  }
}
