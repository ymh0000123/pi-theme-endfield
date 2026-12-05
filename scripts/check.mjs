/**
 * 校验 themes/*.json：
 *   1. 结构 —— 51 个必填令牌齐全、无未知字段、色值合法、vars 引用可解析；
 *   2. 对比度 —— 每个前景令牌对所有可能背景达到门槛；
 *   3. 阶梯 —— 思考强度边框的对比度沿 off → high 单调上升；
 *   4. 一致性 —— 磁盘文件与 scripts/lib/spec.mjs 的生成结果逐字节相同；
 *   5. 命名 —— 文件名 = name，且互不重复。
 *
 *   node scripts/check.mjs            断言，有失败则退出码 1
 *   node scripts/check.mjs --report   额外打印每个主题的对比度明细
 */
import { readdir, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PALETTES, PALETTE_ORDER, TINT_VISIBILITY, buildThemes, contrast, resolveTheme } from "./lib/spec.mjs";
import { contrastRows, rampRows, validateTheme } from "./lib/report.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const themesDir = join(root, "themes");
const verbose = process.argv.includes("--report");

const failures = [];
const fail = (msg) => failures.push(msg);

const entries = (await readdir(themesDir)).filter((f) => f.endsWith(".json")).sort();
const onDisk = [];
for (const file of entries) {
	const path = join(themesDir, file);
	const text = await readFile(path, "utf8");
	let theme;
	try {
		theme = JSON.parse(text);
	} catch (error) {
		fail(`${file}: JSON 解析失败 —— ${error.message}`);
		continue;
	}
	onDisk.push({ file, theme, text });
}

if (onDisk.length === 0) fail("themes/ 下没有任何主题文件");

/* 1. 结构 */
for (const { file, theme } of onDisk) {
	for (const error of validateTheme(theme, { file })) fail(error);
	if (theme.name && `${theme.name}.json` !== file) fail(`${file}: 文件名必须等于 name（${theme.name}.json）`);
}

/* 5. 命名唯一 + 覆盖完整 */
const names = onDisk.map(({ theme }) => theme.name);
for (const name of new Set(names)) {
	if (names.filter((n) => n === name).length > 1) fail(`主题名重复：${name}`);
}
const expected = buildThemes();
for (const theme of expected) {
	if (!names.includes(theme.name)) fail(`缺少主题 ${theme.name}`);
}

/* 2 + 3. 对比度、色调可见性与阶梯 */
for (const { file, theme } of onDisk) {
	if (!theme.colors) continue;
	let rows;
	try {
		rows = contrastRows(theme);
	} catch (error) {
		fail(`${file}: ${error.message}`);
		continue;
	}
	for (const row of rows) {
		if (row.neutral.ratio < row.target) {
			fail(`${file}: ${row.token} (${row.value}) 在 ${row.neutral.token} 上只有 ${row.neutral.ratio.toFixed(2)}:1，低于 ${row.target}:1`);
		}
		if (row.tint !== null && row.tint.ratio < row.tint.target) {
			fail(`${file}: ${row.token} (${row.value}) 在色调 ${row.tint.token} 上只有 ${row.tint.ratio.toFixed(2)}:1，低于 ${row.tint.target}:1`);
		}
	}
	const ramp = rampRows(theme);
	for (let i = 1; i < ramp.length; i++) {
		if (ramp[i].ratio <= ramp[i - 1].ratio) {
			fail(
				`${file}: 思考强度阶梯不单调 —— ${ramp[i - 1].token} ${ramp[i - 1].ratio.toFixed(2)}:1 → ${ramp[i].token} ${ramp[i].ratio.toFixed(2)}:1`,
			);
		}
	}

	/* 色调必须「看得见但不抢眼」：低于 1.06 形同不存在，高于上限就压过了正文。 */
	const { colors } = resolveTheme(theme);
	for (const [varName, cap] of Object.entries(TINT_VISIBILITY)) {
		const value = theme.vars?.[varName];
		if (!value) continue;
		const vis = contrast(value, theme.vars.bg);
		if (vis < 1.06) fail(`${file}: ${varName} (${value}) 相对底色只有 ${vis.toFixed(2)}:1，低于装饰下限 1.06:1`);
		if (vis > cap + 0.02) fail(`${file}: ${varName} (${value}) 相对底色 ${vis.toFixed(2)}:1，超过可见性上限 ${cap}:1`);
	}

	/* 主题自己的底线：正文必须压在每一块背景上都过 AA。 */
	if (colors.text === colors.userMessageBg) fail(`${file}: 正文与用户消息底同色，消息块不可见`);

	if (verbose) {
		console.log(`\n${theme.name}`);
		for (const row of rows) {
			const tint = row.tint === null ? "—" : `${row.tint.ratio.toFixed(2)}:1/${row.tint.target}`;
			console.log(
				`  ${row.pass ? "✓" : "✗"} ${row.token.padEnd(20)} ${row.value}  中性 ${row.neutral.ratio.toFixed(2)}:1  色调 ${tint}`,
			);
		}
	}
}

/* 4. 与 spec 一致 */
const expectedByName = new Map(expected.map((theme) => [theme.name, `${JSON.stringify(theme, null, "\t")}\n`]));
for (const { file, theme, text } of onDisk) {
	const want = expectedByName.get(theme.name);
	if (want === undefined) continue;
	if (want !== text) fail(`${file}: 与 scripts/lib/spec.mjs 的生成结果不一致（运行 node scripts/build.mjs）`);
}

/* 汇总 */
const paletteCount = new Set(onDisk.map(({ theme }) => theme.name.split("-")[1])).size;
console.log(`主题 ${onDisk.length} 个 · 配色 ${paletteCount}/${PALETTE_ORDER.length} · 覆盖 ${Object.keys(PALETTES).length} 套色板定义`);

if (failures.length > 0) {
	console.error(`\n✗ ${failures.length} 项失败：`);
	for (const message of failures) console.error(`  - ${message}`);
	process.exit(1);
}

const all = onDisk.flatMap(({ theme }) =>
	contrastRows(theme).flatMap((row) => {
		const entries = [{ name: theme.name, token: row.token, ratio: row.neutral.ratio, target: row.target, where: row.neutral.token }];
		if (row.tint !== null) {
			entries.push({ name: theme.name, token: row.token, ratio: row.tint.ratio, target: row.tint.target, where: row.tint.token });
		}
		return entries;
	}),
);
const tightest = all.sort((a, b) => a.ratio / a.target - b.ratio / b.target).slice(0, 3);
console.log("✓ 结构 / 对比度 / 色调可见性 / 阶梯 / 一致性 全部通过");
console.log(
	`  余量最小的三项：${tightest.map((w) => `${w.name}.${w.token} ${w.ratio.toFixed(2)}:1 @${w.where}（门槛 ${w.target}:1）`).join(" · ")}`,
);
