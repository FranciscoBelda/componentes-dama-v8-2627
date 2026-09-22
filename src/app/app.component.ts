import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular';
import {MenuComponent} from "./components/menu/menu.component";
import {addIcons} from "ionicons";
import {americanFootball, beaker, card, grid, logoAppleAppstore} from "ionicons/icons";

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet, MenuComponent],
})
export class AppComponent {
  constructor() {
    addIcons({card, beaker, americanFootball, logoAppleAppstore, grid})
  }
}
