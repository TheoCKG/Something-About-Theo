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
		position: { zh: '战斗策划实习生（3C 方向）', en: 'Combat Design Intern (3C)' },
		start: '2026.06',
		summary: 'UE 引擎多端开放世界动作 RPG。深度参与上线及迭代版本的战斗镜头、目标选择、角色操控适配与特殊 3C 机制制作与调优。',
		points: [
			['强锁战斗镜头曲线重构与临时弱点接管：', '针对原有强锁俯仰角度 12 段硬切在分界处抖动及 +90° 区间落空回退问题，设计按目标方向角与距离比连续混合输出的重构方案；协同程序落地规则，独立完成俯仰曲线资产配置与前后实机对比验证。设计怪物暴露临时弱点时的强锁自动切点规则，权衡玩家认知成本后收敛交互方案。'],
			['智能镜头控制权冲突优化：', '针对大世界跑图时系统镜头抢夺视角、打断玩家移动与观察意图的问题，基于上线项目版本风险控制原则，将初版大范围改动收敛为复用现有 LogicState 分场景开关；结合实机跑测补充玩家主动转镜后的辅助冷却机制，并沿相邻系统链路排查定位辅助瞄准状态残留，平衡系统辅助与玩家操控意图。'],
			['目标选择公式迁移与镜头修正全量梳理：', '参与 TPS 与 ACT 两套旧索敌打分规则的统一迁移，按“输入→筛选→打分→排序”链路完成新旧字段映射；遵循“先体验还原、再定向优化”原则，重点调优目标粘滞曲线以平衡锁定稳定性与切换响应。全量扫描梳理 14 个角色、279 条技能的镜头自动朝目标修正配置，按触发方式与玩法模式归类，为镜头辅助异常排查提供系统依据。'],
			['多端 3C 体验适配与参数调优：', '负责特殊体型（幼年体型）的移动、跑酷、载具与攀爬 IK 适配验证；参与新增 MMO 镜头与操控模式设计配置，按战斗态与平台分项调优相机偏移、FOV 及俯仰灵敏度；结合玩家测试反馈，推进核心副本镜头晃动治理、移动端摇杆 Deadzone 回调（缩小 20%～40%）、辅助瞄准体验适配及水下 Spline 潜水操控优化。'],
			['特殊 3C 玩法机制制作与跨职能联调：', '基于项目现有技能与状态框架，沿 Actor → Skill → Buff → Behavior 链路完成多人副本 Boss 特殊状态控制切换机制（灵魂出窍）及新赛季特殊寄生玩法的 3C 逻辑与变身交互制作，尽早输出可玩版本推动跨职能联调；负责大型 IP 联动跳格子活动的变身移动/跳跃/闪避与道具 Buff 配置，沉淀副本机制在移动端下的操作压力的评估标准。'],
		],
	},
	{
		id: 'ai-npc',
		org: { zh: '元绎娱乐', en: 'YuanYi Entertainment' },
		project: '棱镜2033',
		position: { zh: 'AI 策划（UE5 动画融合 / 资产管线与交互系统）', en: 'AI Designer (UE5 Animation Blending, Asset Pipeline & Interaction Systems)' },
		start: '2023.10',
		end: '2024.05',
		summary: 'UE5 + 大语言模型驱动的 AI NPC 模拟世界，游戏对象基于大模型自主感知、决策与行动。',
		points: [
			['UE5 多部位动画融合与打断规则设计：', '针对 AI NPC 多行为并行时的肢体冲突，设计基于 7 个身体部位（头/胸/左右臂/腰/左右腿）× 3 级占用优先级 × 5 种基础姿态（含双手单占容错）的动作融合与打断规则；在 UE5 中配置骨骼分层混合曲线（含 LocalSpace/MeshSpace 互斥）、Anim Montage 插槽覆盖及 AimOffset 视线追踪，完成多动作并行验证。'],
			['2700+ 动作资源库与资产重定向管线：', '梳理 Mixamo 动作批量转换导入与 MetaHuman 重定向标准流程，解决跨骨骼动作复用效率问题；搭建并维护 2700+ 动作资源库及相关配置表，支撑 NPC 多样化动作表现的快速验证。'],
			['NPC 感知建模与对象数据结构设计：', '兼顾拟真度与服务端性能，设计基于声音强度与距离平方反比衰减及 30dB 掩蔽规则的听觉模型，以及按扩散距离分级与持续区域广播的嗅觉模型，定义感知事件对行为事件的触发规则；设计 4 类世界对象（世界/区域/NPC/物品）的 DAG 多继承标签与属性架构，支持防环校验、权限隔离与条件公式。'],
			['NPC 行为链路、Lua 脚本通信与动态叙事 Demo：', '设计 NPC 的 TALK、MOVE、DOING 三类行为逻辑及大模型通信参数；梳理 UE4→UE5 跨版本接口并维护多对象 Lua 通信脚本，打通客户端、游戏服与大模型三端交互；设计大模型驱动的多分支动态任务闭环并制作 4 支技术演示 DEMO。'],
		],
	},
	{
		id: 'combat',
		org: { zh: '祖龙娱乐', en: 'Archosaur Games' },
		project: 'Reborn',
		position: { zh: '战斗策划（3C 跑酷 / 运动规则与动作表现）', en: 'Combat Designer (3C Parkour, Movement Rules & Animation)' },
		start: '2022.01',
		end: '2023.09',
		summary: 'UE5 三人小队、英雄技能 + 跑酷射击（FPS/TPS）大逃杀项目，负责基础移动规则、跑酷系统、交互元素及动作规范。',
		points: [
			['高机动 3C 跑酷系统与镜头表现：', '独立完成 5 大核心跑酷动作（单手翻越、蹬墙翻越、快速攀爬、蹬墙跳/蹬墙后跳、滑铲起跳限制）的机制设计、参数配置与全链路验收。为降低操作门槛并保留移动势头，设计 0.4s 预估起跳判定（路径完美起跳点容错）与简化的按住前进键+空格蹬墙跳方案；通过状态机混合与骨骼分层实现上半身持枪开火/单手换弹与下半身跑酷并行；针对翻越/攀爬中角色在画面偏下及腿部缺失问题，设计 TPP 镜头高度解耦、推拉前倾及 Root 偏移修正方案。'],
			['底层运动与减速规则设计：', '拆解还原赛道头部产品的体验及规则，建立项目统一的底层运动与减速体系：包括斜坡起跳/落地动量继承、基于垂直下落速度的 18m/s 线性减速与 27m/s 落地硬直停顿（含受限起步加速度）、平移减速、30° 阈值大角度转向向量衰减及受击减速，并在引擎内完成调参验证。'],
			['动作资产分类规范与跑酷测试关卡搭建：', '制定全角色（生活化、跑酷、战斗三类）FPP/TPP 动作资产分类与复用规范，统筹提单并跟进动作、镜头、音效及特效验收；围绕“建立势头与链式操作”设计跑酷测试关卡及局内跑酷关卡设计规范，用于验证动作衔接流畅度与地形参数标准。'],
			['局内可互动元素与英雄机制设计：', '主导 2 类核心战场交互机制设计与验收：门系统（推拉阻塞点博弈、准星夹角交互优先级、分层破碎表现及专属近战破门后摇反制）与墙壁滑道（单/双向引导、上墙/滑行/脱离三段动作与三向脱离速度合成、镜头偏转限制与网络同步）；主导 2 名英雄（吸血鬼、疯兔）的战斗定位、通用难度分级标准、技能机制及动作模组复用方案。'],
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
