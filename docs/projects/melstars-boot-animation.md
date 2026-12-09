# Melstars

Sometimes the reason to write software is simply that rotating stars leaving trails of glowing fire are fun to watch. And if the computer is going to spend time booting anyway, why not make that time a little more entertaining?

Melstars brings an existing JavaScript animation into a native Plymouth boot splash. A small C effects library projects rotating 3D stars into per-view diffusion buffers, producing a green-to-red glow against black.

## Don't reboot to tune an animation

The same effects library drives an SDL3 previewer. That separation lets the animation be developed and watched as an ordinary desktop application while Plymouth retains ownership of the actual early-userspace display path. No kernel patch or direct graphics-device ownership is needed.

The project includes Debian packaging, effect tests and boot diagnostics. It also offers a bounded optional boot hold while local infrastructure warms up.

A little visual indulgence, with all the engineering needed to make it behave politely during boot.

[Repository](https://github.com/meleneth/melstars-boot-animation) · [All projects](/projects/)
