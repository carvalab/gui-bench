#!/bin/sh
# Builds the NSGo TSX app for the bench host (linux/amd64) into target/release/.
#
# The TSX plugin of go.mod's `tool` lines compiles App.tsx and src/*.tsx into the app's build, so
# the build goes through `go tool nsgo build`, as `nsgo build` does, without installers. The
# result is `target/gui-bench-<version>-linux_x64/gui-bench`, named by nsgo.yaml.
#
# GTK takes the Wayland app id from the executable's name, so the binary is
# target/release/gui-bench.nsgotsx and target/release/nsgo-tsx-bench is a link to it.
#
# Needs Go 1.27.5 or later (go.mod), the NSGo TSX checkout that go.mod's `replace` names, and the
# NSGo release it pins.
set -eu
cd "$(dirname "$0")"

if [ "$(GOTOOLCHAIN=local go env GOSUMDB)" = "off" ]; then
	export GOSUMDB=sum.golang.org
fi
export GOTOOLCHAIN="${GOTOOLCHAIN:-auto}"

go tool nsgo build -target linux_x64
out=target/release
mkdir -p "$out"
cp target/gui-bench-*-linux_x64/gui-bench "$out/gui-bench.nsgotsx"
ln -sf gui-bench.nsgotsx "$out/nsgo-tsx-bench"
echo "built $out/nsgo-tsx-bench -> gui-bench.nsgotsx"
