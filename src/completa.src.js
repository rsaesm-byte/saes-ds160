// Pacote da abertura Full: aeroportos, cidade e pouso. Gera js/completa.js, baixado só quando a pessoa pede
import {cria} from './diretor.js';
import {saopaulo} from './saopaulo.js';import {rio,EXTRA} from './rio.js';import {novayork} from './novayork.js';import {cidade,DUR,LUGARES_NY} from './cidade.js';
import {boston} from './novayork.js';import {massachusetts,DURB,LUGARES} from './massachusetts.js';
export const start=cria({
 // São Paulo pousa em Boston; Rio de Janeiro pousa em Nova York
 sp:{parte:saopaulo,voa:massachusetts,pousa:boston,DUR:DURB,nomes:LUGARES},
 rio:{parte:rio,antes:['CRISTO','cristo'],extra:EXTRA,nomeA:[[3.1,13],[5.3,12],[9.7,-1],[10.4,14],[11.9,-1]],nomes:LUGARES_NY,voa:cidade,pousa:novayork,DUR,estatua:true}});
