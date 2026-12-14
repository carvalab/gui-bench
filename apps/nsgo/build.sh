#!/bin/sh
# Builds the NSGo app for the bench host (linux/amd64) into target/release/.
#
# NSGo is Go: the app builds with the Go toolchain, without cgo (NSGo loads GTK 4 with purego at
# run time), as `nsgo build -target linux_x64` builds a desktop app. The flags are those of a
# release build without `-s -w`, so the binary keeps its symbols for profiling, as the Cargo apps
# keep debug info.
#
# GTK takes the Wayland app id from the executable's name, so the binary is
# target/release/gui-bench.nsgo and target/release/nsgo-bench is a link to it.
#
# Needs Go 1.27.5 or later (go.mod) and the NSGo source that go.mod's `replace` names.
set -eu
cd "$(dirname "$0")"

if [ "$(GOTOOLCHAIN=local go env GOSUMDB)" = "off" ]; then
	export GOSUMDB=sum.golang.org
fi
export GOTOOLCHAIN="${GOTOOLCHAIN:-auto}"

out=target/release
mkdir -p "$out"
GOOS="${GOOS:-linux}" GOARCH="${GOARCH:-amd64}" CGO_ENABLED=0 go build \
	-trimpath \
	-ldflags "-s" \
	-o "$out/gui-bench.nsgo" .
ln -sf gui-bench.nsgo "$out/nsgo-bench"
echo "built $out/nsgo-bench -> gui-bench.nsgo"
