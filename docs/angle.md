# AS5600 angle

The angle of the magnet in degrees, from 0 up to (not including) 360, measured from the zero point in the chosen direction.

```sig
AS5600.angle()
```

## Returns

* a number of degrees, 0 to less than 360. It has decimals: one step of the chip is about 0.088 degrees.

## Example

This example makes the starting position 0 degrees, then shows the angle on the LED screen.

```blocks
AS5600.setZero()
basic.forever(function () {
    basic.showNumber(Math.round(AS5600.angle()))
})
```

## See also

[set zero here](./set-zero), [angle increases](./set-direction), [total angle](./total-angle)

```package
AS5600=github:1010technologies/pxt-AS5600
```
