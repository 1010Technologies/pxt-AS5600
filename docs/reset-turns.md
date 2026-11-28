# AS5600 reset turns

Start counting turns again from 0, keeping the zero point.

```sig
AS5600.resetTurns()
```

## Example

Press button B to start counting turns again.

```blocks
AS5600.setZero()
input.onButtonPressed(Button.B, function () {
    AS5600.resetTurns()
})
basic.forever(function () {
    basic.showNumber(AS5600.turns())
})
```

## See also

[turns](./turns), [total angle](./total-angle)

```package
AS5600=github:1010technologies/pxt-AS5600
```
