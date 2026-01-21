import type { Job, Question, MBTICode, Stats, Dimension } from '../types';

// --- REAL WORLD MAPPING ---
export const realWorldStatsMap: Record<keyof Stats, string> = {
    STR: '実行力・行動力',
    INT: '論理思考・分析力',
    DEX: '技術力・適応力',
    MND: 'メンタル・忍耐力',
    CHA: '対人影響力・交渉力'
};

// --- JOB DATA (Strict Spec Ver 1.3) ---
export const jobs: Record<MBTICode, Job> = {
    ISTJ: {
        code: 'ISTJ', title: '鉄律のガーディアン', description: '規律と忠誠を重んじる守護者', image: '/assets/job_istj.png',
        baseStats: { STR: 3.5, INT: 3.0, DEX: 2.0, MND: 4.5, CHA: 1.5 },
        playStyle: ['役割とルールをしっかり守る守護者タイプ。', '決めた方針と基本を徹底することで最大性能を発揮。'],
        detailedDescription: 'あなたは組織の要石となる存在です。感情に流されず、事実と経験に基づいた判断を下すことが得意です。RPGパーティでは、誰もが嫌がる地味な守りの役割を黙々とこなし、崩れかけた戦線を独りで支えるような「最後の砦」として輝きます。',
        goodMatch: { code: 'ESFP', relationText: '自由奔放な彼らを、あなたの安定感が支えます。' },
        badMatch: { code: 'ENFP', relationText: '計画性のなさにストレスを感じるかもしれません。' },
        realWorld: {
            title: '堅実な管理者 (The Inspector)',
            description: '責任感が強く、一度決めたことは最後までやり遂げる信頼の人です。事実と論理を重視し、曖昧さを嫌います。',
            traits: ['真面目で責任感が強い', 'ルールや伝統を重んじる', '細部にまで注意が行き届く'],
            strengths: ['計画通りに物事を進める完遂力', '公平で客観的な判断力', '組織を安定させる忠誠心'],
            workStyle: '一人で黙々と作業に集中できる環境を好み、明確な指示と手順があるときに最も力を発揮します。',
            compatibilityAdvice: 'ESFPの自由な発想や楽しさを取り入れることで、頑なになりがちな視点を広げることができます。あなたの計画性が、彼（彼女）らのアイデアを実現可能な形に着地させる助けになります。'
        }
    },
    ISFJ: {
        code: 'ISFJ', title: '癒しのヒーラー', description: '慈愛に満ちた献身的な癒し手', image: '/assets/job_isfj.png',
        baseStats: { STR: 1.5, INT: 3.0, DEX: 2.0, MND: 4.5, CHA: 4.0 },
        playStyle: ['仲間のHPと雰囲気を守るサポートのプロ。', '「気づいたらみんなが助かっている」ような立ち回りが得意。'],
        detailedDescription: 'あなたはチームの潤滑油であり、精神的な支柱です。誰かが傷ついていると放っておけず、自分のリソースを削ってでも助けようとします。その献身は、派手な攻撃魔法よりも確実にパーティの生存率を高めます。',
        goodMatch: { code: 'ESTP', relationText: '彼らの行動力を、あなたの細やかな気配りが補完します。' },
        badMatch: { code: 'ENTP', relationText: '理屈で詰められると、心が疲れてしまうかも。' },
        realWorld: {
            title: '献身的な擁護者 (The Protector)',
            description: '細やかな気配りができ、周囲の人を陰ながら支える縁の下の力持ちです。他者の感情に敏感で、調和を大切にします。',
            traits: ['思いやりがあり献身的', '協調性を大切にする', '実務的で勤勉'],
            strengths: ['周囲のニーズを察知する観察力', '地道な作業を継続する忍耐力', '人を安心させる包容力'],
            workStyle: 'チームの調和が保たれた環境で、人の役に立っていると実感できる仕事に向いています。',
            compatibilityAdvice: 'ESTPの素早い決断力と行動力は、慎重になりがちなあなたの背中を押してくれます。逆にあなたの細やかなリスク管理が、彼（彼女）らの無謀な挑戦を成功へと導く命綱となります。'
        }
    },
    INFJ: {
        code: 'INFJ', title: '静謐の導師', description: '真理を見通す予言者', image: '/assets/job_infj.png',
        baseStats: { STR: 1.5, INT: 4.0, DEX: 2.0, MND: 4.5, CHA: 3.0 },
        playStyle: ['全体の流れや人の心の動きを読んで先回りするプランナー。', '長期的なビジョンや意味を意識した戦い方が向いている。'],
        detailedDescription: 'あなたは物事の表面ではなく、奥にある「意味」や「心理」を見抜く洞察力を持っています。言葉数の少ない予言者のように、静かに、しかし決定的な瞬間に進むべき道を指し示します。',
        goodMatch: { code: 'ENTP', relationText: '互いのアイデアが刺激し合い、最強の知能コンビに。' },
        badMatch: { code: 'ESTP', relationText: '「今が楽しければいい」という刹那的な行動に戸惑います。' },
        realWorld: {
            title: '理想を追う導き手 (The Advocate)',
            description: '強い信念を持ち、人々の成長や社会の発展のために静かに情熱を燃やします。直感的に本質を見抜く力があります。',
            traits: ['洞察力が鋭い', '理想主義で利他的', '独自の価値観を大切にする'],
            strengths: ['複雑な問題を根本から見抜く力', '人の可能性を信じて伸ばす指導力', '長期的なビジョンを描く構想力'],
            workStyle: '自分の仕事が誰かのためになっていると感じられる、意味のあるプロジェクトに情熱を注ぎます。',
            compatibilityAdvice: 'ENTPの常識にとらわれない発想は、あなたの理想を新しい形で実現するヒントになります。あなたの深い洞察力が、彼（彼女）らのアイデアに人間味と深みを与え、独創的な解決策を生み出します。'
        }
    },
    INTJ: {
        code: 'INTJ', title: '深謀のアークメイジ', description: '冷徹な計算で勝利を導く魔導師', image: '/assets/job_intj.png',
        baseStats: { STR: 1.5, INT: 4.5, DEX: 2.0, MND: 4.0, CHA: 2.0 },
        playStyle: ['戦略とプランニング重視のラスボスキラー。', '事前準備と分析で「勝てる場面」を作るのが得意。'],
        detailedDescription: 'あなたは孤高の戦略家です。無駄を嫌い、最短ルートで勝利をつかむためのロードマップを常に描いています。感情論を排除したその判断は冷たく見られがちですが、誰よりも確実にゴールを見据えています。',
        goodMatch: { code: 'ENFP', relationText: 'あなたの計画に、彼らが予想外の彩りを加えてくれます。' },
        badMatch: { code: 'ESFP', relationText: 'ノリだけで動く相手とは、ペースが合いません。' },
        realWorld: {
            title: '高潔な戦略家 (The Architect)',
            description: '長期的・全体的な視点で物事を捉え、システムそのものを改善する改革者です。知識欲が旺盛で、常に最適解を求めます。',
            traits: ['論理的で分析好き', '独立心が強い', '効率と能力を重視する'],
            strengths: ['戦略的思考と長期的計画力', '複雑な構造を体系化する能力', '困難な課題を解決する意志の強さ'],
            workStyle: '知的な裁量が与えられ、専門性を活かして自律的に動ける環境を好みます。',
            compatibilityAdvice: 'ENFPの情熱と社交性は、あなたの論理的な世界に彩りと人間関係の広がりをもたらします。あなたの緻密な計画が、彼（彼女）らの素晴らしいアイデアを現実的な成果に変える基盤となります。'
        }
    },
    ISTP: {
        code: 'ISTP', title: '一閃のデュエリスト', description: '瞬間の判断で活路を開く剣士', image: '/assets/job_istp.png',
        baseStats: { STR: 4.0, INT: 2.5, DEX: 4.5, MND: 1.5, CHA: 2.0 },
        playStyle: ['一撃の切れ味と瞬発力で戦う前線アタッカー。', '「ここぞ」の瞬間に最高の一手をねじ込むスタイルが強い。'],
        detailedDescription: 'あなたは言葉よりも行動で語る職人肌です。ピンチの瞬間にこそ冷静になり、手持ちの道具を使って鮮やかに状況を打開します。面倒な会議よりも、とりあえず手を動かして解決することを好みます。',
        goodMatch: { code: 'ESTJ', relationText: 'お互いに実務的で、無駄のない最強の実行部隊に。' },
        badMatch: { code: 'ENFJ', relationText: '感情的な熱血指導をされると、逃げ出したくなります。' },
        realWorld: {
            title: '孤高の職人 (The Virtuoso)',
            description: '道具や機械の扱いに長け、トラブルシューティングで無類の強さを発揮します。好奇心旺盛で、実践を通じて学びます。',
            traits: ['冷静で観察力が高い', '手先が器用で実践的', '臨機応変な対応が得意'],
            strengths: ['緊急時の迅速な問題解決力', '効率的なプロセスの構築', 'プレッシャーに動じない精神力'],
            workStyle: '具体的な課題に対し、自分のペースとやり方で手を動かして解決することを好みます。',
            compatibilityAdvice: 'ESTJの優れた組織運営能力は、あなたの技術がいかんなく発揮される場と秩序を提供してくれます。あなたの現場解決力が、彼（彼女）らの指揮するプロジェクトの技術的な支柱となります。'
        }
    },
    ISFP: {
        code: 'ISFP', title: '森渡りのレンジャー', description: '自然と共に生きる自由な狩人', image: '/assets/job_isfp.png',
        baseStats: { STR: 3.0, INT: 2.0, DEX: 4.0, MND: 3.0, CHA: 3.0 },
        playStyle: ['状況や空気を大事にしながら、静かに周囲を支えるアタッカー。', '自分のペースを尊重できる環境だと輝く。'],
        detailedDescription: 'あなたは美意識が高く、調和を愛する平和主義者です。争いを好まず、一歩引いたところから全体を見ていますが、自分の大事な価値観が侵害されたときは猛烈な強さを発揮します。',
        goodMatch: { code: 'ESFJ', relationText: 'あなたの感性を優しく受け止め、居場所を作ってくれます。' },
        badMatch: { code: 'ENTJ', relationText: '効率や成果ばかり求められると、心が枯れてしまいます。' },
        realWorld: {
            title: '感性豊かな芸術家 (The Adventurer)',
            description: '言葉にできない美しさや感情を大切にし、独自の表現で周囲を魅了します。平和を愛し、今この瞬間を大切にします。',
            traits: ['温和で思いやりがある', '美的センスに優れる', '自分の価値観に忠実'],
            strengths: ['柔軟な発想と適応力', '人の感情に寄り添う共感力', '独創的なクリエイティビティ'],
            workStyle: '競争の激しい環境よりも、個人の感性やペースが尊重される協力的な環境を好みます。',
            compatibilityAdvice: 'ESFJの社交的なサポートにより、あなたは安心して自分の感性を表現できます。あなたの温かさと柔軟さが、彼（彼女）らが作り出すコミュニティに心地よい安らぎを与えます。'
        }
    },
    INFP: {
        code: 'INFP', title: '夢紡ぎの占術師', description: '理想世界を描く夢想家', image: '/assets/job_infp.png',
        baseStats: { STR: 1.5, INT: 3.5, DEX: 2.0, MND: 4.5, CHA: 4.0 },
        playStyle: ['理想や物語を大切にするヒーラー／バッファータイプ。', '「こうありたい」というビジョンを指針に動くと安定する。'],
        detailedDescription: 'あなたは自分だけの内なる宇宙を持っています。現実世界の厳しさよりも、心の中の理想郷を信じ続ける純粋さがあります。その優しさと想像力は、傷ついた人々の心を癒やす魔法になります。',
        goodMatch: { code: 'ENFJ', relationText: 'あなたの夢を全力で肯定し、一緒に実現しようとしてくれます。' },
        badMatch: { code: 'ESTJ', relationText: '「現実を見ろ」と正論で詰められるのが一番の毒です。' },
        realWorld: {
            title: '夢見る仲介者 (The Mediator)',
            description: '自分らしさと他者への共感を大切にし、心温まる世界を作ろうとします。表面的なことより、深い意義や真実を求めます。',
            traits: ['誠実で想像力豊か', '個人の成長を支援する', '調和と理解を求める'],
            strengths: ['人々の対立を調停する力', '独創的で芸術的な表現力', '他者のポテンシャルを引き出す献身'],
            workStyle: '自分の信念と一致する仕事において、並外れた情熱と創造性を発揮します。',
            compatibilityAdvice: 'ENFJの力強いリーダーシップと実行力は、あなたの頭の中にある理想の世界を現実に引っ張り出してくれます。あなたの純粋なビジョンが、彼（彼女）らの行動に正しい方向性と道徳的な意義を与えます。'
        }
    },
    INTP: {
        code: 'INTP', title: '放浪のアルケミスト', description: '未知の理を解き明かす研究者', image: '/assets/job_intp.png',
        baseStats: { STR: 1.5, INT: 4.5, DEX: 3.0, MND: 3.0, CHA: 1.5 },
        playStyle: ['仕組みの理解と分析で戦場をコントロールする理論派。', '検証と試行錯誤を楽しめると、一気に強くなる。'],
        detailedDescription: 'あなたは知的好奇心の塊です。世の中の「当たり前」を疑い、独自の理論で解き明かすことに喜びを感じます。社会的なルールには無頓着ですが、興味のある分野では天才的な集中力を発揮します。',
        goodMatch: { code: 'ENTJ', relationText: 'あなたの理論を、彼らが社会実装可能な形にしてくれます。' },
        badMatch: { code: 'ESFJ', relationText: '「みんな仲良く」という同調圧力に息苦しさを感じます。' },
        realWorld: {
            title: '論理的な分析家 (The Logician)',
            description: '複雑な問題を解き明かすのが好きで、独創的な解決策を見つけ出します。既存の概念に囚われず、真理を探求します。',
            traits: ['論理的で客観的', '知的好奇心が旺盛', '独自の視点を持つ'],
            strengths: ['難解なシステムを理解する分析力', '革新的なアイデアを生む発想力', '感情に流されない問題解決力'],
            workStyle: '知的な刺激が多く、自分のペースで深く思考・研究できる自由な環境を好みます。',
            compatibilityAdvice: 'ENTJの決断力と推進力は、あなたが考えた理論やシステムを実際の社会で役立つ形にしてくれます。あなたの鋭い分析によるリスク検知が、彼（彼女）らの大胆な戦略の精度を極限まで高めます。'
        }
    },
    ESTP: {
        code: 'ESTP', title: '戦場を駆けるローグ', description: 'スリルを愛する冒険野郎', image: '/assets/job_estp.png',
        baseStats: { STR: 4.0, INT: 2.0, DEX: 4.5, MND: 1.5, CHA: 3.0 },
        playStyle: ['現場で動きながら判断する前のめりアタッカー。', '勢いと瞬発力を活かした「動きながら考える」戦い方が向く。'],
        detailedDescription: 'あなたは「今、ここ」を全力で生きるアクションスターです。リスクを恐れずに飛び込み、トラブルさえも楽しんでしまう度胸があります。座って考えるより、まずはやってみてから修正するタイプです。',
        goodMatch: { code: 'ISFJ', relationText: 'あなたの無茶を、彼らが甲斐甲斐しくフォローしてくれます。' },
        badMatch: { code: 'INFJ', relationText: '抽象的な精神論ばかり聞かされると、あくびが出ます。' },
        realWorld: {
            title: '行動派の起業家 (The Entrepreneur)',
            description: 'リスクを恐れずチャンスに飛び込む行動力があり、周囲を引っ張ります。エネルギッシュで、問題を実利的に解決します。',
            traits: ['活動的で冒険好き', '現実的で機転が利く', '社交的で説得力がある'],
            strengths: ['変化する状況への即応力', '人々を引きつけ動かす交渉力', '逆境をチャンスに変える楽観性'],
            workStyle: '変化に富み、即座に結果が見えるような、アクティブで刺激的な現場仕事を好みます。',
            compatibilityAdvice: 'ISFJのきめ細やかなサポートと管理能力は、細かいことを忘れがちなあなたが安心して前へ突き進む土台となります。あなたのエネルギッシュな行動力が、彼（彼女）らを新しい世界へと連れ出し、視野を広げます。'
        }
    },
    ESFP: {
        code: 'ESFP', title: '戦場を舞う踊り子', description: '戦場すら舞台に変えるエンターテイナー', image: '/assets/job_esfp.png',
        baseStats: { STR: 3.0, INT: 2.0, DEX: 4.0, MND: 2.0, CHA: 4.5 },
        playStyle: ['場を明るくしながら、前線でも後衛でも動けるムードメーカー。', '楽しさとノリを大事にできる場で最大火力。'],
        detailedDescription: 'あなたは生まれついてのパフォーマーです。あなたが笑えば世界が笑います。深刻な状況でもユーモアを忘れず、パーティ全体の士気を高めることができます。人生楽しんだ者勝ち、がモットーです。',
        goodMatch: { code: 'ISTJ', relationText: '彼らの堅苦しい殻を、あなたの明るさが溶かします。' },
        badMatch: { code: 'INTJ', relationText: '理詰めへのダメ出しばかりされると、やる気が消滅します。' },
        realWorld: {
            title: '天性のエンターテイナー (The Entertainer)',
            description: '人を喜ばせることが大好きで、場の空気を一瞬で明るくできます。人生を楽しみ、周囲ともその喜びを分かち合います。',
            traits: ['陽気で社交的', '美的感覚に優れる', '実践的で常識がある'],
            strengths: ['チームの士気を高めるムードメイク', '相手を楽しませるプレゼン力', '臨機応変な対人対応'],
            workStyle: '人との関わりが多く、自由な表現が許される、賑やかで活気のある職場環境を好みます。',
            compatibilityAdvice: 'ISTJの真面目さと計画性は、あなたが苦手とする事務処理やスケジュール管理を完璧に補ってくれます。あなたの明るさとユーモアが、彼（彼女）らの緊張を解きほぐし、職場に笑いと潤いをもたらします。'
        }
    },
    ENFP: {
        code: 'ENFP', title: '共鳴の錬金術師', description: '可能性を結合させる触媒', image: '/assets/job_enfp.png',
        baseStats: { STR: 2.0, INT: 3.0, DEX: 3.5, MND: 2.5, CHA: 4.5 },
        playStyle: ['アイデアと人の心をつなぎ、新しい戦い方を生み出すタイプ。', '試行錯誤しながら「共鳴する組み合わせ」を見つけていくのが得意。'],
        detailedDescription: 'あなたは歩くパワースポットです。次から次へと新しいアイデアが湧き出し、周りの人を巻き込んでワクワクする渦を作り出します。飽きっぽいのが玉にキズですが、その爆発力は誰にも真似できません。',
        goodMatch: { code: 'INTJ', relationText: 'あなたの突飛な発想を、彼らが実現可能な計画にします。' },
        badMatch: { code: 'ISTJ', relationText: '「前例がない」と却下されると、急速に興味を失います。' },
        realWorld: {
            title: '情熱的な活動家 (The Campaigner)',
            description: '新しい可能性を見つける天才で、人々の心を動かすエネルギーに満ちています。自由な精神を持ち、情熱的に行動します。',
            traits: ['熱意があり創造的', '人当たりが良く共感力が高い', '好奇心旺盛'],
            strengths: ['革新的なビジョンを掲げる力', '周囲を巻き込むコミュニケーション力', '多様な視点を受け入れる柔軟性'],
            workStyle: 'ルーチンワークを嫌い、新しいアイデアを出したり、人と協力して何かを作り上げたりする仕事を好みます。',
            compatibilityAdvice: 'INTJの論理的構築力は、あなたの無数のアイデアの中から「本当に実現すべきもの」を選別し、形にしてくれます。あなたの情熱とコミュニケーション力が、彼（彼女）らの優れた戦略を周囲に伝え、協力を得るための架け橋となります。'
        }
    },
    ENTP: {
        code: 'ENTP', title: 'トリックスター', description: '常識を覆す奇術師', image: '/assets/job_entp.png',
        baseStats: { STR: 2.0, INT: 4.0, DEX: 4.0, MND: 1.5, CHA: 3.5 },
        playStyle: ['型破りな発想とアドリブで戦場をかき回すジョーカー。', 'セオリー通りより、「あえての一手」を狙った方が楽しめる。'],
        detailedDescription: 'あなたは議論と知的なゲームを愛するトリックスターです。相手の矛盾を突いたり、あえて逆の立場を取ってみたりして、新しい視点を発見するのが大好きです。退屈な日常を壊す、刺激的なスパイスです。',
        goodMatch: { code: 'INFJ', relationText: 'あなたの奇抜な思考を、深く理解し面白がってくれます。' },
        badMatch: { code: 'ISFJ', relationText: '伝統やマナーを強制されると、わざと破りたくなります。' },
        realWorld: {
            title: '革新的な発明家 (The Debater)',
            description: '常識にとらわれない発想で、次々と新しい議論やアイデアを生み出します。知的な挑戦を好み、現状打破を楽しみます。',
            traits: ['頭の回転が速い', '議論や対話を好む', '独創的で型破り'],
            strengths: ['既存の枠組みを壊すイノベーション力', '多角的な視点からの問題解決', '相手を説得する話術'],
            workStyle: '制約が少なく、自分のアイデアを自由に試し、知的な議論が活発に行われる環境で輝きます。',
            compatibilityAdvice: 'INFJの深い人間理解と洞察力は、あなたのアイデアが社会や人にどのような影響を与えるかを示唆してくれます。あなたの鋭い論理と発想が、彼（彼女）らの理想を実現するための具体的な手段となり、互いに高め合う関係を築けます。'
        }
    },
    ESTJ: {
        code: 'ESTJ', title: '軍隊長コマンダー', description: '鉄壁の秩序を敷く指揮官', image: '/assets/job_estj.png',
        baseStats: { STR: 4.0, INT: 3.0, DEX: 2.0, MND: 4.5, CHA: 3.5 },
        playStyle: ['現場の指揮と進行管理に強い前線指揮官タイプ。', 'ルールと現実を押さえた上で、着実に前へ進める。'],
        detailedDescription: 'あなたは頼れるリーダーです。混沌とした状況でも素早く優先順位をつけ、誰に何をさせるべきかを的確に指示します。結果にコミットし、組織を勝利へと導くエンジンのような存在です。',
        goodMatch: { code: 'ISTP', relationText: '有能な彼らに仕事を任せれば、最高の成果が返ってきます。' },
        badMatch: { code: 'INFP', relationText: 'ふわふわした夢物語を聞いていると、イライラしてしまいます。' },
        realWorld: {
            title: '優秀な幹部 (The Executive)',
            description: '組織を効率的に動かす能力に長け、明確なルールで秩序を作ります。事実に基づき、論理的に判断し行動します。',
            traits: ['現実的で具体的', '秩序とルールを重んじる', '断固とした決断力'],
            strengths: ['効率的な組織運営と管理能力', '目標達成に向けた確実な実行力', '明確な指示によるリーダーシップ'],
            workStyle: '構造化された環境で、明確な責任と権限を持ち、実績を積み上げられる仕事を好みます。',
            compatibilityAdvice: 'ISTPの優れた実務能力と冷静な判断は、あなたが計画したプロジェクトを現場レベルで完璧に遂行する武器となります。あなたは彼（彼女）らが動きやすい環境と資源を提供することで、最強の実行部隊を作り上げることができます。'
        }
    },
    ESFJ: {
        code: 'ESFJ', title: '絆結ぶサモナー', description: '数多の縁を力に変える召喚士', image: '/assets/job_esfj.png',
        baseStats: { STR: 2.0, INT: 3.0, DEX: 2.0, MND: 4.0, CHA: 4.5 },
        playStyle: ['人と人、役割と役割をつなぎ、チーム力を最大化するタイプ。', '「誰と誰を組ませるか」「誰をどう支えるか」を考えると真価発揮。'],
        detailedDescription: 'あなたはみんなのお母さん（お父さん）のような世話焼き役です。グループの和を何より大切にし、誰かが寂しそうにしているとすぐに気づきます。あなたの周りには、いつも温かいコミュニティが生まれます。',
        goodMatch: { code: 'ISFP', relationText: '彼らの繊細さを守り、感謝されることで満たされます。' },
        badMatch: { code: 'INTP', relationText: '理屈だけで感情を無視されると、深く傷ついてしまいます。' },
        realWorld: {
            title: '社交的な世話役 (The Consul)',
            description: '人とのつながりを大切にし、周囲が心地よく過ごせる環境を作ります。協調性が高く、他者の求めに誠実に応えます。',
            traits: ['親切で社交的', '責任感が強く忠実', '調和を乱さない'],
            strengths: ['チームの結束を強める調整力', '細やかな気配りとサポート力', '信頼関係を築く誠実さ'],
            workStyle: '人との相互作用が多く、感謝や貢献が直接感じられる、協力的で温かい職場を好みます。',
            compatibilityAdvice: 'ISFPの独自の世界観や感性を、あなたは誰よりも優しく尊重し、守ることができます。彼（彼女）らはあなたのサポートを受けてのびのびと才能を発揮し、その感謝の気持ちがあなたの心を深く満たしてくれます。'
        }
    },
    ENFJ: {
        code: 'ENFJ', title: '聖旗のパラディン', description: '希望を掲げ先陣を切る勇者', image: '/assets/job_enfj.png',
        baseStats: { STR: 3.5, INT: 3.0, DEX: 2.0, MND: 4.0, CHA: 4.5 },
        playStyle: ['聖なる旗を掲げて突撃するパーティリーダー。', '前で殴りつつ、後ろも守る「盾＋号令」ポジション。'],
        detailedDescription: 'あなたはカリスマ的な主人公です。人々を鼓舞し、共通の目標に向かって走らせる才能があります。単なる命令ではなく、心に訴えかける言葉で仲間を動かす、情熱的なリーダーです。',
        goodMatch: { code: 'INFP', relationText: 'あなたの熱意が、彼らの眠れる才能を開花させます。' },
        badMatch: { code: 'ISTP', relationText: '「で、結論は？」と急かされると、想いが伝わらず空回ります。' },
        realWorld: {
            title: 'カリスマ的リーダー (The Protagonist)',
            description: '人々の成長を心から願い、言葉と行動で周囲を鼓舞するリーダーです。共感力が高く、チームの可能性を信じます。',
            traits: ['カリスマ性と説得力がある', '利他的で情熱的', '信頼関係を重視する'],
            strengths: ['共通の目標へ向けて人を導く統率力', '他者の才能を見抜き伸ばす育成力', 'ポジティブな変化を起こす影響力'],
            workStyle: '人々と協力して社会的な意義のある目標を達成する、成長と貢献の実感できる仕事を好みます。',
            compatibilityAdvice: 'INFPの豊かな想像力と理想は、あなたが目指す「より良い世界」のビジョンと強く共鳴します。あなたがリーダーとして前に立ち、彼（彼女）らを導くことで、互いの理想を現実社会で形にする強力なパートナーシップが生まれます。'
        }
    },
    ENTJ: {
        code: 'ENTJ', title: '覇導のウォーロード', description: '世界を征服する覇王', image: '/assets/job_entj.png',
        baseStats: { STR: 3.5, INT: 4.0, DEX: 2.5, MND: 3.0, CHA: 4.0 },
        playStyle: ['目標達成と勝利に向けて、戦場全体を設計する指揮官。', '「どこを落とせば勝てるか」を見極めて攻めていくスタイルが向く。'],
        detailedDescription: 'あなたは野心的な覇王です。現状維持に満足せず、常に高い山を目指しています。障害があれば力技でねじ伏せ、システムごと作り変えてしまうような、圧倒的な突破力を持っています。',
        goodMatch: { code: 'INTP', relationText: '彼らの鋭い知性を、あなたの野望のために使いこなせます。' },
        badMatch: { code: 'ISFP', relationText: '感情論で足を止められることが、何よりも我慢なりません。' },
        realWorld: {
            title: '大胆な指揮官 (The Commander)',
            description: '長期的な戦略を立て、障害を乗り越えて目標を達成する推進力があります。論理的で、非効率を許しません。',
            traits: ['野心的で決断力がある', '論理的で戦略的', '自信に満ちている'],
            strengths: ['困難な目標を達成する強力な推進力', '非効率を排除しシステムを改善する力', '組織全体を見渡す戦略眼'],
            workStyle: 'リーダーシップを発揮し、大きな責任と権限を持って、難易度の高い課題に挑戦できる環境を好みます。',
            compatibilityAdvice: 'INTPの緻密な論理構築と分析は、あなたの壮大な戦略の隙を埋め、盤石なものにしてくれます。あなたが彼（彼女）らの知性を評価し、活躍の場を与えることで、彼らはあなたの最強の参謀として能力を遺憾なく発揮します。'
        }
    },
};

