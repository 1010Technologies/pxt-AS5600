# AS5600 magnet detected

Check whether the chip sees a magnet (even one that is too weak or too strong).

```sig
AS5600.magnetDetected()
```

## Returns

* a boolean: **true** if a magnet is detected, **false** if not.

## Example

This example waits until a magnet is placed over the chip.

```blocks
while (!(AS5600.magnetDetected())) {
    basic.showIcon(IconNames.No)
    basic.pause(200)
}
basic.showIcon(IconNames.Yes)
```

## See also

[magnet is](./magnet-is), [magnet gain](./gain)

```package
AS5600=github:1010technologies/pxt-AS5600
```
