# AS5600 set zero here

Make the magnet's present position the zero point (0 degrees). This is how to "tare" the sensor: afterwards **angle** and **total angle** are measured from this position, so a program never subtracts a start angle from them. Turn counting starts again from 0.

The zero point is kept only while the program runs. Nothing is written to the chip, so the chip's one-time settings can never be changed by mistake.

```sig
AS5600.setZero()
```

## Example

Press button A to make the present position 0 degrees.

```blocks
input.onButtonPressed(Button.A, function () {
    AS5600.setZero()
})
basic.forever(function () {
    basic.showNumber(Math.round(AS5600.angle()))
})
```

## See also

[angle](./angle), [reset turns](./reset-turns)

```package
AS5600=github:1010technologies/pxt-AS5600
```
