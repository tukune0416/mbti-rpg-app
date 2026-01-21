import type { Job, Question, MBTICode, Stats, Dimension } from '../types';

// --- JOB DATA (Base Stats & Info) ---
export const jobs: Record<MBTICode, Job> = {
    ISTJ: {
        code: 'ISTJ', title: '鉄律のガーディアン', description: '規律と忠誠を重んじる守護者', image: '/assets/job_istj_guardian.png.png',
        baseStats: { STR: 3.5, INT: 3.0, DEX: 2.0, MND: 4.5, CHA: 1.5 },
        playStyle: ['役割とルールをしっかり守る守護者タイプ。', '決めた方針と基本を徹底することで最大性能を発揮。']
    },
    ISFJ: {
        code: 'ISFJ', title: '癒しのヒーラー', description: '慈愛に満ちた献身的な癒し手', image: '/assets/job_isfj_healer.png.png',
        baseStats: { STR: 1.5, INT: 3.0, DEX: 2.0, MND: 4.5, CHA: 4.0 },
        playStyle: ['仲間のHPと雰囲気を守るサポートのプロ。', '「気づいたらみんなが助かっている」ような立ち回りが得意。']
    },
    INFJ: {
        code: 'INFJ', title: '静謐の導師', description: '真理を見通す予言者', image: '/assets/job_infj_sage.png.png',
        baseStats: { STR: 1.5, INT: 4.0, DEX: 2.0, MND: 4.5, CHA: 3.0 },
        playStyle: ['全体の流れや人の心の動きを読んで先回りするプランナー。', '長期的なビジョンや意味を意識した戦い方が向いている。']
    },
    INTJ: {
        code: 'INTJ', title: '深謀のアークメイジ', description: '冷徹な計算で勝利を導く魔導師', image: '/assets/job_intj_archmage.png.png',
        baseStats: { STR: 1.5, INT: 4.5, DEX: 2.0, MND: 4.0, CHA: 2.0 },
        playStyle: ['戦略とプランニング重視のラスボスキラー。', '事前準備と分析で「勝てる場面」を作るのが得意。']
    },
    ISTP: {
        code: 'ISTP', title: '一閃のデュエリスト', description: '瞬間の判断で活路を開く剣士', image: '/assets/job_istp_blademaster.png.png',
        baseStats: { STR: 4.0, INT: 2.5, DEX: 4.5, MND: 1.5, CHA: 2.0 },
        playStyle: ['一撃の切れ味と瞬発力で戦う前線アタッカー。', '「ここぞ」の瞬間に最高の一手をねじ込むスタイルが強い。']
    },
    ISFP: {
        code: 'ISFP', title: '森渡りのレンジャー', description: '自然と共に生きる自由な狩人', image: '/assets/job_isfp_archer.png.png',
        baseStats: { STR: 3.0, INT: 2.0, DEX: 4.0, MND: 3.0, CHA: 3.0 },
        playStyle: ['状況や空気を大事にしながら、静かに周囲を支えるアタッカー。', '自分のペースを尊重できる環境だと輝く。']
    },
    INFP: {
        code: 'INFP', title: '夢紡ぎの占術師', description: '理想世界を描く夢想家', image: '/assets/job_infp_diviner.png.png',
        baseStats: { STR: 1.5, INT: 3.5, DEX: 2.0, MND: 4.5, CHA: 4.0 },
        playStyle: ['理想や物語を大切にするヒーラー／バッファータイプ。', '「こうありたい」というビジョンを指針に動くと安定する。']
    },
    INTP: {
        code: 'INTP', title: '放浪のアルケミスト', description: '未知の理を解き明かす研究者', image: '/assets/job_intp_alchemist.png.png',
        baseStats: { STR: 1.5, INT: 4.5, DEX: 3.0, MND: 3.0, CHA: 1.5 },
        playStyle: ['仕組みの理解と分析で戦場をコントロールする理論派。', '検証と試行錯誤を楽しめると、一気に強くなる。']
    },
    ESTP: {
        code: 'ESTP', title: '戦場を駆けるローグ', description: 'スリルを愛する冒険野郎', image: '/assets/job_estp_rogue.png.png',
        baseStats: { STR: 4.0, INT: 2.0, DEX: 4.5, MND: 1.5, CHA: 3.0 },
        playStyle: ['現場で動きながら判断する前のめりアタッカー。', '勢いと瞬発力を活かした「動きながら考える」戦い方が向く。']
    },
    ESFP: {
        code: 'ESFP', title: '戦場を舞う踊り子', description: '戦場すら舞台に変えるエンターテイナー', image: '/assets/job_esfp_dancer.png.png',
        baseStats: { STR: 3.0, INT: 2.0, DEX: 4.0, MND: 2.0, CHA: 4.5 },
        playStyle: ['場を明るくしながら、前線でも後衛でも動けるムードメーカー。', '楽しさとノリを大事にできる場で最大火力。']
    },
    ENFP: {
        code: 'ENFP', title: '共鳴の錬金術師', description: '可能性を結合させる触媒', image: '/assets/job_enfp_alchemist.png.png',
        baseStats: { STR: 2.0, INT: 3.0, DEX: 3.5, MND: 2.5, CHA: 4.5 },
        playStyle: ['アイデアと人の心をつなぎ、新しい戦い方を生み出すタイプ。', '試行錯誤しながら「共鳴する組み合わせ」を見つけていくのが得意。']
    },
    ENTP: {
        code: 'ENTP', title: 'トリックスター', description: '常識を覆す奇術師', image: '/assets/job_entp_trickster.png.png',
        baseStats: { STR: 2.0, INT: 4.0, DEX: 4.0, MND: 1.5, CHA: 3.5 },
        playStyle: ['型破りな発想とアドリブで戦場をかき回すジョーカー。', 'セオリー通りより、「あえての一手」を狙った方が楽しめる。']
    },
    ESTJ: {
        code: 'ESTJ', title: '軍隊長コマンダー', description: '鉄壁の秩序を敷く指揮官', image: '/assets/job_estj_commander.png.png',
        baseStats: { STR: 4.0, INT: 3.0, DEX: 2.0, MND: 4.5, CHA: 3.5 },
        playStyle: ['現場の指揮と進行管理に強い前線指揮官タイプ。', 'ルールと現実を押さえた上で、着実に前へ進める。']
    },
    ESFJ: {
        code: 'ESFJ', title: '絆結ぶサモナー', description: '数多の縁を力に変える召喚士', image: '/assets/job_esfj_summoner.png.png',
        baseStats: { STR: 2.0, INT: 3.0, DEX: 2.0, MND: 4.0, CHA: 4.5 },
        playStyle: ['人と人、役割と役割をつなぐ召喚士タイプ。', '「誰と誰を組ませるか」「誰をどう支えるか」を考えると真価発揮。']
    },
    ENFJ: {
        code: 'ENFJ', title: '聖旗のパラディン', description: '希望を掲げ先陣を切る勇者', image: '/assets/job_enfj_paladin.png.png',
        baseStats: { STR: 3.5, INT: 3.0, DEX: 2.0, MND: 4.0, CHA: 4.5 },
        playStyle: ['聖なる旗を掲げて突撃するパーティリーダー。', '前で殴りつつ、後ろも守る「盾＋号令」ポジション。']
    },
    ENTJ: {
        code: 'ENTJ', title: '覇導のウォーロード', description: '世界を征服する覇王', image: '/assets/job_entj_warlord.png.png',
        baseStats: { STR: 3.5, INT: 4.0, DEX: 2.5, MND: 3.0, CHA: 4.0 },
        playStyle: ['目標達成と勝利に向けて、戦場全体を設計する指揮官。', '「どこを落とせば勝てるか」を見極めて攻めていくスタイルが向く。']
    },
};

