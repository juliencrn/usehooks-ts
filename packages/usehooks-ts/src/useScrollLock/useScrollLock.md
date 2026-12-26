A custom hook for locking and unlocking scroll.

It can be used when you need to automatically lock the scroll, like for a modal or a sidebar.
You can also use it to manually lock and unlock the scroll by disabling the `autoLock` feature.

By default, `widthReflow` adds scrollbar compensation to the target's existing
right padding, including fractional pixel values. Unlocking restores the original
inline padding. Set `widthReflow: false` to leave padding unchanged.
