/**
 * 终末地配色 → Pi 主题的唯一事实来源。
 *
 * 这里的每个色值都不是「挑」的：中性色与五套强调色直接取自 dsh-theme-endfield 的
 * docs/design-language.md，其余派生量（半透明色调、语义色的文字档、思考强度阶梯）
 * 一律由对比度规则推出来，check.mjs 再把同一套判据钉成断言。
 *
 * 结构上分三层：
 *   1. NEUTRAL / SEMANTIC / PALETTES —— 上游色板，原样照抄，不加工。
 *   2. buildTheme() —— 把色板映射到 Pi 的 51 个必填令牌 + 5 个可选令牌。
 *   3. buildThemes() —— 5 套配色 × 亮/暗 = 10 个主题。
 */

/* ------------------------------------------------------------------ 色板 */

export const NEUTRAL = {
	light: {
		bg: "#e8e8e2", // 纸底 --dsw-alias-bg-base
		panel: "#f2f2ec", // 面板 --dsw-alias-bg-layer-1
		sunk: "#dcddd6", // 沉底块 --dsw-alias-bg-layer-2
		line1: "#d8d9d5", // 细线 --dsw-alias-border-l1
		line2: "#b6b8b3", // 重线 --dsw-alias-border-l2
		text: "#101110", // 正文 --dsw-alias-label-primary
		muted: "#4a4c48", // 次要文字 --dsw-alias-label-secondary
	},
	dark: {
		bg: "#101110",
		panel: "#181a18",
		sunk: "#1e201d",
		line1: "#343633",
		line2: "#4a4d49",
		text: "#f5f5f0",
		muted: "#898d89",
	},
};

/** 语义状态色：不参与配色切换——错误就该是红的。 */
export const SEMANTIC = {
	light: { error: "#ff3b30", success: "#2f9e44", warning: "#d9822b" },
	dark: { error: "#ff6b61", success: "#4fbf5c", warning: "#ffb700" },
};

/**
 * 五套强调色。accent 是原色（暗色模式直接用）；statusLight 是上游为「亮色模式下
 * 强调色当文字」准备的下沉档；statusDarkMid 是暗色模式流光亮带的那一档（本仓库不用，
 * 原因见 buildTheme 的思考阶梯注释）。
 */
export const PALETTES = {
	valley: {
		label: "谷地黄",
		accent: "#fff500",
		deep: "#e8e000",
		onpaper: "#d9c700",
		statusLight: "#6b5d00",
		statusLightMid: "#3f3600",
		statusDarkMid: "#a08a00",
	},
	wuling: {
		label: "武陵青",
		accent: "#14d0d0",
		deep: "#10b8b8",
		onpaper: "#14d0d0",
		statusLight: "#006a6a",
		statusLightMid: "#003f3f",
		statusDarkMid: "#7ee7e7",
	},
	ember: {
		label: "重燃赤",
		accent: "#ff3b2e",
		deep: "#ff5f4d",
		onpaper: "#b01f14",
		statusLight: "#b01f14",
		statusLightMid: "#7a1109",
		statusDarkMid: "#ff7a55",
	},
	abyss: {
		label: "浸蓝",
		accent: "#7d6fff",
		deep: "#8e82ff",
		onpaper: "#2831cc",
		statusLight: "#2831cc",
		statusLightMid: "#121a72",
		statusDarkMid: "#c6bfff",
	},
	foundation: {
		label: "基石蓝",
		accent: "#4b93ff",
		deep: "#7ab2ff",
		onpaper: "#1b3fb0",
		statusLight: "#1b3fb0",
		statusLightMid: "#0b2a74",
		statusDarkMid: "#a9c6ff",
	},
};

export const PALETTE_ORDER = ["valley", "wuling", "ember", "abyss", "foundation"];
export const APPEARANCES = ["light", "dark"];

/**
 * 语法高亮需要三个「非本套」的色相。刻意避开本套强调色，否则关键字和函数会撞成
 * 同一个颜色；也刻意不用红（留给 error）。三个色相都来自同一组终末地 KV，
 * 所以五套主题的语法配色是同一族、只是主色不同。
 */
