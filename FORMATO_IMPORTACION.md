# Mi Garaje — formato de importación de documentos (JSON)

Mi Garaje puede importar un JSON preparado después de analizar los documentos fuera de la aplicación. La importación muestra primero una **vista previa editable** del JSON y solicita confirmación. La importación **añade** registros y no sustituye la base de datos existente.

## Estructura recomendada

El archivo debe ser un objeto JSON con una o varias listas. Las listas admitidas son:

- `vehiculos`
- `mantenimientos`
- `repostajes`
- `itv`
- `seguros`
- `neumaticos`
- `gastos`
- `baterias`
- `averias`
- `accidentes`
- `desgaste`

Ejemplo mínimo:

```json
{
  "version": 1,
  "vehiculos": [
    {
      "plate": "0307FYM",
      "vin": "WF0EXXGCDE7S02077",
      "make": "Ford",
      "model": "Focus C-Max",
      "engine": 1753,
      "power": 116,
      "fuel": "Diésel",
      "registrationDate": "2007-12-20"
    }
  ],
  "itv": [
    {
      "plate": "0307FYM",
      "inspectionDate": "2026-12-09",
      "expiryDate": "2027-12-27",
      "km": 390492,
      "result": "Favorable",
      "defects": "",
      "station": ""
    }
  ]
}
```

## Reglas

1. Las fechas deben ir en formato `AAAA-MM-DD` siempre que sea posible.
2. Usa los nombres de campo que aparecen en los formularios de Mi Garaje. Por ejemplo: `inspectionDate`, `expiryDate`, `km`, `result`, `liters`, `fuelPrice`, `amount`, `cost`, `vehicleId`, `plate` y `vin`.
3. Para vincular registros a un coche, incluye su `vehicleId`; si no lo tienes, incluye `plate` o `vin` para que la aplicación intente localizarlo.
4. No inventes datos. Si un dato no figura en el documento o no puede confirmarse, omítelo o déjalo vacío.
5. Se omiten duplicados detectables. Los registros nuevos se guardan junto a los anteriores.
6. Si un registro no puede vincularse a un vehículo, se importa sin vehículo y queda marcado para revisión.
7. Los documentos originales no se generan a partir del JSON: adjúntalos al registro desde la aplicación si quieres conservarlos allí.

## Compatibilidad con resumen individual

También se aceptan resúmenes individuales con un campo `tipo`, por ejemplo `"tipo": "vehiculo"`, `"tipo": "itv"`, `"tipo": "repostaje"`, `"tipo": "mantenimiento"`, `"tipo": "seguro"` o `"tipo": "neumaticos"`. Para lotes de varios documentos, se recomienda siempre la estructura con listas.

## Pólizas analizadas

También se admite el formato de resumen de póliza generado por ChatGPT con `formato: "mi_garaje_importacion"`, campos `vehiculo` y `seguro`, y `instrucciones_importacion`. La aplicación transforma esos datos a la sección Seguros, vincula el vehículo por matrícula y prepara el gasto anual indicado si viene incluido. Revisa y edita la vista previa antes de confirmar. La prima del seguro se contabiliza desde el propio registro de Seguro; no se debe crear un segundo gasto manual por el mismo recibo.


## Dónde está el importador

En la aplicación, abre la opción **Importar datos** del menú lateral. El importador no está dentro de Ajustes.
