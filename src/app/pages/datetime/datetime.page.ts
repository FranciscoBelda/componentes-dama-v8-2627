import {Component, OnInit, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonAvatar,
  IonBackButton, IonButton,
  IonButtons,
  IonContent, IonDatetime,
  IonHeader, IonItem, IonLabel,
  IonMenuToggle, IonModal, IonSegment, IonSegmentButton, IonText,
  IonTitle,
  IonToolbar
} from '@ionic/angular';
import {format, parseISO} from "date-fns";

@Component({
  selector: 'app-datetime',
  templateUrl: './datetime.page.html',
  styleUrls: ['./datetime.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonAvatar, IonBackButton, IonButtons, IonMenuToggle, IonSegment, IonSegmentButton, IonLabel, IonItem, IonText, IonDatetime, IonModal, IonButton]
})
export class DatetimePage implements OnInit {
  modes = ['date','date-time','month','month-year','time','time-date','year'];
  selectedMode = signal<any>('date');
  formattedString = signal('');
  dateValue = signal<any>('');
   highleghtedDates = (isoString: any) => {
     const date = new Date(isoString);
     const utcDay = date.getUTCDate();
     if (utcDay % 5 === 0){
       return {
         textColor: 'yellow',
         backgroundColor: 'grey'
       }
     }
     return undefined;
   }


  constructor() { }

  ngOnInit() {
    this.setToday();
  }

  private setToday() {
    this.formattedString.set(
      format(parseISO(format(new Date(),
        'yyyy-MM-dd')+'T00:00:00.000Z'),
        'HH:mm, MMM d, yyyy')
    );
  }
/*
  dateChanged(value: any) {
    console.log(value)
    this.dateValue.set(value);
    this.formattedString.set(
      format(parseISO(value),
        'HH:mm, MMM d, yyyy')
    )
  }*/

  dateChanged(value: any) {
    console.log(value);
    this.dateValue.set(value);

    // Si [multiple]="true", tomamos la última fecha seleccionada o un string vacío.
    const rawValue = Array.isArray(value) ? value[value.length - 1] : value;

    if (!rawValue) {
      this.formattedString.set('');
      return;
    }

    try {
      // Si el valor es solo una hora (ej. "14:30") o mes, parseISO puede fallar o requerir manejo especial.
      // Asegurémonos de parsearlo correctamente o usar una alternativa segura:
      const parsedDate = parseISO(rawValue);

      this.formattedString.set(
        format(parsedDate, 'HH:mm, MMM d, yyyy')
      );
    } catch (error) {
      console.error('Error al formatear la fecha:', error);
      this.formattedString.set(rawValue); // Fallback para mostrar el valor crudo si no se pudo formatear
    }
  }
}
