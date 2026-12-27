import { getCollection } from 'astro:content';

// 一篇拆解可以覆盖多款游戏。主游戏沿用文章路径，其余游戏列在文章的 relatedGames 中。
const prefix = 'blog/game-breakdown/';
const articles = await getCollection('docs', ({ id, data }) =>
	id.startsWith(prefix) && id !== prefix + 'index' && !data.draft
);

export const breakdowns = articles.map(({ id, data }) => ({
	games: [id.slice(prefix.length), ...(data.relatedGames ?? [])],
	href: '/' + id + '/',
	title: data.title,
	category: data.category ?? null,
	summary: data.description ?? null,
}));
