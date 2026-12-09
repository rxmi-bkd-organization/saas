import { Component } from '@angular/core';
import { Tasbih } from '../ui/tasbih/tasbih';

/** The app's home screen icons: iOS (rounded square) and Android (adaptive icon, circle mask). */
@Component({
  imports: [Tasbih],
  selector: 'app-app-icons',
  templateUrl: './app-icons.html',
})
export class AppIcons {}
