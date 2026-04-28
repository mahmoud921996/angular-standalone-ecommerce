import { Component, inject } from '@angular/core';
import { NavbarComponent } from './core/layout/navbar/navbar.component';
import { RouterOutlet } from '@angular/router';
import { FlowbiteService } from './shared/services/flowbite.service';
import { NgxSpinnerComponent } from 'ngx-spinner';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  imports:[RouterOutlet,NgxSpinnerComponent],
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Final_Project';

  private  _flowbiteService = inject(FlowbiteService)

  ngOnInit(): void {
    this._flowbiteService.loadFlowbite(flowbite => {
      console.log('Flowbite loaded', flowbite);
    });
  }
}
