import fleetImage from 'figma:asset/94906f925098360a514d73dad882f99d1e5cde29.png';
import ategoImage from 'figma:asset/3e33634cdfda1f234329a52f948ea102307f7acd.png';
import sprinterImage from 'figma:asset/4093e80febc1a30ec7fee16d378c70185e473cb1.png';
import transitImage from 'figma:asset/d00ccb38eae8f724bbc88b12b5cd76ef27a30d3a.png';
import ducatoImage from 'figma:asset/5c7bfe98da05d477c45965fcf8ae2daf6d40a096.png';
import crafterImage from 'figma:asset/60266a1cb48d50a448ab6db72a4113e011933528.png';
import customImage from 'figma:asset/3d9126222bbeb1babb47886835a1fa1971cc4ac2.png';
import talentoImage from 'figma:asset/f8d7e057b1aaa5674a3e029a4db8349af8d50088.png';
import vivaroImage from 'figma:asset/00579d7f4b407a97523d4ec0d315d5564fd7b1f7.png';
import trafficImage from 'figma:asset/381e68473eb633fb8e92e1016d3a18064e15969f.png';
import vitoImage from 'figma:asset/43d51c01335adf4f45fa119259099d89bac68cae.png';

export interface Vehicle {
  id: number;
  name: string;
  subtitle: string;
  seats: string;
  cargoCapacity: string;
  payload: string;
  image: string;
  pricePerDay: number;
  totalPrice: number;
  includedKm: number;
  isElectric: boolean;
  transmission: string;
  gearbox?: string;
}

export const vehicles: Vehicle[] = [
  {
    id: 13,
    name: 'MERCEDES-BENZ VITO VAN',
    subtitle: 'Kastenwagen | Führerschein B erforderlich',
    seats: '3',
    cargoCapacity: 'ca. 5–6 m³',
    payload: 'ca. 1.000 kg',
    image: vitoImage,
    pricePerDay: 59.99,
    totalPrice: 239.96,
    includedKm: 400,
    isElectric: false,
    transmission: 'Manuell',
    gearbox: '6',
  },
  {
    id: 12,
    name: 'RENAULT TRAFFIC VAN',
    subtitle: 'Kastenwagen | Führerschein B erforderlich',
    seats: '3',
    cargoCapacity: 'ca. 5–6 m³',
    payload: 'ca. 900–1.000 kg',
    image: trafficImage,
    pricePerDay: 54.99,
    totalPrice: 219.96,
    includedKm: 400,
    isElectric: false,
    transmission: 'Manuell',
    gearbox: '6',
  },
  {
    id: 6,
    name: 'FIAT TALENTO VAN',
    subtitle: 'oder ähnlich',
    seats: '3',
    cargoCapacity: 'ca. 5–6 m³',
    payload: '950 kg',
    image: talentoImage,
    pricePerDay: 58.00,
    totalPrice: 232.00,
    includedKm: 400,
    isElectric: false,
    transmission: 'Manuell',
    gearbox: '6',
  },
  {
    id: 16,
    name: 'OPEL VIVARO VAN',
    subtitle: 'Kastenwagen | Führerschein B erforderlich',
    seats: '3',
    cargoCapacity: 'ca. 5–6 m³',
    payload: 'ca. 950 kg',
    image: vivaroImage,
    pricePerDay: 55.99,
    totalPrice: 223.96,
    includedKm: 400,
    isElectric: false,
    transmission: 'Manuell',
    gearbox: '6',
  },
  {
    id: 8,
    name: 'FORD TRANSIT CUSTOM PANEL VAN – DIESEL',
    subtitle: 'Kastenwagen | Führerschein B erforderlich',
    seats: '3',
    cargoCapacity: 'ca. 5–6 m³',
    payload: 'ca. 900–1.000 kg',
    image: customImage,
    pricePerDay: 52.99,
    totalPrice: 211.96,
    includedKm: 400,
    isElectric: false,
    transmission: 'Manuell',
    gearbox: '6',
  },
  {
    id: 10,
    name: 'MERCEDES-BENZ SPRINTER 3,5 T',
    subtitle: 'Kastenwagen | Führerschein B erforderlich',
    seats: '3',
    cargoCapacity: 'ca. 10–12 m³',
    payload: 'ca. 1.000 kg',
    image: sprinterImage,
    pricePerDay: 59.99,
    totalPrice: 239.96,
    includedKm: 400,
    isElectric: false,
    transmission: 'Manuell',
    gearbox: '6',
  },
  {
    id: 14,
    name: 'FIAT DUCATO 3,5 T',
    subtitle: 'Kastenwagen | Führerschein B erforderlich',
    seats: '3',
    cargoCapacity: 'ca. 10–13 m³',
    payload: 'ca. 1.050 kg',
    image: ducatoImage,
    pricePerDay: 58.99,
    totalPrice: 235.96,
    includedKm: 400,
    isElectric: false,
    transmission: 'Manuell',
    gearbox: '6',
  },
  {
    id: 15,
    name: 'VOLKSWAGEN CRAFTER 3,5 T',
    subtitle: 'Kastenwagen | Führerschein B erforderlich',
    seats: '3',
    cargoCapacity: 'ca. 10–13 m³',
    payload: 'ca. 1.100 kg',
    image: crafterImage,
    pricePerDay: 59.99,
    totalPrice: 239.96,
    includedKm: 400,
    isElectric: false,
    transmission: 'Manuell',
    gearbox: '6',
  },
  {
    id: 11,
    name: 'FORD TRANSIT 3,5 T',
    subtitle: 'Kastenwagen | Führerschein B erforderlich',
    seats: '3',
    cargoCapacity: 'ca. 12–14 m³',
    payload: 'ca. 950–1.000 kg',
    image: transitImage,
    pricePerDay: 57.99,
    totalPrice: 231.96,
    includedKm: 400,
    isElectric: false,
    transmission: 'Manuell',
    gearbox: '6',
  },
  {
    id: 9,
    name: 'MERCEDES-BENZ ATEGO 7,49T',
    subtitle: 'Koffer-LKW | Führerschein C1/C erforderlich',
    seats: '3',
    cargoCapacity: 'ca. 38-40m³',
    payload: '2800 kg',
    image: ategoImage,
    pricePerDay: 89.99,
    totalPrice: 359.96,
    includedKm: 400,
    isElectric: false,
    transmission: 'Manuell',
    gearbox: '6',
  },
];