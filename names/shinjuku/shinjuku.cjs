#!/usr/bin/env node
// `shinjuku` runs the Shinjuku Shield wallet (the one package in package.json dependencies: shinjuku-shield) at the
// exact version named there (publish.yml sets it to this package's version), through that package's own launcher
// (shinjuku.cjs): the same commands, input, output and exit code as the wallet's own command. On a Node.js too old for
// the wallet, the launcher starts it with Shinjuku's own checked Node.js. Old syntax on purpose: Node.js 8 and newer read
// this file (a Node.js 16 or older stopped at the first line of the old shinjuku.mjs, 2026-12-06).
"use strict";
var fs = require("fs");
var walletPackage = Object.keys(require("./package.json").dependencies)[0];
var launcher = fs.realpathSync(require.resolve(walletPackage + "/shinjuku.cjs"));
process.argv[1] = launcher;
require(launcher);
