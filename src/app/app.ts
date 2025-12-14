import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { HeadBar } from './components/head-bar/head-bar';
import { SearchBar } from './components/search-bar/search-bar';
import { Auto } from './interfaces/auto';
import { NgIf, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    NgIf,
    CurrencyPipe,
    HeadBar,
    SearchBar
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('showroom-auto');

  selectedAuto: Auto | null = null;

  selectAuto(auto: Auto) {
    this.selectedAuto = auto;
    console.table(this.selectedAuto);
  }

  autoList: Auto[] = [
    {
      id: 1,
      brand: 'Mercedes Benz',
      model: 'C-CLASS',
      price: 230,
      power: 9,
      photo: 'assets/image/CLASS-C.webp',
      availability: 4,
      description: 'The Mercedes-Benz C-Class is a line of luxury compact executive cars, known for blending sporty exterior styling with a sophisticated, high-tech interior.'
    },
    {
      id: 2,
      brand: 'Mercedes Benz',
      model: 'GLA',
      price: 203,
      power: 8,
      photo: 'assets/image/GLA.webp',
      availability: 4,
      description: 'The Mercedes-Benz GLA is a compact luxury SUV.'
    },
    {
      id: 3,
      brand: 'Mercedes Benz',
      model: 'GLE',
      price: 450,
      power: 17,
      photo: 'assets/image/GLE.webp',
      availability: 4,
      description: 'The Mercedes-Benz GLE is a luxury SUV.'
    },
    {
      id: 4,
      brand: 'Jaguar',
      model: 'F-Pace',
      price: 399,
      power: 16,
      photo: 'assets/image/FPACE.webp',
      availability: 4,
      description: 'The Jaguar F-PACE is a luxury SUV.'
    },
    {
      id: 5,
      brand: 'Jaguar',
      model: 'E-PACE',
      price: 350,
      power: 12,
      photo: 'assets/image/EPACE.webp',
      availability: 4,
      description: 'The Jaguar E-PACE is a compact luxury SUV.'
    },
    {
      id: 6,
      brand: 'Audi',
      model: 'Q3 CROSSBACK',
      price: 230,
      power: 9,
      photo: 'assets/image/Q3.webp',
      availability: 3,
      description: 'The Audi Q3 Sportback.'
    },
    {
      id: 7,
      brand: 'Audi',
      model: 'Q5',
      price: 350,
      power: 16,
      photo: 'assets/image/Q5.webp',
      availability: 3,
      description: 'The Audi Q5 is a luxury SUV.'
    },
    {
      id: 8,
      brand: 'Audi',
      model: 'A3 SPORTBACK',
      price: 145,
      power: 8,
      photo: 'assets/image/A3.webp',
      availability: 3,
      description: 'The Audi A3 Sportback.'
    },
    {
      id: 9,
      brand: 'BMW',
      model: 'X2 SDRIVE PACK',
      price: 245,
      power: 8,
      photo: 'assets/image/X2.webp',
      availability: 3,
      description: 'The BMW X2 sDrive.'
    },
    {
      id: 10,
      brand: 'BMW',
      model: 'IX',
      price: 432,
      power: 11,
      photo: 'assets/image/IX.webp',
      availability: 3,
      description: 'The BMW iX is a fully electric SUV.'
    },
    {
      id: 11,
      brand: 'BMW',
      model: 'X3 HYBRIDE',
      price: 355,
      power: 11,
      photo: 'assets/image/X3.webp',
      availability: 3,
      description: 'The BMW X3 plug-in hybrid.'
    },
    {
      id: 12,
      brand: 'Land Rover',
      model: 'Range Rover Evoque',
      price: 340,
      power: 9,
      photo: 'assets/image/EVOQUE.webp',
      availability: 4,
      description: 'The Range Rover Evoque.'
    },
    {
      id: 13,
      brand: 'Land Rover',
      model: 'Defender 90',
      price: 398,
      power: 21,
      photo: 'assets/image/DEFENDER.webp',
      availability: 4,
      description: 'The Land Rover Defender 90.'
    },
    {
      id: 14,
      brand: 'Land Rover',
      model: 'Range Rover',
      price: 702,
      power: 24,
      photo: 'assets/image/RANGE.webp',
      availability: 4,
      description: 'The Land Rover Range Rover.'
    },
    {
      id: 15,
      brand: 'Alfa Romeo',
      model: 'Stelvio',
      price: 268,
      power: 18,
      photo: 'assets/image/STELVIO.webp',
      availability: 11,
      description: 'The Alfa Romeo Stelvio.'
    },
    {
      id: 16,
      brand: 'Alfa Romeo',
      model: 'Giulia',
      price: 198,
      power: 18,
      photo: 'assets/image/GIULIA.webp',
      availability: 11,
      description: 'The Alfa Romeo Giulia.'
    }
  ];
}
