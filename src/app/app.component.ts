import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular';
import {MenuComponent} from "./components/menu/menu.component";
import {addIcons} from "ionicons";
import {
  albums,
  americanFootball, arrowDownCircleOutline,
  beaker, calendarNumber,
  car,
  card, cog,
  ellipsisHorizontalOutline, flame,
  grid, infinite, infiniteOutline, layersOutline,
  list,
  logoAppleAppstore, phonePortrait, search, searchOutline
} from "ionicons/icons";
import {register} from "swiper/element/bundle";
register();

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet, MenuComponent],
})
export class AppComponent {

  constructor() {
    addIcons({card, car, albums, beaker, americanFootball,
      logoAppleAppstore, grid,ellipsisHorizontalOutline,
    list, infinite, infiniteOutline, phonePortrait, cog, arrowDownCircleOutline,
    layersOutline, flame, search, searchOutline, calendarNumber});
  }
}
