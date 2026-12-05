/**
 * 生成 themes/*.json、docs/palette.svg 与 docs/contrast.md。
 * themes/ 下的文件是产物，不要手改——改 scripts/lib/spec.mjs 后重新 build。
 *
 *   node scripts/build.mjs          写入
 *   node scripts/build.mjs --check  只比对，不写（CI 用）
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PALETTES, PALETTE_ORDER, buildNotes, buildThemes, resolveTheme } from "./lib/spec.mjs";
import { themeToMarkdown } from "./lib/report.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const themesDir = join(root, "themes");
const docsDir = join(root, "docs");
const checkOnly = process.argv.includes("--check");

const serialize = (theme) => `${JSON.stringify(theme, null, "\t")}\n`;

const SWATCHES = [
	["bg", "底"],
	["panel", "面板"],
	["sunk", "沉底"],
	["line2", "重线"],
	["text", "正文"],
	["muted", "次要"],
	["dim", "极弱"],
	["accent", "强调"],
	["tintSelected", "选中底"],
	["success", "成功"],
	["error", "错误"],
	["warning", "警告"],
	["hueFunction", "函数"],
	["hueType", "类型"],
	["hueNumber", "数字"],
];

function paletteSvg(themes) {
	const rowH = 62;
	const headH = 74;
	const labelW = 208;
	const swW = 52;
	const width = labelW + SWATCHES.length * swW + 24;
	const height = headH + themes.length * rowH + 16;
	const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

	const parts = [];
	parts.push(
		`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">`,
	);
	parts.push(`<rect width="${width}" height="${height}" fill="#e8e8e2"/>`);
	parts.push(`<text x="20" y="30" font-size="15" font-weight="700" fill="#101110">pi-theme-endfield · 5 套配色 × 亮/暗</text>`);
	parts.push(`<text x="20" y="50" font-size="11" fill="#4a4c48">纸与墨是主体，强调色是信号。色值取自 dsh-theme-endfield，派生量按 WCAG 对比度推出。</text>`);

	SWATCHES.forEach(([, label], i) => {
		parts.push(`<text x="${labelW + i * swW + 4}" y="${headH - 8}" font-size="10" fill="#4a4c48">${esc(label)}</text>`);
	});

	themes.forEach((theme, row) => {
		const y = headH + row * rowH;
		const { colors } = resolveTheme(theme);
		const vars = theme.vars;
		const palette = PALETTES[theme.name.split("-")[1]];
		parts.push(`<rect x="12" y="${y}" width="${width - 24}" height="${rowH - 10}" fill="${vars.bg}" stroke="${vars.line2}" stroke-width="1"/>`);
		parts.push(`<text x="24" y="${y + 22}" font-size="12" font-weight="700" fill="${vars.text}">${esc(theme.name)}</text>`);
		parts.push(`<text x="24" y="${y + 38}" font-size="10" fill="${vars.muted}">${esc(palette.label)} · ${theme.appearance}</text>`);

		SWATCHES.forEach(([key], i) => {
			const x = labelW + i * swW;
			const value = key in vars ? vars[key] : colors[key];
			parts.push(`<rect x="${x}" y="${y + 8}" width="${swW - 8}" height="${rowH - 26}" fill="${value}" stroke="${vars.line2}" stroke-width="1"/>`);
			parts.push(`<text x="${x}" y="${y + rowH - 8}" font-size="9" fill="${vars.muted}">${esc(value.replace("#", ""))}</text>`);
		});
	});

	parts.push("</svg>");
	return `${parts.join("\n")}\n`;
}

function contrastDoc(themes) {
	const lines = [
		"# 对比度实测",
		"",
		"> 本文件由 `node scripts/build.mjs` 生成，请勿手改。",
		"> 判据与 `node scripts/check.mjs` 完全一致：每个前景令牌对它**可能落在的每一个背景**",
		"> （底色、选中底、搜索命中底、用户消息、hook 消息、工具三种状态）取最低值。",
		"",
		"门槛：正文类 4.5:1（AA），`dim` / `syntaxComment` / `borderAccent` 3:1（非文字或刻意弱化）。",
		"",
	];
	for (const theme of themes) {
		lines.push(themeToMarkdown(theme));
	}
	return `${lines.join("\n")}\n`;
}

function derivationDoc(entries) {
	const lines = [
		"# 派生记录：上游色板 → 最终色值",
		"",
		"> 本文件由 `node scripts/build.mjs` 生成，请勿手改。",
		"",
		"上游色板（中性色、五套强调色、语义色）原样取自 [dsh-theme-endfield](https://github.com/ymh0000123/dsh-theme-endfield)",
		"的 `docs/design-language.md`。但 Pi 的主题令牌全部是**文字色或边框色**，而上游那些值里有",
		"一部分是按「色块」设计的（例如亮色模式的 `#ff3b30` 在纸底上只有 3.16:1）。",
		"因此每个前景值都会再过一遍 `ensureContrast()`：不达标就沿「亮色下沉 / 暗色提亮」的方向",
		"推到达标为止。",
		"",
		"每个主题两张表：**被调整的上游值**（上游有值、这里推过一手）与**本仓库新增的派生量**",
		"（上游没有对应角色：次要文字的极弱档、滚动条灰、思考阶梯中档、五块色调）。",
		"",
	];
	let adjusted = 0;
	let derived = 0;
	for (const { name, notes } of entries) {
		const moved = notes.filter((n) => n.changed && n.upstream !== "—");
		const added = notes.filter((n) => n.upstream === "—");
		adjusted += moved.length;
		derived += added.length;
		lines.push(`## ${name}`);
		lines.push("");
		if (moved.length === 0) {
			lines.push("上游值全部达标，无调整。");
			lines.push("");
		} else {
			lines.push("| 角色 | 上游 | 最终 | 原因 |");
			lines.push("| --- | --- | --- | --- |");
			for (const n of moved) lines.push(`| \`${n.role}\` | \`${n.upstream}\` | \`${n.final}\` | ${n.reason} |`);
			lines.push("");
		}
		lines.push("| 派生量 | 最终 | 怎么来的 |");
		lines.push("| --- | --- | --- |");
		for (const n of added) lines.push(`| \`${n.role}\` | \`${n.final}\` | ${n.reason} |`);
		lines.push("");
	}
	lines.push(`合计：${adjusted} 处上游值被调整，${derived} 个派生量，${entries.length} 个主题。`);
	lines.push("");
	return `${lines.join("\n")}\n`;
}

const themes = buildThemes();
const files = new Map();
for (const theme of themes) files.set(join(themesDir, `${theme.name}.json`), serialize(theme));
files.set(join(docsDir, "palette.svg"), paletteSvg(themes));
files.set(join(docsDir, "contrast.md"), contrastDoc(themes));
files.set(join(docsDir, "derivation.md"), derivationDoc(buildNotes()));

let drift = 0;
for (const [path, content] of files) {
	const rel = path.slice(root.length + 1).replace(/\\/g, "/");
	if (checkOnly) {
		let current = null;
		try {
			current = await readFile(path, "utf8");
		} catch {
			current = null;
		}
		if (current !== content) {
			console.error(`✗ ${rel} 与生成结果不一致（运行 node scripts/build.mjs）`);
			drift++;
		}
		continue;
	}
	await mkdir(dirname(path), { recursive: true });
	await writeFile(path, content, "utf8");
	console.log(`✓ ${rel}`);
}

if (checkOnly) {
	if (drift > 0) process.exit(1);
	console.log(`✓ ${files.size} 个产物与 spec 一致`);
} else {
	console.log(`\n共 ${themes.length} 个主题（${PALETTE_ORDER.join(" / ")} × light / dark）`);
}
