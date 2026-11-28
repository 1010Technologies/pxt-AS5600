# AS5600 angle increases

Choose which way of turning makes the angle go up, looking at the chip side of the board. **Clockwise** is the chip's own direction.

```sig
AS5600.setDirection(AS5600Direction.Clockwise)
```

## Parameters

* **direction**: **clockwise** or **counterclockwise**

## Example

This example counts up when the magnet turns counterclockwise.

```blocks
AS5600.setDirection(AS5600Direction.Counterclockwise)
AS5600.setZero()
basic.forever(function () {
    basic.showNumber(Math.round(AS5600.angle()))
})
```

## See also

[angle](./angle), [set zero here](./set-zero)

```package
AS5600=github:1010technologies/pxt-AS5600
```
