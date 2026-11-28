# AS5600 magnet is

Check the magnet: **detected** (seen, and neither too weak nor too strong), **missing**, **too weak** (too far from the chip) or **too strong** (too close).

```sig
AS5600.magnetIs(AS5600Magnet.Detected)
```

## Parameters

* **state**: **detected**, **missing**, **too weak** or **too strong**

## Returns

* a boolean: **true** if the magnet is in that state.

## Example

This example helps place the magnet at the right distance (about 0.5 to 3 mm).

```blocks
basic.forever(function () {
    if (AS5600.magnetIs(AS5600Magnet.TooWeak)) {
        basic.showString("FAR")
    } else if (AS5600.magnetIs(AS5600Magnet.TooStrong)) {
        basic.showString("NEAR")
    } else if (AS5600.magnetIs(AS5600Magnet.Detected)) {
        basic.showIcon(IconNames.Yes)
    }
})
```

## See also

[magnet detected](./magnet-detected), [magnet strength](./magnitude)

```package
AS5600=github:1010technologies/pxt-AS5600
```