const SYNTAX_HUES = {
	valley: { fn: "foundation", type: "abyss", num: "wuling" },
	wuling: { fn: "foundation", type: "abyss", num: "valley" },
	ember: { fn: "foundation", type: "abyss", num: "valley" },
	abyss: { fn: "foundation", type: "wuling", num: "valley" },
	foundation: { fn: "wuling", type: "abyss", num: "valley" },
};

/* -------------------------------------------------------------- 令牌清单 */

/** Pi theme.schema.json 的 51 个必填令牌。 */
export const REQUIRED_TOKENS = [
	"accent",
	"border",
	"borderAccent",
	"borderMuted",
	"success",
	"error",
	"warning",
	"muted",
	"dim",
	"text",
	"thinkingText",
	"selectedBg",
	"userMessageBg",
	"userMessageText",
	"customMessageBg",
	"customMessageText",
	"customMessageLabel",
	"toolPendingBg",
	"toolSuccessBg",
	"toolErrorBg",
	"toolTitle",
	"toolOutput",
	"mdHeading",
	"mdLink",
	"mdLinkUrl",
	"mdCode",
	"mdCodeBlock",
	"mdCodeBlockBorder",
	"mdQuote",
	"mdQuoteBorder",
	"mdHr",
	"mdListBullet",
	"toolDiffAdded",
	"toolDiffRemoved",
	"toolDiffContext",
	"syntaxComment",
	"syntaxKeyword",
	"syntaxFunction",
	"syntaxVariable",
	"syntaxString",
	"syntaxNumber",
	"syntaxType",
	"syntaxOperator",
	"syntaxPunctuation",
	"thinkingOff",
	"thinkingMinimal",
	"thinkingLow",
	"thinkingMedium",
	"thinkingHigh",
	"thinkingXhigh",
	"bashMode",
];

/** 5 个可选令牌及其回退。 */
export const OPTIONAL_TOKENS = {
	scrollbarTrack: "muted",
	scrollbarThumb: "text",
	searchMatchBg: "selectedBg",
	searchMatchText: "text",
	thinkingMax: "thinkingXhigh",
};

export const TOP_LEVEL_KEYS = ["$schema", "name", "appearance", "vars", "colors", "export"];
export const EXPORT_KEYS = ["pageBg", "cardBg", "infoBg"];

/** 背景令牌：前景文字会落在它们上面。 */
export const SURFACE_TOKENS = [
	"selectedBg",
	"searchMatchBg",
	"userMessageBg",
	"customMessageBg",
	"toolPendingBg",
	"toolSuccessBg",
	"toolErrorBg",
];

/** 前景令牌在底色 / 面板 / 沉底块上的门槛（AA 4.5，刻意弱化的取 3.0）。 */
export const FOREGROUND_ROLES = {
	text: 4.5,
	muted: 4.5,
	dim: 3.0,
	accent: 4.5,
	borderAccent: 3.0,
	success: 4.5,
	error: 4.5,
	warning: 4.5,
	thinkingText: 4.5,
	userMessageText: 4.5,
	customMessageText: 4.5,
	customMessageLabel: 4.5,
	toolTitle: 4.5,
	toolOutput: 4.5,
	mdHeading: 4.5,
	mdLink: 4.5,
	mdLinkUrl: 4.5,
	mdCode: 4.5,
	mdCodeBlock: 4.5,
	mdQuote: 4.5,
	mdListBullet: 4.5,
	toolDiffAdded: 4.5,
	toolDiffRemoved: 4.5,
	toolDiffContext: 4.5,
	syntaxComment: 3.0,
	syntaxKeyword: 4.5,
	syntaxFunction: 4.5,
	syntaxVariable: 4.5,
	syntaxString: 4.5,
	syntaxNumber: 4.5,
	syntaxType: 4.5,
	syntaxOperator: 4.5,
	syntaxPunctuation: 4.5,
	searchMatchText: 4.5,
};

