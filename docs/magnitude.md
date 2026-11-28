# AS5600 magnet strength

The strength of the magnetic field the chip measures, from 0 to 4095.

```sig
AS5600.magnitude()
```

## Returns

* a number from 0 to 4095.

## Example

This example sends the field strength to the serial console.

```blocks
basic.forever(function () {
    serial.writeValue("strength", AS5600.magnitude())
    basic.pause(500)
})
```

## See also

[magnet gain](./gain), [magnet is](./magnet-is)

```package
AS5600=github:1010technologies/pxt-AS5600
```
