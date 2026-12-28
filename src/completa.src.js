// Pacote da abertura Full: aeroportos, cidade e pouso. Gera js/completa.js, baixado só quando a pessoa pede
import {cria} from './diretor.js';
import {saopaulo} from './saopaulo.js';import {rio} from './rio.js';import {novayork} from './novayork.js';import {cidade,DUR} from './cidade.js';
export const start=cria({saopaulo,rio,novayork,cidade,DUR});
