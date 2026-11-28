# AS5600 raw angle

The raw reading from the chip, from 0 to 4095 (4096 steps for one full turn), before the zero point and direction are applied.

```sig
AS5600.rawAngle()
```

## Returns

* a number from 0 to 4095.

## Example

This example sends the raw reading to the serial console 10 times a second.

```blocks
basic.forever(function () {
    serial.writeValue("raw", AS5600.rawAngle())
    basic.pause(100)
})
```

## See also

[angle](./angle), [set zero here](./set-zero)

```package
AS5600=github:1010technologies/pxt-AS5600
```
