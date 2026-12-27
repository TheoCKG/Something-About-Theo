import { breakdowns } from './breakdowns';
import synced from './games.json';

export type AwardShow = 'TGA' | 'GJ';
export interface Award {
	show: AwardShow;
	year: number;
	category: string;
	note?: string;
	grand?: boolean;
}
export interface Metacritic {
	score: number | null;
	reviews: number | null;
	platform: string | null;
	mustPlay: boolean;
	url: string | null;
	source: string;
}
export type Tier = 'grand' | 'award' | 'none';

export interface GameCard {
	slug: string;
	written: boolean;
	game: string;
	titleEn: string;
	articleTitle: string | null;
	category: string | null;
	summary: string | null;
	year: number | null;
	href: string | null;
	cover: string | null;
	mc: Metacritic | null;
	hours: number | null;
	hourSources: Record<string, number>;
	sharedPlaytime: boolean;
	awards: Award[];
	tier: Tier;
	tgaCount: number;
	gjCount: number;
	grandAwards: Award[];
}

interface SyncedGame {
	slug: string;
	titleEn: string;
	nameZh?: string | null;
	year: number | null;
	awards: Award[];
	metacritic: Metacritic | null;
	playtime: { hours: number | null; sources: Record<string, number>; shared?: boolean };
	cover: string | null;
	article?: string | null;
}

const games = synced.games as SyncedGame[];
const articleByGame = new Map(
	breakdowns.flatMap((article) => article.games.map((slug) => [slug, article] as const)),
);

export const AWARD_LABEL: Record<AwardShow, string> = { TGA: 'TGA', GJ: '金摇杆' };
export const AWARD_FULL: Record<AwardShow, string> = { TGA: 'The Game Awards', GJ: 'Golden Joystick Awards' };
export const awardText = (a: Award) => (a.note ? `${a.category}（${a.note}）` : a.category);

const derive = (awards: Award[]) => {
	const grandAwards = awards.filter((a) => a.grand);
	return {
		awards,
		grandAwards,
		tier: (grandAwards.length ? 'grand' : awards.length ? 'award' : 'none') as Tier,
		tgaCount: awards.filter((a) => a.show === 'TGA').length,
		gjCount: awards.filter((a) => a.show === 'GJ').length,
	};
};

// 游戏档案和时长独立于文章，撤下拆解不会移除游戏。
export const gameCards: GameCard[] = games.map((s) => {
	const article = articleByGame.get(s.slug);
	return {
		slug: s.slug,
		written: !!article,
		game: s.nameZh ?? s.titleEn,
		titleEn: s.titleEn,
		articleTitle: article?.title ?? null,
		category: article?.category ?? null,
		summary: article?.summary ?? null,
		year: s.year,
		href: article?.href ?? (s.article ? '/' + s.article.replace(/^\/|\/$/g, '') + '/' : null),
		cover: s.cover,
		mc: s.metacritic?.score != null ? s.metacritic : null,
		hours: s.playtime?.hours ?? null,
		hourSources: s.playtime?.sources ?? {},
		sharedPlaytime: !!s.playtime?.shared,
		...derive(s.awards ?? []),
	};
}).sort((a, b) => (b.hours ?? -1) - (a.hours ?? -1));

export const syncedAt: string = synced.syncedAt;

/** Metacritic 的配色规则：75+ 绿，50–74 黄，<50 红 */
export const mcTone = (score: number | null | undefined) =>
	score == null ? 'none' : score >= 75 ? 'good' : score >= 50 ? 'mixed' : 'bad';

export const formatHours = (h: number | null) =>
	h == null ? null : h >= 100 ? Math.round(h).toLocaleString('en-US') : String(Math.round(h * 10) / 10);

export const CATEGORY_HUE: Record<string, string> = {
	动作与战斗: '#ff6a3d',
	开放世界与叙事: '#45b8ff',
	射击与团队: '#d7ff3f',
	协作与独立体验: '#c8a2ff',
};
export const gameCategories = Object.keys(CATEGORY_HUE).filter((category) =>
	breakdowns.some((article) => article.category === category)
);
export const UNWRITTEN_HUE = '#9aa292';

export const sourceLabel: Record<string, string> = { steam: 'Steam', psn: 'PlayStation', manual: '手动记录' };

/** 游戏库总览数字（游戏库页和首页共用）。合集时长（如神海 1–3 共用一份）只计一次。 */
export const libraryStats = (() => {
	const timed = gameCards.filter((g) => g.hours != null);
	const seen = new Set<number>();
	const totalHours = timed.reduce((s, g) => {
		if (g.sharedPlaytime) {
			if (seen.has(g.hours as number)) return s;
			seen.add(g.hours as number);
		}
		return s + (g.hours as number);
	}, 0);
	const scored = gameCards.filter((g) => g.mc?.score != null);
	return {
		games: gameCards.length,
		studies: breakdowns.length,
		timed: timed.length,
		totalHours: Math.round(totalHours),
		goty: gameCards.filter((g) => g.tier === 'grand').length,
		awards: gameCards.reduce((s, g) => s + g.awards.length, 0),
		avgMc: scored.length ? Math.round(scored.reduce((s, g) => s + (g.mc!.score as number), 0) / scored.length) : null,
	};
})();