/**
 * 次要文字落在「色调背景」上的门槛。
 *
 * Pi 会把整行套上 selectedBg（会话列表、树选择器都是 `theme.bg("selectedBg", line)`），
 * 而行内已经带着 dim / muted / accent 着色的片段，所以这几档必须能在色调上读出来。
 * 但它们本来就是次要信息：Pi 自己的内置主题也只保证 `text` 在面板上过 4.5
 * （见其 system-theme.test.ts），因此这里按「谁真的会画在这块底上」分别给门槛，
 * 而不是把色调压到看不见。
 *
 * 语义色（success / error / warning）只出现在工具框里，所以只有 tintSuccess /
 * tintError 对它们要求 4.5；选中行里它们几乎不出现，给 3.0。
 */
export const SURFACE_GUARD = {
	tintSelected: { text: 4.5, muted: 3.5, dim: 2.0, accent: 3.0, semantic: 3.0, hue: 3.0 },
	tintSearch: { text: 4.5, muted: 3.5, dim: 2.0, accent: 3.0, semantic: 3.0, hue: 3.0 },
	tintInfo: { text: 4.5, muted: 3.5, dim: 2.0, accent: 3.0, semantic: 3.0, hue: 3.0 },
	tintSuccess: { text: 4.5, muted: 3.5, dim: 2.0, accent: 3.0, semantic: 4.5, hue: 3.0 },
	tintError: { text: 4.5, muted: 3.5, dim: 2.0, accent: 3.0, semantic: 4.5, hue: 3.0 },
};

/** 前景令牌 → 门槛分组。 */
export const TOKEN_GROUP = {
	text: "text",
	userMessageText: "text",
	searchMatchText: "text",
	toolTitle: "text",
	syntaxVariable: "text",
	muted: "muted",
	thinkingText: "muted",
	customMessageText: "muted",
	toolOutput: "muted",
	mdLinkUrl: "muted",
	mdQuote: "muted",
	toolDiffContext: "muted",
	syntaxOperator: "muted",
	syntaxPunctuation: "muted",
	dim: "dim",
	syntaxComment: "dim",
	accent: "accent",
	borderAccent: "accent",
	customMessageLabel: "accent",
	mdHeading: "accent",
	mdListBullet: "accent",
	syntaxKeyword: "accent",
	success: "semantic",
	error: "semantic",
	warning: "semantic",
	toolDiffAdded: "semantic",
	toolDiffRemoved: "semantic",
	mdCodeBlock: "semantic",
	syntaxString: "semantic",
	mdLink: "hue",
	mdCode: "hue",
	syntaxFunction: "hue",
	syntaxType: "hue",
	syntaxNumber: "hue",
};

/** colors 里的背景令牌 → vars 里的色调名。中性背景（面板 / 沉底块）不在表里。 */
export const SURFACE_VAR = {
	selectedBg: "tintSelected",
	searchMatchBg: "tintSearch",
	toolSuccessBg: "tintSuccess",
	toolErrorBg: "tintError",
};

export const NEUTRAL_SURFACE_TOKENS = ["userMessageBg", "customMessageBg", "toolPendingBg"];

/** 某个前景令牌落在某个色调上的门槛。 */
export function tintTarget(surfaceVar, token) {
	const group = TOKEN_GROUP[token];
	if (group === undefined) return FOREGROUND_ROLES[token] ?? 4.5;
	return SURFACE_GUARD[surfaceVar]?.[group] ?? FOREGROUND_ROLES[token] ?? 4.5;
}

/**
 * 色调相对底色的可见性上限：超过就太抢眼，低于 1.06 形同不存在（上游的装饰下限）。
 * 期望比例则负责把三层色调拉开：选中底最重，搜索命中底次之，导出信息底最轻。
 * 两条边界与可读性下限一起夹出最终比例（见 buildTheme）。
 */
export const TINT_VISIBILITY = {
	tintSelected: 1.3,
	tintSearch: 1.55,
	tintInfo: 1.2,
	tintSuccess: 1.25,
	tintError: 1.25,
};

export const TINT_DESIRED = {
	tintSelected: 1.0,
	tintSearch: 0.55,
	tintInfo: 0.28,
	tintSuccess: 0.5,
	tintError: 0.5,
};

