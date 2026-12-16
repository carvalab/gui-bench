# gui-bench in NSGo TSX

The dashboard of `apps/shared/dashboard.rs` in TSX, built by NSGo TSX into an NSGo app.

- `App.tsx` mounts the app; `src/Dashboard.tsx` is the `app` scenario, `src/OrderList.tsx` the
  `list` scenario in NSGo's `List`, and `src/data.ts` the spec's data.
- `main.go` embeds the TSX, reads `--scenario` and `--rows` (a TSX app has no arguments), and
  hands them to the TSX as `guibench/native` (`native.go`).
- `build.sh` runs `go tool nsgo build` for the host, which compiles the TSX ahead, and puts
  the binary at `target/release/nsgo-tsx-bench`. On macOS the build is a `gui-bench.app` bundle.

The app pins NSGo at `a29f5f516` and NSGo TSX at `ac4b30267`, both on their main branch.