// --- TRANSITION NARRATIVES ---
export const getTransitionNarrative = (stage: number): string => {
    switch (stage) {
        case 1:
            return '慣れ親しんだ故郷を離れ、\n未知なる冒険の第一歩を踏み出すときが来た。';
        case 2:
            return '街の喧騒を背に、一行は薄暗い森を抜け、\n伝説が眠る古代遺跡へと足を踏み入れる…。';
        case 3:
            return '静寂は破られた。\n突如として現れた魔物の群れが、\n冒険者たちの行く手を阻む！';
        case 4:
            return '数々の困難を乗り越え、\nついに最深部「王の間」へとたどり着いた。\n全ての決着をつける時だ。';
        default:
            return '';
    }
};


// --- QUESTIONS DATA (Strict Spec Ver 1.3) ---
export const questions: Question[] = [
    // --- STAGE 1: TOWN (Q1-4) ---
    {
        id: 1, stage: 1, stageTitle: 'ステージ1：街', sceneTitle: '旅立ち前の夜',
        narrative: '明日から、いよいよ長い旅が始まる。\nあなたは、自分の部屋で最後の準備をしている。',
        realWorldContext: '新しい職場・学校・プロジェクトの前日。',
        questionText: '明日の旅立ちを前にしたこの夜、あなたはどう過ごす？',
        sceneImage: '/assets/char_umako_hero_normal.png',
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
        sceneImage: '/assets/party.png',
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
        sceneImage: '/assets/prop_quest_board.png',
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
        sceneImage: '/assets/guild_clerk_panic.png',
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
        sceneImage: '/assets/bg_dungeon_entrance.png',
        options: [
            { label: 'A', text: 'とりあえず地図に書いてある部屋から順番に巡り、確実に情報を集めていく', effect: { type: 'MBTI', dimension: 'J', value: 1 } },
            { label: 'B', text: '目的に近そうな部屋や、効率の良さそうなルートを予測し、最初にそこを目指す', effect: { type: 'MBTI', dimension: 'P', value: 1 } },
            { label: 'C', text: '入口付近で一度キャンプを張り、情報整理や準備をもう一段整えてから侵入する', effect: { type: 'MBTI', dimension: 'J', value: 1 } },
            { label: 'D', text: '仲間それぞれの得意分野を活かし、「偵察」「記録」「警戒」など役割を割り振って進む', effect: { type: 'MBTI', dimension: 'P', value: 1 } }
        ]
    },
    {
        id: 6, stage: 2, stageTitle: 'ステージ2：ダンジョン', sceneTitle: '冒険者たちが行き交う通路',
        narrative: '遺跡のメイン通路には、他のパーティや情報を持っていそうなNPCが何人かいる。\n看板やメモも、ところどころに貼られている。',
        realWorldContext: '他部署・他チーム・外部の人が近くにいる情報収集の場面。',
        questionText: '他の冒険者たちが情報を持っていそうな状況で、あなたはどうする？',
        sceneImage: '/assets/scene_dungeon_corridor_party.png',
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
        sceneImage: '/assets/prop_trap_floor.png',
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
        sceneImage: '/assets/treasure_chest.png',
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
        sceneImage: '/assets/scene_multi_monster_battle.png',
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
        sceneImage: '/assets/scene_long_battle_tired_party.png',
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
        sceneImage: '/assets/enemy_yamata_no_orochi.png',
        options: [
            { label: 'A', text: '攻撃のログや傾向をできる限り記憶・記録し、小さな共通点からパターンを探る', effect: { type: 'MBTI', dimension: 'S', value: 1 } },
            { label: 'B', text: '「こう来たらこう返す」といういくつかの型を用意し、状況に応じて切り替える', effect: { type: 'MBTI', dimension: 'N', value: 1 } },
            { label: 'C', text: '仲間それぞれが感じている「やりにくさ」や気づきを共有し、チームで対策を練る', effect: { type: 'MBTI', dimension: 'N', value: 1 } },
            { label: 'D', text: '完全に読むよりも、回避や防御を重視した立ち回りで被害を最小限に抑える', effect: { type: 'MBTI', dimension: 'S', value: 1 } }
        ]
    },
    {
        id: 12, stage: 3, stageTitle: 'ステージ3：戦闘', sceneTitle: 'ミスからの大ダメージ',
        narrative: '味方の一人が、焦りから判断を誤ってしまった。\nその隙を突かれ、敵の大技が炸裂。パーティ全体が大きなダメージを受ける。',
        realWorldContext: '誰かのミスでチーム全体がしんどい状況になったとき。',
        questionText: '仲間のミスが原因で大ダメージを負ったとき、あなたはまずどう動く？',
        sceneImage: '/assets/scene_big_damage_dragon_breath.png',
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
        sceneImage: '/assets/boss.png',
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
        sceneImage: '/assets/scene_final_bossbattle.png',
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
        sceneImage: '/assets/scene_final_boss_phase2.png',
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
        sceneImage: '/assets/scene_princess.png',
        options: [
            { label: 'A', text: '『何ができるようになったか』を整理し、ステータスやスキルの変化として記録する', effect: { type: 'STAT', stats: { INT: 0.5, MND: 0.5 } } },
            { label: 'B', text: '『どんな人たちと出会えたか』を大事にし、関係性の変化として受け止める', effect: { type: 'STAT', stats: { CHA: 0.5, MND: 0.5 } } },
            { label: 'C', text: '特に深く考えず、『まあなんとかなるだろう』と今を楽しむことにする', effect: { type: 'STAT', stats: { DEX: 0.5, CHA: 0.5 } } },
            { label: 'D', text: 'これまでの失敗も含めて意味があったと感じ、『次に活かそう』と静かに決意する', effect: { type: 'STAT', stats: { MND: 0.5, INT: 0.5 } } }
        ]
    }
];

// --- CALCULATION LOGIC ---

export const calculateResult = (history: { effect: Question['options'][0]['effect'] }[]): Job & { finalStats: Stats, baseStats: Stats, bonusStats: Stats } => {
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
    const baseStats = { ...job.baseStats };
    const bonusStats: Stats = { STR: 0, INT: 0, DEX: 0, MND: 0, CHA: 0 };

    history.forEach(h => {
        if (h.effect.type === 'STAT' && h.effect.stats) {
            Object.entries(h.effect.stats).forEach(([key, val]) => {
                const statKey = key as keyof Stats;
                if (val) {
                    bonusStats[statKey] += val;
                }
            });
        }
    });

    const finalStats: Stats = {
        STR: baseStats.STR + bonusStats.STR,
        INT: baseStats.INT + bonusStats.INT,
        DEX: baseStats.DEX + bonusStats.DEX,
        MND: baseStats.MND + bonusStats.MND,
        CHA: baseStats.CHA + bonusStats.CHA,
    };

    // 3. Clip at 5.0
    (Object.keys(finalStats) as (keyof Stats)[]).forEach(k => {
        if (finalStats[k] > 5.0) finalStats[k] = 5.0;
    });

    return { ...job, finalStats, baseStats, bonusStats };
};
