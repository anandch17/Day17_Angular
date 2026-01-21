import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Demo } from '../components/demo/demo';
import { InsuranceDetials } from '../components/insurance-detials/insurance-detials';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Demo,InsuranceDetials],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('prac-app');
}
