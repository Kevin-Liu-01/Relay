import { test, expect } from '@playwright/test';
import { once } from 'node:events';
import { createLiveServer } from '../../hosted/local.mjs';
import { expectNorthstarBrand } from './brand-assertions.mjs';

test('replay readiness resends the latest seek when startup snapshot delivery was too early', async ({
  page,
}) => {
  // Simulate messages arriving before the actor's React listener is installed.
  await page.addInitScript(() => {
    if (location.pathname !== '/replay.html') return;
    let accepting = false;
    window.addEventListener(
      'message',
      (e) => {
        if (!accepting && e.data?.type === 'relay-replay') e.stopImmediatePropagation();
      },
      true,
    );
    window.releaseReplayReceiver = () => {
      accepting = true;
      parent.postMessage({ type: 'relay-replay-ready' }, location.origin);
    };
  });
  const server = createLiveServer({
    routerFactory: () => {
      throw Error('No model calls during replay.');
    },
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const writes = [];
  page.on('request', (r) => {
    if (r.method() !== 'GET') writes.push(r.url());
  });
  try {
    await page.goto(`http://127.0.0.1:${server.address().port}`);
    await page.getByRole('button', { name: 'Watch a replay', exact: true }).click();
    await page.getByRole('button', { name: /GPT-6 Luna · decision record incomplete/ }).click();
    const home = page.locator('.viewport-column');
    const frame = page.frameLocator('iframe[title="Recorded Slack workspace"]');
    await expect(frame.locator('body')).toContainText('Opening Northstar');
    await home.getByRole('slider', { name: 'Playback position' }).fill('17');
    await expect(home.locator('.timeline')).toContainText('18 / 18');
    await frame.locator('body').evaluate(() => window.releaseReplayReceiver());
    await expect(
      frame.getByText('Decision recorded: DESIGN navigation.', { exact: true }),
    ).toBeVisible();
    expect(writes).toEqual([]);
  } finally {
    server.closeAllConnections();
    await new Promise((r) => server.close(r));
  }
});

test('published campaign replays show real pass/failure evidence with no inference or actor writes', async ({
  page,
}) => {
  const server = createLiveServer({
    routerFactory: () => {
      throw Error('Replay must not call a provider.');
    },
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const writes = [],
    errors = [];
  page.on('request', (r) => {
    if (r.method() !== 'GET') writes.push(r.url());
  });
  page.on('pageerror', (e) => errors.push(e.message));
  try {
    await page.goto(`http://127.0.0.1:${server.address().port}`);
    await page.getByRole('button', { name: 'Watch a replay', exact: true }).click();
    await page.getByRole('button', { name: /GPT-6 Luna · thread reply passed/ }).click();
    const home = page.locator('.viewport-column');
    await home.getByRole('slider', { name: 'Playback position' }).fill('4');
    await expect(home).toContainText('Task passed');
    const frame = page.frameLocator('iframe[title="Recorded Slack workspace"]');
    await expectNorthstarBrand(frame);
    await expect
      .poll(() =>
        frame
          .locator('img[data-avatar]')
          .evaluateAll(
            (images) =>
              new Set(
                images
                  .filter((image) => image.complete && image.naturalWidth === 256)
                  .map((image) => image.dataset.avatar),
              ).size,
          ),
      )
      .toBe(6);
    await expect(
      frame.getByText('QA checklist complete. Ready for review.', { exact: true }),
    ).toBeVisible();
    // Closing a library replay returns to the idle home.
    await page.getByRole('button', { name: 'Close replay' }).click();
    await page.getByRole('button', { name: 'Watch a replay', exact: true }).click();
    await page.getByRole('button', { name: /GPT-6 Luna · decision record incomplete/ }).click();
    await home.getByRole('slider', { name: 'Playback position' }).fill('17');
    await expect(home).toContainText('Task incomplete');
    await expect(
      frame.getByText('Decision recorded: DESIGN navigation.', { exact: true }),
    ).toBeVisible();
    expect(writes).toEqual([]);
    expect(errors).toEqual([]);
  } finally {
    server.closeAllConnections();
    await new Promise((r) => server.close(r));
  }
});
