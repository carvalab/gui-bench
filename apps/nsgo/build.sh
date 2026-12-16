#!/bin/sh
# Builds the NSGo app for the host into target/release/.
#
# NSGo is Go: the app builds with the Go toolchain, without cgo (NSGo loads GTK 4 or AppKit with
# purego at run time). On Linux it builds as `go build`, the flags those of a release build
# without `-s -w`, so the binary keeps its symbols for profiling, as the Cargo apps keep debug
# info. On macOS `go tool nsgo build` writes the signed `.app` bundle NSGo's docs use.
#
# GTK takes the Wayland app id from the executable's name, so on Linux the binary is
# target/release/gui-bench.nsgo and target/release/nsgo-bench is a link to it. On macOS
# target/release/nsgo-bench is a launcher that execs the bundle's executable.
#
# Needs Go 1.27.5 or later (go.mod).
set -eu
cd "$(dirname "$0")"

if [ "$(GOTOOLCHAIN=local go env GOSUMDB)" = "off" ]; then
	export GOSUMDB=sum.golang.org
fi
export GOTOOLCHAIN="${GOTOOLCHAIN:-auto}"

goos=$(go env GOOS)
goarch=$(go env GOARCH)
case "$goos/$goarch" in
	linux/amd64) target=linux_x64 ;;
	linux/arm64) target=linux_arm64 ;;
	darwin/arm64) target=macos_arm64 ;;
	darwin/amd64) target=macos_x64 ;;
	*) echo "unsupported host $goos/$goarch" >&2; exit 1 ;;
esac

out=target/release
mkdir -p "$out"
if [ "$goos" = darwin ] && [ "$(uname -s)" = Darwin ]; then
	go tool nsgo build -target "$target"
	for app in target/gui-bench-*-"$target"/gui-bench.app; do break; done
	app=$(cd "$(dirname "$app")" && pwd)/gui-bench.app
	printf '#!/bin/sh\nexec "%s" "$@"\n' "$app/Contents/MacOS/gui-bench" > "$out/nsgo-bench"
	chmod +x "$out/nsgo-bench"
	echo "built $out/nsgo-bench -> $app"
else
	GOOS="$goos" GOARCH="$goarch" CGO_ENABLED=0 go build \
		-trimpath \
		-ldflags "-s" \
		-o "$out/gui-bench.nsgo" .
	ln -sf gui-bench.nsgo "$out/nsgo-bench"
	echo "built $out/nsgo-bench -> gui-bench.nsgo"
fi
