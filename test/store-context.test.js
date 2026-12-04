import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { createServer } from 'vite';

test('StoreProvider renders with its profile and cart actions initialized', async () => {
  globalThis.localStorage = {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {}
  };
  const vite = await createServer({ configFile: './vite.config.js', server: { middlewareMode: true }, appType: 'custom' });
  try {
    const { StoreProvider, useStore } = await vite.ssrLoadModule('/src/context/StoreContext.jsx');
    let captured;
    function Probe() {
      captured = useStore();
      return React.createElement('span', null, 'provider-ready');
    }
    const markup = renderToString(React.createElement(StaticRouter, { location: '/' },
      React.createElement(StoreProvider, null, React.createElement(Probe))));
    assert.match(markup, /provider-ready/);
    assert.equal(typeof captured.updateProfile, 'function');
    assert.equal(typeof captured.addToCart, 'function');
    assert.equal(typeof captured.updateQty, 'function');
    assert.equal(typeof captured.checkout, 'function');
  } finally {
    await vite.close();
    delete globalThis.localStorage;
  }
});
