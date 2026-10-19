import {Component, inject, OnInit, signal, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonAvatar,
  IonContent,
  IonHeader, IonIcon,
  IonItem, IonItemOption, IonItemOptions, IonItemSliding,
  IonLabel,
  IonList,
  IonListHeader, IonReorder, IonReorderGroup, IonText,
  IonTitle, IonToggle,
  IonToolbar
} from '@ionic/angular';
import {HeaderComponent} from "../../components/header/header.component";
import {DataService} from "../../services/data-service";
import {User} from "../../common/models/user.model";
import {addIcons} from "ionicons";
import {heart, shareSocial, call} from "ionicons/icons";
import {ToastService} from "../../services/toast-service";

@Component({
  selector: 'app-list',
  templateUrl: './list.page.html',
  styleUrls: ['./list.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, HeaderComponent, IonList, IonListHeader, IonItem, IonAvatar, IonLabel, IonText, IonItemSliding, IonItemOptions, IonItemOption, IonIcon, IonToggle, IonReorderGroup, IonReorder]
})
export class ListPage implements OnInit {
  @ViewChild('lista') lista!: IonList;
  private readonly dataService: DataService = inject(DataService);
  private readonly toastService: ToastService =
    inject(ToastService);
  users = signal<User[]>([]);
  habilitado: boolean = false;

  constructor() {
    addIcons({heart, shareSocial, call})
  }

  ngOnInit() {
    this.loadUsers();
  }

  private loadUsers() {
    this.dataService.getUsers().subscribe(
      {
        next: data => {
          this.users.set(data);
        },
        error: err => {
          console.error(err);
        },
        complete: () => {
          console.log('Users loaded');
        }
      }
    )
  }

  favorite(user: User) {
    console.log('Favorite: ',user);
    this.lista.closeSlidingItems();
    this.toastService.mostrarToast(
      user.name + ' added to Favorites',
      'danger',
      2200,
      'heart',
      'middle'
    )
  }
  share(user: User) {
    console.log('Sharing... ',user);
    this.lista.closeSlidingItems();
    this.toastService.mostrarToast(
      'Sharing...'+user.email,
      'secondary',
      1300,
      'share-social',
      'bottom',
    )
  }
  call(user: User) {
    console.log('Calling... ',user);
    this.lista.closeSlidingItems();
    this.toastService.mostrarToast(
      'Calling...'+user.phone,
      'success',
      1200,
      'call',
      'top'
    )
  }

  reordenar(event: CustomEvent) {
    console.log(event);

    const itemMover =
      this.users().splice(event.detail.from,1 )[0];
    this.users().splice(event.detail.to, 0, itemMover);
    event.detail.complete();
  }
}
