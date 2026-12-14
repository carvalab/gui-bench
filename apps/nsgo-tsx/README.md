# gui-bench in NSGo TSX

The dashboard of `apps/shared/dashboard.rs` in TSX, built by NSGo TSX into an NSGo app.

- `App.tsx` mounts the app; `src/Dashboard.tsx` is the `app` scenario, `src/OrderList.tsx` the
  `list` scenario in NSGo's `List`, and `src/data.ts` the spec's data.
- `main.go` embeds the TSX, reads `--scenario` and `--rows` (a TSX app has no arguments), and
  hands them to the TSX as `guibench/native` (`native.go`).
- `build.sh` runs `go tool nsgo build -target linux_x64`, which compiles the TSX ahead, and puts
  the binary at `target/release/nsgo-tsx-bench`.

The app builds against NSGo v0.6.0 from the module proxy and the NSGo TSX checkout at
`Work/nsgo-tsx` (commit 2c39ea8), which go.mod's `replace` names: NSGo TSX has no tagged
release yet.
