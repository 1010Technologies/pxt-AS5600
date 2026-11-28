# AS5600 total angle

The angle in degrees counted over many turns: 360 after one full turn, 720 after two, and below 0 when turned back past the zero point.

```sig
AS5600.totalAngle()
```

## Returns

* a number of degrees (with decimals), positive or negative.

## Example

This example sends the total angle 20 times a second -- often enough that no turn is missed.

```blocks
AS5600.setZero()
basic.forever(function () {
    serial.writeValue("total", AS5600.totalAngle())
    basic.pause(50)
})
```

## See also

[turns](./turns), [count turns in the background](./track-turns), [reset turns](./reset-turns)

```package
AS5600=github:1010technologies/pxt-AS5600
```
