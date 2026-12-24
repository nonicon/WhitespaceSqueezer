# WhitespaceSqueezer

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/c/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/nonicon/WhitespaceSqueezer/rank.svg)](https://make.fun/c/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/nonicon/WhitespaceSqueezer/reward.svg)](https://make.fun/c/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

A fast Node 22 whitespace normalizer built for speed: every run of spaces
and tabs inside a line becomes one space, runs at the start or end of a
line are removed, and every other byte — line feeds, Unicode spaces,
byte-order marks, and all multi-byte UTF-8 sequences — is preserved exactly.

## How it works

The program works at the byte level, because the only bytes that can change
are space (`0x20`), tab (`0x09`), and line feed (`0x0A`), and none of those
byte values can occur inside a multi-byte UTF-8 sequence. It reads the single
input file from `/input`, normalizes it in one linear pass, and writes the
result to `/output` under the same name with an `.out` extension. The pass is
linear even for runs of hundreds of thousands of blanks, and an empty input
produces an empty output file.

Only Node.js built-in modules are used; there is nothing to install and no
network access is needed.

## Run

```sh
node main.ts
```

The program takes no arguments: it lists `/input` to find the test file and
writes `/output/<id>.out`.

## License

MIT
