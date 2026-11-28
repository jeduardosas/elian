import {arrayFotos} from './src/functions/arrayFotos.js';
const datosComunes = {
  frase:'',
  imagenes:arrayFotos(13),
  fechaDia:'26',
  fechaMes:'Diciembre',
  fechaYear:'2026',
  religiosa:{
    hora:'12',
    minutos:'00',
    lugar:'Iglesia del Sagrado Corazón',
    direccion:'Francisco I. Madero, 72',
    direccionCol:'Centro',
    direccionCd:'Iguala de la independencia, Gro.',
    ubicacion:'https://maps.app.goo.gl/56C9xWLaQsXKsFfu9',

  },
  recepcion:{
    hora:'14',
    minutos:'00',
    lugar:'Salón & Eventos ElyOs',
    direccion:'Ninguno, 49',
    direccionCol:'Heroes del Sur',
    direccionCd:'Iguala de la independencia, Gro.',
    ubicacion:'https://maps.app.goo.gl/eVpiHXWEZDaMs2jp7'
  },
  detalles: [
    {
      titulo: 'Código de Vestimenta',
      contenido: [
        { tipo: 'texto', texto: 'Colores Neutros (opcional)' },
        
        
      ]
    },
    
  ],
  timeLine:{
    settings:{
      bgColor:'#fff',
      color:'#000',
      lineColor:'#000',
    },
    protocol:[
      {
        id:1,
        time:' 12:00 Hrs.', 
        name:'Ceremonia Religiosa',
        icon:'iglesia',
      },

      {
        id:2,
        time:'14:00 Hrs.',
        name:'Recepción',
        icon:'recepcion',
      },
      {
        id:3,
        time:'15:00 Hrs.',
        name:'Comida',
        icon:'brindis',
      },
      {
        id:4,
        time:'16:00 Hrs.',
        name:'Bolo',
        icon:'cruz'
      },
      {
        id:5,
        time:'17:00 Hrs.',
        name:'Show de Payaso',
        icon:'payaso'
      },
      
      {
        id:6,
        time:'18:00 Hrs.',
        name:"Piñata y Pastel",
        icon:'musica',
      },
      {
        id:7,
        time:'18:00 Hrs.',
        name:'Bolo',
        icon:'cruz',
      },{
        id:2,
        time:'19:00 Hrs.',
        name:'Pastel',
        icon:'pastel',
      },
    ]
  },
  hoteles:[ //PENDIENTE
    {
      nombre:'Hotel Grand Plaza',
      direccion:'Miguel Hidalgo,7',
      direccion_colonia:'Centro, Iguala de la Independencia',
      telefono:'7333326990',
      tiempo:'8-12 min. al evento',
      precio:'Desde $1,507 MXN por noche',
      rating:'4.4',
      ubicacion:'https://maps.app.goo.gl/F7diNYwonneRNgz8A'
    },
    {
      nombre:'Hotel Maria Isabel',
      direccion:'Constitución, 3',
      direccion_colonia:'Centro, Iguala de la Independencia',
      telefono:'7333333233',
      tiempo:'7-10 min. al evento',
      precio:'Desde $1,391 MXN por noche',
      rating:'4.1',
      ubicacion:'https://maps.app.goo.gl/6MTB65ZT6jRmLcAx7'
    },
    {
      nombre:'Hotel Real 1900',
      direccion:'Miguel Hidalgo, 6',
      direccion_colonia:'Centro, Iguala de la Independencia',
      telefono:'7331101106',
      tiempo:'9-13 min. al evento',
      precio:'Desde $1,715 MXN por noche',
      rating:'4.6',
      ubicacion:'https://maps.app.goo.gl/ZwmuWzaLaxGmzd2B9'
    },

  ]

}

const tipoevento={
  
  boda:{
    type:'boda',
    nombreNovia:'katia',
    nombreNovio:'pepe',
    padresNovia:{
      papa:'Marin Sanmartin',
      mama:'Clara Ascencio'
    },
    padresNovio:{
      papa:'José Sánchez',
      mama:'Yolanda Soto',
    },
    padrinos:{
      padrino:'Carmelo Rebolledo',
      madrina:'Yazmin Ascencio',
    },
    confirmacion: [
      {
        id: 'novio',
        label: 'Confirmar con el Novio',
        telefono: '7331585936',
        icono:'novio'
      },
      {
        id: 'novia',
        label: 'Confirmar con la Novia',
        telefono: '7331533106',
        icono:'novia'
      }
    ]
  },
  
  bautizo:{
    type:'bautizo',
    nombre:'Elián',
    padres:{
      papa:'Daniel Cantú Santiago',
      mama:'Nayeli Salgado Gozález'
    },
    padrinos:{
      
      madrina:'Paloma Castillo González',
     
    },
    confirmacion: [
      {
        id: 'general',
        label: 'Confirmar asistencia',
        telefono: '7333361346',
        icono:''
      }
    ]
  },
  
  xv:{
    type:'xv',
    nombre:'Aleida',
    padres:{
      papa:'Omar Antonio Zamilpa Bello',
      mama:'Aleides Fernández Morales'
    },
    padrinos:{
      padrino:'Héctor García Moreno',
      madrina:'Ana Margarita García Moreno'
    },
    confirmacion: [
      {
        id: 'general',
        label: 'Confirmar',
        telefono: '3312345678',
        icono:''
      },
    ]
  }
}

const getData = (type)=>{
  return {...datosComunes, ...tipoevento[type]}
}

export default getData

