// Genera el pressupost en PDF seguint la plantilla de Canva del grup
(function(){
const T={
es:{tit:'PRESUPUESTO',cli:'Cliente: ',ubi:'Ubicación: ',fec:'Fecha: ',desc:'DESCRIPCIÓN',tot:'TOTAL',
 act:(d,m)=>'ACTUACIÓN DE '+d+(m?' INCLUYENDO MATERIAL':''),tec:'TÉCNICO DE SONIDO',promo:'PROMOCIÓN',trans:'TRANSPORTE',allo:'ALOJAMIENTO',gest:'GESTIÓN, ALTA Y SEGURIDAD SOCIAL',base:'BASE IMPONIBLE',iva:'IVA (21%)',
 mes:['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],de:' de ',
 notaTec:'* Técnico de sonido obligatorio, a cargo de la organización.',notaAllo:n=>'* Alojamiento obligatorio para '+n+' personas, a cargo de la organización.',
 t2:['CLÁUSULA DE SEGURIDAD Y CONDICIONES DE','EJECUCIÓN DE LA ACTUACIÓN'],
 cl:[['SEPARACIÓN ESCENARIO-PÚBLICO Y ACCESO RESTRINGIDO',['La organización se compromete a garantizar una separación mínima de un (1) metro entre el escenario y el público, mediante vallas, barreras u otros elementos físicos que impidan el acceso al escenario o el depósito de objetos sobre el mismo.','Queda expresamente prohibido el acceso de cualquier persona ajena al personal autorizado al escenario durante el montaje, prueba de sonido y actuación. La organización será responsable de hacer cumplir esta prohibición. En caso de incumplimiento de estas condiciones, el artista podrá suspender o no iniciar la actuación, considerándose dicha suspensión imputable exclusivamente a la organización.']],
 ['PERSONA RESPONSABLE DE SEGURIDAD',['La organización designará una persona responsable e identificable como referente en materia de seguridad durante todo el evento, con capacidad de decisión inmediata. Esta persona deberá estar localizable en todo momento para que el grupo o su equipo técnico puedan dirigirse a ella en caso de incidencia o necesidad.','La ausencia de esta figura o la imposibilidad de intervención efectiva en caso de incidente facultará al artista a suspender o finalizar la actuación.']],
 ['CONDICIONES METEOROLÓGICAS',['En caso de lluvia o cualquier fenómeno meteorológico que pueda afectar a la seguridad de los músicos, del personal técnico o del material, la actuación quedará inmediatamente suspendida.','La actuación solo se reanudará si las condiciones permiten garantizar la seguridad total de los participantes y equipos. En caso contrario, se dará por finalizada definitivamente.']],
 ['GARANTÍA GENERAL DE SEGURIDAD',['Si en cualquier momento el artista considera que su seguridad, la del personal técnico o la del material no está debidamente garantizada, podrá suspender o finalizar la actuación de manera inmediata.']],
 ['OBLIGACIÓN ÍNTEGRA DE PAGO',['En cualquiera de los supuestos anteriores, cuando la suspensión, no inicio o finalización anticipada de la actuación sea debida al incumplimiento de las obligaciones de la organización o a causas que afecten a la seguridad, el importe total del caché pactado se considerará íntegramente devengado y exigible, sin que ello genere derecho a reducción, devolución o compensación por parte de la organización.','Es decir, la organización renuncia expresamente a cualquier reclamación o reducción proporcional del caché por estos motivos.']],
 ['ACEPTACIÓN DE CONDICIONES',['La aceptación del presupuesto implica la conformidad total con las cláusulas y condiciones del grupo.']]],
 fn:'Presupuesto'},
ca:{tit:'PRESSUPOST',cli:'Client: ',ubi:'Ubicació: ',fec:'Data: ',desc:'DESCRIPCIÓ',tot:'TOTAL',
 act:(d,m)=>'ACTUACIÓ DE '+d+(m?' AMB MATERIAL INCLÒS':''),tec:'TÈCNIC DE SO',promo:'PROMOCIÓ',trans:'TRANSPORT',allo:'ALLOTJAMENT',gest:'GESTIÓ, ALTA I SEGURETAT SOCIAL',base:'BASE IMPOSABLE',iva:'IVA (21%)',
 mes:['gener','febrer','març','abril','maig','juny','juliol','agost','setembre','octubre','novembre','desembre'],de:' de ',
 notaTec:'* Tècnic de so obligatori, a càrrec de l\'organització.',notaAllo:n=>'* Allotjament obligatori per a '+n+' persones, a càrrec de l\'organització.',
 t2:['CLÀUSULA DE SEGURETAT I CONDICIONS','D\'EXECUCIÓ DE L\'ACTUACIÓ'],
 cl:[['SEPARACIÓ ESCENARI-PÚBLIC I ACCÉS RESTRINGIT',['L\'organització es compromet a garantir una separació mínima d\'un (1) metre entre l\'escenari i el públic, mitjançant tanques, barreres o altres elements físics que impedeixin l\'accés a l\'escenari o el dipòsit d\'objectes a sobre.','Queda expressament prohibit l\'accés a l\'escenari de qualsevol persona aliena al personal autoritzat durant el muntatge, la prova de so i l\'actuació. L\'organització serà responsable de fer complir aquesta prohibició. En cas d\'incompliment d\'aquestes condicions, l\'artista podrà suspendre o no iniciar l\'actuació, i aquesta suspensió serà imputable exclusivament a l\'organització.']],
 ['PERSONA RESPONSABLE DE SEGURETAT',['L\'organització designarà una persona responsable i identificable com a referent en matèria de seguretat durant tot l\'esdeveniment, amb capacitat de decisió immediata. Aquesta persona haurà d\'estar localitzable en tot moment perquè el grup o el seu equip tècnic s\'hi puguin adreçar en cas d\'incidència o necessitat.','L\'absència d\'aquesta figura o la impossibilitat d\'intervenció efectiva en cas d\'incident facultarà l\'artista a suspendre o finalitzar l\'actuació.']],
 ['CONDICIONS METEOROLÒGIQUES',['En cas de pluja o de qualsevol fenomen meteorològic que pugui afectar la seguretat dels músics, del personal tècnic o del material, l\'actuació quedarà immediatament suspesa.','L\'actuació només es reprendrà si les condicions permeten garantir la seguretat total dels participants i dels equips. En cas contrari, es donarà per finalitzada definitivament.']],
 ['GARANTIA GENERAL DE SEGURETAT',['Si en qualsevol moment l\'artista considera que la seva seguretat, la del personal tècnic o la del material no està degudament garantida, podrà suspendre o finalitzar l\'actuació de manera immediata.']],
 ['OBLIGACIÓ ÍNTEGRA DE PAGAMENT',['En qualsevol dels supòsits anteriors, quan la suspensió, el no inici o la finalització anticipada de l\'actuació sigui deguda a l\'incompliment de les obligacions de l\'organització o a causes que afectin la seguretat, l\'import total del caixet pactat es considerarà íntegrament meritat i exigible, sense que això generi dret a reducció, devolució o compensació per part de l\'organització.','És a dir, l\'organització renuncia expressament a qualsevol reclamació o reducció proporcional del caixet per aquests motius.']],
 ['ACCEPTACIÓ DE CONDICIONS',['L\'acceptació del pressupost implica la conformitat total amb les clàusules i condicions del grup.']]],
 fn:'Pressupost'}};

// Condicions per a casaments (d.boda)
const B={
ca:{t2:['CONDICIONS DE L\'ACTUACIÓ','PER A CASAMENTS'],
 notaTec:'* Tècnic de so obligatori, a càrrec dels contractants.',notaAllo:n=>'* Allotjament obligatori per a '+n+' persones, a càrrec dels contractants.',
 cl:[['ESPAI PER AL GRUP',['Els contractants reservaran un espai només per al grup, on càpiguen amb seguretat els músics i el material. Durant el muntatge, la prova de so i l\'actuació, no hi podrà entrar ningú ni s\'hi podran deixar begudes o altres objectes sense permís del grup.']],
 ['PERSONA DE CONTACTE',['Els contractants indicaran al grup una persona de contacte, que pot ser algú de l\'espai, de l\'organització del casament o de la seva confiança. Haurà d\'estar localitzable des que arribi el grup fins que acabi el desmuntatge, per ajudar a resoldre qualsevol incidència.']],
 ['PLUJA I MAL TEMPS',['Si l\'actuació és a l\'aire lliure, els contractants faran tot el possible per traslladar-la a un espai interior o cobert on es pugui tocar amb seguretat en cas de pluja. Si no és possible i no es pot començar, el grup i els contractants buscaran una altra data de mutu acord.','Si el mal temps posa en perill les persones o el material, l\'actuació s\'aturarà fins que es pugui reprendre o traslladar.']],
 ['SEGURETAT',['El grup podrà aturar l\'actuació si hi ha perill per als convidats, els músics, el personal tècnic o el material. Sempre que la situació ho permeti, abans de donar-la per acabada avisarà la persona de contacte per buscar-hi una solució.']],
 ['PAGAMENT',['Es pagarà el preu íntegre si l\'actuació ja ha començat i s\'ha d\'aturar per la pluja o per un altre motiu aliè al grup, o si no es pot fer per una causa imputable als contractants. Si no es fa o s\'atura per una causa imputable al grup, no es cobrarà la part que no s\'hagi fet i es retornarà el que ja s\'hagi pagat per aquesta part.']],
 ['CANCEL·LACIÓ I CANVI DE DATA',['Si els contractants cancel·len l\'actuació, hauran d\'avisar el grup tan aviat com puguin i pagar les despeses justificades que ja hagi fet per a l\'actuació i no pugui recuperar. Si volen canviar la data, el grup mirarà de trobar-ne una altra segons la seva disponibilitat.','Si és el grup qui cancel·la, no cobrarà res i retornarà qualsevol import que ja s\'hagi pagat.']],
 ['ACCEPTACIÓ DE LES CONDICIONS',['L\'acceptació del pressupost implica la conformitat amb aquestes condicions, que no limiten els drets que la llei reconeix als contractants com a consumidors.']]]},
es:{t2:['CONDICIONES DE LA ACTUACIÓN','PARA BODAS'],
 notaTec:'* Técnico de sonido obligatorio, a cargo de los contratantes.',notaAllo:n=>'* Alojamiento obligatorio para '+n+' personas, a cargo de los contratantes.',
 cl:[['ESPACIO PARA EL GRUPO',['Los contratantes reservarán un espacio solo para el grupo, en el que quepan con seguridad los músicos y el material. Durante el montaje, la prueba de sonido y la actuación, nadie podrá entrar en él ni dejar bebidas u otros objetos sin permiso del grupo.']],
 ['PERSONA DE CONTACTO',['Los contratantes indicarán al grupo una persona de contacto, que puede ser alguien del espacio, de la organización de la boda o de su confianza. Deberá estar localizable desde la llegada del grupo hasta el final del desmontaje, para ayudar a resolver cualquier incidencia.']],
 ['LLUVIA Y MAL TIEMPO',['Si la actuación es al aire libre, los contratantes harán todo lo posible por trasladarla a un espacio interior o cubierto donde se pueda tocar con seguridad en caso de lluvia. Si no es posible y no se puede empezar, el grupo y los contratantes buscarán otra fecha de mutuo acuerdo.','Si el mal tiempo pone en peligro a las personas o el material, la actuación se detendrá hasta que se pueda reanudar o trasladar.']],
 ['SEGURIDAD',['El grupo podrá detener la actuación si hay peligro para los invitados, los músicos, el personal técnico o el material. Siempre que la situación lo permita, antes de darla por terminada avisará a la persona de contacto para buscar una solución.']],
 ['PAGO',['Se pagará el precio íntegro si la actuación ya ha empezado y se tiene que detener por la lluvia o por otro motivo ajeno al grupo, o si no se puede hacer por una causa imputable a los contratantes. Si no se hace o se detiene por una causa imputable al grupo, no se cobrará la parte que no se haya hecho y se devolverá lo que ya se haya pagado por esa parte.']],
 ['CANCELACIÓN Y CAMBIO DE FECHA',['Si los contratantes cancelan la actuación, deberán avisar al grupo lo antes posible y pagar los gastos justificados que ya haya hecho para la actuación y no pueda recuperar. Si quieren cambiar la fecha, el grupo intentará encontrar otra según su disponibilidad.','Si es el grupo quien cancela, no cobrará nada y devolverá cualquier importe que ya se haya pagado.']],
 ['ACEPTACIÓN DE LAS CONDICIONES',['La aceptación del presupuesto implica la conformidad con estas condiciones, que no limitan los derechos que la ley reconoce a los contratantes como consumidores.']]]}};

let assets=null;
async function b64(url){const b=await (await fetch(url)).arrayBuffer();let s='';const u=new Uint8Array(b);for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)}
async function load(){
 if(assets)return assets;
 if(!window.jspdf)await new Promise((ok,ko)=>{const s=document.createElement('script');s.src=window.JSPDF_SRC||'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';s.onload=ok;s.onerror=ko;document.head.append(s)});
 const f={};for(const w of['Light','Regular','Medium','Bold'])f[w]=await b64('Quicksand-'+w+'.ttf');
 return assets={f,logo:'data:image/png;base64,'+await b64('logo-gris.png'),peu:'data:image/jpeg;base64,'+await b64('peu.jpg')};
}
function just(doc,l,x,y,w,full){const ws=l.trim().split(/\s+/);if(!full||ws.length<2){doc.text(l,x,y);return}const tw=ws.reduce((a,v)=>a+doc.getTextWidth(v),0),g=(w-tw)/(ws.length-1);let cx=x;for(const v of ws){doc.text(v,cx,y);cx+=doc.getTextWidth(v)+g}}
const eu=v=>(v<0?'- ':'')+Math.abs(v).toFixed(2).replace('.',',')+' €';
const INK=[74,63,61];

window.generarPDF=async function(d){
 const a=await load(),t0=T[d.lang]||T.es,b=d.boda&&(B[d.lang]||B.es),t=b?{...t0,...b}:t0;
 const doc=new window.jspdf.jsPDF({unit:'mm',format:'a4'});
 for(const w in a.f){doc.addFileToVFS('Q-'+w+'.ttf',a.f[w]);doc.addFont('Q-'+w+'.ttf','Q',w)}
 const W=210,L=23,R=186.4;
 const foot=()=>{doc.setFillColor(0,0,0);doc.rect(0,279.4,W,17.6,'F');doc.addImage(a.peu,'JPEG',0,279.5,W,17.5)};
 // Pàgina 1
 doc.addImage(a.logo,'PNG',113,7,84,51);
 doc.setTextColor(...INK);doc.setFont('Q','Bold');doc.setFontSize(36);doc.text(t.tit,L,111);
 doc.setFont('Q','Medium');doc.setFontSize(12.5);
 let y=119.5;let df='';if(d.data){const[yy,mm,dd]=d.data.split('-').map(Number);const m=t.mes[mm-1];df=dd+(d.lang=='ca'&&/^[aeiouà]/.test(m)?' d\'':' de ')+m+' de '+yy}
 for(const s of[d.client&&t.cli+d.client,d.lloc&&t.ubi+d.lloc,df&&t.fec+df])if(s){doc.text(s,L,y,{charSpace:.35});y+=5.8}
 const top=Math.max(y-1.5,134.5);
 doc.setDrawColor(0,0,0);doc.setLineWidth(.25);doc.line(L,top,R,top);
 doc.setFont('Q','Bold');doc.setFontSize(9);doc.text(t.desc,L,top+8,{charSpace:.4});doc.text(t.tot,177,top+8,{align:'center',charSpace:.4});
 doc.setLineWidth(1.1);doc.line(L,top+14.5,R,top+14.5);
 y=top+23;
 const rows=[[t.act(d.durTxt,d.material),d.act],d.promo?[(d.promo[0]||t.promo).toUpperCase()+' (-'+String(d.promo[1]).replace('.',',')+'%)',d.promo[2]]:[0,0],[t.tec,d.tec],[t.trans,d.trans],[t.allo,d.allot],...d.gastos.map(g=>[g[0].toUpperCase(),g[1]]),[t.gest,d.gest]].filter(r=>r[1]);
 for(const[txt,v]of rows){doc.setFont('Q','Medium');doc.setFontSize(14.5);const ls=doc.splitTextToSize(txt,112);doc.text(ls,L,y,{charSpace:.45});doc.setFont('Q','Light');doc.text(eu(v),R,y,{align:'right'});y+=9.8*ls.length}
 y+=4;doc.setLineWidth(1.1);doc.line(L,y,R,y);y+=10;
 doc.setFontSize(14);
 if(d.fac){doc.setFont('Q','Medium');doc.text(t.base,98.9,y,{charSpace:.5});doc.setFont('Q','Light');doc.text(eu(d.base),R,y,{align:'right'});y+=8;doc.setFont('Q','Medium');doc.text(t.iva,98.9,y,{charSpace:.5});doc.setFont('Q','Light');doc.text(eu(d.iva),R,y,{align:'right'});y+=9}
 doc.setFont('Q','Bold');doc.text(t.tot,98.9,y,{charSpace:.6});doc.text(eu(d.total),R,y,{align:'right'});
 doc.setLineWidth(.25);doc.line(95.7,y+8,188.9,y+8);
 y+=20;doc.setFont('Q','Regular');doc.setFontSize(9.5);
 for(const n of[d.notaTec?t.notaTec:'',d.notaAllo?t.notaAllo(d.pers):''])if(n){doc.text(n,L,y);y+=5.5}
 foot();
 // Pàgina 2
 doc.addPage();doc.addImage(a.logo,'PNG',W/2-20,8,40,24.3);
 doc.setTextColor(...INK);doc.setFont('Q','Bold');doc.setFontSize(22);doc.text(t.t2[0],W/2,45,{align:'center'});doc.text(t.t2[1],W/2,54.5,{align:'center'});
 y=63;const X=7,MW=196;
 for(const[h,ps]of t.cl){doc.setFont('Q','Bold');doc.setFontSize(8);doc.circle(X+2.2,y-1,.55,'F');doc.text(h,X+5,y,{charSpace:.3});y+=6;
  doc.setFont('Q','Regular');doc.setFontSize(8);
  for(const p of ps){const ls=doc.splitTextToSize(p.toUpperCase(),MW);ls.forEach((l,i)=>{just(doc,l,X,y,MW,i<ls.length-1);y+=6.1})}
  y+=0.6}
 foot();
 return doc.output('blob');
};
})();
