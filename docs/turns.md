# AS5600 turns

The number of whole turns from the zero point. It is negative when the magnet has turned the other way.

```sig
AS5600.turns()
```

## Returns

* a whole number of turns.

## Example

This example shows the number of whole turns on the LED screen.

```blocks
AS5600.setZero()
AS5600.trackTurns()
basic.forever(function () {
    basic.showNumber(AS5600.turns())
})
```

## See also

[total angle](./total-angle), [reset turns](./reset-turns)

```package
AS5600=github:1010technologies/pxt-AS5600
```
