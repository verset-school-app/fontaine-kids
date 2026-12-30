// Leçons illustrées : images dans img/ (nom-1.webp, nom-1-p.webp en petit, nom-c.svg coloriage, nom-m1 à m4.svg marionnettes).
window.ILLU=['disciples','toit','tempete','jairus','bartimee','rameaux','creation','noel','noe','david','daniel','paques','moise','jonas','zachee'];
for(const l of LECONS)if(ILLU.includes(l.id)){l.il=1;l.pg.forEach((p,i)=>p[0]=p[0].split('|').concat('','').slice(0,3).join('|')+'|'+l.id+'-'+(i+1))}
