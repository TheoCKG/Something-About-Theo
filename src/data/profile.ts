export type Lang = 'zh' | 'en';
type T = Record<Lang, string>;

// 中文工作经历与网站版简历保持一致。分条标题与正文分开保存，便于对应简历中的加粗排版。
interface Job {
	id: string;
	org: T;
	project: string;
	position: T;
	start: string;
	end?: string;
	summary: string;
	points: [title: string, body: string][];
}

export const jobs: Job[] = [
	{
		id: 'tencent',
		org: { zh: '腾讯', en: 'Tencent' },
		project: '王者荣耀世界',
		position: { zh: '3C / 战斗策划实习生', en: '3C / Combat Design Intern' },
		start: '2026.06',
		summary: '项目简介：UE 引擎多端开放世界动作 RPG。2026 下半年累计交付 27 项需求、跟进修复 23 项缺陷，沉淀 7 篇 IWiki 公开技术文档。',
		points: [
			['3C 核心系统与多端镜头升级：', '主导特殊体型（幼年体型）3C 长周期系统适配，保障差异化体型移动/跳跃/闪避手感一致；落地移动端辅助瞄准及 MMO 操控/镜头风格配置；重构强锁镜头控制 Curve 规则，提升战斗视角稳定性与可控性。'],
			['目标选择与索敌体系重构：', '推进索敌底层打分计算规则优化与数据迁移，梳理新旧公式输出配置规范文档；制定智能镜头触发方案简化锁定操作；快速响应线上热更，集中修复滑索衔接大招镜头异常、屏幕外丢锁、镜头拉扯、PVP 辅助失灵等 23 项体验缺陷。'],
			['CE 实测反馈驱动的精细调优：', '针对前期核心流程线下 CE 测试反馈，完成核心副本镜头晃动治理与移动端摇杆 Deadzone 回调调优（缩小 20%～40%）；新增剧情水下 Spline 路径并优化移动端潜水镜头与操控表现。'],
			['Boss 机制、新玩法与活动落地：', '负责多人副本 Boss 特殊机制（灵魂出窍等）开发及表现修复；负责新赛季特色寄生玩法的 3C 与 NPC 控制逻辑；主导大型 IP 联动跳格子玩法的局内 3C 变身体验、道具赛 Buff 与交互动效配置及验收调优。'],
		],
	},
	{
		id: 'ai-npc',
		org: { zh: '元绎娱乐', en: 'YuanYi Entertainment' },
		project: '棱镜2033',
		position: { zh: 'AI 策划（UE5 动画管线 / 交互系统）', en: 'AI Designer (UE5 Animation Pipeline / Interaction Systems)' },
		start: '2023.10',
		end: '2024.05',
		summary: '项目简介：UE5 + 大语言模型驱动的 AI NPC 模拟世界，对象基于大模型自主感知、决策与行动。获 2023 年“优秀员工”（Top 3%）。',
		points: [
			['UE5 动画融合体系与动作管线：', '设计 7 部位 × 3 级优先级 × 5 基础姿态的服务器权威动作打断与融合规则；在 UE5 落地 BoneBlend 曲线混合（LocalSpace/MeshSpace 互斥）、Anim Montage 插槽覆盖及 AimOffset 视线追踪；搭建 Mixamo/MetaHuman 动作批量导入与 IK Rig 重定向管线，维护 2700+ 动作库。'],
			['NPC 感知建模与对象脚本架构：', '基于声压分贝反平方衰减/遮蔽及空间扩散物理建模，设计听觉与嗅觉 2 大感知系统；设计 4 类世界对象的 DAG 多继承标签与属性数据结构；梳理 UE4→UE5 接口并维护 Lua 脚本，打通客户端、游戏服与 LLM 三端通信。'],
			['动态叙事 Demo 与融资交付：', '打通“玩家交互→LLM 决策→NPC/物品行为触发”多分支任务闭环，统筹产出 4 支技术 DEMO 视频，展示 AI 动态叙事能力，助力公司完成二轮千万美元级融资。'],
		],
	},
	{
		id: 'combat',
		org: { zh: '祖龙娱乐', en: 'Archosaur Games' },
		project: 'Reborn',
		position: { zh: '战斗策划', en: 'Combat Designer' },
		start: '2022.01',
		end: '2023.09',
		summary: '项目简介：UE5 三人小队、英雄技能 + 高机动动作射击（FPS/TPS）大逃杀项目。获 2022 年“最佳新人”。',
		points: [
			['高机动 3C 跑酷与镜头表现：', '独立完成 5 大跑酷动作（单手翻越/蹬墙翻越/快速攀爬/蹬墙跳等）机制设计与验收；引入 0.4s 预估起跳判定提升容错；结合状态机混合与骨骼分层实现上半身持枪开火/单手换弹与下半身跑酷同步，优化 TPP 翻越与攀爬动态镜头。'],
			['底层运动规则量化建模：', '对《Apex 英雄》录屏逐帧测算与线性拟合，制定统一底层移动规则（斜坡动量继承、18/27m/s 分段落地减速与硬直停顿、平移/转向/受击减速），在 UE5 配置调参验证；制定全角色动作资产分类规范并设计跑酷测试关卡。'],
			['近战武器与英雄战斗设计：', '从 0 到 1 主导重型近战武器「大锤」设计，明确 0～5m 近战克制生态，落地 2 段 RootMotion 连击（含输入缓冲窗口）、攻击霸体、滑铲横扫与蓄力击飞强锁；主导 2 名英雄（吸血鬼/疯兔）战斗定位、技能机制与难度分级设计。'],
			['战场可互动元素与 NPC 配置：', '主导门系统（阻挡博弈、分层破碎、专属近战破门与后摇反制）及墙壁滑道（双向引导、三向脱离速度合成、网络同步）设计验收；参与推进 NPC 接入 UE5 AbilitySystem（GAS）及动画重定向蓝图配置。'],
		],
	},
];

