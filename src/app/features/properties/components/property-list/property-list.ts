import { Component } from '@angular/core';
import { Property } from '../../model/property';

@Component({
  selector: 'app-property-list',
  imports: [],
  templateUrl: './property-list.html',
  styleUrl: './property-list.css',
})
export class PropertyList {
protected properties: Property[]=[
  {
    id:1,
    address:"Cra 3 #5-04",
    description:"Casa de estilo mediterráneo con fachada beige y detalles en piedra gris",
    city:"new york",
    price:2000,
    bathrooms:3,
    bedrooms:2,
    image:"https://tse3.mm.bing.net/th/id/OIP.bqo6fdJ4kA_mexrs3hT52wHaEo?pid=Api&P=0&h=180"
  },
  {
    id:2,
    address:"Cra 6 #3-14",
    description:"Vivienda con techo rojo y piscina en el patio trasero ",
    city:"los angeles",
    price:3500,
    bathrooms:4,
    bedrooms:4,
    image:"https://tse1.mm.bing.net/th/id/OIP.upja9ixLtDKA-rSnXqh8MAHaEy?pid=Api&P=0&h=180"
  },
  {id:3,
    address:"Cra 5 #3-01",
    description:"Casa grande de dos pisos con techo azul oscuro y fachada gris",
    city:"ciudad de mexico",
    price:3000,
    bathrooms:5,
    bedrooms:6,
    image:"https://d31dn7nfpuwjnm.cloudfront.net/images/valoraciones/0035/2677/14Comprar_una_casa_en_Mexico.jpg?1569591702"
  },
  {id:4,
    address:"Cra 8 #9-44",
    description:"Casa de dos pisos con fachada beige y techo marrón. Jardín delantero y diseño clásico",
    city:"chicago",
    price:2500,
    bathrooms:4,
    bedrooms:3,
    image:"https://valletranquilo.cl/assets/img/casas/lilium/lilium_1.jpg"
  }
];
}
