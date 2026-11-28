# AS5600 magnet gain

The chip's automatic gain, from 0 to 255 (0 to 128 when the chip runs on 3.3 V). A low number means a strong magnet and a high number a weak one; about the middle is best.

```sig
AS5600.gain()
```

## Returns

* a number from 0 to 255.

## Example

This example sends the gain to the serial console while you move the magnet.

```blocks
basic.forever(function () {
    serial.writeValue("gain", AS5600.gain())
    basic.pause(500)
})
```

## See also

[magnet strength](./magnitude), [magnet is](./magnet-is)

```package
AS5600=github:1010technologies/pxt-AS5600
```
