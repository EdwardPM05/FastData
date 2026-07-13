(function() {
  var COUNTRIES = {
    argentina: {
      name: 'Argentina', phonePrefix: '+54', mobilePrefix: '+54 9',
      phoneCode: '11', mobileCode: '9 11',
      names: ['Juan','María','Carlos','Ana','Pedro','Laura','Miguel','Sofía','Diego','Valentina','Andrés','Camila','José','Isabella','Luis','Lucía','Fernando','Elena','Roberto','Gabriela','Martín','Paula','Alejandro','Daniela','Ricardo','Constanza','Pablo','Micaela','Sergio','Julieta'],
      apellidos: ['García','López','Martínez','González','Rodríguez','Fernández','Pérez','Sánchez','Ramírez','Torres','Flores','Rivera','Gómez','Díaz','Cruz','Morales','Reyes','Ortiz','Gutiérrez','Romero','Vargas','Castillo','Jiménez','Ruiz','Herrera','Medina','Aguilar','Vega','Castro','Rossi'],
      calles: ['Av. Libertador','Av. Corrientes','Av. Rivadavia','Av. San Martín','Calle Belgrano','Calle Córdoba','Calle Florida','Calle Mayo','Av. Santa Fe','Av. Callao','Calle Defensa','Av. de Mayo','Calle Tacuarí','Av. Entre Ríos','Calle Sarmiento'],
      ciudades: ['Buenos Aires','Córdoba','Rosario','Mendoza','Tucumán','La Plata','Mar del Plata','Salta','Santa Fe','Resistencia','Neuquén','San Juan','Santiago del Estero','Corrientes','Posadas'],
      provincias: ['Buenos Aires','Córdoba','Santa Fe','Mendoza','Tucumán','Salta','Entre Ríos','Chaco','Corrientes','Misiones','Neuquén','San Juan','Santiago del Estero','Formosa','Chubut'],
      empresas: ['TechCorp S.A.','InnovateLab S.R.L.','Digital Solutions S.A.','DataSystem Inc.','CloudNet','SmartTech S.R.L.','NetPro','InfoSys','WebForce','CyberGroup','GlobalTech','AlphaSoft','BetaDigital','Gamma Systems','Omega Corp'],
      bancos: ['Banco Nación','Banco Santander','Banco Galicia','Banco BBVA','Banco Macro','Banco ICBC','Banco Credicoop','Banco Patagonia','Banco HSBC','Banco Ciudad'],
      obrasSociales: ['OSDE','Swiss Medical','Galeno','FEMISBA','Puerto Medical','Medicus','Sancor Salud','IOMA','PAMI','OSECAC'],
      seguros: ['La Caja','Zurich','Allianz','Sancor','Mercantil','Federación Patronal','Rio Uruguay','SURA'],
      universidades: ['Universidad de Buenos Aires','Universidad de Córdoba','Universidad Nacional de Rosario','Universidad de Mendoza','Universidad Tecnológica Nacional','Universidad de La Plata','Universidad Católica Argentina','Universidad de San Andrés','Universidad Torcuato Di Tella','Universidad de Palermo'],
      dni: function() { return String(10000000 + Math.floor(Math.random()*40000000)); },
      cuit: function() {
        var p = rnd(['20','23','24','27']), n = '';
        for(var i=0;i<8;i++) n += Math.floor(Math.random()*10);
        var s=0, m=[5,4,3,2,7,6,5,4,3,2], f=p+n;
        for(var i=0;i<10;i++) s += parseInt(f[i])*m[i];
        var r=s%11, dv=r===0?'0':r===1?'9':String(11-r);
        return p+'-'+n+'-'+dv;
      },
      phone: function() { return '+54 11 '+rndN(4000,4999)+' '+rndN(1000,9999); },
      mobile: function() { return '+54 9 11 '+rndN(4000,4999)+' '+rndN(1000,9999); },
     Whatsapp: function() { return '+54 9 11 '+rndN(4000,4999)+' '+rndN(1000,9999); },
      fax: function() { return '+54 11 '+rndN(3000,3999)+' '+rndN(1000,9999); },
      pasaporte: function() { return 'AR'+rndN(10000000,99999999); },
      patente: function() { var l=''; for(var i=0;i<3;i++) l+='ABCDEFGHIJKLMNOPQRSTUVWXYZ'[rndN(0,25)]; return l+' '+rndN(1000,9999); },
      cp: function() { return String(rndN(1000,9999)); },
      lat: function() { return rndD(-55,-20); },
      lng: function() { return rndD(-70,-40); },
      nacionalidad: 'Argentina',
      moneda: 'ARS', salaryRange: [150000,800000], incomeRange: [200000,1000000],
      neighborhood: ['Palermo','Recoleta','Belgrano','San Telmo','Villa Crespo','Caballito','Flores','Villa Urquiza','Núñez','Puerto Madero'],
      localidad: ['Centro','Norte','Sur','Este','Oeste'],
      preguntas: ['¿Cuál fue tu primera mascota?','¿Nombre de tu escuela primaria?','¿Ciudad donde naciste?','¿Nombre de tu mejor amigo de infancia?','¿Color favorito de tu madre?']
    },
    chile: {
      name: 'Chile', phonePrefix: '+56',
      names: ['Juan','María','Carlos','Ana','Pedro','Laura','Miguel','Sofía','Diego','Valentina','Andrés','Camila','José','Isabella','Luis','Lucía','Fernando','Elena','Roberto','Gabriela','Martín','Paula','Alejandro','Daniela','Ricardo','Constanza','Pablo','Micaela','Sergio','Julieta','Francisca','Catalina','Benjamín','Mateo','Tomás','Agustina','Isidora','Emilia','Vicente','Joaquín'],
      apellidos: ['García','López','Martínez','González','Rodríguez','Fernández','Pérez','Sánchez','Ramírez','Torres','Flores','Rivera','Gómez','Díaz','Cruz','Morales','Reyes','Ortiz','Gutiérrez','Romero','Vargas','Castillo','Jiménez','Ruiz','Herrera','Medina','Aguilar','Vega','Castro','Muñoz','Rojos','Soto','Sepúlveda','Fuentes','Cortés'],
      calles: ['Av. Libertador','Av. Providencia','Av. Las Condes','Av. Apoquindo','Calle Ahumada','Calle Moneda','Calle Huérfanos','Av. Bellavista','Calle Paseo Ahumada','Av. Pedro de Valdivia','Av. Matta','Calle San Diego','Av. Portales','Calle Yungay','Av. República'],
      ciudades: ['Santiago','Valparaíso','Concepción','Viña del Mar','Antofagasta','Temuco','Rancagua','Talca','Chillán','Iquique','Puerto Montt','Coquimbo','Arica','Punta Arenas','Osorno'],
      provincias: ['Región Metropolitana','Región de Valparaíso','Región de Biobío','Región de la Araucanía','Región de O\'Higgins','Región del Maule','Región de Los Lagos','Región de Antofagasta','Región de Tarapacá','Región de Arica y Parinacota','Región de Coquimbo','Región de Aysén','Región de Magallanes','Región de Los Ríos','Región de Ñuble'],
      empresas: ['TechCorp SpA','InnovateLab Ltda.','Digital Solutions SpA','DataSystem SpA','CloudNet SpA','SmartTech SpA','NetPro SpA','InfoSys Ltda.','WebForce SpA','CyberGroup','GlobalTech','AlphaSoft','BetaDigital','Gamma Systems','Omega Corp'],
      bancos: ['Banco Estado','Banco Santander','Banco BCI','Banco Scotiabank','Banco Itaú','Banco Falabella','Banco Ripley','Banco Security','Banco Corpbanca','Banco Paris'],
      obrasSociales: ['Fonasa','Isapre Banmédica','Isapre Consalud','Isapre CruzBlanca','Isapre Vida Tres','Isapre MasVida','Isapre Colmena','Isapre Releban'],
      seguros: ['Seguros SURA','BCH Seguros','AXA Seguros','Zurich Chile','Mapfre','Riesco','Confuturo','Planvital'],
      universidades: ['Universidad de Chile','Pontificia Universidad Católica de Chile','Universidad de Concepción','Universidad Técnica Federico Santa María','Universidad de Valparaíso','Universidad de Santiago','Universidad Diego Portales','Universidad Adolfo Ibáñez','Universidad Alberto Hurtado','Universidad Austral de Chile'],
      dni: function() { return String(10000000 + Math.floor(Math.random()*9000000)); },
      cuit: function() {
        var n = '';
        for(var i=0;i<8;i++) n += Math.floor(Math.random()*10);
        var s=0, m=[2,3,4,5,6,7];
        for(var i=0;i<6;i++) s += parseInt(n[i])*m[i];
        var dv = s % 11;
        var dvs = ['1','0','9','8','7','6','5','4','3','2','1'];
        return n+'-'+dvs[dv];
      },
      rut: function() {
        var n = '';
        for(var i=0;i<8;i++) n += Math.floor(Math.random()*10);
        var s=0, m=[2,3,4,5,6,7];
        for(var i=0;i<6;i++) s += parseInt(n[i])*m[i];
        var dv = s % 11;
        var dvs = ['1','0','9','8','7','6','5','4','3','2','1'];
        return n+'-'+dvs[dv];
      },
      phone: function() { return '+56 2 '+rndN(20000000,29999999); },
      mobile: function() { return '+56 9 '+rndN(40000000,99999999); },
      fax: function() { return '+56 2 '+rndN(20000000,29999999); },
      pasaporte: function() { return 'CHL'+rndN(10000000,99999999); },
      patente: function() { var l=''; for(var i=0;i<4;i++) l+='ABCDEFGHIJKLMNOPQRSTUVWXYZ'[rndN(0,25)]; return l+'-'+rndN(10,99); },
      cp: function() { return String(rndN(1000000,9999999)); },
      lat: function() { return rndD(-56,-17); },
      lng: function() { return rndD(-76,-66); },
      nacionalidad: 'Chilena',
      moneda: 'CLP', salaryRange: [400000,2000000], incomeRange: [500000,3000000],
      neighborhood: ['Providencia','Las Condes','Vitacura','Ñuñoa','Santiago Centro','Bellavista','Lastarria','Italia','Brasil','Conchalí','La Florida','Maipú','Peñalolé','Estación Central','San Bernardo'],
      localidad: ['Centro','Norte','Sur','Este','Oeste','Poniente','Oriente'],
      preguntas: ['¿Cuál fue tu primera mascota?','¿Nombre de tu escuela primaria?','¿Ciudad donde naciste?','¿Nombre de tu mejor amigo de infancia?','¿Nombre de tu profesor favorito?']
    },
    mexico: {
      name: 'México', phonePrefix: '+52',
      names: ['Juan','María','Carlos','Ana','Pedro','Laura','Miguel','Sofía','Diego','Valentina','Andrés','Camila','José','Isabella','Luis','Lucía','Fernando','Elena','Roberto','Gabriela','Martín','Paula','Alejandro','Daniela','Ricardo','Constanza','Pablo','Micaela','Sergio','Julieta','Fernanda','Diana','Sergio','Emilio','Héctor','Dulce','Leticia','Omar','Irma','Rosa'],
      apellidos: ['García','López','Martínez','González','Rodríguez','Fernández','Pérez','Sánchez','Ramírez','Torres','Flores','Rivera','Gómez','Díaz','Cruz','Morales','Reyes','Ortiz','Gutiérrez','Romero','Vargas','Castillo','Jiménez','Ruiz','Herrera','Medina','Aguilar','Vega','Castro','Hernández','Espinosa','Mendoza','Vázquez','Serrano','Ibarra'],
      calles: ['Av. Insurgentes','Av. Reforma','Av. Juárez','Calle Madero','Calle Gobernador','Av. Universidad','Av. Xochimilco','Calle Tacuba','Av. Chapultepec','Calle Donceles','Av. Paseo de la Reforma','Calle Mesones','Av. Álvaro Obregón','Calle Lucerna','Av. Bucareli'],
      ciudades: ['Ciudad de México','Guadalajara','Monterrey','Puebla','Tijuana','León','Ciudad Juárez','Zapopan','Mérida','San Luis Potosí','Aguascalientes','Querétaro','Cancún','Veracruz','Toluca'],
      provincias: ['CDMX','Jalisco','Nuevo León','Puebla','Baja California','Guanajuato','Chihuahua','Estado de México','Yucatán','San Luis Potosí','Aguascalientes','Querétaro','Quintana Roo','Veracruz','Morelos'],
      empresas: ['TechCorp S.A. de C.V.','InnovateLab S.A. de C.V.','Digital Solutions','DataSystem Inc.','CloudNet','SmartTech','NetPro','InfoSys','WebForce','CyberGroup','GlobalTech','AlphaSoft','BetaDigital','Gamma Systems','Omega Corp'],
      bancos: ['BBVA México','Banorte','Citibanamex','Santander México','HSBC México','Banregio','Inbursa','Scotiabank','Banco Azteca','Banco del Bienestar'],
      obrasSociales: ['IMSS','ISSSTE','Seguro Popular','IMSS-Bienestar','Privada','GNP','Seguros Monterrey','AXA Seguros','Atlas','Plan Seguro'],
      seguros: ['GNP Seguros','Seguros Monterrey','AXA Seguros','Atlas Seguros','Seguros Inbursa','HDI Seguros','Zurich México','Chubb','Mapfre','La Polar Seguros'],
      universidades: ['Universidad Nacional Autónoma de México','Instituto Tecnológico y de Estudios Superiores de Monterrey','Universidad de Guadalajara','Universidad Autónoma de Nuevo León','Instituto Politécnico Nacional','Universidad Iberoamericana','Tecnológico de Monterrey','Universidad La Salle','Universidad Anáhuac','Universidad Autónoma de Puebla'],
      dni: function() { return String(rndN(100000000,999999999)); },
      rfc: function() {
        var C='BCDFGHJKLMNPQRSTVWXYZ', V='AEIOU';
        var r=rnd(C)+rnd(V)+rnd(C)+rnd(V);
        var y=rndN(60,99), m=String(rndN(1,12)).padStart(2,'0'), d=String(rndN(1,28)).padStart(2,'0');
        var h=''+String.fromCharCode(65+rndN(0,9))+String.fromCharCode(65+rndN(0,9));
        return r+y+m+d+h;
      },
      ine: function() { return String(rndN(1000000000000,9999999999999)); },
      phone: function() { return '+52 55 '+rndN(1000,9999)+' '+rndN(1000,9999); },
      mobile: function() { return '+52 '+rnd(['55','33','81','22','44'])+' '+rndN(1000,9999)+' '+rndN(1000,9999); },
      fax: function() { return '+52 55 '+rndN(1000,9999)+' '+rndN(1000,9999); },
      pasaporte: function() { return 'MEX'+rndN(10000000,99999999); },
      patente: function() { var l=''; for(var i=0;i<3;i++) l+='ABCDEFGHIJKLMNOPQRSTUVWXYZ'[rndN(0,25)]; return l+'-'+rndN(10,99)+'-'+rndN(10,99); },
      cp: function() { return String(rndN(10000,99999)); },
      lat: function() { return rndD(14,33); },
      lng: function() { return rndD(-118,-86); },
      nacionalidad: 'Mexicana',
      moneda: 'MXN', salaryRange: [15000,80000], incomeRange: [20000,120000],
      neighborhood: ['Polanco','Roma','Condesa','Coyoacán','San Ángel','Del Valle','Juárez','Centro','Tránsito','Hipódromo','Narvarte','Escandón','Santa Fe','Lomas','Satélite'],
      localidad: ['Centro','Norte','Sur','Este','Oeste'],
      preguntas: ['¿Cuál fue tu primera mascota?','¿Nombre de tu escuela primaria?','¿Ciudad donde naciste?','¿Nombre de tu mejor amigo de infancia?','¿Color favorito de tu madre?']
    },
    peru: {
      name: 'Perú', phonePrefix: '+51',
      names: ['Juan','María','Carlos','Ana','Pedro','Laura','Miguel','Sofía','Diego','Valentina','Andrés','Camila','José','Isabella','Luis','Lucía','Fernando','Elena','Roberto','Gabriela','Martín','Paula','Alejandro','Daniela','Ricardo','Constanza','Pablo','Micaela','Sergio','Julieta','Cristian','Giancarlo','Lucho','Brigitte','Tatiana','Gerson','Alonso','Rafael','Claudia','Marcelo'],
      apellidos: ['García','López','Martínez','González','Rodríguez','Fernández','Pérez','Sánchez','Ramírez','Torres','Flores','Rivera','Gómez','Díaz','Cruz','Morales','Reyes','Ortiz','Gutiérrez','Romero','Vargas','Castillo','Jiménez','Ruiz','Herrera','Medina','Aguilar','Vega','Castro','Huamán','Quispe','Condori','Mamani','Huanca','Ticona','CCahuana','Sosa','López','Mendoza','Paredes'],
      calles: ['Av. Javier Prado','Av. Arequipa','Av. Javier Prado Este','Calle Los Pinos','Av. La Marina','Av. Salaverry','Calle Belaunde','Av. Petit Thouars','Calle De La Unión','Av. Emancipación','Av. Abancay','Calle Quilca','Av. Argentina','Calle Bolívar','Av. Venezuela'],
      ciudades: ['Lima','Arequipa','Trujillo','Chiclayo','Piura','Cusco','Huancayo','Iquitos','Chimbote','Puno','Tacna','Huaraz','Tarapoto','Ica','Cajamarca'],
      provincias: ['Lima','Arequipa','La Libertad','Lambayeque','Piura','Cusco','Junín','Loreto','Ancash','Puno','Tacna','Áncash','San Martín','Ica','Cajamarca'],
      empresas: ['TechCorp S.A.C.','InnovateLab S.A.C.','Digital Solutions S.A.C.','DataSystem','CloudNet','SmartTech','NetPro','InfoSys','WebForce','CyberGroup','GlobalTech','AlphaSoft','BetaDigital','Gamma Systems','Omega Corp'],
      bancos: ['BCP','Interbank','BBVA Perú','Scotiabank Perú','Banbif','MiBanco','Pichincha','Caja Municipal','ACME Bank','Alfin Bank'],
      obrasSociales: ['EsSalud','Rimac Seguros','La Positiva','Pacífico Seguros','Rímac Seguros','Sanitas','Mapfre Perú','BCP Seguros','Alicorp','Multired'],
      seguros: ['Rimac Seguros','La Positiva','Pacífico Seguros','Sanitas Perú','Mapfre Perú','HDI Seguros','Protecta','Inselbrock','Chubb Perú','AIG Perú'],
      universidades: ['Universidad Nacional de San Marcos','Universidad del Pacífico','Pontificia Universidad Católica del Perú','Universidad de Ingeniería y Tecnología','Universidad de Lima','Universidad Peruana de Ciencias Aplicadas','Universidad Ricardo Palma','Universidad San Martín de Porres','Universidad Nacional de Ingeniería','Universidad César Vallejo'],
      dni: function() { return String(10000000 + Math.floor(Math.random()*9000000)); },
      phone: function() { return '+51 1 '+rndN(200,999)+' '+rndN(1000,9999); },
      mobile: function() { return '+51 9'+rndN(1,9)+' '+rndN(100,999)+' '+rndN(1000,9999); },
      fax: function() { return '+51 1 '+rndN(200,999)+' '+rndN(1000,9999); },
      pasaporte: function() { return 'PE'+rndN(10000000,99999999); },
      patente: function() { var l=''; for(var i=0;i<3;i++) l+='ABCDEFGHIJKLMNOPQRSTUVWXYZ'[rndN(0,25)]; return l+'-'+rndN(100,999); },
      cp: function() { return String(rndN(10000,99999)); },
      lat: function() { return rndD(-18,0); },
      lng: function() { return rndD(-81,-68); },
      nacionalidad: 'Peruana',
      moneda: 'PEN', salaryRange: [1500,8000], incomeRange: [2000,12000],
      neighborhood: ['Miraflores','San Isidro','Barranco','Surco','La Molina','San Borja','Jesús María','Lince','Magdalena','Pueblo Libre','Breña','Rímac','Cercado','Ate','Chorrillos'],
      localidad: ['Centro','Norte','Sur','Este','Oeste'],
      preguntas: ['¿Cuál fue tu primera mascota?','¿Nombre de tu escuela primaria?','¿Ciudad donde naciste?','¿Nombre de tu mejor amigo de infancia?','¿Comida favorita?']
    },
    colombia: {
      name: 'Colombia', phonePrefix: '+57',
      names: ['Juan','María','Carlos','Ana','Pedro','Laura','Miguel','Sofía','Diego','Valentina','Andrés','Camila','José','Isabella','Luis','Lucía','Fernando','Elena','Roberto','Gabriela','Martín','Paula','Alejandro','Daniela','Ricardo','Constanza','Pablo','Micaela','Sergio','Julieta','Santiago','Sebastián','Nicolás','Daniela','Isabella','Mariana','Gabriel','Mateo','Luciana','Emiliano'],
      apellidos: ['García','López','Martínez','González','Rodríguez','Fernández','Pérez','Sánchez','Ramírez','Torres','Flores','Rivera','Gómez','Díaz','Cruz','Morales','Reyes','Ortiz','Gutiérrez','Romero','Vargas','Castillo','Jiménez','Ruiz','Herrera','Medina','Aguilar','Vega','Castro','Ospina','Gutiérrez','Bernal','Roldán','Londoño','Salazar'],
      calles: ['Carrera 7','Carrera 15','Carrera 11','Calle 72','Calle 85','Calle 100','Carrera 48','Carrera 50','Diagonal 75','Avenida Caracas','Carrera 1','Avenida Boyacá','Avenida 68','Diagonal 80','Carrera 9'],
      ciudades: ['Bogotá','Medellín','Cali','Barranquilla','Cartagena','Cúcuta','Bucaramanga','Soledad','Ibagué','Soacha','Santa Marta','Villavicencio','Bello','Valledupar','Manizales'],
      provincias: ['Bogotá D.C.','Antioquia','Valle del Cauca','Atlántico','Bolívar','Norte de Santander','Santander','Tolima','Cundinamarca','Magdalena','Meta','Cauca','Bolívar','Atlántico','Cesar'],
      empresas: ['TechCorp S.A.S.','InnovateLab S.A.S.','Digital Solutions S.A.S.','DataSystem','CloudNet','SmartTech','NetPro','InfoSys','WebForce','CyberGroup','GlobalTech','AlphaSoft','BetaDigital','Gamma Systems','Omega Corp'],
      bancos: ['Bancolombia','Davivienda','BBVA Colombia','Banco de Bogotá','Banco de Occidente','Scotiabank Colpatria','Davipatria','Banco AV Villas','Banco Falabella','Banco Pichincha'],
      obrasSociales: ['Sura','Sanitas','Cajacopi','BlueCross','Colsánitas','Medimás','Compensar','Coomeva','Famisanar','Mutual Ser'],
      seguros: ['Sura Seguros','AXA Seguros','Mapfre Seguros','Allianz Seguros','Mundial de Seguros','La Previsora','Seguros del Estado','Bolívar Seguros','Confianza','Solidaria de Seguros'],
      universidades: ['Universidad Nacional de Colombia','Universidad de los Andes','Universidad Javeriana','Universidad del Rosario','Universidad de Antioquia','Universidad del Valle','Universidad Industrial de Santander','Universidad EAFIT','Universidad Autónoma de Bucaramanga','Universidad del Norte'],
      dni: function() { return String(rndN(10000000,99999999)); },
      cedula: function() { return String(rndN(1000000000,9999999999)); },
      phone: function() { return '+57 1 '+rndN(200,999)+' '+rndN(1000,9999); },
      mobile: function() { return '+57 3'+rndN(0,9)+' '+rndN(100,999)+' '+rndN(1000,9999); },
      fax: function() { return '+57 1 '+rndN(200,999)+' '+rndN(1000,9999); },
      pasaporte: function() { return 'COL'+rndN(10000000,99999999); },
      patente: function() { var l=''; for(var i=0;i<3;i++) l+='ABCDEFGHIJKLMNOPQRSTUVWXYZ'[rndN(0,25)]; return l+'-'+rndN(10,99)+'-'+rndN(10,99); },
      cp: function() { return String(rndN(10000,99999)); },
      lat: function() { return rndD(-4,13); },
      lng: function() { return rndD(-79,-67); },
      nacionalidad: 'Colombiana',
      moneda: 'COP', salaryRange: [1500000,8000000], incomeRange: [2000000,12000000],
      neighborhood: ['Chapinero','Usaquén','Santa Fe','Suba','Kennedy','Engativá','Barrios Unidos','Teusaquillo','Fontibón','San Cristóral','Ciudad Bolívar','Usme','Bosa','Fontibón','Puente Aranda'],
      localidad: ['Centro','Norte','Sur','Este','Oeste'],
      preguntas: ['¿Cuál fue tu primera mascota?','¿Nombre de tu escuela primaria?','¿Ciudad donde naciste?','¿Nombre de tu mejor amigo de infancia?','¿Comida favorita?']
    },
    uruguay: {
      name: 'Uruguay', phonePrefix: '+598',
      names: ['Juan','María','Carlos','Ana','Pedro','Laura','Miguel','Sofía','Diego','Valentina','Andrés','Camila','José','Isabella','Luis','Lucía','Fernando','Elena','Roberto','Gabriela','Martín','Paula','Alejandro','Daniela','Ricardo','Constanza','Pablo','Micaela','Sergio','Julieta','Martín','Alejandro','Nicolás','Federico','Gonzalo','Joaquín','Santiago','Lucas','Felipe','Bruno'],
      apellidos: ['García','López','Martínez','González','Rodríguez','Fernández','Pérez','Sánchez','Ramírez','Torres','Flores','Rivera','Gómez','Díaz','Cruz','Morales','Reyes','Ortiz','Gutiérrez','Romero','Vargas','Castillo','Jiménez','Ruiz','Herrera','Medina','Aguilar','Vega','Castro','Olivera','Pereira','Núñez','Borges','Benítez','Da Rosa'],
      calles: ['Av. 18 de Julio','Av. Libertador','Av. Rivera','Calle Colonia','Calle Florida','Calle Sarandí','Calle Reconquista','Av. General Flores','Calle Yí','Calle Ejido','Av. Bulevar Artigas','Calle Zabala','Av. Dr. Américo Ricaldoni','Calle Ciudadela','Av. Dr. Luis Alberto de Herrera'],
      ciudades: ['Montevideo','Salto','Paysandú','Ciudad de la Costa','Las Piedras','Rivera','Maldonado','Tacuarembó','Melgo','Mercedes','Artigas','Minas','San José','Durazno','Treinta y Tres'],
      provincias: ['Montevideo','Salto','Paysandú','Canelones','Maldonado','Rocha','Rivera','Tacuarembó','Cerro Largo','Colonia','Durazno','Flores','Florida','Lavalleja','Río Negro'],
      empresas: ['TechCorp S.A.','InnovateLab S.R.L.','Digital Solutions S.A.','DataSystem','CloudNet','SmartTech','NetPro','InfoSys','WebForce','CyberGroup','GlobalTech','AlphaSoft','BetaDigital','Gamma Systems','Omega Corp'],
      bancos: ['BROU','Santander Uruguay','Itaú Uruguay','BBVA Uruguay','Scotiabank','Banco República','Banco Itaú','Banco Santander','Banco BBVA','Banco Macro'],
      obrasSociales: ['ASSE','BPSE','Blue Cross','Medica Uruguaya','CASMU','Casmu','SEMMU','ASMU','GMC','SUKALDE'],
      seguros: ['Sancor Seguros','Mapfre Seguros','La Comercial','El Cruz del Sur','La Atlántida','AIG','AXA','Zurich','HDI','Chubb'],
      universidades: ['Universidad de la República','Universidad ORT Uruguay','Universidad Católica del Uruguay','Universidad de Montevideo','Universidad Tecnológica','UdelaR','Universidad de la Empresa','Universidad ORT','UDE','UMET'],
      dni: function() { return String(1000000 + Math.floor(Math.random()*9000000)); },
      cedula: function() { return String(1000000 + Math.floor(Math.random()*40000000)); },
      phone: function() { return '+598 2 '+rndN(100,999)+' '+rndN(1000,9999); },
      mobile: function() { return '+598 '+rndN(91,99)+' '+rndN(100,999)+' '+rndN(1000,9999); },
      fax: function() { return '+598 2 '+rndN(100,999)+' '+rndN(1000,9999); },
      pasaporte: function() { return 'UY'+rndN(10000000,99999999); },
      patente: function() { var l=''; for(var i=0;i<3;i++) l+='ABCDEFGHIJKLMNOPQRSTUVWXYZ'[rndN(0,25)]; return l+' '+rndN(1000,9999); },
      cp: function() { return String(rndN(10000,99999)); },
      lat: function() { return rndD(-35,-30); },
      lng: function() { return rndD(-58,-53); },
      nacionalidad: 'Uruguaya',
      moneda: 'UYU', salaryRange: [25000,120000], incomeRange: [30000,180000],
      neighborhood: ['Ciudad Vieja','Centro','Cordón','Pocitos','Buceo','Malvín','Parque Rodó','Unión','Barro Negro','Aguada','Prado','Casavalle','Cerro','La Teja','Sayago'],
      localidad: ['Centro','Norte','Sur','Este','Oeste'],
      preguntas: ['¿Cuál fue tu primera mascota?','¿Nombre de tu escuela primaria?','¿Ciudad donde naciste?','¿Nombre de tu mejor amigo de infancia?','¿Dulce favorito?']
    },
    espana: {
      name: 'España', phonePrefix: '+34',
      names: ['Juan','María','Carlos','Ana','Pedro','Laura','Miguel','Sofía','Diego','Valentina','Andrés','Camila','José','Isabella','Luis','Lucía','Fernando','Elena','Roberto','Gabriela','Martín','Paula','Alejandro','Daniela','Ricardo','Constanza','Pablo','Micaela','Sergio','Julieta','Pablo','Jorge','Álvaro','Adrián','Alberto','Sergio','David','Daniel','Antonio','Manuel'],
      apellidos: ['García','López','Martínez','González','Rodríguez','Fernández','Pérez','Sánchez','Ramírez','Torres','Flores','Rivera','Gómez','Díaz','Cruz','Morales','Reyes','Ortiz','Gutiérrez','Romero','Vargas','Castillo','Jiménez','Ruiz','Herrera','Medina','Aguilar','Vega','Castro','Moreno','Navarro','Domínguez','Román','Iglesias','Santos'],
      calles: ['Calle Gran Vía','Calle Alcalá','Calle Serrano','Calle Velázquez','Paseo de la Castellana','Calle Goya','Calle Princesa','Calle Mayor','Calle Atocha','Calle Fuencarral','Calle Preciados','Calle Montera','Calle Hortaleza','Calle Sevilla','Calle Lope de Vega'],
      ciudades: ['Madrid','Barcelona','Valencia','Sevilla','Zaragoza','Málaga','Murcia','Palma','Las Palmas','Bilbao','Alicante','Córdoba','Valladolid','Vigo','Gijón'],
      provincias: ['Madrid','Barcelona','Valencia','Sevilla','Zaragoza','Málaga','Murcia','Baleares','Las Palmas','Vizcaya','Alicante','Córdoba','Valladolid','Pontevedra','Asturias'],
      empresas: ['TechCorp S.L.','InnovateLab S.L.','Digital Solutions S.L.','DataSystem','CloudNet','SmartTech','NetPro','InfoSys','WebForce','CyberGroup','GlobalTech','AlphaSoft','BetaDigital','Gamma Systems','Omega Corp'],
      bancos: ['Santander','BBVA','CaixaBank','Bankia','Sabadell','Bankinter','Abanca','Ibercaja','Unicaja','Openbank'],
      obrasSociales: ['Sanitas','Adeslas','MAPFRE','Asisa','DKV','Caser','AXA','Cigna','Zurich','Generali'],
      seguros: ['MAPFRE','AXA Seguros','Zurich','Allianz','Generali','Reale','Línea Directa','Pelayo','Casino de Madrid','Adeslas'],
      universidades: ['Universidad Complutense de Madrid','Universidad Autónoma de Madrid','Universidad de Barcelona','Universidad Politécnica de Madrid','Universidad de Salamanca','Universidad de Sevilla','Universidad de Valencia','Universidad de Zaragoza','Universidad de Málaga','Universidad de Bilbao'],
      dni: function() {
        var n = '';
        for(var i=0;i<8;i++) n += Math.floor(Math.random()*10);
        var letters = 'TRWAGMYFPDXBNJZSQVHLCKE';
        var idx = parseInt(n) % 23;
        return n + letters[idx];
      },
      nie: function() {
        var letters = 'XYZ';
        var prefix = letters[Math.floor(Math.random()*3)];
        var n = '';
        for(var i=0;i<7;i++) n += Math.floor(Math.random()*10);
        var all = prefix + n;
        var idx = parseInt(all.replace(/X/,'0').replace(/Y/,'1').replace(/Z/,'2')) % 23;
        var letters2 = 'TRWAGMYFPDXBNJZSQVHLCKE';
        return prefix + n + letters2[idx];
      },
      phone: function() { return '+34 '+rndN(600,699)+' '+rndN(100,999)+' '+rndN(100,999); },
      mobile: function() { return '+34 '+rnd(['610','611','612','613','614','615','616','617','618','619','620','621','622','623','624','625','626','627','628','629','630','631','632','633','634','635','636','637','638','639','640','641','642','643','644','645','646','647','648','649','650','651','652','653','654','655','656','657','658','659','660','661','662','663','664','665','666','667','668','669','670','671','672','673','674','675','676','677','678','679','680','681','682','683','684','685','686','687','688','689','690','691','692','693','694','695','696','697','698','699','710','711','712','713','714','715','716','717','718','719','720','721','722','723','724','725','726','727','728','729','740','741','742','743','744','745','746','747','748','749','750','751','752','753','754','755','756','757','758','759','760','761','762','763','764','765','766','767','768','769'])+' '+rndN(100,999)+' '+rndN(100,999); },
      fax: function() { return '+34 91 '+rndN(100,999)+' '+rndN(100,999); },
      pasaporte: function() { return 'ES'+rndN(10000000,99999999); },
      patente: function() { var l=''; for(var i=0;i<4;i++) l+='ABCDEFGHIJKLMNOPQRSTUVWXYZ'[rndN(0,25)]; return l+'-'+rndN(1000,9999)+'-'+rnd(['B','C','D','F','G','H','J','K','L','M','N','P','Q','R','S','T','V','W','X','Y','Z']); },
      cp: function() { return String(rndN(10000,52999)); },
      lat: function() { return rndD(36,44); },
      lng: function() { return rndD(-10,5); },
      nacionalidad: 'Española',
      moneda: 'EUR', salaryRange: [1200,3500], incomeRange: [1500,5000],
      neighborhood: ['Chamberí','Salamanca','Retiro','Centro','Malasaña','Chueca','Lavapiés','La Latina','Barrio de las Letras','Tetuán','Moncloa','Carabanchel','Usera','Villaverde','Puente de Vallecas'],
      localidad: ['Centro','Norte','Sur','Este','Oeste'],
      preguntas: ['¿Cuál fue tu primera mascota?','¿Nombre de tu escuela primaria?','¿Ciudad donde naciste?','¿Nombre de tu mejor amigo de infancia?','¿Color favorito?']
    },
    brasil: {
      name: 'Brasil', phonePrefix: '+55',
      names: ['João','Maria','Pedro','Ana','Lucas','Juliana','Gabriel','Fernanda','Matheus','Larissa','Rafael','Amanda','Bruno','Letícia','Felipe','Patrícia','Thiago','Camila','Diego','Tatiane','Marcelo','Vanessa','Ricardo','Cristiane','Carlos','Adriana','Paulo','Renata','Marcos','Elaine','Eduardo','Priscila','Fernando','Roberta','Daniel','Cláudia'],
      apellidos: ['Silva','Santos','Oliveira','Souza','Rodrigues','Ferreira','Alves','Pereira','Lima','Gomes','Costa','Ribeiro','Martins','Carvalho','Almeida','Lopes','Soares','Fernandes','Vieira','Barbosa','Rocha','Dias','Nascimento','Andrade','Moreira'],
      calles: ['Av. Paulista','Rua Augusta','Av. Brigadeiro Faria Lima','Rua Oscar Freire','Av. Rebouças','Rua Haddock Lobo','Av. Ipiranga','Rua da Consolação','Av. Liberdade','Rua Bela Cintra','Av. Nove de Julho','Rua Augusta','Rua dos Pinheiros','Av. Juscelino Kubitschek','Rua Funchal'],
      ciudades: ['São Paulo','Rio de Janeiro','Brasília','Salvador','Fortaleza','Belo Horizonte','Manaus','Curitiba','Recife','Porto Alegre','Belém','Goiânia','Guarulhos','Campinas','São Luís'],
      provincias: ['São Paulo','Rio de Janeiro','Distrito Federal','Bahia','Ceará','Minas Gerais','Amazonas','Paraná','Pernambuco','Rio Grande do Sul','Pará','Goiás','Maranhão','Espírito Santo','Mato Grosso'],
      empresas: ['TechCorp Ltda.','InnovateLab Ltda.','Digital Solutions','DataSystem','CloudNet','SmartTech','NetPro','InfoSys','WebForce','CyberGroup','GlobalTech','AlphaSoft','BetaDigital','Gamma Systems','Omega Corp'],
      bancos: ['Banco do Brasil','Itaú Unibanco','Bradesco','Caixa Econômica Federal','Santander','BTG Pactual','Nubank','Inter','C6 Bank','Original'],
      obrasSociales: ['Unimed','Amil','SulAmérica','Bradesco Saúde','Itaú Saúde','Golden Cross','Santa Catarina','Hapvida','Notredame Intermédica','Cassi'],
      seguros: ['Porto Seguro','SulAmérica','Bradesco Seguros','Itaú Seguros','Allianz','Zurich','Tokio Marine','HDI',' liberty','Azul Seguros'],
      universidades: ['Universidade de São Paulo','Universidade Estadual de Campinas','Universidade Federal do Rio de Janeiro','Universidade de Brasília','Universidade Federal de Minas Gerais','Universidade Federal do Paraná','Universidade Federal do Rio Grande do Sul','Universidade Federal de Pernambuco','Universidade Federal da Bahia','Universidade Federal do Ceará'],
      cpf: function() {
        var n = '';
        for(var i=0;i<9;i++) n += Math.floor(Math.random()*10);
        var s = 0;
        for(var i=0;i<9;i++) s += parseInt(n[i])*(10-i);
        var r = s % 11;
        var d1 = r < 2 ? 0 : 11-r;
        s = 0;
        for(var i=0;i<9;i++) s += parseInt(n[i])*(11-i);
        s += d1*2;
        r = s % 11;
        var d2 = r < 2 ? 0 : 11-r;
        return n+'-'+d1+''+d2;
      },
      phone: function() { return '+55 '+rnd(['11','21','31','41','51','61','71','81'])+' '+rndN(3000,9999)+'-'+rndN(1000,9999); },
      mobile: function() { return '+55 '+rnd(['11','21','31','41','51','61','71','81'])+' 9'+rndN(8000,9999)+'-'+rndN(1000,9999); },
      fax: function() { return '+55 '+rnd(['11','21','31','41','51','61','71','81'])+' '+rndN(3000,9999)+'-'+rndN(1000,9999); },
      pasaporte: function() { return 'BR'+rndN(10000000,99999999); },
      patente: function() { var l=''; for(var i=0;i<3;i++) l+='ABCDEFGHIJKLMNOPQRSTUVWXYZ'[rndN(0,25)]; return l+''+rndN(1000,9999)+''+rnd(['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z'])+''+rnd(['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z']); },
      cp: function() { return String(rndN(1000000,9999999)); },
      lat: function() { return rndD(-33,5); },
      lng: function() { return rndD(-74,-35); },
      nacionalidad: 'Brasileña',
      moneda: 'BRL', salaryRange: [2000,12000], incomeRange: [3000,18000],
      neighborhood: ['Pinheiros','Vila Madalena','Jardins','Moema','Itaim Bibi','Vila Olímpia','Brooklin','Alto da Lapa','Lapa','Perdizes','Vila Mariana','Consolação','Higienópolis','Bela Vista','República'],
      localidad: ['Centro','Norte','Sul','Leste','Oeste'],
      preguntas: ['Qual foi seu primeiro animal de estimação?','Nome da sua escola primária?','Cidade onde nasceu?','Nome do seu melhor amigo?','Comida favorita da sua mãe?']
    },
    paraguay: {
      name: 'Paraguay', phonePrefix: '+595',
      names: ['Juan','María','Carlos','Ana','Pedro','Laura','Miguel','Sofía','Diego','Valentina','Andrés','Camila','José','Isabella','Luis','Lucía','Fernando','Elena','Roberto','Gabriela','Martín','Paula','Alejandro','Daniela','Ricardo','Constanza','Pablo','Micaela','Sergio','Julieta','Cristian','Arnaldo','Lder','Gustavo','Marcelo','Roxana','Natalia','Paola','Carolina','Vanessa'],
      apellidos: ['García','López','Martínez','González','Rodríguez','Fernández','Pérez','Sánchez','Ramírez','Torres','Flores','Rivera','Gómez','Díaz','Cruz','Morales','Reyes','Ortiz','Gutiérrez','Romero','Vargas','Castillo','Jiménez','Ruiz','Herrera','Medina','Aguilar','Vega','Castro','Oviedo','Bareiro','Acosta','Riquelme','Benítez','Gamarra'],
      calles: ['Av. Mariscal López','Av. Francia','Av. Eusebio Ayala','Calle Palma','Av. Acuña de Figueroa','Calle 14 de Mayo','Av. Sacramento','Calle Independencia Nacional','Av. Aviadores del Chaco','Calle Colón','Av. General Bernardino Caballero','Calle 25 de Diciembre','Av. Defensores del Chaco','Calle Brasil','Av. Venezuela'],
      ciudades: ['Asunción','Ciudad del Este','San Lorenzo','Luque','Capiatá','Lambaré','Fernando de la Mora','Encarnación','Caaguazú','Concepción','Pedro Juan Caballero','Villarrica','Coronel Oviedo','Pilar','Caacupé'],
      provincias: ['Central','Alto Paraná','Itapúa','Guairá','Caaguazú','Cordillera','Amambay','San Pedro','Paraguarí','Misiones','Ñeembucú','Alto Paraguay','Boquerón','Presidente Hayes','Asunción'],
      empresas: ['TechCorp S.R.L.','InnovateLab S.R.L.','Digital Solutions S.A.','DataSystem','CloudNet','SmartTech','NetPro','InfoSys','WebForce','CyberGroup','GlobalTech','AlphaSoft','BetaDigital','Gamma Systems','Omega Corp'],
      bancos: ['Banco Sudameris','Banco Atlas','Banco Continental','BBVA Paraguay','Banco Ganadero','Banco Familiar','Banco Visionario','Banco del Paraguay y Brasil','Itaú Paraguay','Santander Paraguay'],
      obrasSociales: ['IPS','Sanatorio Adventista','Clínica San Sebastián','Hospital Italiano','Hospital de Clínicas','Medicare','Sanimed','Swiss Medical','Blue Cross','Medicina Integral'],
      seguros: ['Sura Seguros','La Protectora','Atlas Seguros','Continental Seguros','Pynsa','Mapfre','HDI','Chubb','AIG','Zurich'],
      universidades: ['Universidad Nacional de Asunción','Universidad Autónoma de Asunción','Universidad Católica Nuestra Señora de la Asunción','Universidad Americana','Universidad del Norte','Universidad Columbia del Paraguay','Universidad San Carlos','UPAP','UAA','UCSA'],
      dni: function() { return String(1000000 + Math.floor(Math.random()*9000000)); },
      cedula: function() { return String(rndN(1000000,9999999)); },
      phone: function() { return '+595 21 '+rndN(200,999)+' '+rndN(1000,9999); },
      mobile: function() { return '+595 '+rndN(961,999)+' '+rndN(100,999)+' '+rndN(1000,9999); },
      fax: function() { return '+595 21 '+rndN(200,999)+' '+rndN(1000,9999); },
      pasaporte: function() { return 'PY'+rndN(10000000,99999999); },
      patente: function() { var l=''; for(var i=0;i<3;i++) l+='ABCDEFGHIJKLMNOPQRSTUVWXYZ'[rndN(0,25)]; return l+'-'+rndN(1000,9999); },
      cp: function() { return String(rndN(1000,9999)); },
      lat: function() { return rndD(-27,-19); },
      lng: function() { return rndD(-63,-54); },
      nacionalidad: 'Paraguaya',
      moneda: 'PYG', salaryRange: [1500000,8000000], incomeRange: [2000000,12000000],
      neighborhood: ['Villa Morra','Las Mercedes','Recoleta','Manora','Salvador del Mundo','Ykua Pytã','Mbocayaty','San Cristóbal','Santa Rosa','Trinidad','San Jorge','Santa María','Ñu Guazú','Mburicaó','Tacumbú'],
      localidad: ['Centro','Norte','Sur','Este','Oeste'],
      preguntas: ['¿Cuál fue tu primera mascota?','¿Nombre de tu escuela primaria?','¿Ciudad donde naciste?','¿Nombre de tu mejor amigo de infancia?','¿Color favorito?']
    },
    bolivia: {
      name: 'Bolivia', phonePrefix: '+591',
      names: ['Juan','María','Carlos','Ana','Pedro','Laura','Miguel','Sofía','Diego','Valentina','Andrés','Camila','José','Isabella','Luis','Lucía','Fernando','Elena','Roberto','Gabriela','Martín','Paula','Alejandro','Daniela','Ricardo','Constanza','Pablo','Micaela','Sergio','Julieta','Ronald','Vladimir','Evo','Luis','Jorge','Germán','Arturo','Óscar','Edgar','María'],
      apellidos: ['García','López','Martínez','González','Rodríguez','Fernández','Pérez','Sánchez','Ramírez','Torres','Flores','Rivera','Gómez','Díaz','Cruz','Morales','Reyes','Ortiz','Gutiérrez','Romero','Vargas','Castillo','Jiménez','Ruiz','Herrera','Medina','Aguilar','Vega','Castro','Quispe','Mamani','Condori','Huanca','Ticona','CCahuana'],
      calles: ['Av. Arce','Av. 6 de Agosto','Av. Ballivián','Calle Colón','Av. Ignacio Busch','Calle Comercio','Av. José Manuel Pando','Calle Potosí','Av. 16 de Julio','Calle Murillo','Av. General José Ballivián','Calle Chuquisaca','Av. Fuerza Aérea','Calle Tarija','Av. Costanera'],
      ciudades: ['La Paz','Santa Cruz','Cochabamba','Sucre','Oruro','Potosí','Tarija','Cochabamba','Montero','Trinidad','Quillacollo','Riberalta','Tupiza','Yacuiba','Villazón'],
      provincias: ['La Paz','Santa Cruz','Cochabamba','Sucre','Oruro','Potosí','Tarija','Chuquisaca','Beni','Pando','Tarija','Cochabamba','Sacaba','Quillacollo','Vinto'],
      empresas: ['TechCorp S.R.L.','InnovateLab S.A.','Digital Solutions','DataSystem','CloudNet','SmartTech','NetPro','InfoSys','WebForce','CyberGroup','GlobalTech','AlphaSoft','BetaDigital','Gamma Systems','Omega Corp'],
      bancos: ['BCO. NACIONAL DE BOLIVIA','BCO. MERCANTIL SANTANDER','BCO. CREDITO DE BOLIVIA','BCO. BISA','BCO. FORTALEZA','BCO. ECONÓMICO','BCO. UNION','BCO. SOL','KfW','Banco Ganadero'],
      obrasSociales: ['SEGUROS UTOPÍA','ASEGURADORA TUVAL','LA VITALICIA','SANTANDER SEGUROS','BISA SEGUROS','RACCE SEGUROS','Mapfre','HDI','AXA','Zurich'],
      seguros: ['Utopía Seguros','La Vitalicia','BISA Seguros','Santander Seguros','Mapfre Boliviana','HDI','Allianz','Zurich','AIG','Chubb'],
      universidades: ['Universidad Mayor de San Andrés','Universidad Católica Boliviana','Universidad de San Simón','Universidad Gabriel René Moreno','Universidad Mayor de San Francisco Xavier','Universidad Nacional del Altiplano','Universidad Técnica de Oruro','Universidad Amazónica de Pando','Universidad Valle Grande','Universidad Nur'],
      dni: function() { return String(1000000 + Math.floor(Math.random()*9000000)); },
      cedula: function() { return String(rndN(1000000,9999999)); },
      phone: function() { return '+591 2 '+rndN(200,999)+' '+rndN(1000,9999); },
      mobile: function() { return '+591 '+rndN(60000000,79999999); },
      fax: function() { return '+591 2 '+rndN(200,999)+' '+rndN(1000,9999); },
      pasaporte: function() { return 'BO'+rndN(10000000,99999999); },
      patente: function() { var l=''; for(var i=0;i<3;i++) l+='ABCDEFGHIJKLMNOPQRSTUVWXYZ'[rndN(0,25)]; return l+'-'+rndN(1000,9999); },
      cp: function() { return String(rndN(1000,9999)); },
      lat: function() { return rndD(-22,-9); },
      lng: function() { return rndD(-69,-57); },
      nacionalidad: 'Boliviana',
      moneda: 'BOB', salaryRange: [2000,10000], incomeRange: [3000,15000],
      neighborhood: ['Zona Sur','Obrajes','Villa Fátima','Sopocachi','San Jorge','Calacoto','Cota Cota','Irpavi','Achumani','Villa San Jorge','Los Pinos','Ipanema','Altamirani','La Florida','Villa Armonía'],
      localidad: ['Centro','Norte','Sur','Este','Oeste'],
      preguntas: ['¿Cuál fue tu primera mascota?','¿Nombre de tu escuela primaria?','¿Ciudad donde naciste?','¿Nombre de tu mejor amigo de infancia?','¿Plato favorito?']
    }
  };

  function rnd(a) { return a[Math.floor(Math.random() * a.length)]; }
  function rndN(mn, mx) { return Math.floor(Math.random() * (mx - mn + 1)) + mn; }
  function rndD(mn, mx, d) { return (Math.random() * (mx - mn) + mn).toFixed(d || 2); }

  function genEmail(n, a) {
    var d = rnd(['gmail.com','hotmail.com','yahoo.com','outlook.com','live.com','protonmail.com']);
    return rnd([n.toLowerCase()+'.'+a.toLowerCase()+'@'+d, n.toLowerCase()+rndN(10,99)+'@'+d, n.charAt(0).toLowerCase()+a.toLowerCase()+'@'+d, a.toLowerCase()+n.charAt(0).toLowerCase()+'@'+d]);
  }
  function genDate(mn, mx) { var y=rndN(mn||1960,mx||2005); return y+'-'+String(rndN(1,12)).padStart(2,'0')+'-'+String(rndN(1,28)).padStart(2,'0'); }
  function genFutDate() { var y=rndN(2026,2028); return y+'-'+String(rndN(1,12)).padStart(2,'0')+'-'+String(rndN(1,28)).padStart(2,'0'); }
  function genTime() { return String(rndN(8,22)).padStart(2,'0')+':'+String(rndN(0,59)).padStart(2,'0'); }
  function genCard() { var p=rnd(['4','5','3']),n=''; for(var i=0;i<15;i++) n+=rndN(0,9); return (p+n).replace(/(.{4})/g,'$1 ').trim(); }
  function genCBU() { var s=''; for(var i=0;i<22;i++) s+=rndN(0,9); return s; }
  function genCLABE() { var s=''; for(var i=0;i<18;i++) s+=rndN(0,9); return s; }
  function genIP() { return rndN(10,192)+'.'+rndN(0,255)+'.'+rndN(0,255)+'.'+rndN(1,254); }
  function genHost() { return rnd(['server','host','node','web','app'])+'-'+rnd(['01','02','alpha','beta','prod'])+'.'+rnd(['local','internal','corp']); }
  function genAPIKey() { var k=rnd(['sk_live_','pk_live_','api_','tok_','key_']); var c='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'; for(var i=0;i<24;i++) k+=c[rndN(0,c.length-1)]; return k; }
  function genSerial(len) { var s=''; var c='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'; for(var i=0;i<len;i++) s+=c[rndN(0,c.length-1)]; return s; }
  function genCBUArgentina() { var s=''; for(var i=0;i<22;i++) s+=rndN(0,9); return s; }
  function genCUILArgentina() {
    var p=rnd(['20','23','24','27']),n='';
    for(var i=0;i<8;i++) n+=rndN(0,9);
    var s=0,m=[5,4,3,2,7,6,5,4,3,2],f=p+n;
    for(var i=0;i<10;i++) s+=parseInt(f[i])*m[i];
    var r=s%11,dv=r===0?'0':r===1?'9':String(11-r);
    return p+'-'+n+'-'+dv;
  }

  function genFakeData(country) {
    var c = COUNTRIES[country] || COUNTRIES.argentina;
    var n=rnd(c.names), a=rnd(c.apellidos), e=rnd(c.empresas), en=e.split(' ')[0];
    var tel=c.phone(), mov=c.mobile ? c.mobile() : tel;
    return {
      nombre:n, apellido:a, nombreCompleto:n+' '+a,
      email:genEmail(n,a), emailAlt:genEmail(a,n),
      telefono:tel, telefonoMovil:mov,
      telefonoTrabajo:c.phone(), telefonoCasa:c.phone(),
      fax:c.fax ? c.fax() : tel, whatsapp:c.mobile ? c.mobile() : mov,
      dni:c.dni(), carnetExtranjeria:'CE-'+rndN(100000,999999),
      pasaporte:c.pasaporte ? c.pasaporte() : 'PA'+rndN(10000000,99999999),
      rut:c.rut ? c.rut() : String(rndN(10000000,25000000))+'-'+rndN(0,9),
      cedula:c.cedula ? c.cedula() : 'V-'+rndN(10000000,30000000),
      rfc:c.rfc ? c.rfc() : 'XXXX000000XXX',
      cuit:c.cuit ? c.cuit() : genCUILArgentina(),
      cuitPersonal:c.cuit ? c.cuit() : genCUILArgentina(),
      ine:c.ine ? c.ine() : String(rndN(1000000000000,9999999999999)),
      fechaNacimiento:genDate(1960,2005), genero:rnd(['Masculino','Femenino']),
      nacionalidad:c.nacionalidad,
      sitioWeb:'https://www.'+n.toLowerCase()+a.toLowerCase()+'.com',
      linkedin:'https://linkedin.com/in/'+n.toLowerCase()+'-'+a.toLowerCase(),
      twitter:'@'+n.toLowerCase()+a.toLowerCase(), instagram:'@'+n.toLowerCase()+'.'+a.toLowerCase(),
      direccion:rnd(c.calles)+' '+rndN(100,9999)+', Piso '+rndN(1,25)+', Depto '+String.fromCharCode(65+rndN(0,11)),
      direccionLinea2:'Entre '+rnd(c.calles)+' y '+rnd(c.calles),
      ciudad:rnd(c.ciudades), localidad:rnd(c.localidad),
      provincia:rnd(c.provincias), codigoPostal:c.cp(),
      pais:c.name, paisSelect:c.name,
      referencia:rnd(['Casa amarilla al lado del parque','Edificio esquina con farmacia','Timbre 3B','Portón verde','Junto al supermercado']),
      latitud:c.lat(), longitud:c.lng(),
      empresa:e, cargo:rnd(['Desarrollador Full Stack','Diseñador UX/UI','Gerente de Proyectos','Analista de Sistemas','Director de Tecnología','Coordinador de IT','Supervisor de Operaciones','Asistente Administrativo','Consultor Tecnológico','Ingeniero de Software','DevOps Engineer','Product Manager','Scrum Master','Tech Lead','Architect']),
      departamento:rnd(['Tecnología','Sistemas','Recursos Humanos','Finanzas','Marketing','Operaciones','Legal','Comercial']),
      rubro:rnd(['Tecnología','Salud','Finanzas','Educación','Comercio','Industria','Construcción','Agricultura','Transporte','Servicios']),
      antiguedad:String(rndN(1,20)),
      ingresoMensual:String(rndN(c.salaryRange[0],c.salaryRange[1])),
      cuitEmpresa:c.cuit ? c.cuit() : genCUILArgentina(),
      direccionEmpresa:rnd(c.calles)+' '+rndN(100,9999),
      telefonoEmpresa:tel, emailEmpresa:'rrhh@'+en.toLowerCase()+'.com',
      sector:rnd(['Tecnología','Salud','Finanzas','Educación','Comercio','Industria','Construcción','Transporte']),
      banco:rnd(c.bancos), numeroCuenta:String(rndN(1000000000000000,9999999999999999)),
      cbu:genCBU(), cvv:String(rndN(100,999)),
      numeroTarjeta:genCard(), vencimientoTarjeta:String(rndN(1,12)).padStart(2,'0')+'/'+String(rndN(26,32)).padStart(2,'0'),
      nombreTarjeta:(n+' '+a).toUpperCase(), ingresosMensuales:String(rndN(c.incomeRange[0],c.incomeRange[1])),
      username:n.toLowerCase()+a.toLowerCase()+rndN(1,999),
      password:'P@ss'+rndN(1000,9999)+'!', confirmPassword:'P@ss'+rndN(1000,9999)+'!',
      preguntaSeguridad:rnd(c.preguntas),
      respuestaSeguridad:rnd(['Max','Solano','La Paz','Carlos','Azul']),
      codigoReferido:rnd(['ABC123','REF2026','PROMO50','WELCOME','BONUS100','FREE2026','INVITE2026','SPECIAL50']),
      obraSocial:rnd(c.obrasSociales), numeroAfiliado:String(rndN(100000000,999999999)),
      grupoSanguineo:rnd(['A+','A-','B+','B-','AB+','AB-','O+','O-']),
      medicacionActual:rnd(['Ibuprofeno 400mg','Paracetamol 500mg','Amoxicilina 500mg','Omeprazol 20mg','Losartán 50mg','Metformina 850mg','Atorvastatina 20mg','Amlodipino 5mg'])+' cada '+rndN(6,12)+' horas',
      alergias:rnd(['Penicilina','Mariscos','Polen','Látex','Aspirina','Sulfas','Nueces','Huevo','Leche','Gluten']),
      enfermedades:rnd(['Hipertensión','Diabetes Tipo 2','Asma','Artritis','Colesterol Alto','Tiroides','Migraña','Ansiedad','Depresión','Anemia']),
      doctorCabecera:'Dr. '+rnd(c.apellidos), telefonoDoctor:tel,
      contactoEmergencia:rnd(c.names)+' '+rnd(c.apellidos)+' - '+rnd(['Esposo/a','Madre','Padre','Hermano/a','Hijo/a']),
      telefonoEmergencia:c.mobile ? c.mobile() : mov,
      universidad:rnd(c.universidades), titulo:rnd(['Ingeniero en Sistemas','Licenciatura en Informática','Tecnicatura Universitaria','Maestría en Tecnología','Doctorado en Ciencias']),
      nivelEstudios:rnd(['Primario','Secundario','Terciario','Universitario','Posgrado','Doctorado']),
      anioIngreso:String(rndN(2005,2020)), anioEgreso:String(rndN(2015,2026)),
      promedio:rndD(6,10,1),
      idiomas:rnd(['Español','Inglés','Portugués','Francés','Alemán','Italiano','Chino','Japonés'])+', '+rnd(['Español','Inglés','Portugués','Francés','Alemán','Italiano','Chino']),
      certificaciones:rnd(['AWS Solutions Architect','PMP','Scrum Master','ITIL','Cisco CCNA','Google Cloud','Azure DevOps','Kubernetes','Docker','React Certification'])+', '+rnd(['AWS Solutions Architect','PMP','Scrum Master','ITIL','Cisco CCNA','Google Cloud','Azure DevOps','Kubernetes','Docker']),
      marcaAuto:rnd(['Toyota','Volkswagen','Ford','Chevrolet','Fiat','Renault','Peugeot','Honda','Hyundai','Nissan','Suzuki','Mitsubishi','Kia','BMW','Mercedes-Benz','Audi']),
      modeloAuto:rnd(['Corolla','Gol','Focus','Onix','Cronos','Sandero','208','C3','Civic','i10','Sentra','Swift','ASX','Sportage','Serie 3','Clase A','A3']),
      anioAuto:String(rndN(2015,2026)),
      colorAuto:rnd(['Blanco','Negro','Gris plata','Rojo','Azul','Gris oscuro','Vino tinto','Verde']),
      patente:c.patente(), numeroMotor:genSerial(12), numeroChasis:genSerial(17),
      seguroVehicular:rnd(c.seguros),
      polizaVehicular:'POL-'+rndN(10000000,99999999),
      matriculaInmobiliaria:'MAT-'+rndN(100000,999999),
      catastro:rndN(100,999)+'-'+rndN(100,999)+'-'+rndN(100,999),
      tipoPropiedad:rnd(['Casa','Departamento','Terreno','Local Comercial','Oficina']),
      superficie:String(rndN(40,500)), numHabitaciones:String(rndN(1,6)), numBanos:String(rndN(1,4)),
      valorFiscal:String(rndN(10000000,100000000)),
      nombreMascota:rnd(['Max','Luna','Rocky','Bella','Coco','Nala','Thor','Milo','Simba','Lola','Toby','Nico','Bruno','Ricky','Sasha']),
      especieMascota:rnd(['Perro','Gato']),
      razaMascota:rnd(['Labrador Retriever','Golden Retriever','Bulldog Francés','Pastor Alemán','Beagle','Poodle','Rottweiler','Yorkshire','Boxer','Dálmata','Siamés','Persa','Maine Coon','Ragdoll','Bengalí','Mestizo']),
      edadMascota:String(rndN(1,15)), pesoMascota:rndD(2,40,1),
      veterinario:'Dr. '+rnd(c.apellidos), telefonoVeterinario:c.phone(),
      nombreEvento:rnd(['Conferencia Tech 2026','Workshop de Innovación','Seminario de Digitalización','Meetup de Desarrolladores','Feria de Tecnología']),
      fechaInicio:genFutDate(), fechaFin:genFutDate(),
      horaInicio:genTime(), horaFin:genTime(),
      ubicacionEvento:rnd(['Centro de Convenciones','Hotel Hilton','Espacio Cultural','Sala de Conferencias','Auditorio Municipal']),
      capacidadEvento:String(rndN(50,2000)), precioEntrada:String(rndN(5000,50000)),
      descripcionEvento:rnd(['Evento anual de tecnología e innovación','Jornada de capacitación profesional','Encuentro de emprendedores','Congreso internacional de software']),
      busqueda:rnd(['tecnología','desarrollo web','inteligencia artificial','cloud computing','blockchain']),
      rango:String(rndN(1,100)),
      url:'https://www.'+rnd(['ejemplo','test','demo','muestra'])+'.com',
      numero:String(rndN(1,9999)),
      passwordTemporal:'Temp'+rndN(1000,9999)+'!',
      codigoVerificacion:String(rndN(100000,999999)),
      tokenAPI:genAPIKey(), ipAddress:genIP(), hostname:genHost(),
      userAgent:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/'+rndN(120,130)+'.0.0.0 Safari/537.36'
    };
  }

  var LABEL_MAP = {
    'nombre':'nombre', 'first name':'nombre', 'first-name':'nombre', 'fname':'nombre',
    'apellido':'apellido', 'surname':'apellido', 'last name':'apellido', 'last-name':'apellido', 'lname':'apellido', 'family name':'apellido',
    'nombre completo':'nombreCompleto', 'fullname':'nombreCompleto', 'full name':'nombreCompleto', 'complete name':'nombreCompleto', 'nombre y apellido':'nombreCompleto',
    'email':'email', 'correo':'email', 'e-mail':'email', 'mail':'email', 'email alternativo':'emailAlt', 'email alt':'emailAlt', 'correo alternativo':'emailAlt',
    'teléfono':'telefono', 'telefono':'telefono', 'phone':'telefono', 'tel':'telefono', 'telephone':'telefono',
    'teléfono móvil':'telefonoMovil', 'móvil':'telefonoMovil', 'mobile':'telefonoMovil', 'celular':'telefonoMovil', 'teléfono celular':'telefonoMovil', 'movil':'telefonoMovil',
    'teléfono trabajo':'telefonoTrabajo', 'work phone':'telefonoTrabajo', 'tel trabajo':'telefonoTrabajo',
    'teléfono casa':'telefonoCasa', 'home phone':'telefonoCasa', 'tel casa':'telefonoCasa',
    'fax':'fax', 'whatsapp':'whatsapp',
    'dni':'dni', 'document':'dni', 'document number':'dni', 'número de documento':'dni',
    'carnet de extranjería':'carnetExtranjeria', 'carnet extranjeria':'carnetExtranjeria', 'carnet':'carnetExtranjeria',
    'pasaporte':'pasaporte', 'passport':'pasaporte',
    'rut':'rut', 'cédula':'cedula', 'cedula':'cedula',
    'rfc':'rfc', 'cuit / cuil':'cuit', 'cuit':'cuit', 'cuil':'cuit',
    'cuit / cuil personal':'cuitPersonal', 'cuit personal':'cuitPersonal', 'cuil personal':'cuitPersonal',
    'ine / ife':'ine', 'ine':'ine', 'ife':'ine',
    'fecha de nacimiento':'fechaNacimiento', 'dob':'fechaNacimiento', 'birth date':'fechaNacimiento', 'date of birth':'fechaNacimiento', 'fecha nacimiento':'fechaNacimiento',
    'género':'genero', 'genero':'genero', 'gender':'genero', 'sex':'genero',
    'nacionalidad':'nacionalidad', 'nationality':'nacionalidad',
    'sitio web':'sitioWeb', 'website':'sitioWeb', 'web':'sitioWeb',
    'linkedin':'linkedin', 'twitter / x':'twitter', 'twitter':'twitter', 'instagram':'instagram',
    'dirección':'direccion', 'direccion':'direccion', 'address':'direccion', 'street':'direccion', 'calle':'direccion', 'domicilio':'direccion', 'addr':'direccion',
    'dirección línea 2':'direccionLinea2', 'address line 2':'direccionLinea2', 'address2':'direccionLinea2', 'direccion linea 2':'direccionLinea2', 'direccion 2':'direccionLinea2',
    'ciudad':'ciudad', 'city':'ciudad', 'town':'ciudad',
    'localidad':'localidad', 'locality':'localidad', 'neighborhood':'localidad', 'barrio':'localidad',
    'provincia / estado':'provincia', 'provincia':'provincia', 'state':'provincia', 'region':'provincia', 'estado':'provincia', 'province':'provincia',
    'código postal':'codigoPostal', 'codigo postal':'codigoPostal', 'zip':'codigoPostal', 'postal code':'codigoPostal', 'postcode':'codigoPostal', 'cp':'codigoPostal', 'zip code':'codigoPostal',
    'país':'pais', 'pais':'pais', 'country':'pais', 'nation':'pais',
    'país (select)':'paisSelect', 'country-select':'paisSelect',
    'referencia / indicaciones':'referencia', 'referencia':'referencia', 'reference':'referencia', 'indicaciones':'referencia',
    'latitud':'latitud', 'latitude':'latitud', 'lat':'latitud',
    'longitud':'longitud', 'longitude':'longitud', 'lng':'longitud', 'lon':'longitud',
    'empresa':'empresa', 'company':'empresa', 'organization':'empresa', 'org':'empresa', 'employer':'empresa',
    'cargo / posición':'cargo', 'cargo':'cargo', 'position':'cargo', 'job title':'cargo', 'job-title':'cargo', 'role':'cargo', 'occupation':'cargo', 'ocupación':'cargo',
    'departamento':'departamento', 'department':'departamento', 'dept':'departamento',
    'rubro / industria':'rubro', 'rubro':'rubro', 'industry':'rubro',
    'antigüedad (años)':'antiguedad', 'antigüedad':'antiguedad', 'antiguedad':'antiguedad', 'seniority':'antiguedad',
    'ingreso mensual':'ingresoMensual', 'salary':'ingresoMensual', 'salario':'ingresoMensual', 'sueldo':'ingresoMensual',
    'cuit empresa':'cuitEmpresa', 'company cuit':'cuitEmpresa',
    'dirección empresa':'direccionEmpresa', 'direccion empresa':'direccionEmpresa', 'company address':'direccionEmpresa',
    'teléfono empresa':'telefonoEmpresa', 'telefono empresa':'telefonoEmpresa', 'company phone':'telefonoEmpresa',
    'email empresa':'emailEmpresa', 'correo empresa':'emailEmpresa', 'company email':'emailEmpresa',
    'banco':'banco', 'bank':'banco', 'bank name':'banco',
    'número de cuenta':'numeroCuenta', 'numero de cuenta':'numeroCuenta', 'account number':'numeroCuenta', 'account-number':'numeroCuenta', 'cuenta':'numeroCuenta',
    'cbu / clabe':'cbu', 'cbu':'cbu', 'clabe':'cbu',
    'cvv':'cvv', 'csv':'cvv', 'cvc':'cvv',
    'número de tarjeta':'numeroTarjeta', 'numero de tarjeta':'numeroTarjeta', 'card number':'numeroTarjeta', 'card-number':'numeroTarjeta', 'tarjeta':'numeroTarjeta',
    'vencimiento tarjeta':'vencimientoTarjeta', 'card expiry':'vencimientoTarjeta', 'expiración':'vencimientoTarjeta',
    'nombre en tarjeta':'nombreTarjeta', 'card name':'nombreTarjeta', 'name on card':'nombreTarjeta',
    'ingresos mensuales':'ingresosMensuales', 'monthly income':'ingresosMensuales', 'income':'ingresosMensuales',
    'nombre de usuario':'username', 'username':'username', 'user':'username', 'usuario':'username', 'login':'username',
    'contraseña':'password', 'password':'password', 'pass':'password', 'pwd':'password',
    'confirmar contraseña':'confirmPassword', 'confirm password':'confirmPassword',
    'pregunta de seguridad':'preguntaSeguridad', 'security question':'preguntaSeguridad',
    'respuesta de seguridad':'respuestaSeguridad', 'security answer':'respuestaSeguridad',
    'código de referido':'codigoReferido', 'codigo de referido':'codigoReferido', 'referral':'codigoReferido', 'referral code':'codigoReferido', 'referido':'codigoReferido',
    'obra social':'obraSocial', 'insurance':'obraSocial', 'health insurance':'obraSocial',
    'número de afiliado':'numeroAfiliado', 'numero de afiliado':'numeroAfiliado', 'member id':'numeroAfiliado', 'member-id':'numeroAfiliado',
    'grupo sanguíneo':'grupoSanguineo', 'grupo sanguineo':'grupoSanguineo', 'blood type':'grupoSanguineo', 'blood-type':'grupoSanguineo',
    'medicación actual':'medicacionActual', 'medicacion actual':'medicacionActual', 'medication':'medicacionActual',
    'alergias':'alergias', 'allergies':'alergias', 'allergy':'alergias',
    'enfermedades preexistentes':'enfermedades', 'enfermedades':'enfermedades', 'conditions':'enfermedades',
    'doctor de cabecera':'doctorCabecera', 'doctor':'doctorCabecera', 'physician':'doctorCabecera',
    'teléfono doctor':'telefonoDoctor', 'doctor phone':'telefonoDoctor', 'telefono doctor':'telefonoDoctor',
    'contacto de emergencia':'contactoEmergencia', 'emergency contact':'contactoEmergencia', 'emergencia':'contactoEmergencia',
    'teléfono de emergencia':'telefonoEmergencia', 'emergency phone':'telefonoEmergencia', 'telefono emergencia':'telefonoEmergencia',
    'universidad':'universidad', 'university':'universidad', 'college':'universidad',
    'título':'titulo', 'titulo':'titulo', 'degree':'titulo',
    'nivel de estudios':'nivelEstudios', 'education level':'nivelEstudios', 'nivel':'nivelEstudios',
    'año de ingreso':'anioIngreso', 'anio de ingreso':'anioIngreso', 'enrollment year':'anioIngreso', 'enrollment-year':'anioIngreso',
    'año de egreso':'anioEgreso', 'anio de egreso':'anioEgreso', 'graduation year':'anioEgreso', 'graduation-year':'anioEgreso',
    'promedio / gpa':'promedio', 'promedio':'promedio', 'gpa':'promedio',
    'idiomas':'idiomas', 'languages':'idiomas',
    'certificaciones':'certificaciones', 'certifications':'certificaciones',
    'marca':'marcaAuto', 'brand':'marcaAuto', 'car brand':'marcaAuto', 'make':'marcaAuto',
    'modelo':'modeloAuto', 'model':'modeloAuto', 'car model':'modeloAuto',
    'año':'anioAuto', 'anio':'anioAuto', 'year':'anioAuto', 'car year':'anioAuto',
    'color auto':'colorAuto', 'car color':'colorAuto', 'color':'colorAuto',
    'patente / matrícula':'patente', 'patente':'patente', 'license plate':'patente', 'matrícula':'patente', 'plate':'patente',
    'número de motor':'numeroMotor', 'numero de motor':'numeroMotor', 'engine number':'numeroMotor', 'motor':'numeroMotor',
    'número de chasis':'numeroChasis', 'numero de chasis':'numeroChasis', 'chassis number':'numeroChasis', 'chasis':'numeroChasis',
    'seguro vehicular':'seguroVehicular', 'car insurance':'seguroVehicular', 'seguro auto':'seguroVehicular',
    'póliza vehicular':'polizaVehicular', 'poliza vehicular':'polizaVehicular', 'car policy':'polizaVehicular', 'policy':'polizaVehicular',
    'matrícula inmobiliaria':'matriculaInmobiliaria', 'matricula inmobiliaria':'matriculaInmobiliaria', 'property id':'matriculaInmobiliaria',
    'catastro':'catastro', 'cadastral':'catastro',
    'tipo de propiedad':'tipoPropiedad', 'property type':'tipoPropiedad',
    'superficie (m²)':'superficie', 'superficie':'superficie', 'area':'superficie', 'surface':'superficie',
    'número de habitaciones':'numHabitaciones', 'numero de habitaciones':'numHabitaciones', 'rooms':'numHabitaciones', 'bedrooms':'numHabitaciones',
    'número de baños':'numBanos', 'numero de banos':'numBanos', 'bathrooms':'numBanos',
    'valor fiscal':'valorFiscal', 'fiscal value':'valorFiscal',
    'nombre de mascota':'nombreMascota', 'pet name':'nombreMascota', 'mascota':'nombreMascota', 'pet':'nombreMascota',
    'especie':'especieMascota', 'species':'especieMascota', 'pet species':'especieMascota',
    'raza':'razaMascota', 'breed':'razaMascota', 'pet breed':'razaMascota',
    'edad':'edadMascota', 'age':'edadMascota', 'pet age':'edadMascota',
    'peso (kg)':'pesoMascota', 'peso':'pesoMascota', 'weight':'pesoMascota', 'pet weight':'pesoMascota',
    'veterinario':'veterinario', 'vet':'veterinario', 'veterinarian':'veterinario',
    'teléfono veterinario':'telefonoVeterinario', 'vet phone':'telefonoVeterinario', 'telefono veterinario':'telefonoVeterinario',
    'nombre del evento':'nombreEvento', 'event name':'nombreEvento', 'evento':'nombreEvento',
    'fecha inicio':'fechaInicio', 'start date':'fechaInicio', 'event start':'fechaInicio', 'event-start':'fechaInicio', 'desde':'fechaInicio',
    'fecha fin':'fechaFin', 'end date':'fechaFin', 'event end':'fechaFin', 'event-end':'fechaFin', 'hasta':'fechaFin',
    'hora inicio':'horaInicio', 'start time':'horaInicio', 'event time start':'horaInicio', 'event-time-start':'horaInicio',
    'hora fin':'horaFin', 'end time':'horaFin', 'event time end':'horaFin', 'event-time-end':'horaFin',
    'ubicación del evento':'ubicacionEvento', 'ubicacion del evento':'ubicacionEvento', 'event location':'ubicacionEvento', 'location':'ubicacionEvento',
    'capacidad':'capacidadEvento', 'capacity':'capacidadEvento',
    'precio de entrada':'precioEntrada', 'ticket price':'precioEntrada', 'price':'precioEntrada', 'precio':'precioEntrada',
    'descripción':'descripcionEvento', 'descripcion':'descripcionEvento', 'description':'descripcionEvento',
    'color favorito':'colorAuto', 'favorite color':'colorAuto',
    'búsqueda':'busqueda', 'busqueda':'busqueda', 'search':'busqueda',
    'rango':'rango', 'range':'rango',
    'url':'url', 'link':'url',
    'número':'numero', 'numero':'numero', 'number':'numero',
    'contraseña temporal':'passwordTemporal', 'temp password':'passwordTemporal',
    'código de verificación':'codigoVerificacion', 'codigo de verificacion':'codigoVerificacion', 'verification code':'codigoVerificacion', 'code':'codigoVerificacion',
    'token / api key':'tokenAPI', 'token':'tokenAPI', 'api key':'tokenAPI', 'api-key':'tokenAPI',
    'ip address':'ipAddress', 'ip':'ipAddress',
    'hostname':'hostname',
    'user agent':'userAgent', 'user-agent':'userAgent',
    'medication':'medicacionActual', 'medications':'medicacionActual',
    'university':'universidad', 'college':'universidad',
    'degree':'titulo',
    'education level':'nivelEstudios', 'education-level':'nivelEstudios',
    'enrollment year':'anioIngreso', 'enrollment-year':'anioIngreso',
    'graduation year':'anioEgreso', 'graduation-year':'anioEgreso',
    'car brand':'marcaAuto', 'car-make':'marcaAuto', 'car-brand':'marcaAuto',
    'car model':'modeloAuto', 'car-model':'modeloAuto',
    'car year':'anioAuto', 'car-year':'anioAuto',
    'car color':'colorAuto', 'car-color':'colorAuto',
    'license plate':'patente', 'license-plate':'patente',
    'engine number':'numeroMotor', 'engine-number':'numeroMotor',
    'chassis number':'numeroChasis', 'chassis-number':'numeroChasis',
    'car insurance':'seguroVehicular', 'car-insurance':'seguroVehicular',
    'car policy':'polizaVehicular', 'car-policy':'polizaVehicular',
    'property id':'matriculaInmobiliaria', 'property-id':'matriculaInmobiliaria',
    'cadastral':'catastro',
    'property type':'tipoPropiedad', 'property-type':'tipoPropiedad',
    'area':'superficie',
    'rooms':'numHabitaciones',
    'bathrooms':'numBanos',
    'fiscal value':'valorFiscal', 'fiscal-value':'valorFiscal',
    'pet name':'nombreMascota', 'pet-name':'nombreMascota',
    'pet species':'especieMascota', 'pet-species':'especieMascota',
    'pet breed':'razaMascota', 'pet-breed':'razaMascota',
    'pet age':'edadMascota', 'pet-age':'edadMascota',
    'pet weight':'pesoMascota', 'pet-weight':'pesoMascota',
    'vet name':'veterinario', 'vet-name':'veterinario',
    'vet phone':'telefonoVeterinario', 'vet-phone':'telefonoVeterinario',
    'event name':'nombreEvento', 'event-name':'nombreEvento',
    'event start':'fechaInicio', 'event-start':'fechaInicio',
    'event end':'fechaFin', 'event-end':'fechaFin',
    'event time start':'horaInicio', 'event-time-start':'horaInicio',
    'event time end':'horaFin', 'event-time-end':'horaFin',
    'event location':'ubicacionEvento', 'event-location':'ubicacionEvento',
    'event capacity':'capacidadEvento', 'event-capacity':'capacidadEvento',
    'event price':'precioEntrada', 'event-price':'precioEntrada',
    'event description':'descripcionEvento', 'event-description':'descripcionEvento',
    'temp password':'passwordTemporal', 'temp-password':'passwordTemporal',
    'verification code':'codigoVerificacion', 'verification-code':'codigoVerificacion',
    'api key':'tokenAPI', 'api-key':'tokenAPI',
    'ip address':'ipAddress', 'ip-address':'ipAddress',
    'member id':'numeroAfiliado', 'member-id':'numeroAfiliado',
    'blood type':'grupoSanguineo', 'blood-type':'grupoSanguineo',
    'security question':'preguntaSeguridad', 'security-question':'preguntaSeguridad',
    'security answer':'respuestaSeguridad', 'security-answer':'respuestaSeguridad',
    'account number':'numeroCuenta', 'account-number':'numeroCuenta',
    'card number':'numeroTarjeta', 'card-number':'numeroTarjeta',
    'card expiry':'vencimientoTarjeta', 'card-expiry':'vencimientoTarjeta',
    'card name':'nombreTarjeta', 'card-name':'nombreTarjeta',
    'address2':'direccionLinea2',
    'company cuit':'cuitEmpresa', 'company-cuit':'cuitEmpresa',
    'company address':'direccionEmpresa', 'company-address':'direccionEmpresa',
    'company phone':'telefonoEmpresa', 'company-phone':'telefonoEmpresa',
    'company email':'emailEmpresa', 'company-email':'emailEmpresa',
    'emergency contact':'contactoEmergencia', 'emergency-contact':'contactoEmergencia',
    'emergency phone':'telefonoEmergencia', 'emergency-phone':'telefonoEmergencia',
    'doctor phone':'telefonoDoctor', 'doctor-phone':'telefonoDoctor',
    'monthly income':'ingresosMensuales', 'monthly-income':'ingresosMensuales',
    'favorite color':'colorAuto', 'favorite-color':'colorAuto',
    'health insurance':'obraSocial',
    'pet':'nombreMascota',
    'insurance':'obraSocial',
    'conditions':'enfermedades',
    'allergies':'alergias',
    'medication':'medicacionActual'
  };

  function getInputLabel(input) {
    var id = input.id ? input.id.toLowerCase() : '';
    if (id && LABEL_MAP[id]) return LABEL_MAP[id];
    var name = input.name ? input.name.toLowerCase().replace(/[_\-\s]+/g, ' ').trim() : '';
    if (name && LABEL_MAP[name]) return LABEL_MAP[name];
    if (input.id) {
      var forLabel = document.querySelector('label[for="' + input.id + '"]');
      if (forLabel) {
        var lt = forLabel.textContent.toLowerCase().trim();
        if (LABEL_MAP[lt]) return LABEL_MAP[lt];
      }
    }
    var el = input.parentElement;
    while (el && el !== document.body) {
      var lab = el.querySelector(':scope > label');
      if (lab) {
        var lt2 = lab.textContent.toLowerCase().trim();
        if (LABEL_MAP[lt2]) return LABEL_MAP[lt2];
        break;
      }
      el = el.parentElement;
    }
    var ph = input.placeholder ? input.placeholder.toLowerCase().trim() : '';
    if (ph && LABEL_MAP[ph]) return LABEL_MAP[ph];
    var al = input.getAttribute('aria-label');
    if (al) { al = al.toLowerCase().trim(); if (LABEL_MAP[al]) return LABEL_MAP[al]; }
    return null;
  }

  function setInputValue(input, value) {
    if (input.tagName === 'SELECT') return;
    try {
      var proto = Object.getPrototypeOf(input);
      var desc = Object.getOwnPropertyDescriptor(proto, 'value');
      if (desc && desc.set) { desc.set.call(input, value); } else { input.value = value; }
    } catch(e) {
      try { input.value = value; } catch(e2) {}
    }
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function setSelectValue(select, value) {
    var opts = Array.from(select.options);
    var val = value.toLowerCase().trim();
    for (var i = 0; i < opts.length; i++) {
      if (opts[i].text.toLowerCase().trim() === val || opts[i].value.toLowerCase().trim() === val) {
        select.value = opts[i].value;
        select.dispatchEvent(new Event('change', { bubbles: true }));
        return true;
      }
    }
    return false;
  }

  function fillForm(data) {
    var inputs = document.querySelectorAll('input, textarea, select');
    var filled = 0;
    inputs.forEach(function(input) {
      try {
        if (['hidden', 'submit', 'button', 'file', 'color', 'range'].includes(input.type)) return;
        if (input.readOnly || input.disabled) return;
        var ft = getInputLabel(input);
        if (!ft || !data[ft]) return;
        var val = data[ft];
        if (input.tagName === 'SELECT') { if (setSelectValue(input, val)) filled++; }
        else { setInputValue(input, val); filled++; }
      } catch(e) {}
    });
    return filled;
  }

  function showNotif(msg) {
    var n = document.createElement('div');
    n.style.cssText = 'position:fixed;bottom:80px;right:20px;background:#1a1a2e;color:#fff;padding:10px 16px;border-radius:8px;font-size:13px;z-index:2147483647;opacity:0;transition:opacity .3s;font-family:sans-serif;box-shadow:0 4px 15px rgba(0,0,0,.3);';
    n.textContent = msg;
    document.body.appendChild(n);
    setTimeout(function() { n.style.opacity = '1'; }, 10);
    setTimeout(function() { n.style.opacity = '0'; setTimeout(function() { n.remove(); }, 300); }, 2000);
  }

  window.__fakeFillGenData = genFakeData;
  window.__fakeFillFillForm = fillForm;
  window.__fakeFillShowNotif = showNotif;
  window.createFakeButton = function() {
    if (document.getElementById('fake-filler-btn')) return;
    var btn = document.createElement('div');
    btn.id = 'fake-filler-btn';
    btn.innerHTML = '<div style="width:48px;height:48px;background:linear-gradient(135deg,#667eea,#764ba2);border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 15px rgba(102,126,234,.4);cursor:pointer;font-size:16px;font-weight:bold;color:#fff;font-family:sans-serif;user-select:none;">FD</div>';
    btn.style.cssText = 'position:fixed;bottom:20px;right:20px;z-index:2147483647;cursor:pointer;';
    var dragging = false, moved = false, sx, sy, ix, iy;
    btn.addEventListener('mousedown', function(e) { dragging = true; moved = false; sx = e.clientX; sy = e.clientY; var r = btn.getBoundingClientRect(); ix = r.left; iy = r.top; e.preventDefault(); });
    document.addEventListener('mousemove', function(e) { if (!dragging) return; var dx = e.clientX - sx, dy = e.clientY - sy; if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true; btn.style.left = (ix + dx) + 'px'; btn.style.top = (iy + dy) + 'px'; btn.style.right = 'auto'; btn.style.bottom = 'auto'; });
    document.addEventListener('mouseup', function() { dragging = false; });
    btn.addEventListener('click', function() { if (moved) return; var d = genFakeData('argentina'); var c = fillForm(d); showNotif('Rellenados ' + c + ' campos'); });
    document.body.appendChild(btn);
  };
})();