/** 思考强度阶梯：对比度必须沿 off → high 单调上升。 */
export const RAMP_TOKENS = [
	"thinkingOff",
	"thinkingMinimal",
	"thinkingLow",
	"thinkingMedium",
	"thinkingHigh",
];

/* ------------------------------------------------------------------ 工具 */

export function parseHex(value) {
	const raw = value.replace("#", "");
	const full = raw.length === 3 ? raw.replace(/./g, "$&$&") : raw;
	if (!/^[0-9a-fA-F]{6}$/.test(full)) throw new Error(`非法十六进制色值：${value}`);
	return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
}

export function toHex(rgb) {
	return `#${rgb.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, "0")).join("")}`;
}

/** sRGB 线性混合：mix(a, b, t) = a·(1-t) + b·t。 */
export function mix(a, b, t) {
	const ca = parseHex(a);
	const cb = parseHex(b);
	return toHex(ca.map((v, i) => v + (cb[i] - v) * t));
}

export function luminance(value) {
	const [r, g, b] = parseHex(value).map((v) => {
		const c = v / 255;
		return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
	});
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG 2.x 对比度。 */
export function contrast(a, b) {
	const la = luminance(a);
	const lb = luminance(b);
	const [hi, lo] = la > lb ? [la, lb] : [lb, la];
	return (hi + 0.05) / (lo + 0.05);
}

/** checks 可以是色值字符串（默认门槛 4.5）或 [色值, 门槛] 二元组。 */
const normalizeChecks = (checks) => checks.map((c) => (Array.isArray(c) ? c : [c, 4.5]));

/**
 * 沿「朝 toward 走」的方向逐步调整，直到所有 checks 达标。
 * 亮色模式 toward = 墨色（下沉），暗色模式 toward = 纸色（提亮）——
 * 这正是上游「同一个色在亮/暗模式下往往需要相反处理」那条规则的算法化。
 */
export function ensureContrast(color, checks, toward) {
	const pairs = normalizeChecks(checks);
	for (let t = 0; t <= 1.0001; t = Number((t + 0.02).toFixed(2))) {
		const candidate = t === 0 ? color : mix(color, toward, t);
		if (pairs.every(([surface, target]) => contrast(candidate, surface) >= target)) return candidate;
	}
	const detail = pairs.map(([s, target]) => `${s}@${target}`).join(" ");
	throw new Error(`${color} 在给定表面上无法达标（${detail}）`);
}

/* ------------------------------------------------------------------ 构建 */

function buildTheme(paletteKey, appearance) {
	const isLight = appearance === "light";
	const N = NEUTRAL[appearance];
	const S = SEMANTIC[appearance];
	const P = PALETTES[paletteKey];
	const toward = isLight ? NEUTRAL.light.text : NEUTRAL.dark.text;
	const bg = N.bg;

	/* 1. 基础前景：先只对中性表面（底 / 面板 / 沉底）达标。
	      亮色取上游的「下沉档」，暗色取原色；语义色在 Pi 里是文字色，而上游给的是
	      色块值（亮色 #ff3b30 在纸上只有 3.16:1），所以这里就会下沉/提亮一档。 */
	const neutral = [bg, N.panel, N.sunk];
	const upstreamAccent = isLight ? P.statusLight : P.accent;
	const hues = SYNTAX_HUES[paletteKey];
	const hueUpstream = (key) => (isLight ? PALETTES[key].statusLight : PALETTES[key].accent);

	const base = {
		accent: ensureContrast(upstreamAccent, neutral, toward),
		success: ensureContrast(S.success, neutral, toward),
		error: ensureContrast(S.error, neutral, toward),
		warning: ensureContrast(S.warning, neutral, toward),
		muted: ensureContrast(N.muted, neutral, toward),
		hueFunction: ensureContrast(hueUpstream(hues.fn), neutral, toward),
		hueType: ensureContrast(hueUpstream(hues.type), neutral, toward),
		hueNumber: ensureContrast(hueUpstream(hues.num), neutral, toward),
	};
	const dimSeed = mix(N.muted, bg, 0.35);
	const baseDim = ensureContrast(dimSeed, [[bg, 3.0], [N.panel, 3.0], [N.sunk, 3.0]], toward);

	/* 2. 半透明色调：色相按比例压进底色（mix(bg, 色, t) = 底·(1-t) + 色·t）。
	      比例不是想当然的，而是被三条边界夹出来：
	        · 期望比例 —— 选中底最重、搜索命中底次之、导出信息底最轻，三层必须拉开；
	        · 可见性上限 —— 太抢眼就降比例；
	        · 可读性下限 —— 基础前景必须能在它上面读出来，否则降比例。
	      亮色谷地黄因此会一路升到 100%：实心信号黄 + 墨字正是上游「实心强调底 + 墨色字」
	      的原话，而墨字在它上面有 16.5:1。暗色谷地黄反过来被压到很低——它的原色太亮，
	      任何更重的比例都会把次要文字推到门槛以下。 */
	const groupValues = {
		text: [N.text],
		muted: [base.muted],
		dim: [baseDim],
		accent: [base.accent],
		semantic: [base.success, base.error, base.warning],
		hue: [base.hueFunction, base.hueType, base.hueNumber],
	};
	const tint = (color, desired, visTarget, surfaceVar) => {
		const guard = SURFACE_GUARD[surfaceVar];
		for (let t = desired; t >= 0.02; t = Number((t - 0.02).toFixed(2))) {
			const candidate = mix(bg, color, t);
			if (contrast(candidate, bg) > visTarget) continue;
			const readable = Object.entries(groupValues).every(([group, values]) =>
				values.every((fg) => contrast(fg, candidate) >= guard[group]),
			);
			if (readable) return { value: candidate, ratio: t };
		}
		throw new Error(`${paletteKey}/${appearance}: ${surfaceVar} 在三条边界之间无解`);
	};
	const tintSelected = tint(P.accent, TINT_DESIRED.tintSelected, TINT_VISIBILITY.tintSelected, "tintSelected");
	/* 搜索命中底与导出信息底在亮色下改用上游的「作填充压在纸上」那一档：
	   谷地黄的原色比纸还亮，混进纸里只会更接近纸（实测 1.02:1，形同不存在），
	   而 #d9c700 那一档正是上游为「压在纸上」准备的。 */
	const tintSource = isLight ? P.onpaper : P.accent;
	const tintSearch = tint(tintSource, TINT_DESIRED.tintSearch, TINT_VISIBILITY.tintSearch, "tintSearch");
	const tintInfo = tint(tintSource, TINT_DESIRED.tintInfo, TINT_VISIBILITY.tintInfo, "tintInfo");
	const tintSuccess = tint(base.success, TINT_DESIRED.tintSuccess, TINT_VISIBILITY.tintSuccess, "tintSuccess");
	const tintError = tint(base.error, TINT_DESIRED.tintError, TINT_VISIBILITY.tintError, "tintError");
	const tints = {
		tintSelected: tintSelected.value,
		tintSearch: tintSearch.value,
		tintInfo: tintInfo.value,
		tintSuccess: tintSuccess.value,
		tintError: tintError.value,
	};

	/* 3. 最终前景：对全部表面再兜底一次（色调已按门槛求解，正常情况下是空操作）。 */
	const tintChecksFor = (token) =>
		Object.entries(tints).map(([surfaceVar, value]) => [value, tintTarget(surfaceVar, token)]);
	const final = (color, token) =>
		ensureContrast(
			color,
			[...neutral.map((s) => [s, FOREGROUND_ROLES[token]]), ...tintChecksFor(token)],
			toward,
		);
	const accent = final(base.accent, "accent");
	const success = final(base.success, "success");
	const error = final(base.error, "error");
	const warning = final(base.warning, "warning");
	const muted = final(base.muted, "muted");
	const dim = final(baseDim, "dim");
	const hueFunction = final(base.hueFunction, "syntaxFunction");
	const hueType = final(base.hueType, "syntaxType");
	const hueNumber = final(base.hueNumber, "syntaxNumber");

	/* 4. 思考强度阶梯：中性 → 本套色相 → 警报。
	      前三档是「冷」，四五档是本套强调色，六七档落到警告/错误——与终末地
	      「信号 → 危机」的语义一致，而不是内置主题那种色相渐变。
	      中档不能照抄上游的流光亮带：那一档在暗色下比强调色本身更亮
	      （浸蓝 #c6bfff 11.08:1 vs #7d6fff 6.94:1），放进阶梯会把「更强」读成「更弱」。
	      所以中档按对比度求解：落在 low 与 high 的正中间。 */
	const grey = ensureContrast(isLight ? "#8a8c86" : "#6b6e6a", [[bg, 3.0]], toward);
	const lowRatio = contrast(grey, bg);
	const highRatio = contrast(accent, bg);
	const targetMid = (lowRatio + highRatio) / 2;
	let rampMedium = null;
	for (let t = 0.3; t <= 0.99; t = Number((t + 0.01).toFixed(2))) {
		const candidate = mix(bg, accent, t);
		if (contrast(candidate, bg) >= targetMid) {
			rampMedium = candidate;
			break;
		}
	}
	if (rampMedium === null) rampMedium = accent;

	const vars = {
		bg,
		panel: N.panel,
		sunk: N.sunk,
		line1: N.line1,
		line2: N.line2,
		text: N.text,
		muted,
		dim,
		accent,
		success,
		error,
		warning,
		grey,
		hueFunction,
		hueType,
		hueNumber,
		rampMedium,
		...tints,
	};

	/* 5. 记账：哪些值原样取自上游、哪些被对比度规则推过一手。
	      这份记录由 build.mjs 写成 docs/derivation.md，不进主题文件（主题对象是 strict 的）。 */
	const note = (role, upstream, finalValue, reason) => ({
		role,
		upstream,
		final: finalValue,
		changed: upstream !== finalValue,
		reason,
	});
	const pct = (t) => `${Math.round(t.ratio * 100)}%`;
	const notes = [
		note("accent", upstreamAccent, accent, "上游强调色的文字档在某个背景上不足 4.5:1"),
		note("success", S.success, success, "上游给的是色块值；Pi 里是文字色，需在所有背景上过 AA"),
		note("error", S.error, error, "上游给的是色块值；Pi 里是文字色，需在所有背景上过 AA"),
		note("warning", S.warning, warning, "上游给的是色块值；Pi 里是文字色，需在所有背景上过 AA"),
		note("muted", N.muted, muted, "次要文字会落在色调背景上，需在所有背景上过门槛"),
		note("dim", "—", dim, `上游没有这一档；由 muted 向底色混 35%（种子 ${dimSeed}）得到，再兜底 3:1`),
		note("grey", "—", grey, `上游没有这一档；中性灰（种子 ${isLight ? "#8a8c86" : "#6b6e6a"}），仅用于滚动条滑块与思考阶梯低档`),
		note("hueFunction", hueUpstream(hues.fn), hueFunction, `语法色相取自「${PALETTES[hues.fn].label}」；不足门槛时沿同一方向推一档`),
		note("hueType", hueUpstream(hues.type), hueType, `语法色相取自「${PALETTES[hues.type].label}」；不足门槛时沿同一方向推一档`),
		note("hueNumber", hueUpstream(hues.num), hueNumber, `语法色相取自「${PALETTES[hues.num].label}」；不足门槛时沿同一方向推一档`),
		note("rampMedium", "—", rampMedium, `按对比度求解：落在 low 与 high 的中点（${targetMid.toFixed(2)}:1）`),
		note("tintSelected", "—", tints.tintSelected, `强调色按 ${pct(tintSelected)} 压进底色（可见性上限 ${TINT_VISIBILITY.tintSelected}:1）`),
		note("tintSearch", "—", tints.tintSearch, `强调色按 ${pct(tintSearch)} 压进底色（可见性上限 ${TINT_VISIBILITY.tintSearch}:1）`),
		note("tintInfo", "—", tints.tintInfo, `强调色按 ${pct(tintInfo)} 压进底色（可见性上限 ${TINT_VISIBILITY.tintInfo}:1）`),
		note("tintSuccess", "—", tints.tintSuccess, `成功色按 ${pct(tintSuccess)} 压进底色（可见性上限 ${TINT_VISIBILITY.tintSuccess}:1）`),
		note("tintError", "—", tints.tintError, `错误色按 ${pct(tintError)} 压进底色（可见性上限 ${TINT_VISIBILITY.tintError}:1）`),
	];

	const colors = {
		/* 核心界面 */
		accent: "accent",
		border: "line2",
		borderAccent: "accent",
		borderMuted: "line1",
		success: "success",
		error: "error",
		warning: "warning",
		muted: "muted",
		dim: "dim",
		text: "text",
		thinkingText: "muted",

		/* 选中与全屏 */
		selectedBg: "tintSelected",
		scrollbarTrack: "line1",
		scrollbarThumb: "grey",
		searchMatchBg: "tintSearch",
		searchMatchText: "text",

		/* 消息 */
		userMessageBg: "sunk",
		userMessageText: "text",
		customMessageBg: "panel",
		customMessageText: "muted",
		customMessageLabel: "accent",

		/* 工具执行 */
		toolPendingBg: "panel",
		toolSuccessBg: "tintSuccess",
		toolErrorBg: "tintError",
		toolTitle: "text",
		toolOutput: "muted",

		/* Markdown */
		mdHeading: "accent",
		mdLink: "hueFunction",
		mdLinkUrl: "muted",
		mdCode: "hueType",
		mdCodeBlock: "success",
		mdCodeBlockBorder: "line2",
		mdQuote: "muted",
		mdQuoteBorder: "line2",
		mdHr: "line1",
		mdListBullet: "accent",

		/* 工具 diff */
		toolDiffAdded: "success",
		toolDiffRemoved: "error",
		toolDiffContext: "muted",

		/* 语法高亮 */
		syntaxComment: "dim",
		syntaxKeyword: "accent",
		syntaxFunction: "hueFunction",
		syntaxVariable: "text",
		syntaxString: "success",
		syntaxNumber: "hueNumber",
		syntaxType: "hueType",
		syntaxOperator: "muted",
		syntaxPunctuation: "muted",

		/* 思考强度边框 */
		thinkingOff: "line1",
		thinkingMinimal: "line2",
		thinkingLow: "grey",
		thinkingMedium: "rampMedium",
		thinkingHigh: "accent",
		thinkingXhigh: "warning",
		thinkingMax: "error",

		/* 编辑器模式 */
		bashMode: "success",
	};

	const theme = {
		$schema: "https://pi.dev/schemas/theme.schema.json",
		name: `endfield-${paletteKey}-${appearance}`,
		appearance,
		vars,
		colors,
		export: {
			pageBg: "bg",
			cardBg: "panel",
			infoBg: "tintInfo",
		},
	};
	return { theme, notes };
}

/** 10 个主题对象（可直接序列化成 themes/*.json）。 */
export function buildThemes() {
	return buildAll().map((entry) => entry.theme);
}

/** 每个主题的派生记录，写进 docs/derivation.md。 */
export function buildNotes() {
	return buildAll().map((entry) => ({ name: entry.theme.name, notes: entry.notes }));
}

function buildAll() {
	const all = [];
	for (const paletteKey of PALETTE_ORDER) {
		for (const appearance of APPEARANCES) {
			all.push(buildTheme(paletteKey, appearance));
		}
	}
	return all;
}

/** 解析 vars 引用链，拿到最终色值（check.mjs 与文档生成共用）。 */
export function resolveTheme(theme) {
	const resolve = (value, seen = []) => {
		if (typeof value !== "string") return value;
		if (value === "" || value.startsWith("#") || value.startsWith("oklch(") || value.startsWith("okhsl(")) return value;
		if (seen.includes(value)) throw new Error(`vars 循环引用：${[...seen, value].join(" → ")}`);
		const next = theme.vars?.[value];
		if (next === undefined) throw new Error(`未定义的 vars 引用：${value}`);
		return resolve(next, [...seen, value]);
	};
	const out = {};
	for (const [key, value] of Object.entries(theme.colors)) out[key] = resolve(value);
	const exportOut = {};
	for (const [key, value] of Object.entries(theme.export ?? {})) exportOut[key] = resolve(value);
	return { colors: out, export: exportOut };
}
