import {Component, EventEmitter, inject, OnChanges, OnInit, Output, signal, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonButtons,
  IonCheckbox,
  IonContent,
  IonHeader, IonInput,
  IonItem,
  IonLabel,
  IonModal, IonSearchbar,
  IonTitle,
  IonToolbar,
  SearchbarCustomEvent
} from '@ionic/angular';
import {DataService} from "../../services/data-service";
import {RandomUser} from "../../common/models/random-user.model";
import {HeaderComponent} from "../../components/header/header.component";

@Component({
  selector: 'app-searchable-select',
  templateUrl: './searchable-select.page.html',
  styleUrls: ['./searchable-select.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, HeaderComponent, IonItem, IonLabel, IonCheckbox, IonInput, IonModal, IonButtons, IonButton, IonSearchbar]
})
export class SearchableSelectPage implements OnChanges {
  @Output( ) selectedChanged: EventEmitter<any> = new EventEmitter();
  @ViewChild('modal') modal!: IonModal;
  private readonly dataService: DataService = inject(DataService);
  users = signal<RandomUser[]>([]);
  title = signal('Search');
  multiple = signal(false);
  itemTextField = signal<any>('name.first');
  selected = signal<any[]>([]);
  filtered = signal<any[]>([]);

  constructor() {
    this.loadUsers()
  }

  ngOnChanges() {
   this.filtered.set([...this.selected()]);
  }

  private loadUsers() {
    this.dataService.getRandomUsers().subscribe(
      {
        next: data => {
          this.users.set(data);
          this.filtered.set(data);
        }
      }
    )
  }

  leaf = (obj: any) =>
    this.itemTextField().split('.').reduce((value:any, el: any) => value[el], obj)


  itemSelected(myItem: any){
    if (!this.multiple()){
      if (this.selected().length > 0){
        this.selected.set([]);
        this.filtered.update(
          data => {
            data.forEach(item => item.selected = false);
            data[data.findIndex(item => item === myItem)].selected = true;
            return data;
          }
        )
      }
    }

    if (myItem.selected){
      this.selected.update(data => [...data, myItem]);
    }else {
      this.selected.update(data => data.filter(item => item !== myItem))
    }

    this.selectedChanged.emit(this.selected());
    if (!this.multiple()){
      this.modal.dismiss();
    }
  }

  filter(event: SearchbarCustomEvent){
    if (event.detail.value){
      if (event.detail.value.trim().length === 0){
        this.filtered.set([...this.users()]);
      }else {
        const filter = event.detail.value.trim().toLowerCase();

        this.filtered.set(this.users().filter(item => this.leaf(item).toLowerCase().indexOf(filter) >= 0));
      }
    }
  }

  clear(){
    this.filtered.set([...this.users()]);
  }
}