// --- QUESTIONS DATA ---
// Asset placeholders - Update these matches once file structure is confirmed
const SCENE_TOWN = '/assets/bg_guild_room.png'; // Fallback
const SCENE_DUNGEON = '/assets/scene_dungeon_corridor_party.png.png';
const SCENE_BATTLE = '/assets/scene_multi_monster_battle.png.png';
const SCENE_BOSS = '/assets/scene_boss.png.png';

export const questions: Question[] = [
    // --- STAGE 1: TOWN (Q1-4) ---
    {
        id: 1, stage: 1, stageTitle: 'ステージ1：街', sceneTitle: '旅立ち前の夜',
        narrative: '明日から、いよいよ長い旅が始まる。\nあなたは、自分の部屋で最後の準備をしている。',
        realWorldContext: '新しい職場・学校・プロジェクトの前日。',
        questionText: '明日の旅立ちを前にしたこの夜、あなたはどう過ごす？',
        sceneImage: '/assets/bg_inn_or_tavern.png.png',
        options: [
            { label: 'A', text: '持ち物リストや地図を見直し、忘れ物や抜け漏れがないか丁寧にチェックする', effect: { type: 'MBTI', dimension: 'J', value: 1 } },
            { label: 'B', text: '旅の目的とゴールを書き出し、「今回は何を達成したいか」を整理する', effect: { type: 'MBTI', dimension: 'J', value: 1 } },
            { label: 'C', text: 'ざっくりと準備を終えたら、残りの時間はリラックスして気分を整える', effect: { type: 'MBTI', dimension: 'P', value: 1 } },
            { label: 'D', text: 'まだ不安なところを仲間や周りの人にメッセージで相談し、安心してから寝る', effect: { type: 'MBTI', dimension: 'P', value: 1 } }
        ]
    },
    {
        id: 2, stage: 1, stageTitle: 'ステージ1：街', sceneTitle: 'ギルドでの初顔合わせ',
        narrative: '冒険者ギルドのロビー。\nいよいよ、今日から一緒に旅をするパーティメンバーと初対面だ。',
        realWorldContext: '新しいチーム・飲み会・コミュニティに初参加するとき。',
        questionText: '初対面のメンバーが集まる場で、あなたはどう動く？',
        sceneImage: '/assets/bg_guild_room.png', // Assuming or generic
        options: [
            { label: 'A', text: 'まずは自己紹介の内容をしっかり考え、順番が来たときにきちんと話せるよう備える', effect: { type: 'MBTI', dimension: 'I', value: 1 } },
            { label: 'B', text: '相手の雰囲気や会話の流れを観察し、「誰と組むと良さそうか」を静かに見極める', effect: { type: 'MBTI', dimension: 'I', value: 1 } },
            { label: 'C', text: '自分から気軽に声をかけて、場を明るくしつつ距離を縮めていく', effect: { type: 'MBTI', dimension: 'E', value: 1 } },
            { label: 'D', text: '目立ちすぎない範囲で、困っていそうな人にさりげなく話しかけてフォローする', effect: { type: 'MBTI', dimension: 'E', value: 1 } }
        ]
    },
    {
        id: 3, stage: 1, stageTitle: 'ステージ1：街', sceneTitle: '曖昧すぎる依頼書',
        narrative: 'ギルドマスターが、分厚い依頼書をドンと置いた。\n「北の森で“何か”が起きている。調査してきてくれ」',
        realWorldContext: '目的がざっくりしたプロジェクトや企画を任されたとき。',
        questionText: '内容がふわっとした依頼を渡されたとき、あなたはどう動く？',
        sceneImage: '/assets/prop_quest_board.png.png',
        options: [
            { label: 'A', text: '依頼の目的・条件・期限など、基本情報をひとつずつ質問して、まず輪郭をはっきりさせる', effect: { type: 'MBTI', dimension: 'S', value: 1 } },
            { label: 'B', text: '「北の森で起きそうなこと」をいくつか仮説立てし、必要になりそうな準備を先に進める', effect: { type: 'MBTI', dimension: 'N', value: 1 } },
            { label: 'C', text: '仲間や関係者にも話を聞き、「現場で何が起きているのか」を多方面から集める', effect: { type: 'MBTI', dimension: 'N', value: 1 } },
            { label: 'D', text: 'まずは現地に行ってみて、見たもの・感じたことをベースに方針を決める', effect: { type: 'MBTI', dimension: 'S', value: 1 } }
        ]
    },
    {
        id: 4, stage: 1, stageTitle: 'ステージ1：街', sceneTitle: '受付カウンターのトラブル',
        narrative: '出発直前、装備を受け取りに行くと、受付嬢が青い顔をして慌てている。\n「す、すみません…手配を一部ミスしてしまって…！」',
        realWorldContext: '事務ミスや連絡漏れが発覚した場面。',
        questionText: '直前でミスが発覚し、準備に乱れが出たとき、あなたはどう対応する？',
        sceneImage: '/assets/char_guild_receptionist_panic.png.png',
        options: [
            { label: 'A', text: '何がどこまで手配できているかを整理し、足りない部分をリストアップして代替案を考える', effect: { type: 'MBTI', dimension: 'T', value: 1 } },
            { label: 'B', text: 'どの装備が「必須」で、どこが「妥協可能」かを線引きし、最小限で出発できるよう調整する', effect: { type: 'MBTI', dimension: 'T', value: 1 } },
            { label: 'C', text: '受付嬢を責めずに、「今から一緒に何ができるか」を話し合いながらリカバリ策を探る', effect: { type: 'MBTI', dimension: 'F', value: 1 } },
            { label: 'D', text: '予定時間を少し延ばしてもらえないか交渉し、落ち着いて準備をやり直す', effect: { type: 'MBTI', dimension: 'F', value: 1 } }
        ]
    },

    // --- STAGE 2: DUNGEON (Q5-8) ---
    {
        id: 5, stage: 2, stageTitle: 'ステージ2：ダンジョン', sceneTitle: '古代遺跡の入口',
        narrative: '森を抜けたさき、苔むした石造りの遺跡が口を開けている。\n古びた地図には、いくつかの部屋だけがかろうじて描かれている。',
        realWorldContext: '大枠の計画はあるけれど、細部はまだ決まっていない状態。',
        questionText: 'ざっくりした地図しかない遺跡に挑むとき、あなたはどう動き出す？',
        sceneImage: '/assets/bg_dungeon_entrance.png.png',
        options: [
            { label: 'A', text: 'とりあえず地図に書いてある部屋から順番に巡り、確実に情報を集めていく', effect: { type: 'MBTI', dimension: 'J', value: 1 } },
            { label: 'B', text: '目的に近そうな部屋や、効率の良さそうなルートを予測し、最初にそこを目指す', effect: { type: 'MBTI', dimension: 'P', value: 1 } }, // Assuming P based on intuituion/flexibility in similar contexts, though N-like
            { label: 'C', text: '入口付近で一度キャンプを張り、情報整理や準備をもう一段整えてから侵入する', effect: { type: 'MBTI', dimension: 'J', value: 1 } },
            { label: 'D', text: '仲間それぞれの得意分野を活かし、「偵察」「記録」「警戒」など役割を割り振って進む', effect: { type: 'MBTI', dimension: 'P', value: 1 } }
        ]
    },
    {
        id: 6, stage: 2, stageTitle: 'ステージ2：ダンジョン', sceneTitle: '冒険者たちが行き交う通路',
        narrative: '遺跡のメイン通路には、他のパーティや情報を持っていそうなNPCが何人かいる。\n看板やメモも、ところどころに貼られている。',
        realWorldContext: '他部署・他チーム・外部の人が近くにいる情報収集の場面。',
        questionText: '他の冒険者たちが情報を持っていそうな状況で、あなたはどうする？',
        sceneImage: '/assets/scene_dungeon_corridor_party.png.png',
        options: [
            { label: 'A', text: '看板やメモをじっくり読み、まずは公式な情報から状況を理解する', effect: { type: 'MBTI', dimension: 'S', value: 1 } },
            { label: 'B', text: '経験豊富そうなパーティを見つけて、「何か知っていませんか？」と質問する', effect: { type: 'MBTI', dimension: 'N', value: 1 } },
            { label: 'C', text: '自分の知っている情報もシェアしつつ、交換する形で仲間を増やすイメージで話を聞く', effect: { type: 'MBTI', dimension: 'N', value: 1 } },
            { label: 'D', text: 'あえて人混みを避け、自分たちの観察や体験から情報を積み重ねる', effect: { type: 'MBTI', dimension: 'S', value: 1 } }
        ]
    },
    {
        id: 7, stage: 2, stageTitle: 'ステージ2：ダンジョン', sceneTitle: '仕掛けだらけの部屋',
        narrative: '床には怪しいスイッチ、壁には見慣れない紋章と古い文字。\n一歩間違えれば罠が作動しそうな空気が漂っている。',
        realWorldContext: 'よくわからない仕様・ルール・新ツールに直面したとき。',
        questionText: '謎の仕掛けだらけの部屋に入ったとき、あなたはどう攻略しようとする？',
        sceneImage: '/assets/prop_trap_floor.png.png',
        options: [
            { label: 'A', text: 'まずは文字や紋章の意味を読み解き、仕組みやルールを理解してから触る', effect: { type: 'MBTI', dimension: 'T', value: 1 } },
            { label: 'B', text: '触っても安全そうなところから少しずつ試し、反応を見ながら法則を探る', effect: { type: 'MBTI', dimension: 'T', value: 1 } },
            { label: 'C', text: '罠や仕掛けに詳しそうな仲間に前に出てもらい、自分は後ろで記録とサポートをする', effect: { type: 'MBTI', dimension: 'F', value: 1 } },
            { label: 'D', text: 'ここはリスクが高いと判断し、別ルートや他の部屋を優先して後回しにする', effect: { type: 'MBTI', dimension: 'F', value: 1 } }
        ]
    },
    {
        id: 8, stage: 2, stageTitle: 'ステージ2：ダンジョン', sceneTitle: '呪われし宝箱', // BONUS
        narrative: '通路の行き止まりに、立派な宝箱が一つ置かれている。\n「しかし、呪われているかもしれない」という噂も聞いている…。',
        realWorldContext: 'メリットも大きいがリスクもある案件・提案を受けたとき。',
        questionText: '呪われているかもしれない宝箱を前にして、あなたならどうする？',
        sceneImage: '/assets/scene_treasure.png.png',
        options: [
            { label: 'A', text: '罠や呪いを疑い、鑑定スキルや道具を使ってしっかり調べてから開けるか判断する', effect: { type: 'STAT', stats: { INT: 0.5, MND: 0.5 } } },
            { label: 'B', text: 'いったん持ち帰り、ギルドや専門家に正式な鑑定を依頼する', effect: { type: 'STAT', stats: { INT: 0.5, CHA: 0.5 } } },
            { label: 'C', text: 'リスクはあるがチャンスも大きいと考え、ここで思い切って開けてみる', effect: { type: 'STAT', stats: { STR: 0.5, DEX: 0.5 } } },
            { label: 'D', text: '自分は直接は触らず、「開けたい」と言う仲間がいればその判断を尊重する', effect: { type: 'STAT', stats: { MND: 0.5, CHA: 0.5 } } }
        ]
    },

    // --- STAGE 3: BATTLE (Q9-12) ---
    {
        id: 9, stage: 3, stageTitle: 'ステージ3：戦闘', sceneTitle: '乱戦のさなか', // BONUS
        narrative: '一度に複数の敵と交戦中。\n突然、背後の暗闇からさらにモンスターの群れがなだれ込んできた！',
        realWorldContext: '忙しいときに、追加の仕事やトラブルが一気に増えたイメージ。',
        questionText: '手いっぱいの中でさらに仕事（敵）が増えたとき、あなたはまず何をする？',
        sceneImage: '/assets/scene_multi_monster_battle.png.png',
        options: [
            { label: 'A', text: 'いちばん危険度の高い敵（案件）を見極め、優先順位をつけて対処順を決める', effect: { type: 'STAT', stats: { INT: 0.5, MND: 0.5 } } },
            { label: 'B', text: '隊列やポジションを組み替え、全体として崩れない布陣に立て直す', effect: { type: 'STAT', stats: { STR: 0.5, MND: 0.5 } } },
            { label: 'C', text: '仲間に「今の状況」を短く共有し、それぞれに任せる範囲を素早く割り振る', effect: { type: 'STAT', stats: { CHA: 0.5, INT: 0.5 } } },
            { label: 'D', text: '自分が一番動けるところに飛び込み、とにかく数を減らして流れを止めにいく', effect: { type: 'STAT', stats: { STR: 0.5, DEX: 0.5 } } }
        ]
    },
    {
        id: 10, stage: 3, stageTitle: 'ステージ3：戦闘', sceneTitle: '長期戦の疲れ',
        narrative: '戦いはすでにかなりの時間続いている。\n仲間たちの息は上がり、集中力も徐々に切れてきている…。',
        realWorldContext: '会議や作業が長時間になり、みんなが疲れてきたとき。',
        questionText: '長丁場になってきた戦いのさなか、あなたはどう立て直す？',
        sceneImage: '/assets/scene_long_battle_tired_party.png.png',
        options: [
            { label: 'A', text: 'アイテムやスキルの残量を確認し、ここから先の配分と休憩タイミングを決める', effect: { type: 'MBTI', dimension: 'I', value: 1 } },
            { label: 'B', text: '陣形と役割を見直し、「負担が偏っている人」をフォローする配置に変える', effect: { type: 'MBTI', dimension: 'I', value: 1 } },
            { label: 'C', text: 'あえて一度大技を使って流れを変え、短期決戦に持ち込めないかを試みる', effect: { type: 'MBTI', dimension: 'E', value: 1 } },
            { label: 'D', text: '一呼吸おいて、声かけやリアクションで雰囲気を少し明るくし、士気を回復させる', effect: { type: 'MBTI', dimension: 'E', value: 1 } }
        ]
    },
    {
        id: 11, stage: 3, stageTitle: 'ステージ3：戦闘', sceneTitle: '読みにくい敵の攻撃',
        narrative: '敵は規則性があるようでいて、完全には読めないコンビネーションを繰り出してくる。\n「さっきと同じパターン…かと思いきや違う！」',
        realWorldContext: '法則がわかりにくい相手・問題への対応。',
        questionText: 'パターンが読みにくい敵に対して、あなたはどう対処する？',
        sceneImage: '/assets/scene_boss.png.png',
        options: [
            { label: 'A', text: '攻撃のログや傾向をできる限り記憶・記録し、小さな共通点からパターンを探る', effect: { type: 'MBTI', dimension: 'S', value: 1 } },
            { label: 'B', text: '「こう来たらこう返す」といういくつかの型を用意し、状況に応じて切り替える', effect: { type: 'MBTI', dimension: 'N', value: 1 } }, // Spec said N, checking context (B is more structured/S in general, but fits N as "Possibilities/Models"). Follow spec.
            { label: 'C', text: '仲間それぞれが感じている「やりにくさ」や気づきを共有し、チームで対策を練る', effect: { type: 'MBTI', dimension: 'N', value: 1 } },
            { label: 'D', text: '完全に読むよりも、回避や防御を重視した立ち回りで被害を最小限に抑える', effect: { type: 'MBTI', dimension: 'S', value: 1 } }
        ]
    },
    {
        id: 12, stage: 3, stageTitle: 'ステージ3：戦闘', sceneTitle: 'ミスからの大ダメージ',
        narrative: '味方の一人が、焦りから判断を誤ってしまった。\nその隙を突かれ、敵の大技が炸裂。パーティ全体が大きなダメージを受ける。',
        realWorldContext: '誰かのミスでチーム全体がしんどい状況になったとき。',
        questionText: '仲間のミスが原因で大ダメージを負ったとき、あなたはまずどう動く？',
        sceneImage: '/assets/scene_big_damage_dragon_breath.png.png',
        options: [
            { label: 'A', text: '状況を立て直すことを最優先にし、回復や防御を整えてから原因を振り返る', effect: { type: 'MBTI', dimension: 'T', value: 1 } },
            { label: 'B', text: '何が起きたのかを冷静に整理し、「次同じことが起きないようにするには？」を考える', effect: { type: 'MBTI', dimension: 'T', value: 1 } },
            { label: 'C', text: 'ミスした本人を責めずに、「ここから一緒にどう立て直すか」に意識を向けて声をかける', effect: { type: 'MBTI', dimension: 'F', value: 1 } },
            { label: 'D', text: '戦闘が落ち着いてから、チーム全体で話し合いの場を設け、ルールや役割を見直す', effect: { type: 'MBTI', dimension: 'F', value: 1 } }
        ]
    },

    // --- STAGE 4: BOSS (Q13-16) ---
    {
        id: 13, stage: 4, stageTitle: 'ステージ4：ラスボス', sceneTitle: '決戦の開幕',
        narrative: '重々しい扉が開き、玉座の間に巨大なラスボスが姿を現す。\nついに、旅の目的である決戦の瞬間がやってきた。',
        realWorldContext: '大事な試験・プレゼン・本番が始まる瞬間。',
        questionText: '「ここが勝負どころ」という本番直前、あなたはどう心と行動を整える？',
        sceneImage: '/assets/scene_king.png.png', // Or boss
        options: [
            { label: 'A', text: 'これまで準備してきた内容や手順を頭の中でなぞり、基本通りにやることに集中する', effect: { type: 'MBTI', dimension: 'J', value: 1 } },
            { label: 'B', text: '想定される展開やパターンをざっとイメージし、「崩れたときのリカバリ」を準備する', effect: { type: 'MBTI', dimension: 'J', value: 1 } },
            { label: 'C', text: '深呼吸をして、周囲の仲間にひと言声をかけ、全体の空気を落ち着かせる', effect: { type: 'MBTI', dimension: 'P', value: 1 } },
            { label: 'D', text: '多少の不安は抱えたままでも、「とりあえず一歩目を踏み出せば流れに乗れる」と前に出る', effect: { type: 'MBTI', dimension: 'P', value: 1 } }
        ]
    },
    {
        id: 14, stage: 4, stageTitle: 'ステージ4：ラスボス', sceneTitle: '終わりの見えない攻防', // BONUS
        narrative: 'ラスボスの体力は膨大で、一撃一撃が重い。\nこれはどうやら、短い勝負では終わらなそうだ…。',
        realWorldContext: '短期決戦では終わらない、大型プロジェクト・長丁場の戦い。',
        questionText: 'すぐには決着がつきそうにない戦いの中で、あなたはどう自分を保つ？',
        sceneImage: '/assets/scene_final_bossbattle.png.png',
        options: [
            { label: 'A', text: 'ゴールまでの大まかな道筋を描き、「今はどのフェーズか」を意識しながら進める', effect: { type: 'STAT', stats: { INT: 0.5, MND: 0.5 } } },
            { label: 'B', text: '定期的に小さな区切りを作り、「ここまで来たら一旦振り返る」とマイルストーンを置く', effect: { type: 'STAT', stats: { MND: 0.5, DEX: 0.5 } } },
            { label: 'C', text: '仲間同士でこまめに声をかけ合い、お互いのコンディションをチェックしながら進む', effect: { type: 'STAT', stats: { CHA: 0.5, MND: 0.5 } } },
            { label: 'D', text: '途中で戦い方を大胆に変え、「流れを一気に変える一手」をどこかで狙う', effect: { type: 'STAT', stats: { STR: 0.5, DEX: 0.5 } } }
        ]
    },
    {
        id: 15, stage: 4, stageTitle: 'ステージ4：ラスボス', sceneTitle: '第2形態への変化', // BONUS
        narrative: 'ラスボスが叫び声を上げ、姿を変え始める。\nさっきまで効いていた攻撃が、ほとんど通らなくなってしまった！',
        realWorldContext: '環境・ルールが変わり、これまでのやり方が通用しにくくなったとき。',
        questionText: '「これまでのやり方が通じなくなった」と感じたとき、あなたはどう切り替える？',
        sceneImage: '/assets/scene_final_boss_phase2.png.png',
        options: [
            { label: 'A', text: '何が変わったのかを整理し、「変わっていない前提」と「変わった前提」を分けて考える', effect: { type: 'STAT', stats: { INT: 0.5, MND: 0.5 } } },
            { label: 'B', text: 'これまでの強みを別の形で活かせないか、新しい戦い方を試しながら模索する', effect: { type: 'STAT', stats: { STR: 0.5, DEX: 0.5 } } },
            { label: 'C', text: '周囲の人や仲間がどう動き始めているかを観察し、良さそうなやり方を取り入れる', effect: { type: 'STAT', stats: { CHA: 0.5, INT: 0.5 } } },
            { label: 'D', text: 'いったん立ち止まり、場合によっては目標やゴール自体を見直すことも視野に入れる', effect: { type: 'STAT', stats: { MND: 0.5, CHA: 0.5 } } }
        ]
    },
    {
        id: 16, stage: 4, stageTitle: 'ステージ4：ラスボス', sceneTitle: '戦いのあとに', // BONUS
        narrative: '長い戦いの末、ついにラスボスは光となって消えた。\n静けさが戻った玉座の間で、あなたはそっと息をつく。',
        realWorldContext: '大きな本番・プロジェクト・イベントが終わった直後。',
        questionText: '今回の旅（挑戦）を通して、あなた自身の「成長」をどう感じる？',
        sceneImage: '/assets/scene_princess_unmasked.png.png',
        options: [
            { label: 'A', text: '『何ができるようになったか』を整理し、ステータスやスキルの変化として記録する', effect: { type: 'STAT', stats: { INT: 0.5, MND: 0.5 } } },
            { label: 'B', text: '『どんな人たちと出会えたか』を大事にし、関係性の変化として受け止める', effect: { type: 'STAT', stats: { CHA: 0.5, MND: 0.5 } } },
            { label: 'C', text: '特に深く考えず、『まあなんとかなるだろう』と今を楽しむことにする', effect: { type: 'STAT', stats: { DEX: 0.5 } } },
            { label: 'D', text: 'これまでの失敗も含めて意味があったと感じ、『次に活かそう』と静かに決意する', effect: { type: 'STAT', stats: { MND: 0.5, INT: 0.5 } } }
        ]
    }
];


