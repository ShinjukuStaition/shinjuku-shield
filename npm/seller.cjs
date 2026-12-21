"use strict";
// shinjuku-shield/seller for a CommonJS server (require). One code path: both forms call createShinjukuSeller of
// seller.mjs (an ES module, loaded with import()).
//
//   const { shinjukuSeller } = require("shinjuku-shield/seller");
//   const shinjuku = shinjukuSeller({ routes: { "GET /weather": { price: "$0.01" } } });
//   app.use(shinjuku.middleware);
//
// shinjukuSeller starts the seller at the call and returns its middleware at once, so the 3 lines need no await. Each
// request waits until the start is done and then goes through the seller's own middleware, which decides what is paid.
// A request is never passed on before that: during the start it waits (at most START_WAIT_MS, then 503), and after a
// failed start every request answers 503 (nothing is served, paid or not), as an ES module server whose start fails
// does not run at all.

/** How long one request waits for the seller's start before it gets 503 (the start includes Tor). Session-made, 2026-12-21. */
const START_WAIT_MS = 120000;

let started;

/** A value a handler passed to next() or threw, as an Error: Express control words ("route", "router") and falsy values never skip a handler. */
function asError(value) {
  if (value instanceof Error) return value;
  let words;
  try { words = String(value); } catch { words = "a value with no text"; }
  return new Error(`seller_middleware_failed: ${words}`);
}

/**
 * Runs the seller's middleware (a function or an array of them, as app.use takes it) in order. Only next() or next(null)
 * goes on to the next one; only the last one's next() reaches your routes. Any other value, a thrown value or a rejected
 * promise ends the request at your app's error handler, as an Error.
 */
function runInOrder(handlers, req, res, next) {
  const list = [handlers].flat(Infinity);
  const run = (at) => {
    if (at >= list.length) { next(); return; }
    let done = false;
    // After a handler went on, a later failure of it cannot stop the request any more: it is said, never dropped.
    const late = (value) => console.error(`Shinjuku seller: a payment step failed after the request went on: ${asError(value).message}`);
    const onward = (value) => {
      if (done) { if (value !== undefined && value !== null) late(value); return; }
      done = true;
      if (value === undefined || value === null) run(at + 1);
      else next(asError(value));
    };
    const fail = (value) => {
      if (done) { late(value); return; }
      done = true;
      next(asError(value));
    };
    try {
      const result = list[at](req, res, onward);
      if (result && typeof result.then === "function") result.then(undefined, fail);
    } catch (error) {
      fail(error);
    }
  };
  run(0);
}

/** The same as the ES module form: resolves to { middleware, ... } once the seller is started. */
function createShinjukuSeller(options) {
  return import("./seller.mjs").then((library) => library.createShinjukuSeller(options));
}

function notReady(res, message, retryAfter) {
  if (res.headersSent) return;
  res.statusCode = 503;
  res.setHeader("Retry-After", String(retryAfter));
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify({ error: "seller_not_ready", message }));
}

/** The seller for a CommonJS server: { middleware, ready }. Call it once, before your routes. */
function shinjukuSeller(options) {
  if (started) throw new Error("seller_started_twice: call shinjukuSeller once in your server, then app.use(shinjuku.middleware)");
  started = true;
  const ready = createShinjukuSeller(options);
  // The start's state, and the requests that wait for it: each one leaves the list at its timeout or when its client
  // goes away, so nothing of it is held after that.
  let seller;
  let failed = false;
  const waiting = new Set();
  const settle = () => {
    for (const waiter of [...waiting]) waiter.go();
  };
  ready.then((value) => { seller = value; settle(); }, (error) => {
    failed = true;
    console.error(`Shinjuku seller did not start: ${asError(error).message}`);
    console.error("Every request to this server answers 503 until you fix that and start the server again.");
    settle();
  });
  const serve = (req, res, next) => {
    if (failed) notReady(res, "This API's payment step did not start. Nothing was paid. Try again later.", 60);
    else runInOrder(seller.middleware, req, res, next);
  };
  const middleware = (req, res, next) => {
    if (seller || failed) { serve(req, res, next); return; }
    const waiter = {};
    const leave = () => {
      waiting.delete(waiter);
      clearTimeout(waiter.timer);
      res.removeListener?.("close", gone);
    };
    const gone = () => leave();
    waiter.go = () => { leave(); serve(req, res, next); };
    waiter.timer = setTimeout(() => {
      leave();
      notReady(res, "This API's payment step is still starting. Nothing was paid. Try again in a minute.", 30);
    }, START_WAIT_MS);
    waiter.timer.unref?.();
    res.once?.("close", gone);
    waiting.add(waiter);
  };
  return { middleware, ready };
}

module.exports = { createShinjukuSeller, shinjukuSeller };
