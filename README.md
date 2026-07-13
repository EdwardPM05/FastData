# FastData

Rellena formularios web mas rapido con datos ficticios realistas para 10 paises de America Latina y Espana/Portugal.

## Caracteristicas

- **10 paises soportados:** Argentina, Chile, Colombia, Mexico, Peru, Uruguay, Espana, Brasil, Paraguay y Bolivia
- **Datos localizados:** Nombres, direcciones, telefonos, documentos (DNI, CUIT, RFC, RUT, CPF, cedula, etc.), bancos, universidades y mas
- **Deteccion inteligente de campos:** Identifica inputs por `id`, `name`, `label`, `placeholder` y `aria-label`
- **Compatible con React/Vue:** Utiliza descriptores de prototype para evitar la interceptacion de inputs controlados
- **Boton flotante arrastrable:** Opcion de inyectar un boton "FD" en cualquier pagina para rellenar formularios con un clic
- **Limpiar campos:** Limpia todos los formularios de la pagina actual
- **Notificaciones:** Muestra un toast con la cantidad de campos rellenados

## Campos soportados

### Datos Personales
| Campo | Descripcion |
| ----- | ----------- |
| Nombre | Nombre de pila |
| Apellido | Apellido |
| Nombre Completo | Nombre + Apellido |
| DNI | Documento Nacional de Identidad |
| Carnet de Extranjeria | Carnet para extranjeros |
| Pasaporte | Numero de pasaporte |
| RUT | Registro Unico Tributario (Chile) |
| Cedula | Cedula de identidad |
| RFC | Registro Federal de Contribuyentes (Mexico) |
| CUIT / CUIL | Codigo Unico de Identificacion Tributaria (Argentina) |
| INE / IFE | Credencial de elector (Mexico) |
| Fecha de Nacimiento | Formato date (YYYY-MM-DD) |
| Genero | Masculino / Femenino / Otro |
| Nacionalidad | Pais de nacionalidad |

### Contacto
| Campo | Descripcion |
| ----- | ----------- |
| Email | Correo electronico principal |
| Email Alternativo | Correo electronico secundario |
| Telefono | Numero de telefono fijo |
| Telefono Movil | Numero de celular |
| Telefono Trabajo | Telefono laboral |
| Telefono Casa | Telefono residencial |
| Fax | Numero de fax |
| WhatsApp | Numero de WhatsApp |
| Sitio Web | URL personal o de negocio |
| LinkedIn | Perfil de LinkedIn |
| Twitter / X | Usuario de Twitter/X |
| Instagram | Usuario de Instagram |

### Direccion
| Campo | Descripcion |
| ----- | ----------- |
| Direccion | Calle y numero |
| Direccion Linea 2 | Piso, depto, etc. |
| Ciudad | Ciudad |
| Localidad | Localidad o barrio |
| Provincia / Estado | Provincia o estado |
| Codigo Postal | Codigo postal |
| Pais | Nombre del pais |
| Pais (Select) | Selector de pais |
| Referencia / Indicaciones | Indicaciones adicionales |
| Latitud | Coordenada latitude |
| Longitud | Coordenada longitude |

### Datos Laborales
| Campo | Descripcion |
| ----- | ----------- |
| Empresa | Nombre de la empresa |
| Cargo / Posicion | Puesto de trabajo |
| Departamento | Departamento |
| Rubro / Industria | Sector de actividad |
| Antiguedad (anos) | Anos en la empresa |
| Ingreso Mensual | Salario mensual |
| CUIT Empresa | CUIT de la empresa |
| Direccion Empresa | Domicilio laboral |
| Telefono Empresa | Telefono de la empresa |
| Email Empresa | Correo de la empresa |
| Sector | Tecnologia, Salud, Finanzas, etc. |

### Datos Financieros
| Campo | Descripcion |
| ----- | ----------- |
| Banco | Nombre del banco |
| Numero de Cuenta | Numero de cuenta bancaria |
| CBU / CLABE | CBU (Argentina) o CLABE (Mexico) |
| CVV | Codigo de seguridad de tarjeta |
| Numero de Tarjeta | Numero de tarjeta de credito/debito |
| Vencimiento Tarjeta | MM/AA de vencimiento |
| Nombre en Tarjeta | Nombre impreso en la tarjeta |
| CUIT / CUIL Personal | CUIT personal |
| Ingresos Mensuales | Ingresos mensuales |

### Usuario / Cuenta
| Campo | Descripcion |
| ----- | ----------- |
| Nombre de Usuario | Username |
| Contrasena | Password |
| Confirmar Contrasena | Confirmacion de password |
| Pregunta de Seguridad | Pregunta de seguridad |
| Respuesta de Seguridad | Respuesta a pregunta de seguridad |
| Codigo de Referido | Codigo de referido/invitacion |

