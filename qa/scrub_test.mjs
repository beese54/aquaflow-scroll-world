// Scrub QA (DoD): drives the page in headless Edge and verifies
//  - zero console errors, all network requests local
//  - each section's copy appears at its scroll band (DOM text assert)
//  - videos are blob-seekable (seekable.end > 0) and currentTime tracks scroll
//  - reduced-motion: no videos load, stills remain
//  - mobile emulation: -m.mp4 variants are fetched
// Usage: node qa/scrub_test.mjs [baseUrl]  (default http://localhost:8123)
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const BASE = process.argv[2] || 'http://localhost:8123';
const EDGE = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
              'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const SECTIONS = [
  { id: 'reservoir',     title: 'It starts with rain.' },
  { id: 'coagulation',   title: 'Particles cling together.' },
  { id: 'sedimentation', title: 'Gravity does the heavy lifting.' },
  { id: 'filtration',    title: 'Down to the finest grain.' },
  { id: 'disinfection',  title: 'Nothing harmful survives.' },
  { id: 'bac',           title: 'Polished by nature.' },
  { id: 'delivery',      title: 'Balanced, stored, delivered.' },
];
let failures = 0;
const check = (ok, label) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}`); if (!ok) failures++; };

const browser = await puppeteer.launch({ executablePath: EDGE, headless: 'new', args: ['--window-size=1600,900'] });
try {
  // ---------- desktop run ----------
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 900 });
  const consoleErrors = [], remoteRequests = [], requests = [];
  page.on('console', m => { if (m.type() === 'error') consoleErrors.push(m.text()); });
  page.on('request', r => {
    requests.push(r.url());
    if (!/^(https?:\/\/localhost:\d+\/|blob:)/.test(r.url())) remoteRequests.push(r.url());
  });
  await page.goto(`${BASE}/index.html`, { waitUntil: 'networkidle2', timeout: 60000 });
  await new Promise(r => setTimeout(r, 2500));

  const bands = await page.evaluate(() => {
    // Reconstruct segment bands the way the engine lays them out.
    const vh = innerHeight, W = [1.8, 1.5, 1.5, 1.5, 1.5, 1.5, 2.0];
    let off = 0; return W.map(w => { const s = off * vh; off += w; return { start: s, end: off * vh }; });
  });

  for (let i = 0; i < SECTIONS.length; i++) {
    // Section 0 "greets on landing" (fades by mid-band); others peak at band midpoint.
    const mid = i === 0 ? 0 : (bands[i].start + bands[i].end) / 2;
    await page.evaluate(y => scrollTo(0, y), mid);
    await new Promise(r => setTimeout(r, 1200));
    const copyVisible = await page.evaluate(sel => {
      const els = [...document.querySelectorAll('.sw-copy__title')];
      const el = els.find(e => e.textContent.trim() === sel);
      if (!el) return false;
      return parseFloat(getComputedStyle(el.closest('.sw-copy')).opacity) > 0.5;
    }, SECTIONS[i].title);
    check(copyVisible, `section ${SECTIONS[i].id}: copy visible at band midpoint`);
    await page.screenshot({ path: `qa/shots/section_${i + 1}_${SECTIONS[i].id}.png` });
  }

  const videoStats = await page.evaluate(() => [...document.querySelectorAll('video')].map(v => ({
    seekable: v.seekable.length ? v.seekable.end(0) : 0, t: v.currentTime, dur: v.duration || 0 })));
  check(videoStats.length === 7, `7 videos mounted (got ${videoStats.length})`);
  check(videoStats.every(v => v.seekable > 0), 'all videos blob-seekable (seekable.end > 0)');

  const t0 = await page.evaluate(() => document.querySelectorAll('video')[3].currentTime);
  await page.evaluate((y) => scrollTo(0, y), (bands[3].start + bands[3].end) / 2 + 300);
  await new Promise(r => setTimeout(r, 900));
  const t1 = await page.evaluate(() => document.querySelectorAll('video')[3].currentTime);
  check(Math.abs(t1 - t0) > 0.05, `currentTime tracks scroll (leg4: ${t0.toFixed(2)} -> ${t1.toFixed(2)})`);

  check(consoleErrors.length === 0, `no console errors${consoleErrors.length ? ': ' + consoleErrors[0] : ''}`);
  check(remoteRequests.length === 0, `all requests local${remoteRequests.length ? ': ' + remoteRequests[0] : ''}`);
  const mobileFetched = requests.filter(u => u.includes('-m.mp4'));
  check(mobileFetched.length === 0, 'desktop run fetched no mobile encodes');
  await page.close();

  // ---------- reduced motion ----------
  const rm = await browser.newPage();
  await rm.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await rm.goto(`${BASE}/index.html`, { waitUntil: 'networkidle2' });
  await rm.evaluate(() => scrollTo(0, innerHeight * 2));
  await new Promise(r => setTimeout(r, 1500));
  const rmVideos = await rm.evaluate(() => document.querySelectorAll('video').length);
  const rmStill = await rm.evaluate(() => !!document.querySelector('.sw-scene__still'));
  check(rmVideos === 0, `reduced-motion: no videos load (got ${rmVideos})`);
  check(rmStill, 'reduced-motion: stills present');
  await rm.close();

  // ---------- mobile emulation ----------
  const mob = await browser.newPage();
  const mobRequests = [];
  mob.on('request', r => mobRequests.push(r.url()));
  await mob.emulate({ viewport: { width: 390, height: 844, isMobile: true, hasTouch: true },
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15' });
  await mob.goto(`${BASE}/index.html`, { waitUntil: 'networkidle2' });
  await mob.evaluate(() => scrollTo(0, innerHeight * 1.2));
  await new Promise(r => setTimeout(r, 2000));
  const gotMobile = mobRequests.some(u => u.includes('-m.mp4'));
  check(gotMobile, 'mobile emulation fetches -m.mp4 variants');
  await mob.screenshot({ path: 'qa/shots/mobile_390.png' });
  await mob.close();
} finally {
  await browser.close();
}
console.log(failures ? `\n${failures} FAILURE(S)` : '\nALL CHECKS PASSED');
process.exit(failures ? 1 : 0);
