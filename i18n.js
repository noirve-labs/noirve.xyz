/* NOIRVE: links, contract address and translations.
   To go live with the token, set CA below (and nothing else). Leave it '' until $NOIR exists. */
(function () {
  const CFG = {
    CA: '', // $NOIR contract address. Empty = "not launched yet". Post it on X first, then paste it here.
    X: 'https://x.com/noirvexyz',
    TG: 'https://t.me/noirvechat', // Telegram community group. Empty = shown as "soon". News channel: t.me/noirvexyz
    GH: 'https://github.com/noirve-labs'
  };

  const LANGS = [
    ['en', 'English'], ['zh', '中文'], ['ja', '日本語'], ['ko', '한국어'], ['es', 'Español'],
    ['pt', 'Português'], ['ru', 'Русский'], ['tr', 'Türkçe'], ['vi', 'Tiếng Việt'], ['id', 'Bahasa Indonesia']
  ];

  const D = {
    en: {
      'app.sim': 'Simulator', 'app.vault': 'Vault', 'p5t': 'SIMULATOR', 'p5d': 'Pick a stock token, a shape and a range, and run it through real Robinhood Chain prices. See the fees, the losses and what just holding would have done. No wallet, no money.', 'p6t': 'NOIRVE VAULT', 'p6d': 'The protocol keeps 5% of each swap fee. The Vault is built to put it back into the same pools as liquidity, so every trade leaves the pool a little deeper. It never swaps and pays nobody.', 'dev': 'IN DEVELOPMENT', 'mani2': 'The protocol’s own share of the fees is built to go back into the pools.',
      'nav.home': 'Home', 'nav.products': 'Products', 'nav.shapes': 'Shapes', 'nav.tokens': 'Tokens', 'nav.how': 'How', 'nav.bot': 'Bot',
      'top.launch': 'Launch app', 'top.soon': 'soon',
      'ca.soon': '$NOIR is not launched yet. The CA will be posted on X first.', 'ca.copy': 'Copy', 'ca.copied': 'Copied',
      'load': 'ENTERING THE DARK',
      'hero.big': 'LIQUIDITY<br><em>IN THE DARK</em>',
      'hero.p': 'Concentrated liquidity for Robinhood Chain stock tokens.<br>Built quietly. Priced precisely.',
      'mani': 'Noirve is a liquidity layer for tokenized stocks on Robinhood Chain. Every pool is split into price bins, every fee follows the market, and every move is yours to shape.',
      'hint': 'SCROLL TO BREAK THE STONE ↓',
      'prod.k': '// 01 — THE PRODUCTS', 'beta': 'BETA · TESTNET', 'drag': 'DRAG TO ROTATE',
      'p1t': 'NOIRVE POOLS', 'p1d': 'Every pool is split into price bins. A swap fills at one fixed price until the bin runs dry, then steps to the next. Small trades move nothing.',
      'p2t': 'LIQUIDITY SHAPES', 'p2d': 'Spot, Curve or Bid-Ask. Choose where your liquidity waits and how wide the range is, deployed across every bin in one transaction.',
      'p3t': 'DYNAMIC FEES', 'p3d': 'A base fee plus a variable fee that climbs with volatility and eases as the market calms. LPs earn more exactly when it matters.',
      'p4t': 'NOIRVE AGENT', 'p4d': 'Set four rules and the agent watches your range. When the price walks out, it plans the move and waits: you sign every step in your own wallet. From the app, Telegram or any AI agent over MCP.',
      'sh.k': '// 02 — SHAPE YOUR LIQUIDITY', 'sh.h': 'Every bin,<br>its own price.',
      'sh.d': 'Spread evenly with Spot, gather near the price with Curve, or wait at the edges with Bid-Ask. Swaps inside one bin fill at one price: zero slippage until the bin runs dry.',
      'sh.s0': 'Even across the range. Steady fees wherever the price sits.', 'sh.s1': 'Gathered near the price. The most fees while the market stays close.', 'sh.s2': 'Waiting at the edges. Built to catch the big moves both ways.',
      'fee.k': 'FEES THAT FOLLOW THE MARKET', 'fee.small': 'Base fee plus a variable fee that rises with volatility and eases off as the market calms. Example figures.',
      'fee.calm': 'Calm market', 'fee.busy': 'Busy market', 'fee.vol': 'Volatile market',
      'tok.k': '// 03 — ON THE MENU', 'tok.h': 'Robinhood stock tokens, <em>in bins</em>.', 'tok.p': 'Tokenized shares on Robinhood Chain, paired with USDG or ETH.',
      'tok.fine': 'Tickers shown for illustration. Stock tokens are issued by Robinhood, not by Noirve. Pool availability TBA.',
      'how.k': '// 04 — HOW IT WORKS', 'how.h': 'From two tokens to a live position.', 'how.click': 'CLICK A CRYSTAL TO EXPLORE',
      'st1.n': 'PICK A PAIR', 'st1.d': 'Two tokens and a bin step: 0.01% for steady pairs, up to 2% for fast movers. Anyone can open a pool.',
      'st2.n': 'SHAPE IT', 'st2.d': 'Spot, Curve or Bid-Ask across your range. Quote token below the price, base token above, one transaction.',
      'st3.n': 'EARN', 'st3.d': 'Every swap that crosses your bins pays you. Fees rise with volatility. Withdraw any time.',
      'stat.pools': 'POOLS', 'stat.tvl': 'TOTAL VALUE LOCKED', 'stat.vol': 'VOLUME 24H', 'stat.fees': 'FEES TO LPS 24H', 'stat.status': 'STATUS', 'stat.launch': 'AT LAUNCH',
      'bot.k': '// 05 — NOIRVE BOT', 'bot.h': 'Watch from<br>a chat.',
      'bot.p': 'Pools, prices, quotes and your positions in Telegram, and a message when a position leaves its range. Every move is signed in your own wallet, never by the bot.',
      'bot.l1': 'Price, reserves and the fee now for any pool', 'bot.l2': 'Estimate a swap before you make it', 'bot.l3': "Any wallet's positions, read from the chain",
      'bot.l4': 'A message with the plan when your range is left behind', 'bot.l5': 'A link to sign the swap in your own wallet',
      'bot.join': 'Join the group', 'bot.fine': 'Screens use sample values. The bot never holds a key or moves funds, and nobody from NOIRVE will ever ask for your seed phrase.',
      'noir.k': '// 06 — THE TOKEN', 'noir.p': "The Noirve token arrives soon. Its contract address will be posted here and on Noirve's X first. Anything announced anywhere else is not us.",
      'noir.contract': 'CONTRACT', 'noir.tba': 'TBA',
      'noir.ver': "<b>TESTING · BETA.</b> Fuzz and invariant tests pass on the testnet contracts. NOIRVE's own changes are not audited yet.",
      'btn.docs': 'Docs', 'btn.agent': 'Agent', 'btn.pnl': 'PnL cards', 'btn.contracts': 'Contracts',
      'app.pools': 'Pools', 'app.create': 'Create', 'app.portfolio': 'Portfolio', 'app.agent': 'Agent', 'app.pnl': 'PnL', 'app.contracts': 'Contracts', 'app.forum': 'Forum', 'app.docs': 'Docs',
      'app.cw': 'Connect wallet',
      'app.banner': '<b>BETA · SIMULATOR.</b> This view uses sample values in your browser: no wallet, no real tokens. NOIRVE contracts run on testnet only. Open <a href="app.html?chain=testnet">testnet mode</a> to try them with free test tokens.',
      'app.footer': 'NOIRVE · the DLMM for Robinhood Chain · BETA<br>Stock tokens are issued by Robinhood, not by NOIRVE. Nothing here is financial advice.',
      'app.docsnote': 'The documentation below is in English.'
    },
    zh: {
      'app.sim': '模拟器', 'app.vault': '金库', 'p5t': '模拟器', 'p5d': '选择股票代币、形状和区间，用 Robinhood Chain 的真实价格跑一遍。看看手续费、亏损，以及单纯持有的结果。无需钱包，无需资金。', 'p6t': 'NOIRVE 金库', 'p6d': '协议从每笔手续费中保留 5%。金库的设计是把它作为流动性放回同一个池子，让每笔交易都使池子更深一点。它从不兑换，也不向任何人付款。', 'dev': '开发中', 'mani2': '协议自己的那份手续费，将回到池子里。',
      'nav.home': '首页', 'nav.products': '产品', 'nav.shapes': '形状', 'nav.tokens': '代币', 'nav.how': '原理', 'nav.bot': '机器人',
      'top.launch': '打开应用', 'top.soon': '即将推出',
      'ca.soon': '$NOIR 尚未发行。合约地址将首先在 X 上公布。', 'ca.copy': '复制', 'ca.copied': '已复制',
      'load': '进入黑暗',
      'hero.big': '流动性<br><em>藏于黑暗</em>',
      'hero.p': '为 Robinhood Chain 股票代币打造的集中流动性。<br>安静构建，精准定价。',
      'mani': 'Noirve 是 Robinhood Chain 上代币化股票的流动性层。每个池子都被分成价格区间（bin），每笔手续费随市场变化，每一步都由你决定。',
      'hint': '向下滚动，击碎石头 ↓',
      'prod.k': '// 01 — 产品', 'beta': 'BETA · 测试网', 'drag': '拖动旋转',
      'p1t': 'NOIRVE 池子', 'p1d': '每个池子都被分成价格区间。交易在一个固定价格成交，直到该区间耗尽，再进入下一个。小额交易不会推动价格。',
      'p2t': '流动性形状', 'p2d': 'Spot、Curve 或 Bid-Ask。选择流动性停留的位置和区间宽度，一笔交易即可部署到所有区间。',
      'p3t': '动态手续费', 'p3d': '基础费率加上随波动率上升、随市场平静而回落的可变费率。LP 在最关键的时候赚得更多。',
      'p4t': 'NOIRVE 代理', 'p4d': '设置四条规则，代理就会盯住你的区间。价格走出区间时，它会规划调整并等待：每一步都由你在自己的钱包里签名。可通过应用、Telegram 或任何支持 MCP 的 AI 代理使用。',
      'sh.k': '// 02 — 塑造你的流动性', 'sh.h': '每个区间，<br>各有其价。',
      'sh.d': '用 Spot 平均分布，用 Curve 集中在价格附近，或用 Bid-Ask 守在两端。同一区间内的交易以同一价格成交：区间耗尽前零滑点。',
      'sh.s0': '在整个区间内均匀分布。无论价格在哪里，手续费都很稳定。', 'sh.s1': '集中在价格附近。市场平稳时手续费最多。', 'sh.s2': '守在两端。专为捕捉双向大行情而设计。',
      'fee.k': '随市场变化的手续费', 'fee.small': '基础费率加上随波动率上升、随市场平静而回落的可变费率。示例数据。',
      'fee.calm': '市场平静', 'fee.busy': '市场活跃', 'fee.vol': '市场剧烈波动',
      'tok.k': '// 03 — 可选资产', 'tok.h': 'Robinhood 股票代币，<em>按区间交易</em>。', 'tok.p': 'Robinhood Chain 上的代币化股票，与 USDG 或 ETH 配对。',
      'tok.fine': '代码仅作示意。股票代币由 Robinhood 发行，而非 Noirve。池子上线时间待定。',
      'how.k': '// 04 — 运作方式', 'how.h': '从两种代币到一个实时仓位。', 'how.click': '点击水晶查看',
      'st1.n': '选择交易对', 'st1.d': '两种代币加一个区间步长：稳定交易对 0.01%，高波动可达 2%。任何人都可以创建池子。',
      'st2.n': '塑造它', 'st2.d': '在你的区间内选择 Spot、Curve 或 Bid-Ask。报价代币在价格下方，基础代币在上方，一笔交易完成。',
      'st3.n': '赚取', 'st3.d': '每笔穿过你区间的交易都会付费给你。手续费随波动率上升。随时可以提取。',
      'stat.pools': '池子', 'stat.tvl': '总锁仓价值', 'stat.vol': '24小时交易量', 'stat.fees': '24小时 LP 手续费', 'stat.status': '状态', 'stat.launch': '上线时公布',
      'bot.k': '// 05 — NOIRVE 机器人', 'bot.h': '在聊天中<br>随时查看。',
      'bot.p': '在 Telegram 中查看池子、价格、报价和你的仓位，仓位离开区间时会收到提醒。每一步都由你的钱包签名，机器人从不代签。',
      'bot.l1': '任意池子的当前价格、储备和费率', 'bot.l2': '交易前先估算', 'bot.l3': '直接从链上读取任意钱包的仓位',
      'bot.l4': '区间被甩在身后时，发送附带计划的提醒', 'bot.l5': '在你自己的钱包中签名交易的链接',
      'bot.join': '加入群组', 'bot.fine': '界面使用示例数据。机器人从不持有私钥或转移资金，NOIRVE 的任何人都不会索要你的助记词。',
      'noir.k': '// 06 — 代币', 'noir.p': 'Noirve 代币即将推出。合约地址会首先在这里和 Noirve 的 X 上公布。其他任何地方发布的都不是我们。',
      'noir.contract': '合约', 'noir.tba': '待定',
      'noir.ver': '<b>测试 · BETA。</b>测试网合约已通过模糊测试和不变量测试。NOIRVE 自己的改动尚未经过审计。',
      'btn.docs': '文档', 'btn.agent': '代理', 'btn.pnl': '盈亏卡片', 'btn.contracts': '合约',
      'app.pools': '池子', 'app.create': '创建', 'app.portfolio': '资产', 'app.agent': '代理', 'app.pnl': '盈亏', 'app.contracts': '合约', 'app.forum': '论坛', 'app.docs': '文档',
      'app.cw': '连接钱包',
      'app.banner': '<b>BETA · 模拟器。</b>此视图在你的浏览器中使用示例数据：没有钱包，没有真实代币。NOIRVE 合约仅在测试网运行。打开<a href="app.html?chain=testnet">测试网模式</a>，用免费测试代币试用。',
      'app.footer': 'NOIRVE · Robinhood Chain 上的 DLMM · BETA<br>股票代币由 Robinhood 发行，而非 NOIRVE。此处内容均不构成投资建议。',
      'app.docsnote': '以下文档为英文。'
    },
    ja: {
      'app.sim': 'シミュレーター', 'app.vault': 'Vault', 'p5t': 'シミュレーター', 'p5d': '株式トークン、シェイプ、レンジを選び、Robinhood Chain の実際の価格で試します。手数料、損失、そして保有しただけの結果も分かります。ウォレットも資金も不要です。', 'p6t': 'NOIRVE VAULT', 'p6d': 'プロトコルは各スワップ手数料の 5% を受け取ります。Vault はそれを同じプールに流動性として戻す設計で、取引のたびにプールが少し深くなります。スワップはせず、誰にも支払いません。', 'dev': '開発中', 'mani2': 'プロトコルの取り分も、プールへ戻る設計です。',
      'nav.home': 'ホーム', 'nav.products': 'プロダクト', 'nav.shapes': 'シェイプ', 'nav.tokens': 'トークン', 'nav.how': '仕組み', 'nav.bot': 'ボット',
      'top.launch': 'アプリを開く', 'top.soon': '近日公開',
      'ca.soon': '$NOIR はまだローンチしていません。CA は最初に X で公開されます。', 'ca.copy': 'コピー', 'ca.copied': 'コピーしました',
      'load': '闇へ入る',
      'hero.big': '流動性は<br><em>闇の中に</em>',
      'hero.p': 'Robinhood Chain の株式トークンのための集中流動性。<br>静かに作り、正確に価格をつける。',
      'mani': 'Noirve は Robinhood Chain 上のトークン化株式のための流動性レイヤーです。すべてのプールは価格ビンに分かれ、手数料は市場に合わせて動き、すべての動きはあなたが形づくります。',
      'hint': 'スクロールして石を割る ↓',
      'prod.k': '// 01 — プロダクト', 'beta': 'BETA · テストネット', 'drag': 'ドラッグで回転',
      'p1t': 'NOIRVE プール', 'p1d': 'すべてのプールは価格ビンに分かれています。スワップはビンが尽きるまで一つの固定価格で約定し、次のビンへ進みます。小さな取引では価格は動きません。',
      'p2t': '流動性シェイプ', 'p2d': 'Spot、Curve、Bid-Ask。流動性を置く場所と範囲の広さを選び、一つのトランザクションで全ビンに配置します。',
      'p3t': 'ダイナミック手数料', 'p3d': 'ベース手数料に、ボラティリティとともに上がり相場が落ち着くと下がる変動手数料を加えます。LP は最も大事なときに多く稼げます。',
      'p4t': 'NOIRVE エージェント', 'p4d': '4つのルールを設定すると、エージェントがあなたのレンジを見守ります。価格がレンジを外れると移動を計画して待機し、すべてのステップはあなた自身のウォレットで署名します。アプリ、Telegram、MCP 対応の AI エージェントから使えます。',
      'sh.k': '// 02 — 流動性をかたちづくる', 'sh.h': 'ビンごとに、<br>それぞれの価格。',
      'sh.d': 'Spot で均等に広げ、Curve で価格の近くに集め、Bid-Ask で両端に構える。一つのビン内のスワップは同じ価格で約定し、ビンが尽きるまでスリッページはゼロです。',
      'sh.s0': 'レンジ全体に均等。価格がどこにあっても安定した手数料。', 'sh.s1': '価格の近くに集中。相場が近くにある間、最も多くの手数料。', 'sh.s2': '両端で待機。上下どちらの大きな動きも捉えます。',
      'fee.k': '市場に合わせて動く手数料', 'fee.small': 'ベース手数料に、ボラティリティとともに上がり相場が落ち着くと下がる変動手数料を加えたもの。数値は例です。',
      'fee.calm': '落ち着いた相場', 'fee.busy': '活発な相場', 'fee.vol': '荒れた相場',
      'tok.k': '// 03 — 取扱銘柄', 'tok.h': 'Robinhood の株式トークンを、<em>ビンで</em>。', 'tok.p': 'Robinhood Chain 上のトークン化株式を USDG または ETH とペアに。',
      'tok.fine': 'ティッカーは説明用です。株式トークンは Noirve ではなく Robinhood が発行しています。プールの提供時期は未定です。',
      'how.k': '// 04 — 仕組み', 'how.h': '2つのトークンから、生きたポジションへ。', 'how.click': 'クリスタルをクリック',
      'st1.n': 'ペアを選ぶ', 'st1.d': '2つのトークンとビンステップ：安定したペアは 0.01%、値動きの速いものは最大 2%。誰でもプールを作れます。',
      'st2.n': 'かたちを決める', 'st2.d': 'レンジに Spot、Curve、Bid-Ask を。価格より下にクォートトークン、上にベーストークン、一つのトランザクションで。',
      'st3.n': '稼ぐ', 'st3.d': 'あなたのビンを通るすべてのスワップが手数料を払います。手数料はボラティリティとともに上昇。いつでも引き出せます。',
      'stat.pools': 'プール', 'stat.tvl': '預かり総額', 'stat.vol': '24時間取引量', 'stat.fees': '24時間 LP 手数料', 'stat.status': 'ステータス', 'stat.launch': 'ローンチ時',
      'bot.k': '// 05 — NOIRVE ボット', 'bot.h': 'チャットから<br>見守る。',
      'bot.p': 'Telegram でプール、価格、見積もり、ポジションを確認でき、ポジションがレンジを外れると通知が届きます。すべての操作はあなたのウォレットで署名され、ボットが署名することはありません。',
      'bot.l1': '任意のプールの価格、リザーブ、現在の手数料', 'bot.l2': 'スワップ前に見積もり', 'bot.l3': '任意のウォレットのポジションをチェーンから読み取り',
      'bot.l4': 'レンジから外れたとき、計画つきの通知', 'bot.l5': '自分のウォレットでスワップに署名するためのリンク',
      'bot.join': 'グループに参加', 'bot.fine': '画面はサンプル値です。ボットが鍵を持ったり資金を動かしたりすることはなく、NOIRVE の誰もシードフレーズを聞くことはありません。',
      'noir.k': '// 06 — トークン', 'noir.p': 'Noirve トークンはまもなく登場します。コントラクトアドレスはまずここと Noirve の X で公開されます。それ以外の場所での発表は私たちではありません。',
      'noir.contract': 'コントラクト', 'noir.tba': '未定',
      'noir.ver': '<b>テスト · BETA。</b>テストネットのコントラクトはファズテストと不変条件テストに合格しています。NOIRVE 独自の変更はまだ監査を受けていません。',
      'btn.docs': 'ドキュメント', 'btn.agent': 'エージェント', 'btn.pnl': 'PnL カード', 'btn.contracts': 'コントラクト',
      'app.pools': 'プール', 'app.create': '作成', 'app.portfolio': 'ポートフォリオ', 'app.agent': 'エージェント', 'app.pnl': 'PnL', 'app.contracts': 'コントラクト', 'app.forum': 'フォーラム', 'app.docs': 'ドキュメント',
      'app.cw': 'ウォレット接続',
      'app.banner': '<b>BETA · シミュレーター。</b>この画面はブラウザ内のサンプル値で動いています。ウォレットも実際のトークンもありません。NOIRVE のコントラクトはテストネットのみで稼働中です。<a href="app.html?chain=testnet">テストネットモード</a>で無料のテストトークンを使って試せます。',
      'app.footer': 'NOIRVE · Robinhood Chain の DLMM · BETA<br>株式トークンは NOIRVE ではなく Robinhood が発行しています。ここにある内容は投資助言ではありません。',
      'app.docsnote': '以下のドキュメントは英語です。'
    },
    ko: {
      'app.sim': '시뮬레이터', 'app.vault': '볼트', 'p5t': '시뮬레이터', 'p5d': '주식 토큰, 셰이프, 범위를 고르고 Robinhood Chain의 실제 가격으로 돌려 보세요. 수수료와 손실, 그냥 보유했을 때의 결과까지 보여 줍니다. 지갑도 돈도 필요 없습니다.', 'p6t': 'NOIRVE 볼트', 'p6d': '프로토콜은 스왑 수수료의 5%를 가져갑니다. 볼트는 이를 같은 풀에 유동성으로 되돌리도록 설계되어, 거래할 때마다 풀이 조금씩 깊어집니다. 스왑하지 않으며 누구에게도 지급하지 않습니다.', 'dev': '개발 중', 'mani2': '프로토콜 몫의 수수료도 풀로 돌아가도록 설계되었습니다.',
      'nav.home': '홈', 'nav.products': '제품', 'nav.shapes': '셰이프', 'nav.tokens': '토큰', 'nav.how': '작동 방식', 'nav.bot': '봇',
      'top.launch': '앱 열기', 'top.soon': '곧 공개',
      'ca.soon': '$NOIR는 아직 출시되지 않았습니다. CA는 X에 가장 먼저 공개됩니다.', 'ca.copy': '복사', 'ca.copied': '복사됨',
      'load': '어둠 속으로',
      'hero.big': '유동성은<br><em>어둠 속에</em>',
      'hero.p': 'Robinhood Chain 주식 토큰을 위한 집중 유동성.<br>조용히 만들고, 정확하게 가격을 매깁니다.',
      'mani': 'Noirve는 Robinhood Chain의 토큰화 주식을 위한 유동성 레이어입니다. 모든 풀은 가격 빈으로 나뉘고, 모든 수수료는 시장을 따르며, 모든 움직임은 당신이 만듭니다.',
      'hint': '스크롤해서 돌을 깨세요 ↓',
      'prod.k': '// 01 — 제품', 'beta': 'BETA · 테스트넷', 'drag': '드래그해서 회전',
      'p1t': 'NOIRVE 풀', 'p1d': '모든 풀은 가격 빈으로 나뉩니다. 스왑은 빈이 소진될 때까지 하나의 고정 가격으로 체결되고, 그다음 빈으로 넘어갑니다. 작은 거래는 가격을 움직이지 않습니다.',
      'p2t': '유동성 셰이프', 'p2d': 'Spot, Curve 또는 Bid-Ask. 유동성이 머물 위치와 범위를 정하고, 한 번의 트랜잭션으로 모든 빈에 배치합니다.',
      'p3t': '다이내믹 수수료', 'p3d': '기본 수수료에 변동성과 함께 오르고 시장이 진정되면 내려가는 변동 수수료를 더합니다. LP는 가장 중요한 순간에 더 많이 법니다.',
      'p4t': 'NOIRVE 에이전트', 'p4d': '규칙 네 가지를 정하면 에이전트가 당신의 범위를 지켜봅니다. 가격이 범위를 벗어나면 이동 계획을 세우고 기다립니다. 모든 단계는 당신의 지갑에서 직접 서명합니다. 앱, Telegram, MCP를 지원하는 AI 에이전트에서 사용할 수 있습니다.',
      'sh.k': '// 02 — 유동성을 설계하세요', 'sh.h': '빈마다<br>각자의 가격.',
      'sh.d': 'Spot으로 고르게 펼치고, Curve로 가격 근처에 모으고, Bid-Ask로 양 끝에서 기다리세요. 한 빈 안의 스왑은 같은 가격으로 체결되어, 빈이 소진될 때까지 슬리피지가 없습니다.',
      'sh.s0': '범위 전체에 고르게. 가격이 어디 있든 꾸준한 수수료.', 'sh.s1': '가격 근처에 집중. 시장이 가까이 머무는 동안 가장 많은 수수료.', 'sh.s2': '양 끝에서 대기. 양방향의 큰 움직임을 잡도록 설계.',
      'fee.k': '시장을 따르는 수수료', 'fee.small': '기본 수수료에 변동성과 함께 오르고 시장이 진정되면 내려가는 변동 수수료를 더한 값. 예시 수치입니다.',
      'fee.calm': '잔잔한 시장', 'fee.busy': '활발한 시장', 'fee.vol': '변동성 큰 시장',
      'tok.k': '// 03 — 메뉴', 'tok.h': 'Robinhood 주식 토큰을 <em>빈으로</em>.', 'tok.p': 'Robinhood Chain의 토큰화 주식, USDG 또는 ETH와 페어.',
      'tok.fine': '티커는 예시입니다. 주식 토큰은 Noirve가 아니라 Robinhood가 발행합니다. 풀 제공 일정은 미정입니다.',
      'how.k': '// 04 — 작동 방식', 'how.h': '두 개의 토큰에서 살아있는 포지션까지.', 'how.click': '크리스탈을 클릭하세요',
      'st1.n': '페어 선택', 'st1.d': '두 토큰과 빈 스텝: 안정적인 페어는 0.01%, 빠르게 움직이는 페어는 최대 2%. 누구나 풀을 만들 수 있습니다.',
      'st2.n': '모양 정하기', 'st2.d': '범위에 Spot, Curve 또는 Bid-Ask. 가격 아래에는 견적 토큰, 위에는 기본 토큰, 한 번의 트랜잭션.',
      'st3.n': '수익', 'st3.d': '당신의 빈을 지나는 모든 스왑이 수수료를 지불합니다. 수수료는 변동성과 함께 오릅니다. 언제든 출금할 수 있습니다.',
      'stat.pools': '풀', 'stat.tvl': '총 예치 가치', 'stat.vol': '24시간 거래량', 'stat.fees': '24시간 LP 수수료', 'stat.status': '상태', 'stat.launch': '출시 시 공개',
      'bot.k': '// 05 — NOIRVE 봇', 'bot.h': '채팅에서<br>지켜보세요.',
      'bot.p': 'Telegram에서 풀, 가격, 견적, 내 포지션을 확인하고, 포지션이 범위를 벗어나면 알림을 받습니다. 모든 동작은 봇이 아니라 당신의 지갑에서 서명됩니다.',
      'bot.l1': '모든 풀의 가격, 리저브, 현재 수수료', 'bot.l2': '스왑 전에 미리 견적', 'bot.l3': '체인에서 바로 읽는 모든 지갑의 포지션',
      'bot.l4': '범위를 벗어나면 계획과 함께 알림', 'bot.l5': '내 지갑에서 스왑에 서명하는 링크',
      'bot.join': '그룹 참여하기', 'bot.fine': '화면은 예시 값입니다. 봇은 키를 보관하거나 자금을 옮기지 않으며, NOIRVE의 누구도 시드 문구를 묻지 않습니다.',
      'noir.k': '// 06 — 토큰', 'noir.p': 'Noirve 토큰이 곧 출시됩니다. 컨트랙트 주소는 여기와 Noirve의 X에 가장 먼저 공개됩니다. 다른 곳의 발표는 저희가 아닙니다.',
      'noir.contract': '컨트랙트', 'noir.tba': '미정',
      'noir.ver': '<b>테스트 · BETA.</b> 테스트넷 컨트랙트가 퍼즈 테스트와 불변성 테스트를 통과했습니다. NOIRVE 자체 변경 사항은 아직 감사를 받지 않았습니다.',
      'btn.docs': '문서', 'btn.agent': '에이전트', 'btn.pnl': 'PnL 카드', 'btn.contracts': '컨트랙트',
      'app.pools': '풀', 'app.create': '만들기', 'app.portfolio': '포트폴리오', 'app.agent': '에이전트', 'app.pnl': 'PnL', 'app.contracts': '컨트랙트', 'app.forum': '포럼', 'app.docs': '문서',
      'app.cw': '지갑 연결',
      'app.banner': '<b>BETA · 시뮬레이터.</b> 이 화면은 브라우저 안의 예시 값으로 작동합니다. 지갑도, 실제 토큰도 없습니다. NOIRVE 컨트랙트는 테스트넷에서만 작동합니다. <a href="app.html?chain=testnet">테스트넷 모드</a>에서 무료 테스트 토큰으로 사용해 보세요.',
      'app.footer': 'NOIRVE · Robinhood Chain의 DLMM · BETA<br>주식 토큰은 NOIRVE가 아니라 Robinhood가 발행합니다. 여기의 어떤 내용도 투자 조언이 아닙니다.',
      'app.docsnote': '아래 문서는 영어로 되어 있습니다.'
    },
    es: {
      'app.sim': 'Simulador', 'app.vault': 'Vault', 'p5t': 'SIMULADOR', 'p5d': 'Elige una acción tokenizada, una forma y un rango, y pruébalo con precios reales de Robinhood Chain. Mira las comisiones, las pérdidas y qué habría pasado con solo mantener. Sin wallet, sin dinero.', 'p6t': 'NOIRVE VAULT', 'p6d': 'El protocolo se queda con el 5% de cada comisión. El Vault está diseñado para devolverlo a los mismos pools como liquidez, así cada operación deja el pool un poco más profundo. Nunca hace swaps y no paga a nadie.', 'dev': 'EN DESARROLLO', 'mani2': 'La parte del protocolo está diseñada para volver a los pools.',
      'nav.home': 'Inicio', 'nav.products': 'Productos', 'nav.shapes': 'Formas', 'nav.tokens': 'Tokens', 'nav.how': 'Cómo', 'nav.bot': 'Bot',
      'top.launch': 'Abrir app', 'top.soon': 'pronto',
      'ca.soon': '$NOIR aún no se ha lanzado. El CA se publicará primero en X.', 'ca.copy': 'Copiar', 'ca.copied': 'Copiado',
      'load': 'ENTRANDO EN LA OSCURIDAD',
      'hero.big': 'LIQUIDEZ<br><em>EN LA OSCURIDAD</em>',
      'hero.p': 'Liquidez concentrada para los tokens de acciones de Robinhood Chain.<br>Construido en silencio. Con precio exacto.',
      'mani': 'Noirve es una capa de liquidez para acciones tokenizadas en Robinhood Chain. Cada pool se divide en bins de precio, cada comisión sigue al mercado y cada movimiento lo decides tú.',
      'hint': 'DESPLÁZATE PARA ROMPER LA PIEDRA ↓',
      'prod.k': '// 01 — LOS PRODUCTOS', 'beta': 'BETA · TESTNET', 'drag': 'ARRASTRA PARA GIRAR',
      'p1t': 'POOLS NOIRVE', 'p1d': 'Cada pool se divide en bins de precio. Un swap se ejecuta a un precio fijo hasta que el bin se agota y luego pasa al siguiente. Las operaciones pequeñas no mueven nada.',
      'p2t': 'FORMAS DE LIQUIDEZ', 'p2d': 'Spot, Curve o Bid-Ask. Elige dónde espera tu liquidez y qué tan amplio es el rango, repartida en todos los bins en una sola transacción.',
      'p3t': 'COMISIONES DINÁMICAS', 'p3d': 'Una comisión base más una variable que sube con la volatilidad y baja cuando el mercado se calma. Los LP ganan más justo cuando importa.',
      'p4t': 'AGENTE NOIRVE', 'p4d': 'Define cuatro reglas y el agente vigila tu rango. Cuando el precio sale, planifica el movimiento y espera: tú firmas cada paso en tu propia wallet. Desde la app, Telegram o cualquier agente de IA vía MCP.',
      'sh.k': '// 02 — DA FORMA A TU LIQUIDEZ', 'sh.h': 'Cada bin,<br>su propio precio.',
      'sh.d': 'Repártela por igual con Spot, concéntrala cerca del precio con Curve o espera en los extremos con Bid-Ask. Los swaps dentro de un bin se ejecutan a un solo precio: cero slippage hasta que el bin se agota.',
      'sh.s0': 'Uniforme en todo el rango. Comisiones estables esté donde esté el precio.', 'sh.s1': 'Concentrada cerca del precio. Más comisiones mientras el mercado se mantiene cerca.', 'sh.s2': 'Esperando en los extremos. Hecha para atrapar los grandes movimientos en ambos sentidos.',
      'fee.k': 'COMISIONES QUE SIGUEN AL MERCADO', 'fee.small': 'Comisión base más una variable que sube con la volatilidad y baja cuando el mercado se calma. Cifras de ejemplo.',
      'fee.calm': 'Mercado tranquilo', 'fee.busy': 'Mercado activo', 'fee.vol': 'Mercado volátil',
      'tok.k': '// 03 — EN EL MENÚ', 'tok.h': 'Tokens de acciones de Robinhood, <em>en bins</em>.', 'tok.p': 'Acciones tokenizadas en Robinhood Chain, emparejadas con USDG o ETH.',
      'tok.fine': 'Tickers a modo de ejemplo. Los tokens de acciones los emite Robinhood, no Noirve. Disponibilidad de pools por anunciar.',
      'how.k': '// 04 — CÓMO FUNCIONA', 'how.h': 'De dos tokens a una posición activa.', 'how.click': 'HAZ CLIC EN UN CRISTAL',
      'st1.n': 'ELIGE UN PAR', 'st1.d': 'Dos tokens y un bin step: 0,01% para pares estables, hasta 2% para los más rápidos. Cualquiera puede abrir un pool.',
      'st2.n': 'DALE FORMA', 'st2.d': 'Spot, Curve o Bid-Ask en tu rango. Token de cotización bajo el precio, token base encima, una transacción.',
      'st3.n': 'GANA', 'st3.d': 'Cada swap que cruza tus bins te paga. Las comisiones suben con la volatilidad. Retira cuando quieras.',
      'stat.pools': 'POOLS', 'stat.tvl': 'VALOR TOTAL BLOQUEADO', 'stat.vol': 'VOLUMEN 24H', 'stat.fees': 'COMISIONES A LP 24H', 'stat.status': 'ESTADO', 'stat.launch': 'EN EL LANZAMIENTO',
      'bot.k': '// 05 — BOT NOIRVE', 'bot.h': 'Vigila desde<br>un chat.',
      'bot.p': 'Pools, precios, cotizaciones y tus posiciones en Telegram, y un aviso cuando una posición sale de su rango. Cada movimiento se firma en tu propia wallet, nunca por el bot.',
      'bot.l1': 'Precio, reservas y comisión actual de cualquier pool', 'bot.l2': 'Estima un swap antes de hacerlo', 'bot.l3': 'Las posiciones de cualquier wallet, leídas de la cadena',
      'bot.l4': 'Un aviso con el plan cuando tu rango queda atrás', 'bot.l5': 'Un enlace para firmar el swap en tu propia wallet',
      'bot.join': 'Únete al grupo', 'bot.fine': 'Las pantallas usan valores de ejemplo. El bot nunca guarda claves ni mueve fondos, y nadie de NOIRVE te pedirá nunca tu frase semilla.',
      'noir.k': '// 06 — EL TOKEN', 'noir.p': 'El token de Noirve llega pronto. Su dirección de contrato se publicará primero aquí y en el X de Noirve. Cualquier anuncio en otro lugar no es nuestro.',
      'noir.contract': 'CONTRATO', 'noir.tba': 'POR ANUNCIAR',
      'noir.ver': '<b>PRUEBAS · BETA.</b> Los contratos de testnet pasan las pruebas fuzz y de invariantes. Los cambios propios de NOIRVE aún no están auditados.',
      'btn.docs': 'Docs', 'btn.agent': 'Agente', 'btn.pnl': 'Tarjetas PnL', 'btn.contracts': 'Contratos',
      'app.pools': 'Pools', 'app.create': 'Crear', 'app.portfolio': 'Portafolio', 'app.agent': 'Agente', 'app.pnl': 'PnL', 'app.contracts': 'Contratos', 'app.forum': 'Foro', 'app.docs': 'Docs',
      'app.cw': 'Conectar wallet',
      'app.banner': '<b>BETA · SIMULADOR.</b> Esta vista usa valores de ejemplo en tu navegador: sin wallet, sin tokens reales. Los contratos de NOIRVE solo funcionan en testnet. Abre el <a href="app.html?chain=testnet">modo testnet</a> para probarlos con tokens de prueba gratis.',
      'app.footer': 'NOIRVE · el DLMM de Robinhood Chain · BETA<br>Los tokens de acciones los emite Robinhood, no NOIRVE. Nada aquí es asesoramiento financiero.',
      'app.docsnote': 'La documentación de abajo está en inglés.'
    },
    pt: {
      'app.sim': 'Simulador', 'app.vault': 'Vault', 'p5t': 'SIMULADOR', 'p5d': 'Escolha uma ação tokenizada, um formato e um intervalo, e teste com preços reais da Robinhood Chain. Veja as taxas, as perdas e o que teria acontecido só segurando. Sem carteira, sem dinheiro.', 'p6t': 'NOIRVE VAULT', 'p6d': 'O protocolo fica com 5% de cada taxa. O Vault foi projetado para devolver isso aos mesmos pools como liquidez, e cada negociação deixa o pool um pouco mais profundo. Ele nunca faz swap e não paga ninguém.', 'dev': 'EM DESENVOLVIMENTO', 'mani2': 'A parte do protocolo foi projetada para voltar aos pools.',
      'nav.home': 'Início', 'nav.products': 'Produtos', 'nav.shapes': 'Formatos', 'nav.tokens': 'Tokens', 'nav.how': 'Como', 'nav.bot': 'Bot',
      'top.launch': 'Abrir app', 'top.soon': 'em breve',
      'ca.soon': '$NOIR ainda não foi lançado. O CA será publicado primeiro no X.', 'ca.copy': 'Copiar', 'ca.copied': 'Copiado',
      'load': 'ENTRANDO NO ESCURO',
      'hero.big': 'LIQUIDEZ<br><em>NO ESCURO</em>',
      'hero.p': 'Liquidez concentrada para os tokens de ações da Robinhood Chain.<br>Construído em silêncio. Preço preciso.',
      'mani': 'Noirve é uma camada de liquidez para ações tokenizadas na Robinhood Chain. Cada pool é dividido em bins de preço, cada taxa acompanha o mercado e cada movimento é você quem molda.',
      'hint': 'ROLE PARA QUEBRAR A PEDRA ↓',
      'prod.k': '// 01 — OS PRODUTOS', 'beta': 'BETA · TESTNET', 'drag': 'ARRASTE PARA GIRAR',
      'p1t': 'POOLS NOIRVE', 'p1d': 'Cada pool é dividido em bins de preço. Um swap é executado a um preço fixo até o bin esgotar e então passa para o próximo. Operações pequenas não movem nada.',
      'p2t': 'FORMATOS DE LIQUIDEZ', 'p2d': 'Spot, Curve ou Bid-Ask. Escolha onde sua liquidez espera e qual a largura do intervalo, distribuída em todos os bins numa só transação.',
      'p3t': 'TAXAS DINÂMICAS', 'p3d': 'Uma taxa base mais uma taxa variável que sobe com a volatilidade e cai quando o mercado se acalma. Os LPs ganham mais justamente quando importa.',
      'p4t': 'AGENTE NOIRVE', 'p4d': 'Defina quatro regras e o agente vigia seu intervalo. Quando o preço sai, ele planeja o movimento e espera: você assina cada passo na sua própria carteira. Pelo app, Telegram ou qualquer agente de IA via MCP.',
      'sh.k': '// 02 — MOLDE SUA LIQUIDEZ', 'sh.h': 'Cada bin,<br>seu próprio preço.',
      'sh.d': 'Espalhe por igual com Spot, concentre perto do preço com Curve ou espere nas pontas com Bid-Ask. Swaps dentro de um bin saem a um só preço: zero slippage até o bin esgotar.',
      'sh.s0': 'Uniforme em todo o intervalo. Taxas estáveis onde quer que o preço esteja.', 'sh.s1': 'Concentrada perto do preço. Mais taxas enquanto o mercado fica por perto.', 'sh.s2': 'Esperando nas pontas. Feita para pegar os grandes movimentos nos dois sentidos.',
      'fee.k': 'TAXAS QUE ACOMPANHAM O MERCADO', 'fee.small': 'Taxa base mais uma taxa variável que sobe com a volatilidade e cai quando o mercado se acalma. Valores de exemplo.',
      'fee.calm': 'Mercado calmo', 'fee.busy': 'Mercado movimentado', 'fee.vol': 'Mercado volátil',
      'tok.k': '// 03 — NO CARDÁPIO', 'tok.h': 'Tokens de ações da Robinhood, <em>em bins</em>.', 'tok.p': 'Ações tokenizadas na Robinhood Chain, pareadas com USDG ou ETH.',
      'tok.fine': 'Tickers apenas ilustrativos. Os tokens de ações são emitidos pela Robinhood, não pela Noirve. Disponibilidade dos pools a anunciar.',
      'how.k': '// 04 — COMO FUNCIONA', 'how.h': 'De dois tokens a uma posição ativa.', 'how.click': 'CLIQUE EM UM CRISTAL',
      'st1.n': 'ESCOLHA UM PAR', 'st1.d': 'Dois tokens e um bin step: 0,01% para pares estáveis, até 2% para os mais rápidos. Qualquer pessoa pode abrir um pool.',
      'st2.n': 'DÊ FORMA', 'st2.d': 'Spot, Curve ou Bid-Ask no seu intervalo. Token de cotação abaixo do preço, token base acima, uma transação.',
      'st3.n': 'GANHE', 'st3.d': 'Cada swap que cruza seus bins paga você. As taxas sobem com a volatilidade. Saque quando quiser.',
      'stat.pools': 'POOLS', 'stat.tvl': 'VALOR TOTAL BLOQUEADO', 'stat.vol': 'VOLUME 24H', 'stat.fees': 'TAXAS AOS LPS 24H', 'stat.status': 'STATUS', 'stat.launch': 'NO LANÇAMENTO',
      'bot.k': '// 05 — BOT NOIRVE', 'bot.h': 'Acompanhe<br>pelo chat.',
      'bot.p': 'Pools, preços, cotações e suas posições no Telegram, e um aviso quando uma posição sai do intervalo. Cada movimento é assinado na sua própria carteira, nunca pelo bot.',
      'bot.l1': 'Preço, reservas e taxa atual de qualquer pool', 'bot.l2': 'Estime um swap antes de fazer', 'bot.l3': 'As posições de qualquer carteira, lidas da chain',
      'bot.l4': 'Um aviso com o plano quando o intervalo fica para trás', 'bot.l5': 'Um link para assinar o swap na sua própria carteira',
      'bot.join': 'Entre no grupo', 'bot.fine': 'As telas usam valores de exemplo. O bot nunca guarda chaves nem move fundos, e ninguém da NOIRVE vai pedir sua frase-semente.',
      'noir.k': '// 06 — O TOKEN', 'noir.p': 'O token da Noirve chega em breve. O endereço do contrato será publicado primeiro aqui e no X da Noirve. Qualquer anúncio em outro lugar não é nosso.',
      'noir.contract': 'CONTRATO', 'noir.tba': 'A ANUNCIAR',
      'noir.ver': '<b>TESTES · BETA.</b> Os contratos da testnet passam nos testes fuzz e de invariantes. As mudanças próprias da NOIRVE ainda não foram auditadas.',
      'btn.docs': 'Docs', 'btn.agent': 'Agente', 'btn.pnl': 'Cartões PnL', 'btn.contracts': 'Contratos',
      'app.pools': 'Pools', 'app.create': 'Criar', 'app.portfolio': 'Portfólio', 'app.agent': 'Agente', 'app.pnl': 'PnL', 'app.contracts': 'Contratos', 'app.forum': 'Fórum', 'app.docs': 'Docs',
      'app.cw': 'Conectar carteira',
      'app.banner': '<b>BETA · SIMULADOR.</b> Esta tela usa valores de exemplo no seu navegador: sem carteira, sem tokens reais. Os contratos da NOIRVE rodam só na testnet. Abra o <a href="app.html?chain=testnet">modo testnet</a> para testar com tokens de teste gratuitos.',
      'app.footer': 'NOIRVE · o DLMM da Robinhood Chain · BETA<br>Os tokens de ações são emitidos pela Robinhood, não pela NOIRVE. Nada aqui é aconselhamento financeiro.',
      'app.docsnote': 'A documentação abaixo está em inglês.'
    },
    ru: {
      'app.sim': 'Симулятор', 'app.vault': 'Хранилище', 'p5t': 'СИМУЛЯТОР', 'p5d': 'Выберите токен акции, форму и диапазон и прогоните их по реальным ценам Robinhood Chain. Увидите комиссии, убытки и результат простого удержания. Без кошелька и без денег.', 'p6t': 'ХРАНИЛИЩЕ NOIRVE', 'p6d': 'Протокол оставляет себе 5% каждой комиссии. Хранилище задумано так, чтобы возвращать их в те же пулы как ликвидность: каждая сделка делает пул чуть глубже. Оно не совершает обменов и никому не платит.', 'dev': 'В РАЗРАБОТКЕ', 'mani2': 'Доля протокола задумана так, чтобы возвращаться в пулы.',
      'nav.home': 'Главная', 'nav.products': 'Продукты', 'nav.shapes': 'Формы', 'nav.tokens': 'Токены', 'nav.how': 'Как', 'nav.bot': 'Бот',
      'top.launch': 'Открыть приложение', 'top.soon': 'скоро',
      'ca.soon': '$NOIR ещё не запущен. Адрес контракта сначала появится в X.', 'ca.copy': 'Копировать', 'ca.copied': 'Скопировано',
      'load': 'ВХОДИМ ВО ТЬМУ',
      'hero.big': 'ЛИКВИДНОСТЬ<br><em>ВО ТЬМЕ</em>',
      'hero.p': 'Концентрированная ликвидность для токенов акций в Robinhood Chain.<br>Строим тихо. Считаем точно.',
      'mani': 'Noirve — слой ликвидности для токенизированных акций в Robinhood Chain. Каждый пул разбит на ценовые бины, каждая комиссия следует за рынком, а каждый шаг определяете вы.',
      'hint': 'ЛИСТАЙТЕ, ЧТОБЫ РАЗБИТЬ КАМЕНЬ ↓',
      'prod.k': '// 01 — ПРОДУКТЫ', 'beta': 'BETA · ТЕСТНЕТ', 'drag': 'ПОТЯНИТЕ, ЧТОБЫ ПОВЕРНУТЬ',
      'p1t': 'ПУЛЫ NOIRVE', 'p1d': 'Каждый пул разбит на ценовые бины. Обмен идёт по одной фиксированной цене, пока бин не опустеет, затем переходит к следующему. Мелкие сделки цену не двигают.',
      'p2t': 'ФОРМЫ ЛИКВИДНОСТИ', 'p2d': 'Spot, Curve или Bid-Ask. Выберите, где ждёт ваша ликвидность и насколько широк диапазон, — всё по всем бинам одной транзакцией.',
      'p3t': 'ДИНАМИЧЕСКИЕ КОМИССИИ', 'p3d': 'Базовая комиссия плюс переменная, которая растёт с волатильностью и снижается, когда рынок успокаивается. LP зарабатывают больше именно тогда, когда это важно.',
      'p4t': 'АГЕНТ NOIRVE', 'p4d': 'Задайте четыре правила — и агент следит за вашим диапазоном. Когда цена выходит за него, он планирует перенос и ждёт: каждый шаг вы подписываете в своём кошельке. Из приложения, Telegram или любого ИИ-агента через MCP.',
      'sh.k': '// 02 — ФОРМИРУЙТЕ ЛИКВИДНОСТЬ', 'sh.h': 'У каждого бина<br>своя цена.',
      'sh.d': 'Распределите равномерно со Spot, соберите у цены с Curve или ждите по краям с Bid-Ask. Обмены внутри одного бина идут по одной цене: ноль проскальзывания, пока бин не опустеет.',
      'sh.s0': 'Равномерно по всему диапазону. Стабильные комиссии, где бы ни была цена.', 'sh.s1': 'Собрано у цены. Больше всего комиссий, пока рынок рядом.', 'sh.s2': 'Ожидание по краям. Чтобы поймать крупные движения в обе стороны.',
      'fee.k': 'КОМИССИИ СЛЕДУЮТ ЗА РЫНКОМ', 'fee.small': 'Базовая комиссия плюс переменная, растущая с волатильностью и снижающаяся, когда рынок успокаивается. Цифры для примера.',
      'fee.calm': 'Спокойный рынок', 'fee.busy': 'Активный рынок', 'fee.vol': 'Волатильный рынок',
      'tok.k': '// 03 — В МЕНЮ', 'tok.h': 'Токены акций Robinhood, <em>в бинах</em>.', 'tok.p': 'Токенизированные акции в Robinhood Chain в паре с USDG или ETH.',
      'tok.fine': 'Тикеры для иллюстрации. Токены акций выпускает Robinhood, а не Noirve. Сроки появления пулов будут объявлены.',
      'how.k': '// 04 — КАК ЭТО РАБОТАЕТ', 'how.h': 'От двух токенов до живой позиции.', 'how.click': 'НАЖМИТЕ НА КРИСТАЛЛ',
      'st1.n': 'ВЫБЕРИТЕ ПАРУ', 'st1.d': 'Два токена и шаг бина: 0,01% для стабильных пар, до 2% для быстрых. Пул может открыть любой.',
      'st2.n': 'ЗАДАЙТЕ ФОРМУ', 'st2.d': 'Spot, Curve или Bid-Ask по вашему диапазону. Котируемый токен ниже цены, базовый выше, одна транзакция.',
      'st3.n': 'ЗАРАБАТЫВАЙТЕ', 'st3.d': 'Каждый обмен через ваши бины платит вам. Комиссии растут с волатильностью. Выводите в любой момент.',
      'stat.pools': 'ПУЛЫ', 'stat.tvl': 'ОБЩАЯ ЗАБЛОКИРОВАННАЯ СТОИМОСТЬ', 'stat.vol': 'ОБЪЁМ 24Ч', 'stat.fees': 'КОМИССИИ LP 24Ч', 'stat.status': 'СТАТУС', 'stat.launch': 'ПРИ ЗАПУСКЕ',
      'bot.k': '// 05 — БОТ NOIRVE', 'bot.h': 'Следите<br>из чата.',
      'bot.p': 'Пулы, цены, котировки и ваши позиции в Telegram, а также уведомление, когда позиция выходит из диапазона. Каждое действие подписывается в вашем кошельке, а не ботом.',
      'bot.l1': 'Цена, резервы и текущая комиссия любого пула', 'bot.l2': 'Оценка обмена до его совершения', 'bot.l3': 'Позиции любого кошелька, прочитанные из сети',
      'bot.l4': 'Уведомление с планом, когда цена ушла из диапазона', 'bot.l5': 'Ссылка, чтобы подписать обмен в своём кошельке',
      'bot.join': 'Вступить в группу', 'bot.fine': 'На экранах примерные значения. Бот никогда не хранит ключи и не двигает средства, и никто из NOIRVE никогда не спросит вашу сид-фразу.',
      'noir.k': '// 06 — ТОКЕН', 'noir.p': 'Токен Noirve скоро появится. Адрес контракта сначала будет опубликован здесь и в X Noirve. Всё, что объявлено в других местах, — не мы.',
      'noir.contract': 'КОНТРАКТ', 'noir.tba': 'СКОРО',
      'noir.ver': '<b>ТЕСТЫ · BETA.</b> Контракты в тестнете проходят фазз-тесты и тесты инвариантов. Собственные изменения NOIRVE ещё не прошли аудит.',
      'btn.docs': 'Документы', 'btn.agent': 'Агент', 'btn.pnl': 'Карточки PnL', 'btn.contracts': 'Контракты',
      'app.pools': 'Пулы', 'app.create': 'Создать', 'app.portfolio': 'Портфель', 'app.agent': 'Агент', 'app.pnl': 'PnL', 'app.contracts': 'Контракты', 'app.forum': 'Форум', 'app.docs': 'Документы',
      'app.cw': 'Подключить кошелёк',
      'app.banner': '<b>BETA · СИМУЛЯТОР.</b> Здесь примерные значения в вашем браузере: без кошелька и без настоящих токенов. Контракты NOIRVE работают только в тестнете. Откройте <a href="app.html?chain=testnet">режим тестнета</a>, чтобы попробовать их с бесплатными тестовыми токенами.',
      'app.footer': 'NOIRVE · DLMM для Robinhood Chain · BETA<br>Токены акций выпускает Robinhood, а не NOIRVE. Ничто здесь не является финансовым советом.',
      'app.docsnote': 'Документация ниже на английском языке.'
    },
    tr: {
      'app.sim': 'Simülatör', 'app.vault': 'Vault', 'p5t': 'SİMÜLATÖR', 'p5d': 'Bir hisse tokeni, şekil ve aralık seçin; gerçek Robinhood Chain fiyatlarıyla deneyin. Ücretleri, kayıpları ve sadece tutsaydınız ne olacağını görün. Cüzdan yok, para yok.', 'p6t': 'NOIRVE VAULT', 'p6d': 'Protokol her swap ücretinin %5’ini alır. Vault, bunu aynı havuzlara likidite olarak geri koymak için tasarlandı; her işlem havuzu biraz daha derinleştirir. Asla swap yapmaz ve kimseye ödeme yapmaz.', 'dev': 'GELİŞTİRİLİYOR', 'mani2': 'Protokolün payı da havuzlara dönecek şekilde tasarlandı.',
      'nav.home': 'Ana sayfa', 'nav.products': 'Ürünler', 'nav.shapes': 'Şekiller', 'nav.tokens': 'Tokenler', 'nav.how': 'Nasıl', 'nav.bot': 'Bot',
      'top.launch': 'Uygulamayı aç', 'top.soon': 'yakında',
      'ca.soon': '$NOIR henüz çıkmadı. CA önce X üzerinden paylaşılacak.', 'ca.copy': 'Kopyala', 'ca.copied': 'Kopyalandı',
      'load': 'KARANLIĞA GİRİLİYOR',
      'hero.big': 'LİKİDİTE<br><em>KARANLIKTA</em>',
      'hero.p': 'Robinhood Chain hisse tokenleri için yoğunlaştırılmış likidite.<br>Sessizce inşa edildi. Hassas fiyatlandı.',
      'mani': 'Noirve, Robinhood Chain üzerindeki tokenleştirilmiş hisseler için bir likidite katmanıdır. Her havuz fiyat bin’lerine bölünür, her ücret piyasayı izler ve her hamleyi siz şekillendirirsiniz.',
      'hint': 'TAŞI KIRMAK İÇİN KAYDIRIN ↓',
      'prod.k': '// 01 — ÜRÜNLER', 'beta': 'BETA · TESTNET', 'drag': 'DÖNDÜRMEK İÇİN SÜRÜKLEYİN',
      'p1t': 'NOIRVE HAVUZLARI', 'p1d': 'Her havuz fiyat bin’lerine bölünür. Bir swap, bin tükenene kadar tek bir sabit fiyattan gerçekleşir, sonra bir sonrakine geçer. Küçük işlemler fiyatı oynatmaz.',
      'p2t': 'LİKİDİTE ŞEKİLLERİ', 'p2d': 'Spot, Curve veya Bid-Ask. Likiditenizin nerede bekleyeceğini ve aralığın genişliğini seçin; tek işlemle tüm bin’lere dağıtılır.',
      'p3t': 'DİNAMİK ÜCRETLER', 'p3d': 'Bir taban ücret ve volatiliteyle yükselip piyasa sakinleşince düşen değişken bir ücret. LP’ler tam da önemli olduğu anda daha çok kazanır.',
      'p4t': 'NOIRVE AJANI', 'p4d': 'Dört kural belirleyin, ajan aralığınızı izlesin. Fiyat aralıktan çıktığında hamleyi planlar ve bekler: her adımı kendi cüzdanınızda siz imzalarsınız. Uygulamadan, Telegram’dan veya MCP destekli herhangi bir yapay zekâ ajanından.',
      'sh.k': '// 02 — LİKİDİTENİZİ ŞEKİLLENDİRİN', 'sh.h': 'Her bin’in<br>kendi fiyatı.',
      'sh.d': 'Spot ile eşit dağıtın, Curve ile fiyatın yakınında toplayın ya da Bid-Ask ile uçlarda bekleyin. Bir bin içindeki swap’lar tek fiyattan dolar: bin tükenene kadar sıfır kayma.',
      'sh.s0': 'Aralık boyunca eşit. Fiyat nerede olursa olsun istikrarlı ücretler.', 'sh.s1': 'Fiyatın yakınında toplanmış. Piyasa yakın kaldıkça en çok ücret.', 'sh.s2': 'Uçlarda bekler. İki yöndeki büyük hareketleri yakalamak için.',
      'fee.k': 'PİYASAYI İZLEYEN ÜCRETLER', 'fee.small': 'Taban ücret artı volatiliteyle yükselen ve piyasa sakinleşince düşen değişken ücret. Örnek değerler.',
      'fee.calm': 'Sakin piyasa', 'fee.busy': 'Hareketli piyasa', 'fee.vol': 'Dalgalı piyasa',
      'tok.k': '// 03 — MENÜDE', 'tok.h': 'Robinhood hisse tokenleri, <em>bin’lerde</em>.', 'tok.p': 'Robinhood Chain üzerinde tokenleştirilmiş hisseler, USDG veya ETH ile eşleşmiş.',
      'tok.fine': 'Semboller örnek amaçlıdır. Hisse tokenlerini Noirve değil Robinhood çıkarır. Havuzların ne zaman açılacağı duyurulacak.',
      'how.k': '// 04 — NASIL ÇALIŞIR', 'how.h': 'İki tokenden canlı bir pozisyona.', 'how.click': 'BİR KRİSTALE TIKLAYIN',
      'st1.n': 'BİR ÇİFT SEÇİN', 'st1.d': 'İki token ve bir bin adımı: sakin çiftler için %0,01, hızlı hareket edenler için %2’ye kadar. Herkes havuz açabilir.',
      'st2.n': 'ŞEKİL VERİN', 'st2.d': 'Aralığınıza Spot, Curve veya Bid-Ask. Fiyatın altında kote token, üstünde baz token, tek işlem.',
      'st3.n': 'KAZANIN', 'st3.d': 'Bin’lerinizden geçen her swap size ödeme yapar. Ücretler volatiliteyle artar. İstediğiniz zaman çekin.',
      'stat.pools': 'HAVUZLAR', 'stat.tvl': 'TOPLAM KİLİTLİ DEĞER', 'stat.vol': '24S HACİM', 'stat.fees': '24S LP ÜCRETLERİ', 'stat.status': 'DURUM', 'stat.launch': 'ÇIKIŞTA',
      'bot.k': '// 05 — NOIRVE BOTU', 'bot.h': 'Sohbetten<br>takip edin.',
      'bot.p': 'Telegram’da havuzlar, fiyatlar, teklifler ve pozisyonlarınız; pozisyon aralığından çıktığında bir mesaj. Her hamle bot tarafından değil, kendi cüzdanınızda imzalanır.',
      'bot.l1': 'Herhangi bir havuzun fiyatı, rezervleri ve güncel ücreti', 'bot.l2': 'Swap yapmadan önce tahmin', 'bot.l3': 'Herhangi bir cüzdanın pozisyonları, zincirden okunur',
      'bot.l4': 'Aralık geride kaldığında plan içeren bir mesaj', 'bot.l5': 'Swap’ı kendi cüzdanınızda imzalamak için bir bağlantı',
      'bot.join': 'Gruba katıl', 'bot.fine': 'Ekranlarda örnek değerler var. Bot asla anahtar tutmaz veya fon taşımaz ve NOIRVE’den kimse sizden kurtarma ifadenizi istemez.',
      'noir.k': '// 06 — TOKEN', 'noir.p': 'Noirve tokeni yakında geliyor. Kontrat adresi önce burada ve Noirve’nin X hesabında paylaşılacak. Başka bir yerde yapılan duyurular biz değiliz.',
      'noir.contract': 'KONTRAT', 'noir.tba': 'YAKINDA',
      'noir.ver': '<b>TEST · BETA.</b> Testnet kontratları fuzz ve değişmezlik testlerini geçiyor. NOIRVE’nin kendi değişiklikleri henüz denetlenmedi.',
      'btn.docs': 'Belgeler', 'btn.agent': 'Ajan', 'btn.pnl': 'PnL kartları', 'btn.contracts': 'Kontratlar',
      'app.pools': 'Havuzlar', 'app.create': 'Oluştur', 'app.portfolio': 'Portföy', 'app.agent': 'Ajan', 'app.pnl': 'PnL', 'app.contracts': 'Kontratlar', 'app.forum': 'Forum', 'app.docs': 'Belgeler',
      'app.cw': 'Cüzdan bağla',
      'app.banner': '<b>BETA · SİMÜLATÖR.</b> Bu görünüm tarayıcınızda örnek değerler kullanır: cüzdan yok, gerçek token yok. NOIRVE kontratları yalnızca testnet’te çalışıyor. Ücretsiz test tokenleriyle denemek için <a href="app.html?chain=testnet">testnet modunu</a> açın.',
      'app.footer': 'NOIRVE · Robinhood Chain için DLMM · BETA<br>Hisse tokenlerini NOIRVE değil Robinhood çıkarır. Buradaki hiçbir şey yatırım tavsiyesi değildir.',
      'app.docsnote': 'Aşağıdaki belgeler İngilizcedir.'
    },
    vi: {
      'app.sim': 'Mô phỏng', 'app.vault': 'Vault', 'p5t': 'MÔ PHỎNG', 'p5d': 'Chọn một token cổ phiếu, hình dạng và khoảng giá, rồi chạy thử với giá thật trên Robinhood Chain. Xem phí, khoản lỗ và kết quả nếu chỉ nắm giữ. Không cần ví, không cần tiền.', 'p6t': 'NOIRVE VAULT', 'p6d': 'Giao thức giữ 5% mỗi khoản phí swap. Vault được thiết kế để đưa phần đó trở lại chính các pool dưới dạng thanh khoản, nên mỗi giao dịch làm pool sâu hơn một chút. Vault không bao giờ swap và không trả cho ai.', 'dev': 'ĐANG PHÁT TRIỂN', 'mani2': 'Phần phí của giao thức được thiết kế để quay lại các pool.',
      'nav.home': 'Trang chủ', 'nav.products': 'Sản phẩm', 'nav.shapes': 'Hình dạng', 'nav.tokens': 'Token', 'nav.how': 'Cách hoạt động', 'nav.bot': 'Bot',
      'top.launch': 'Mở ứng dụng', 'top.soon': 'sắp có',
      'ca.soon': '$NOIR chưa ra mắt. CA sẽ được đăng trên X trước tiên.', 'ca.copy': 'Sao chép', 'ca.copied': 'Đã sao chép',
      'load': 'BƯỚC VÀO BÓNG TỐI',
      'hero.big': 'THANH KHOẢN<br><em>TRONG BÓNG TỐI</em>',
      'hero.p': 'Thanh khoản tập trung cho token cổ phiếu trên Robinhood Chain.<br>Xây dựng lặng lẽ. Định giá chính xác.',
      'mani': 'Noirve là lớp thanh khoản cho cổ phiếu được token hóa trên Robinhood Chain. Mỗi pool được chia thành các bin giá, mỗi khoản phí theo sát thị trường, và mỗi bước đi do bạn định hình.',
      'hint': 'CUỘN XUỐNG ĐỂ ĐẬP VỠ HÒN ĐÁ ↓',
      'prod.k': '// 01 — SẢN PHẨM', 'beta': 'BETA · TESTNET', 'drag': 'KÉO ĐỂ XOAY',
      'p1t': 'POOL NOIRVE', 'p1d': 'Mỗi pool được chia thành các bin giá. Một lệnh swap khớp ở một mức giá cố định cho đến khi bin cạn, rồi chuyển sang bin tiếp theo. Giao dịch nhỏ không làm giá thay đổi.',
      'p2t': 'HÌNH DẠNG THANH KHOẢN', 'p2d': 'Spot, Curve hoặc Bid-Ask. Chọn nơi thanh khoản của bạn chờ và độ rộng của khoảng giá, triển khai lên mọi bin trong một giao dịch.',
      'p3t': 'PHÍ ĐỘNG', 'p3d': 'Phí cơ bản cộng phí biến đổi tăng theo biến động và giảm khi thị trường dịu lại. LP kiếm nhiều hơn đúng lúc quan trọng nhất.',
      'p4t': 'AGENT NOIRVE', 'p4d': 'Đặt bốn quy tắc và agent sẽ theo dõi khoảng giá của bạn. Khi giá đi ra ngoài, nó lên kế hoạch di chuyển và chờ: bạn tự ký mọi bước trong ví của mình. Dùng từ ứng dụng, Telegram hoặc bất kỳ AI agent nào qua MCP.',
      'sh.k': '// 02 — ĐỊNH HÌNH THANH KHOẢN', 'sh.h': 'Mỗi bin,<br>một mức giá riêng.',
      'sh.d': 'Rải đều với Spot, gom gần giá với Curve, hoặc chờ ở hai đầu với Bid-Ask. Swap trong một bin khớp ở một mức giá: không trượt giá cho đến khi bin cạn.',
      'sh.s0': 'Đều trên cả khoảng giá. Phí ổn định dù giá ở đâu.', 'sh.s1': 'Gom gần giá. Nhiều phí nhất khi thị trường đi gần.', 'sh.s2': 'Chờ ở hai đầu. Để bắt những cú biến động lớn theo cả hai chiều.',
      'fee.k': 'PHÍ THEO SÁT THỊ TRƯỜNG', 'fee.small': 'Phí cơ bản cộng phí biến đổi tăng theo biến động và giảm khi thị trường dịu lại. Số liệu minh họa.',
      'fee.calm': 'Thị trường yên', 'fee.busy': 'Thị trường sôi động', 'fee.vol': 'Thị trường biến động mạnh',
      'tok.k': '// 03 — TRONG THỰC ĐƠN', 'tok.h': 'Token cổ phiếu Robinhood, <em>theo bin</em>.', 'tok.p': 'Cổ phiếu token hóa trên Robinhood Chain, ghép cặp với USDG hoặc ETH.',
      'tok.fine': 'Mã cổ phiếu chỉ để minh họa. Token cổ phiếu do Robinhood phát hành, không phải Noirve. Thời gian mở pool sẽ được thông báo.',
      'how.k': '// 04 — CÁCH HOẠT ĐỘNG', 'how.h': 'Từ hai token đến một vị thế đang chạy.', 'how.click': 'NHẤP VÀO VIÊN PHA LÊ',
      'st1.n': 'CHỌN CẶP', 'st1.d': 'Hai token và một bin step: 0,01% cho cặp ổn định, đến 2% cho cặp biến động nhanh. Ai cũng có thể mở pool.',
      'st2.n': 'ĐỊNH HÌNH', 'st2.d': 'Spot, Curve hoặc Bid-Ask trên khoảng giá của bạn. Token định giá bên dưới giá, token cơ sở bên trên, một giao dịch.',
      'st3.n': 'KIẾM TIỀN', 'st3.d': 'Mỗi lệnh swap đi qua bin của bạn đều trả phí cho bạn. Phí tăng theo biến động. Rút bất cứ lúc nào.',
      'stat.pools': 'POOL', 'stat.tvl': 'TỔNG GIÁ TRỊ KHÓA', 'stat.vol': 'KHỐI LƯỢNG 24H', 'stat.fees': 'PHÍ CHO LP 24H', 'stat.status': 'TRẠNG THÁI', 'stat.launch': 'KHI RA MẮT',
      'bot.k': '// 05 — BOT NOIRVE', 'bot.h': 'Theo dõi<br>qua chat.',
      'bot.p': 'Pool, giá, báo giá và vị thế của bạn trong Telegram, cùng thông báo khi vị thế ra khỏi khoảng giá. Mọi bước đều được ký trong ví của bạn, không bao giờ bởi bot.',
      'bot.l1': 'Giá, dự trữ và phí hiện tại của bất kỳ pool nào', 'bot.l2': 'Ước tính swap trước khi thực hiện', 'bot.l3': 'Vị thế của bất kỳ ví nào, đọc từ chuỗi',
      'bot.l4': 'Thông báo kèm kế hoạch khi giá rời khỏi khoảng của bạn', 'bot.l5': 'Liên kết để ký swap trong ví của bạn',
      'bot.join': 'Tham gia nhóm', 'bot.fine': 'Màn hình dùng giá trị mẫu. Bot không bao giờ giữ khóa hay chuyển tiền, và không ai từ NOIRVE sẽ hỏi cụm từ khôi phục của bạn.',
      'noir.k': '// 06 — TOKEN', 'noir.p': 'Token Noirve sắp ra mắt. Địa chỉ hợp đồng sẽ được đăng ở đây và trên X của Noirve trước tiên. Mọi thông báo ở nơi khác không phải chúng tôi.',
      'noir.contract': 'HỢP ĐỒNG', 'noir.tba': 'SẮP CÓ',
      'noir.ver': '<b>KIỂM THỬ · BETA.</b> Hợp đồng testnet vượt qua kiểm thử fuzz và kiểm thử bất biến. Phần thay đổi riêng của NOIRVE chưa được kiểm toán.',
      'btn.docs': 'Tài liệu', 'btn.agent': 'Agent', 'btn.pnl': 'Thẻ PnL', 'btn.contracts': 'Hợp đồng',
      'app.pools': 'Pool', 'app.create': 'Tạo', 'app.portfolio': 'Danh mục', 'app.agent': 'Agent', 'app.pnl': 'PnL', 'app.contracts': 'Hợp đồng', 'app.forum': 'Diễn đàn', 'app.docs': 'Tài liệu',
      'app.cw': 'Kết nối ví',
      'app.banner': '<b>BETA · MÔ PHỎNG.</b> Màn hình này dùng giá trị mẫu trong trình duyệt của bạn: không ví, không token thật. Hợp đồng NOIRVE chỉ chạy trên testnet. Mở <a href="app.html?chain=testnet">chế độ testnet</a> để thử với token thử nghiệm miễn phí.',
      'app.footer': 'NOIRVE · DLMM cho Robinhood Chain · BETA<br>Token cổ phiếu do Robinhood phát hành, không phải NOIRVE. Không có nội dung nào ở đây là lời khuyên tài chính.',
      'app.docsnote': 'Tài liệu bên dưới bằng tiếng Anh.'
    },
    id: {
      'app.sim': 'Simulator', 'app.vault': 'Vault', 'p5t': 'SIMULATOR', 'p5d': 'Pilih token saham, bentuk, dan rentang, lalu jalankan dengan harga asli Robinhood Chain. Lihat fee, kerugian, dan hasilnya kalau hanya disimpan. Tanpa dompet, tanpa uang.', 'p6t': 'NOIRVE VAULT', 'p6d': 'Protokol mengambil 5% dari setiap fee swap. Vault dirancang untuk mengembalikannya ke pool yang sama sebagai likuiditas, jadi setiap transaksi membuat pool sedikit lebih dalam. Vault tidak pernah swap dan tidak membayar siapa pun.', 'dev': 'DALAM PENGEMBANGAN', 'mani2': 'Bagian fee milik protokol dirancang untuk kembali ke pool.',
      'nav.home': 'Beranda', 'nav.products': 'Produk', 'nav.shapes': 'Bentuk', 'nav.tokens': 'Token', 'nav.how': 'Cara kerja', 'nav.bot': 'Bot',
      'top.launch': 'Buka aplikasi', 'top.soon': 'segera',
      'ca.soon': '$NOIR belum diluncurkan. CA akan diumumkan pertama kali di X.', 'ca.copy': 'Salin', 'ca.copied': 'Tersalin',
      'load': 'MEMASUKI KEGELAPAN',
      'hero.big': 'LIKUIDITAS<br><em>DALAM GELAP</em>',
      'hero.p': 'Likuiditas terkonsentrasi untuk token saham Robinhood Chain.<br>Dibangun diam-diam. Harga yang presisi.',
      'mani': 'Noirve adalah lapisan likuiditas untuk saham yang ditokenisasi di Robinhood Chain. Setiap pool dibagi menjadi bin harga, setiap fee mengikuti pasar, dan setiap langkah kamu yang menentukan.',
      'hint': 'GULIR UNTUK MEMECAH BATU ↓',
      'prod.k': '// 01 — PRODUK', 'beta': 'BETA · TESTNET', 'drag': 'GESER UNTUK MEMUTAR',
      'p1t': 'POOL NOIRVE', 'p1d': 'Setiap pool dibagi menjadi bin harga. Swap terisi di satu harga tetap sampai bin habis, lalu pindah ke bin berikutnya. Transaksi kecil tidak menggerakkan harga.',
      'p2t': 'BENTUK LIKUIDITAS', 'p2d': 'Spot, Curve atau Bid-Ask. Pilih di mana likuiditasmu menunggu dan seberapa lebar rentangnya, dipasang ke semua bin dalam satu transaksi.',
      'p3t': 'FEE DINAMIS', 'p3d': 'Fee dasar ditambah fee variabel yang naik saat volatilitas tinggi dan turun saat pasar tenang. LP mendapat lebih banyak tepat saat paling dibutuhkan.',
      'p4t': 'AGEN NOIRVE', 'p4d': 'Atur empat aturan dan agen akan memantau rentangmu. Saat harga keluar, agen menyusun rencana lalu menunggu: setiap langkah kamu tanda tangani sendiri di dompetmu. Bisa dari aplikasi, Telegram, atau agen AI mana pun lewat MCP.',
      'sh.k': '// 02 — BENTUK LIKUIDITASMU', 'sh.h': 'Setiap bin,<br>harganya sendiri.',
      'sh.d': 'Sebar rata dengan Spot, kumpulkan dekat harga dengan Curve, atau tunggu di ujung dengan Bid-Ask. Swap dalam satu bin terisi di satu harga: tanpa slippage sampai bin habis.',
      'sh.s0': 'Rata di seluruh rentang. Fee stabil di mana pun harga berada.', 'sh.s1': 'Terkumpul dekat harga. Fee terbanyak selama pasar tetap dekat.', 'sh.s2': 'Menunggu di ujung. Dibuat untuk menangkap gerakan besar ke dua arah.',
      'fee.k': 'FEE YANG MENGIKUTI PASAR', 'fee.small': 'Fee dasar ditambah fee variabel yang naik bersama volatilitas dan turun saat pasar tenang. Angka contoh.',
      'fee.calm': 'Pasar tenang', 'fee.busy': 'Pasar ramai', 'fee.vol': 'Pasar bergejolak',
      'tok.k': '// 03 — DI MENU', 'tok.h': 'Token saham Robinhood, <em>dalam bin</em>.', 'tok.p': 'Saham yang ditokenisasi di Robinhood Chain, dipasangkan dengan USDG atau ETH.',
      'tok.fine': 'Ticker hanya ilustrasi. Token saham diterbitkan oleh Robinhood, bukan Noirve. Ketersediaan pool akan diumumkan.',
      'how.k': '// 04 — CARA KERJA', 'how.h': 'Dari dua token menjadi posisi yang aktif.', 'how.click': 'KLIK KRISTAL UNTUK MELIHAT',
      'st1.n': 'PILIH PASANGAN', 'st1.d': 'Dua token dan satu bin step: 0,01% untuk pasangan stabil, sampai 2% untuk yang bergerak cepat. Siapa pun bisa membuka pool.',
      'st2.n': 'BENTUK', 'st2.d': 'Spot, Curve atau Bid-Ask di rentangmu. Token quote di bawah harga, token base di atas, satu transaksi.',
      'st3.n': 'DAPATKAN FEE', 'st3.d': 'Setiap swap yang melewati bin-mu membayarmu. Fee naik bersama volatilitas. Tarik kapan saja.',
      'stat.pools': 'POOL', 'stat.tvl': 'TOTAL NILAI TERKUNCI', 'stat.vol': 'VOLUME 24J', 'stat.fees': 'FEE KE LP 24J', 'stat.status': 'STATUS', 'stat.launch': 'SAAT PELUNCURAN',
      'bot.k': '// 05 — BOT NOIRVE', 'bot.h': 'Pantau dari<br>chat.',
      'bot.p': 'Pool, harga, estimasi, dan posisimu di Telegram, plus pesan saat posisi keluar dari rentangnya. Setiap langkah ditandatangani di dompetmu sendiri, tidak pernah oleh bot.',
      'bot.l1': 'Harga, cadangan, dan fee saat ini untuk pool mana pun', 'bot.l2': 'Estimasi swap sebelum kamu melakukannya', 'bot.l3': 'Posisi dompet mana pun, dibaca dari chain',
      'bot.l4': 'Pesan berisi rencana saat rentangmu tertinggal', 'bot.l5': 'Link untuk menandatangani swap di dompetmu sendiri',
      'bot.join': 'Gabung grup', 'bot.fine': 'Tampilan memakai nilai contoh. Bot tidak pernah memegang kunci atau memindahkan dana, dan tidak ada orang NOIRVE yang akan meminta seed phrase-mu.',
      'noir.k': '// 06 — TOKEN', 'noir.p': 'Token Noirve segera hadir. Alamat kontraknya akan diumumkan pertama kali di sini dan di X Noirve. Pengumuman di tempat lain bukan dari kami.',
      'noir.contract': 'KONTRAK', 'noir.tba': 'SEGERA',
      'noir.ver': '<b>PENGUJIAN · BETA.</b> Kontrak testnet lulus uji fuzz dan uji invarian. Perubahan milik NOIRVE sendiri belum diaudit.',
      'btn.docs': 'Dokumen', 'btn.agent': 'Agen', 'btn.pnl': 'Kartu PnL', 'btn.contracts': 'Kontrak',
      'app.pools': 'Pool', 'app.create': 'Buat', 'app.portfolio': 'Portofolio', 'app.agent': 'Agen', 'app.pnl': 'PnL', 'app.contracts': 'Kontrak', 'app.forum': 'Forum', 'app.docs': 'Dokumen',
      'app.cw': 'Hubungkan dompet',
      'app.banner': '<b>BETA · SIMULATOR.</b> Tampilan ini memakai nilai contoh di browsermu: tanpa dompet, tanpa token sungguhan. Kontrak NOIRVE baru berjalan di testnet. Buka <a href="app.html?chain=testnet">mode testnet</a> untuk mencobanya dengan token uji gratis.',
      'app.footer': 'NOIRVE · DLMM untuk Robinhood Chain · BETA<br>Token saham diterbitkan oleh Robinhood, bukan NOIRVE. Tidak ada isi di sini yang merupakan saran keuangan.',
      'app.docsnote': 'Dokumentasi di bawah ini berbahasa Inggris.'
    }
  };

  // ---------- language choice: ?lang= > saved > browser > English ----------
  const codes = LANGS.map(l => l[0]);
  let lang = 'en';
  try {
    const q = new URLSearchParams(location.search).get('lang');
    const saved = localStorage.getItem('noirve-lang');
    const nav = (navigator.languages || [navigator.language || 'en']).map(x => String(x).slice(0, 2).toLowerCase());
    if (q && codes.includes(q)) { lang = q; localStorage.setItem('noirve-lang', q); }
    else if (saved && codes.includes(saved)) lang = saved;
    else lang = nav.find(c => codes.includes(c)) || 'en';
  } catch (e) {}
  document.documentElement.lang = lang;

  const T = (k, fb) => (D[lang] && D[lang][k]) || D.en[k] || fb || k;
  const setLang = c => { try { localStorage.setItem('noirve-lang', c); } catch (e) {} const u = new URL(location.href); u.searchParams.delete('lang'); location.href = u.toString(); };

  // ---------- icons ----------
  const I = {
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.4L6.4 22H3.3l7.3-8.3L1 2h6.4l4.4 5.9L18.9 2zm-1.1 18h1.7L6.3 3.9H4.5L17.8 20z"/></svg>',
    tg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13.2l-4.7-1.5c-1-.3-1-1 .2-1.5L20.5 3c.9-.3 1.6.2 1.4 1.3z"/></svg>',
    gh: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5a10.5 10.5 0 0 0-3.3 20.5c.5.1.7-.2.7-.5v-1.8c-2.9.6-3.5-1.4-3.5-1.4-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1 .1 1.6 1.1 1.6 1.1.9 1.6 2.5 1.1 3.1.9.1-.7.4-1.1.7-1.4-2.3-.3-4.8-1.2-4.8-5.2 0-1.1.4-2.1 1.1-2.8-.1-.3-.5-1.4.1-2.8 0 0 .9-.3 2.9 1.1a10 10 0 0 1 5.2 0c2-1.4 2.9-1.1 2.9-1.1.6 1.4.2 2.5.1 2.8.7.7 1.1 1.7 1.1 2.8 0 4-2.5 4.9-4.8 5.2.4.3.7 1 .7 2v2.9c0 .3.2.6.7.5A10.5 10.5 0 0 0 12 1.5z"/></svg>',
    globe: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9.2"/><path d="M2.8 12h18.4M12 2.8c2.6 2.7 3.9 5.8 3.9 9.2s-1.3 6.5-3.9 9.2M12 2.8C9.4 5.5 8.1 8.6 8.1 12s1.3 6.5 3.9 9.2"/></svg>',
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="8.5" y="8.5" width="11" height="11" rx="2.2"/><path d="M15.5 8.5V6.7c0-1.2-1-2.2-2.2-2.2H6.7c-1.2 0-2.2 1-2.2 2.2v6.6c0 1.2 1 2.2 2.2 2.2h1.8"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h15M13 6l6 6-6 6"/></svg>'
  };

  // ---------- shared styles ----------
  const css = `
  .nvbar{display:flex;gap:8px;align-items:center}
  .nvi{width:40px;height:40px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:#16171c;color:#e9ebf0;border:1px solid rgba(255,255,255,.08);text-decoration:none;cursor:pointer;transition:.2s;flex:0 0 auto;position:relative}
  .nvi svg{width:17px;height:17px;fill:currentColor}
  .nvi:hover{background:#262830;color:#fff}
  .nvi.off{opacity:.45;cursor:default}
  .nvi.off:hover{background:#16171c}
  .nvlang{position:relative}
  .nvlb{height:40px;border-radius:999px;padding:0 14px;display:inline-flex;align-items:center;gap:7px;background:#16171c;color:#e9ebf0;border:1px solid rgba(255,255,255,.08);font:600 12px 'JetBrains Mono',monospace;cursor:pointer;letter-spacing:.04em}
  .nvlb svg{width:16px;height:16px}
  .nvlb:hover{background:#262830}
  .nvmenu{position:absolute;right:0;top:46px;min-width:190px;background:#111216;border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:6px;display:none;z-index:100;box-shadow:0 18px 40px rgba(0,0,0,.35)}
  .nvlang.open .nvmenu{display:block}
  .nvmenu button{display:flex;justify-content:space-between;width:100%;background:none;border:0;color:#d9dbe2;font:500 13px system-ui,sans-serif;padding:9px 11px;border-radius:9px;cursor:pointer;text-align:left}
  .nvmenu button span{font:600 10.5px 'JetBrains Mono',monospace;color:#7d828e}
  .nvmenu button:hover,.nvmenu button.on{background:#1f2128;color:#fff}
  .nvmenu button.on span{color:#e6c27a}
  .nvgo{height:40px;border-radius:999px;padding:0 18px;display:inline-flex;align-items:center;gap:9px;background:#16171c;color:#fff;border:1px solid rgba(255,255,255,.08);font:600 13px system-ui,sans-serif;text-decoration:none;white-space:nowrap}
  .nvgo svg{width:16px;height:16px}
  .nvgo:hover{background:#e6c27a;color:#07080c}
  .nvtip{position:absolute;top:46px;left:50%;transform:translateX(-50%);background:#111216;color:#d9dbe2;font:500 11px system-ui,sans-serif;padding:5px 9px;border-radius:7px;white-space:nowrap;opacity:0;pointer-events:none;transition:.15s}
  .nvi:hover .nvtip{opacity:1}
  .nvca{display:inline-flex;align-items:center;gap:14px;background:#111216;border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:12px 12px 12px 20px;max-width:100%;pointer-events:auto;box-shadow:0 12px 34px rgba(0,0,0,.18)}
  .nvca b{font:800 15px 'JetBrains Mono',monospace;color:#e6c27a;letter-spacing:.08em}
  .nvca code{font:500 15px 'JetBrains Mono',monospace;color:#e9ebf0;letter-spacing:.01em;overflow-wrap:anywhere;text-align:left}
  .nvca .soon{font:500 13px system-ui,sans-serif;color:#b9bdc7;text-align:left}
  .nvca button{width:38px;height:38px;flex:0 0 auto;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:#1c1e24;color:#d9dbe2;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}
  .nvca button svg{width:17px;height:17px}
  .nvca button:hover{background:#e6c27a;color:#07080c}
  .nvca button.ok{background:#e6c27a;color:#07080c}
  @media(max-width:820px){.nvi,.nvlb,.nvgo{height:34px}.nvi{width:34px}.nvi svg{width:14px;height:14px}.nvlb{padding:0 10px;font-size:11px}.nvgo{padding:0 12px;font-size:12px}.nvgo span{display:none}
    .nvca{gap:10px;padding:9px 9px 9px 14px;border-radius:13px}.nvca b{font-size:12px}.nvca code{font-size:11.5px}.nvca .soon{font-size:11.5px}.nvca button{width:32px;height:32px}}
  @media(max-width:420px){.nvbar .nvi.gh{display:none}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // ---------- builders ----------
  const icon = (k, href, label) => href
    ? `<a class="nvi ${k}" href="${href}" target="_blank" rel="noopener" aria-label="${label}">${I[k]}</a>`
    : `<span class="nvi ${k} off" aria-label="${label}">${I[k]}<span class="nvtip">${label}: ${T('top.soon')}</span></span>`;

  function bar(launchHref) {
    const cur = lang.toUpperCase();
    return `<div class="nvbar">${icon('x', CFG.X, 'X')}${icon('tg', CFG.TG, 'Telegram')}${icon('gh', CFG.GH, 'GitHub')}
      <div class="nvlang"><button class="nvlb" type="button" aria-haspopup="true">${I.globe}${cur}</button>
      <div class="nvmenu">${LANGS.map(([c, n]) => `<button type="button" data-l="${c}" class="${c === lang ? 'on' : ''}">${n}<span>${c.toUpperCase()}</span></button>`).join('')}</div></div>
      ${launchHref ? `<a class="nvgo" href="${launchHref}"><span>${T('top.launch')}</span>${I.arrow}</a>` : ''}</div>`;
  }

  function wireBar(root) {
    const l = root.querySelector('.nvlang');
    if (!l) return;
    l.querySelector('.nvlb').addEventListener('click', e => { e.stopPropagation(); l.classList.toggle('open'); });
    l.querySelectorAll('.nvmenu button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.l)));
    document.addEventListener('click', () => l.classList.remove('open'));
  }

  function caBox() {
    if (!CFG.CA) return `<div class="nvca"><b>CA</b><span class="soon">${T('ca.soon')}</span></div>`;
    return `<div class="nvca"><b>CA</b><code>${CFG.CA}</code><button type="button" class="nvcopy" title="${T('ca.copy')}" aria-label="${T('ca.copy')}">${I.copy}</button></div>`;
  }

  function wireCa(root) {
    const b = root.querySelector('.nvcopy');
    if (!b) return;
    b.addEventListener('click', e => {
      e.stopPropagation();
      const done = () => { b.classList.add('ok'); b.title = T('ca.copied'); setTimeout(() => { b.classList.remove('ok'); b.title = T('ca.copy'); }, 1600); };
      if (navigator.clipboard) navigator.clipboard.writeText(CFG.CA).then(done, () => {});
      else { const t = document.createElement('textarea'); t.value = CFG.CA; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); done(); }
    });
  }

  // apply helper: [selector, key, html?]
  function apply(list) {
    list.forEach(([sel, k, html]) => document.querySelectorAll(sel).forEach(el => { if (html) el.innerHTML = T(k); else el.textContent = T(k); }));
  }

  window.NV = { CFG, LANGS, lang, T, setLang, bar, wireBar, caBox, wireCa, apply, I };
})();