export type ProjectMedia =
	| { type: 'image'; src: string; alt: T }
	| { type: 'video'; src: string; poster: string; duration: string; source: string };

interface Project {
	id: string;
	title: T;
	period: string;
	details?: {
		kind: T;
		context: T;
		summary: T;
		role: T;
		honor?: T;
		tags: string;
		media: ProjectMedia;
	};
}

export const projects: Project[] = [
	{
		id: 'fruit-cards',
		title: { zh: '水果牌', en: '水果牌' },
		period: '2026.03 – 2026.06',
	},
	{
		id: 'monster-reaper',
		title: { zh: 'Monster Reaper', en: 'Monster Reaper' },
		period: '2026.01 – 2026.04',
		details: {
			kind: { zh: '训练营项目', en: 'Training camp' },
			context: { zh: '2025 腾讯游戏星跃实战营', en: '2025 Tencent Games Star Leap Camp' },
			summary: { zh: 'Unity 横版 2D ACT + Roguelike', en: 'A side-scrolling 2D action roguelike built in Unity.' },
			role: {
				zh: '参与构建 6 类敌人与 Boss 的配置、行为树（近战/远程/冲刺/飞行/召唤）及攻击状态机；基于 Cinemachine 调优镜头死区、阻尼跟随与震屏参数；制定并调校地空加速度差异、6 帧加速满速 / 3 帧急停归零、可变高度跳跃等帧级角色移动手感。',
				en: 'Helped configure six enemy types and bosses, their behavior trees and attack state machines. Tuned Cinemachine dead zones, damping and screen shake. Designed and tuned ground and air acceleration, six frames to full speed, three frames to stop and variable jump height.',
			},
			tags: 'COMBAT / CAMERA / GAME FEEL',
			media: {
				type: 'image',
				src: '/media/projects/monster-reaper.webp',
				alt: { zh: 'Monster Reaper 实机截图，角色跃起挥剑，骷髅敌人分布在上下两层平台', en: 'Monster Reaper gameplay with a midair sword swing and skeletons on two levels.' },
			},
		},
	},
	{
		id: 'rift',
		title: { zh: '裂隙奇兵', en: 'Rift Vanguard' },
		period: '2025.10 – 2025.12',
		details: {
			kind: { zh: '课程项目', en: 'Course project' },
			context: { zh: '清华大学《互动媒体制作工作坊（基础）》', en: 'Tsinghua Interactive Media Production Workshop' },
			summary: { zh: '轻 RTS + 背包管理 PVE 自走棋', en: 'A PvE auto-battler with light RTS mechanics and inventory management.' },
			role: {
				zh: '参与核心玩法与系统框架设计，独立负责领主召唤兵种体系的战斗数值建模与多波次难度平衡调优。',
				en: 'Co-designed the core gameplay and systems. Independently modeled combat stats for the units summoned by lords and balanced difficulty across waves.',
			},
			honor: { zh: '清华大学课程银奖', en: 'Silver award, Tsinghua University' },
			tags: 'SYSTEMS / BALANCE / AUTO-BATTLER',
			media: {
				type: 'video',
				src: '/media/projects/rift.mp4',
				poster: '/media/projects/rift.webp',
				duration: '01:00',
				source: 'https://mp.weixin.qq.com/s/tqNRcWLwUj7yYSWf8vIRBw',
			},
		},
	},
	{
		id: 'project-text',
		title: { zh: 'Project tEXt', en: 'Project tEXt' },
		period: '2021.09 – 2021.12',
		details: {
			kind: { zh: '公开课项目', en: 'Course project' },
			context: { zh: '腾讯游戏策划公开课', en: 'Tencent Game Design Course' },
			summary: { zh: '2D 中文文字平台跳跃解谜', en: 'A 2D puzzle platformer built around Chinese text.' },
			role: {
				zh: '担任关卡策划与测试，围绕“输入中文文字构筑平台”核心机制反复迭代 8 版关卡设计，完善边界情况并打磨难度曲线。',
				en: 'Designed and tested eight iterations of the levels around typing Chinese text to build platforms. Refined edge cases and tuned the difficulty curve.',
			},
			honor: { zh: '2021 腾讯游戏策划公开课作品优胜奖', en: 'Outstanding Work Award, 2021 Tencent Game Design Course' },
			tags: 'LEVEL DESIGN / PUZZLE',
			media: {
				type: 'video',
				src: '/media/projects/project-text.mp4',
				poster: '/media/projects/project-text.webp',
				duration: '02:00',
				source: 'https://gameinstitute.qq.com/minigame/10135',
			},
		},
	},
];

export interface EducationItem {
	id: string;
	start: string;
	end: string;
	school: T;
	degree: T;
	notes: Record<Lang, string[]>;
}

export const education: EducationItem[] = [
	{
		id: 'tsinghua',
		start: '2025.08',
		end: '2027.06',
		school: { zh: '清华大学', en: 'Tsinghua University' },
		degree: { zh: '互动媒体设计与技术 · 硕士在读', en: 'M.S. · Interactive Media Design & Technology' },
		notes: { zh: [], en: [] },
	},
	{
		id: 'pku',
		start: '2018.09',
		end: '2022.06',
		school: { zh: '北京大学', en: 'Peking University' },
		degree: { zh: '光华管理学院 · 市场营销本科', en: 'Guanghua School of Management · B.A. Marketing' },
		notes: { zh: ['以 2018 年重庆市高考理科第 6 名获北京大学新生奖学金'], en: ['Freshman scholarship (6th in Chongqing science gaokao, 2018)'] },
	},
];

export const RESUME_HREF = '/theo-resume.pdf';
export const GITHUB_HREF = 'https://github.com/TheoCKG';