### Datos Medicos
| Campo | Descripcion |
| ----- | ----------- |
| Obra Social | Nombre de la obra social/prepaga |
| Numero de Afiliado | Numero de afiliado |
| Grupo Sanguineo | A+, A-, B+, B-, AB+, AB-, O+, O- |
| Medicacion Actual | Medicacion en curso |
| Alergias | Alergias conocidas |
| Enfermedades Preexistentes | Condiciones medicas |
| Doctor de Cabecera | Medico de cabecera |
| Telefono Doctor | Telefono del medico |
| Contacto de Emergencia | Nombre del contacto de emergencia |
| Telefono de Emergencia | Telefono de emergencia |

### Educacion
| Campo | Descripcion |
| ----- | ----------- |
| Universidad | Nombre de la universidad |
| Titulo | Titulo obtenido |
| Nivel de Estudios | Primario, Secundario, Terciario, Universitario, Posgrado, Doctorado |
| Ano de Ingreso | Ano de ingreso a la universidad |
| Ano de Egreso | Ano de egreso |
| Promedio / GPA | Promedio general |
| Idiomas | Idiomas que habla |
| Certificaciones | Certificaciones obtenidas |

### Vehiculo
| Campo | Descripcion |
| ----- | ----------- |
| Marca | Marca del vehiculo |
| Modelo | Modelo del vehiculo |
| Ano | Ano de fabricacion |
| Color | Color del vehiculo |
| Patente / Matricula | Numero de patente |
| Numero de Motor | Numero de motor |
| Numero de Chasis | Numero de chasis |
| Seguro Vehicular | Aseguradora |
| Poliza Vehicular | Numero de poliza |

### Propiedad / Inmueble
| Campo | Descripcion |
| ----- | ----------- |
| Matricula Inmobiliaria | Numero de matricula |
| Catastro | Numero de catastro |
| Tipo de Propiedad | Casa, Departamento, Terreno, Local Comercial, Oficina |
| Superficie (m2) | Metros cuadrados |
| Numero de Habitaciones | Cantidad de habitaciones |
| Numero de Banos | Cantidad de banos |
| Valor Fiscal | Valor fiscal del inmueble |

### Mascota
| Campo | Descripcion |
| ----- | ----------- |
| Nombre de Mascota | Nombre de la mascota |
| Especie | Perro, Gato, Ave, Pez |
| Raza | Raza de la mascota |
| Edad | Edad en anos |
| Peso (kg) | Peso en kilogramos |
| Veterinario | Nombre del veterinario |
| Telefono Veterinario | Telefono del veterinario |

### Evento / Reserva
| Campo | Descripcion |
| ----- | ----------- |
| Nombre del Evento | Nombre del evento |
| Fecha Inicio | Fecha de inicio |
| Fecha Fin | Fecha de finalizacion |
| Hora Inicio | Hora de inicio |
| Hora Fin | Hora de finalizacion |
| Ubicacion del Evento | Lugar del evento |
| Capacidad | Capacidad maxima |
| Precio de Entrada | Precio de la entrada |
| Descripcion | Descripcion del evento |

### Otros Campos
| Campo | Descripcion |
| ----- | ----------- |
| Busqueda | Campo de busqueda (search) |
| URL | direccion web |
| Numero | Campo numerico |
| Contrasena Temporal | Password temporal |
| Codigo de Verificacion | Codigo OTP o de verificacion |
| Token / API Key | Clave de API |
| IP Address | Direccion IP |
| Hostname | Nombre de host |
| User Agent | String de User Agent |

## Instalacion

1. Abre Chrome y navega a `chrome://extensions/`
2. Activa el **Modo desarrollador** (esquina superior derecha)
3. Haz clic en **"Cargar descomprimida"**
4. Selecciona la carpeta del proyecto

No se necesita instalar dependencias ni ejecutar ningun comando de build.

## Uso

1. Navega a cualquier pagina que contenga formularios
2. Haz clic en el icono de FastData en la barra de herramientas
3. Selecciona el **pais** deseado en el dropdown
4. Haz clic en **"Rellenar campos"** para auto-rellenar todos los formularios reconocidos
5. Opcionalmente, activa el **"Boton flotante"** para rellenar formularios desde la pagina sin abrir el popup

## Estructura del proyecto

```
FastData/
  manifest.json      # Configuracion Chrome Extension Manifest V3
  fill.js            # Motor principal: datos por pais, generacion de datos, relleno de formularios
  popup.html         # Interfaz del popup de la extension
  popup.js           # Controlador del popup
  logo.png           # Logo de la extension
  icons/             # Iconos (16x16, 48x48, 128x128)
```

## Permisos

| Permiso       | Descripcion                                      |
| ------------- | ------------------------------------------------ |
| `activeTab`   | Acceso a la pestana activa                       |
| `scripting`   | Inyectar scripts en paginas web                  |
| `storage`     | Persistir la seleccion de pais entre sesiones    |

## Version

1.0.3

## Licencia

MIT
