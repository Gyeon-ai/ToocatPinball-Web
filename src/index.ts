import './localization';
import options from './options';
import { setupToonyangBrand } from './toonyangBrand';
import { Roulette } from './roulette';

const roulette = new Roulette();

(window as any).roulette = roulette;
(window as any).options = options;

setupToonyangBrand();
