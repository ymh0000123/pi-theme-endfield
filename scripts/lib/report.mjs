/**
 * 校验与对比度报告。check.mjs（断言）与 build.mjs（生成 docs/）共用同一套计算，
 * 保证文档里的数字和测试里的判据是同一个来源。
 */
import {
	EXPORT_KEYS,
	FOREGROUND_ROLES,
	NEUTRAL_SURFACE_TOKENS,
	OPTIONAL_TOKENS,
	RAMP_TOKENS,
	REQUIRED_TOKENS,
	SURFACE_TOKENS,
	SURFACE_VAR,
	TOP_LEVEL_KEYS,
	contrast,
	parseHex,
	resolveTheme,
	tintTarget,
} from "./spec.mjs";

const isHex = (v) => typeof v === "string" && /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(v);
const isColorValue = (v) =>
	typeof v === "number"
		? Number.isInteger(v) && v >= 0 && v <= 255
		: typeof v === "string" &&
			(v === "" || isHex(v) || v.startsWith("oklch(") || v.startsWith("okhsl(") || /^[A-Za-z][\w-]*$/.test(v));

/** 结构校验：严格按 pi.dev/schemas/theme.schema.json 的约束（对象是 strict 的）。 */
export function validateTheme(theme, { file } = {}) {
	const errors = [];
	const at = (msg) => errors.push(`${file ?? theme.name}: ${msg}`);

	for (const key of Object.keys(theme)) {
		if (!TOP_LEVEL_KEYS.includes(key)) at(`未知顶层字段 ${key}`);
	}
	if (typeof theme.name !== "string" || theme.name.length === 0) at("name 必填");
	else if (theme.name.includes("/")) at("name 不得包含 /");
	else if (theme.name === "system") at("name 不得为 system（保留名）");
	if (theme.appearance !== undefined && !["dark", "light"].includes(theme.appearance)) {
		at(`appearance 只能是 dark / light，收到 ${theme.appearance}`);
	}
	if (theme.vars !== undefined) {
		if (typeof theme.vars !== "object" || theme.vars === null || Array.isArray(theme.vars)) at("vars 必须是对象");
		else for (const [k, v] of Object.entries(theme.vars)) if (!isColorValue(v)) at(`vars.${k} 不是合法色值：${JSON.stringify(v)}`);
	}
	if (typeof theme.colors !== "object" || theme.colors === null || Array.isArray(theme.colors)) {
		at("colors 必填且必须是对象");
		return errors;
	}
	const allowed = new Set([...REQUIRED_TOKENS, ...Object.keys(OPTIONAL_TOKENS)]);
	for (const token of REQUIRED_TOKENS) {
		if (!(token in theme.colors)) at(`缺少必填令牌 ${token}`);
	}
	for (const [token, value] of Object.entries(theme.colors)) {
		if (!allowed.has(token)) at(`未知令牌 ${token}（主题对象是 strict 的）`);
		if (!isColorValue(value)) at(`colors.${token} 不是合法色值：${JSON.stringify(value)}`);
	}
	if (theme.export !== undefined) {
		for (const key of Object.keys(theme.export)) {
			if (!EXPORT_KEYS.includes(key)) at(`未知 export 字段 ${key}`);
			else if (!isColorValue(theme.export[key])) at(`export.${key} 不是合法色值`);
		}
	}

	/* 引用可解析 + 最终值是具体色值（我们的主题只发十六进制）。 */
	try {
		const resolved = resolveTheme(theme);
		for (const [token, value] of Object.entries(resolved.colors)) {
			if (!isHex(value)) at(`colors.${token} 解析后不是十六进制色值：${JSON.stringify(value)}`);
		}
		for (const [token, value] of Object.entries(resolved.export)) {
			if (!isHex(value)) at(`export.${token} 解析后不是十六进制色值：${JSON.stringify(value)}`);
		}
	} catch (error) {
		at(error.message);
	}
	return errors;
}

/**
 * 前景令牌的两档对比度：
 *   · 中性表面（底色 / 面板 / 沉底块）—— 门槛取 FOREGROUND_ROLES；
 *   · 色调表面 —— 门槛按「谁真的会画在这块底上」逐块取（tintTarget）。
 */
export function contrastRows(theme) {
	const { colors } = resolveTheme(theme);
	const neutral = [{ token: "root", value: theme.vars.bg, target: null }];
	for (const token of NEUTRAL_SURFACE_TOKENS) {
		neutral.push({ token, value: colors[token], target: null });
	}
	const tinted = [];
	for (const token of SURFACE_TOKENS) {
		const surfaceVar = SURFACE_VAR[token];
		if (surfaceVar === undefined) continue;
		tinted.push({ token, surfaceVar, value: colors[token] });
	}

	const rows = [];
	for (const [token, roleTarget] of Object.entries(FOREGROUND_ROLES)) {
		const fg = colors[token];
		const neutralResults = neutral.map((surface) => ({
			token: surface.token,
			value: surface.value,
			ratio: contrast(fg, surface.value),
			target: roleTarget,
		}));
		const tintResults = tinted.map((surface) => ({
			token: surface.token,
			value: surface.value,
			ratio: contrast(fg, surface.value),
			target: tintTarget(surface.surfaceVar, token),
		}));
		const worstNeutral = neutralResults.reduce((a, b) => (a.ratio <= b.ratio ? a : b));
		const worstTint =
			tintResults.length > 0 ? tintResults.reduce((a, b) => (a.ratio / a.target <= b.ratio / b.target ? a : b)) : null;
		rows.push({
			token,
			value: fg,
			target: roleTarget,
			neutral: worstNeutral,
			tint: worstTint,
			pass: neutralResults.every((r) => r.ratio >= r.target) && tintResults.every((r) => r.ratio >= r.target),
		});
	}
	return rows.sort((a, b) => a.neutral.ratio / a.target - b.neutral.ratio / b.target);
}

/** 思考强度阶梯的对比度序列（必须单调上升）。 */
export function rampRows(theme) {
	const { colors } = resolveTheme(theme);
	const bg = theme.vars.bg;
	return RAMP_TOKENS.map((token) => ({ token, value: colors[token], ratio: contrast(colors[token], bg) }));
}

export function themeToMarkdown(theme) {
	const rows = contrastRows(theme);
	const ramp = rampRows(theme);
	const lines = [];
	lines.push(`### ${theme.name}`);
	lines.push("");
	lines.push("| 前景令牌 | 色值 | 中性表面最低 | 色调表面最低 | 门槛（中性 / 色调） |");
	lines.push("| --- | --- | --- | --- | --- |");
	for (const row of rows) {
		const tintCell = row.tint === null ? "—" : `${row.tint.ratio.toFixed(2)}:1 @ \`${row.tint.token}\``;
		const tintTargetCell = row.tint === null ? "—" : `${row.tint.target}:1`;
		lines.push(
			`| \`${row.token}\` | \`${row.value}\` | ${row.neutral.ratio.toFixed(2)}:1 @ \`${row.neutral.token}\` | ${tintCell} | ${row.target}:1 / ${tintTargetCell} |`,
		);
	}
	lines.push("");
	lines.push("| 思考强度 | 色值 | 对底色对比度 |");
	lines.push("| --- | --- | --- |");
	for (const row of ramp) lines.push(`| \`${row.token}\` | \`${row.value}\` | ${row.ratio.toFixed(2)}:1 |`);
	lines.push("");
	return lines.join("\n");
}

export { parseHex };
