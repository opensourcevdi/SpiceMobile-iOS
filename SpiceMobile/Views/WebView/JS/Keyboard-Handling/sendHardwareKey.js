//
//  sendHardwareKey.js
//  SpiceMobile
//
//  Created by Lennard Siegel on 04.12.26.
//

// Reicht eine Taste der externen Tastatur positionsgetreu (keyCode/code) als keydown bzw. keyup weiter.
// Das Tastaturlayout der VM bestimmt dadurch das Zeichen (z. B. ö statt ;).
(function(){
    __KEYBOARD_HELPERS__

    var isDown = __DOWN__;
    var keys = __KEYS__;    // [[key, code, keyCode], ...]
    var held = __HELD__;    // physisch gehaltene Modifier

    var target = findTarget();
    focusTarget(target);
    var sticky = getMods();
    var mods = {
        shift: held.shift || sticky.shift,
        ctrl: held.ctrl || sticky.ctrl,
        alt: held.alt || sticky.alt,
        meta: held.meta || sticky.meta
    };

    var kb = window.SpiceKeyboard;
    var useSpice = false;
    try { useSpice = !!kb && typeof kb.sendKeyDown === 'function' && typeof kb.sendKeyUp === 'function'; } catch (_) {}

    keys.forEach(function (k) {
        if (useSpice) {
            try { isDown ? kb.sendKeyDown(k[2]) : kb.sendKeyUp(k[2]); return; } catch (_) {}
        }
        dispatchKey(target, isDown ? 'keydown' : 'keyup', k[0], k[1], k[2], mods);
    });
})();