// --- CALCULATION LOGIC ---

export const calculateResult = (history: { effect: Question['options'][0]['effect'] }[]): Job & { finalStats: Stats } => {
    // 1. Calculate MBTI
    const scores: Record<Dimension, number> = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

    history.forEach(h => {
        if (h.effect.type === 'MBTI' && h.effect.dimension && h.effect.value) {
            scores[h.effect.dimension] += h.effect.value;
        }
    });

    // Spec: If tie, winner is I, S, T, J
    const e_i = scores.E > scores.I ? 'E' : 'I';
    const s_n = scores.S > scores.N ? 'S' : 'N';
    const t_f = scores.T > scores.F ? 'T' : 'F';
    const j_p = scores.J > scores.P ? 'J' : 'P';

    const mbtiCode = `${e_i}${s_n}${t_f}${j_p}` as MBTICode;
    const job = jobs[mbtiCode];

    // 2. Calculate Final Stats (Base + Bonus)
    const finalStats = { ...job.baseStats };

    history.forEach(h => {
        if (h.effect.type === 'STAT' && h.effect.stats) {
            Object.entries(h.effect.stats).forEach(([key, val]) => {
                const statKey = key as keyof Stats;
                if (val) {
                    finalStats[statKey] += val;
                }
            });
        }
    });

    // 3. Clip at 5.0
    (Object.keys(finalStats) as (keyof Stats)[]).forEach(k => {
        if (finalStats[k] > 5.0) finalStats[k] = 5.0;
    });

    return { ...job, finalStats };
};
