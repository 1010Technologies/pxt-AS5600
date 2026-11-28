# AS5600 count turns in the background

Read the sensor 100 times a second in the background, whenever the program pauses, so no whole turn is missed even when **total angle** is read rarely. Without it, read **total angle** or **turns** at least twice per half turn. Either way, **total angle** and **turns** read the sensor themselves every time they are used.

```sig
AS5600.trackTurns()
```

## Example

This example sends the number of turns once a second.

```blocks
AS5600.setZero()
AS5600.trackTurns()
basic.forever(function () {
    serial.writeValue("turns", AS5600.turns())
    basic.pause(1000)
})
```

## See also

[total angle](./total-angle), [turns](./turns)

```package
AS5600=github:1010technologies/pxt-AS5600
```
