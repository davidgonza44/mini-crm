# UC-01- Gestionar contactos

## Actor Principal
Usuario

## Objetivo
Permitir al usuario administrar los contactos registrados en el crm

## Descripcion
Permite al usuario registar consultar,
actualizar y eliminar informacion de contactos en el sistema.

## Precondiciones
El usuario tiene acceso al CRM

## Flujo Principal
1. El usuario entra a la seccion de contactos
2. El sistema muestra el listado de contactos
3. El usuario pulsa crear nuevo contacto e ingresa datos acerca del contacto
4. El sistema valida los datos, guarda el registro y muestra la confirmacion

## Exceppciones
3a. Datos Invalidos: Si el formato del correo es incorrecto o faltan campos obligatorios,
el sistema muestra un mensaje de alerta y no se guarda el registro

## Postcondiciones
El contacto queda almacenado y guardado