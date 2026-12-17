const drinks = [
 ["Manzanilla",3],["Té",3],["Anís",3],["Café",3.5],["Milo con leche",4],["Café con leche",5]
];
const sandwiches = [
 ["Pollo",3.5],["Huevo revuelto",2],["Dulce Q’eso",3.5,"Plátano y queso"],["Queso",2.5],["Chicharrón de chancho",5],["Mermelada / mantequilla",2],["Palta",2.5],["Lomo saltado",6],["Tortilla de espinaca o hot dog",3]
];
const juices = [
 ["Piña",5,9],["Papaya",4,7],["Melón",5,9],["Fresa",6,10],["Manzana",4,7],["Plátano",4,7],["Naranja (vaso)",3],["Surtido",7,12],["Especial",10,18]
];
const juiceList=(dinner=false)=>juices.flatMap(([n,a,b])=>b===undefined?[[n,a]]:dinner?[[n+" ½ litro",a]]:[[n+" ½ litro",a],[n+" 1 litro",b]]);
const portions=(name,prices,sizes=["personal","mediano","grande"],description="")=>prices.map((p,i)=>[name+" ("+sizes[i]+")",p,i===0?description:""]);
const menu = {
 desayunos:{name:"Desayunos",tag:"Para empezar el día",link:"desayunos.html",groups:{
 "Platos":[["Combo El Rinconcito",15,"Chicharrón, patacones y café"],["Pescado frito",12,"Yuca, sarza criolla e infusión"],["Chicharrón de chancho",12,"Yuca, sarza criolla e infusión"],["Sudado de pescado",15,"Yuca e infusión"],["Tortilla de raya",12,"Yuca, sarza criolla e infusión"],["Pollo frito",10,"Yuca o papa frita, ensalada e infusión"],["Tortilla de verduras",10,"Yuca, sarza criolla e infusión"]],
 "Sándwiches":sandwiches,
 "Jugos":[...juiceList(),["Agregar leche al jugo",2,"Adicional"]],
 "Bebidas calientes":drinks
 }},
 ceviches:{name:"Ceviches y marinos",tag:"El sabor del mar",link:"ceviches.html",groups:{
 "Ceviches":[...portions("Ceviche de palabritas",[20,35,45]),...portions("Ceviche de caballa",[20,30,40]),...portions("Ceviche El Rinconcito",[15,25,35]),...portions("Ceviche de tollo",[20,30,50]),...portions("Ceviche infernal",[25,35,55]),...portions("Ceviche mixto",[25,35,60])],
 "Dúos marinos":[["Dúo El Rinconcito",20,"Chicharrón de calamar y ceviche de toyo y pota"],["Dúo rayero",20,"Ceviche de tollo o palabritas y tortilla de raya"],["Dúo costa y marea",25,"Arroz con mariscos y ceviche de tollo"]],
 "Tríos marinos":[...portions("Trilogía marina",[35,50,70],undefined,"Chicharrón de pescado, ceviche de tollo y arroz con mariscos"),...portions("Trío El Rinconcito",[30,45,65],undefined,"Chicharrón de calamar, ceviche de pota y arroz con mariscos o chaufa")],
 "Otros platos marinos":[...portions("Chicharrón de pescado",[20,35,50]),...portions("Chicharrón mixto",[25,40,55]),...portions("Chicharrón de calamar",[15,20,30]),...portions("Arroz con mariscos",[20,30],["personal","grande"]),...portions("Arroz chaufa de mariscos",[18,28],["personal","grande"]),...portions("Parihuela",[35,55,70]),...portions("Sudado",[15,25,45])]
 }},
 carta:{name:"A la carta",tag:"Criollos y parrillas",link:"a-la-carta.html",groups:{
 "Criollos":[["Estofado de gallina",15,"Consultar disponibilidad"],["Lomo saltado",20,"Arroz y papa frita"],["Lomo saltado montado",22,"Arroz, papa frita y huevo frito"],["Bistec",20,"Arroz, papa frita y ensalada"],["Bistec apanado",22,"Arroz, papa frita y ensalada"],["Bistec a lo pobre",25,"Arroz, papa frita, plátano frito y huevo frito"],["Estofado de pato",20,"Consultar disponibilidad"],["Chicharrón de chancho",18,"Arroz, yuca, mote y sarza criolla"],["Cabrito a la norteña",23,"Consultar disponibilidad"],["Milanesa de pollo",18,"Arroz, papa frita y ensalada"],["Chicharrón de pollo",18,"Arroz, papa frita y ensalada"],["Cuy frito (porción menor)",30,"Papa arrebosada y sarza criolla"],["Cuy frito (porción mayor)",50,"Papa arrebosada y sarza criolla"],["Arroz con pato",20,"Consultar disponibilidad"]],
 "Parrillas":[["Churrasco a la parrilla",18,"Papas y ensalada"],["Chuleta a la parrilla",18,"Papas y ensalada"],["Pollo a la parrilla",15,"Papas y ensalada"],["Parrilla amistad",25,"2 alitas, chorizo y 2 anticuchos de mollejas"],["Anticuchos",15,"Papa frita o sancochada y ensalada"],["Parrilla brava",45,"Pollo o chuleta, ubre, mollejitas, chorizo y anticucho"],["Ubre a la parrilla",15,"Papa frita o sancochada y ensalada"]],
 "Alitas":[["3 alitas",15],["6 alitas",20,"2 salsas a escoger"],["12 alitas",35,"3 salsas a escoger"]],
 "Adicionales":[["Huevo frito",2],["Porción de arroz",5],["Papas aderezadas",5],["Papas fritas",5],["Ensalada fresca",3],["Yuca frita",4],["Sarza criolla",3],["Tortitas de choclo",5],["Mote",5],["Plátano frito",3]]
 }},
 cenas:{name:"Cenas",tag:"Para cerrar el día",link:"cenas.html",groups:{
 "Antojitos":[["Salchipapa",10,"Papa frita, hot dog y ensalada"],["Salchipollo",11,"Papa frita, hot dog, pollo frito y ensalada"],["Pollo broaster",12,"Arroz, papa frita y ensalada"],["Milanesa",14,"Arroz, papa frita y ensalada"],["Chicharrón de chancho",12,"Arroz, yuca frita y sarza criolla"],["Mostrito",15,"Arroz chaufa, papa frita, pollo broaster y ensalada"],["Lomo saltado",16,"Arroz y papa frita"],["Bistec",16,"Arroz, papa frita y ensalada"]],
 "Alitas":[["3 alitas",12,"Papa frita y 1 salsa"],["6 alitas",18,"Papa frita y 2 salsas"],["12 alitas",32,"Papa frita y 4 salsas"]],
 "Sopas":[["Caldo de gallina",10],["Dieta de pollo",10]],
 "Parrillas":[["Pollo a la parrilla",15,"Arroz, papa frita o sancochada y ensalada"],["Anticuchos de mollejas",15,"Arroz, papa frita o sancochada y ensalada"],["Anticuchos de corazón",18,"Arroz, papa frita o sancochada y ensalada"],["Chuleta a la parrilla",18,"Arroz, papa frita o sancochada y ensalada"],["Churrasco a la parrilla",18,"Arroz, papa frita o sancochada y ensalada"],["Parrilla amistad",30,"2 alitas a la parrilla, 2 anticuchos de mollejas y papa frita"],["Parrilla brava",55,"Pollo, ubre, mollejitas, chorizo, anticucho de corazón y papa frita"]],
 "Jugos":juiceList(true),
 "Bebidas calientes":drinks,
 "Sándwiches":sandwiches.map(([n,p])=>[n,p])
 }}
};
