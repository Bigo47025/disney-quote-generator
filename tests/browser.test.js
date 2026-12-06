const puppeteer = require("puppeteer-core");
const base = process.argv[2] || "http://127.0.0.1:8941/";
(async () => {
  const b = await puppeteer.launch({
    executablePath: process.env.CHROME || "/usr/bin/google-chrome",
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu"]
  });
  const errors = [];
  async function run(w, h, label) {
    const p = await b.newPage();
    p.on("pageerror", (e) => errors.push(label + " pageerror " + e));
    p.on("console", (msg) => { if (msg.type() === "error") errors.push(label + " console " + msg.text()); });
    await p.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
    const res = await p.goto(base, { waitUntil: "networkidle0", timeout: 45000 });
    if (!res || (res.status() !== 200 && res.status() !== 304)) throw new Error(label + " status " + (res && res.status()));
    await p.waitForFunction(() => document.querySelector("#quote").textContent.includes("“"));
    const first = await p.$eval("#quote", (el) => el.textContent);
    await p.click("#new");
    await new Promise((r) => setTimeout(r, 400));
    const second = await p.$eval("#quote", (el) => el.textContent);
    if (!second.startsWith("“")) throw new Error(label + " no quote after click");
    await p.click("#fav");
    await new Promise((r) => setTimeout(r, 200));
    const favs = await p.$eval("#favorites-wrap", (el) => !el.hidden);
    if (!favs) throw new Error(label + " favorites not shown");
    await p.click('#filters button[data-theme="funny"]');
    await new Promise((r) => setTimeout(r, 300));
    const pill = await p.$eval("#theme-pill", (el) => el.textContent);
    if (pill !== "funny") throw new Error(label + " theme filter " + pill);
    await p.close();
    console.log("ok", label, "first/second different?", first !== second);
  }
  await run(390, 844, "phone");
  await run(768, 1024, "tablet");
  await run(1280, 900, "desktop");
  await b.close();
  if (errors.length) {
    console.error(errors);
    process.exit(1);
  }
  console.log("browser checks passed");
})().catch((e) => { console.error(e); process.exit(1); });
