import {Component, Input, OnInit, ViewChild, ViewContainerRef} from '@angular/core';
import { Currency } from '../../Currency';

@Component({
  selector: 'app-currencies',
  templateUrl: './currencies.component.html',
  styleUrls: ['../currency-selector.component.scss']
})
export class CurrenciesComponent{

  @Input() currency: Currency;
  @Input() selectCurrency: (currency: Currency) => void;


  public selectCurrencyFunc(currency: Currency){
    this.selectCurrency(currency);
  }

}
