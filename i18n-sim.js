/* NOIRVE app translations for the Simulator and Vault pages. Loaded before i18n-app.js, which merges it.
   One string per line, same order in every language. The last lines are templates for text with numbers. */
(function () {
  const RE = [/^(\d+) days$/, /^(±[\d.]+%) · (\d+) bins$/, /^(±[\d.]+%) · (\d+) bins \(most this bin step allows\)$/, /^(\d+) bin fills$/, /^includes (\$[\d.,]+) to move$/, /^(\d+) moves$/,
    /^((?!SAMPLE)[A-Z]{2,6}) PRICE$/, /^([A-Z]+ \/ USDG) · (\S+) to (\S+)$/, /^(.+ UTC) · pool (\$[\d.,]+) · hold (\$[\d.,]+)$/, /^([\d.]+%) · fee ([\d.]+%)$/,
    /^Live prices, loaded (\d\d:\d\d) UTC$/, /^Saved prices, up to (\S+) UTC$/, /^Put into pools after (\d+) days$/, /^(.+) is now liquidity in the pools\.$/, /^Get ([\d,]+ t[A-Z]+)$/, /^([\d,]+ t[A-Z]+) added to your wallet\.$/];
  const EN = `// SIMULATOR · REAL PAST PRICES
Try it on the past
Pick a stock token, a shape and a range, and see what that position would have done on real Robinhood Chain prices. No wallet, no money.
Loading prices…
The prices did not load. Check your connection and open this page again.
price
your range
Value of the position
in the pool, with fees
just holding the same tokens
Stock token
Period
Deposit
Move the range when the price leaves it
SAME RANGE, EACH SHAPE
FEES
IN RANGE
RESULT
VS HOLDING
How this is worked out
Prices are real.
Hourly candles from
, a live pool on Robinhood Chain. Source: GeckoTerminal.
The position is not.
NOIRVE has no mainnet pools. This is what the bin maths gives for that price path. It assumes traders keep the pool in line with the market; a pool nobody trades earns nothing.
Fees.
The base fee of the bin step, 95% to you. The variable fee is left out. Trades inside an hour that end where they started are not in the data, so they earn nothing here.
Half and half.
The deposit starts as half stock token, half USDG. Moving the range pays the pool fee on the part that has to be swapped. Gas is not counted.
The past is not a forecast.
A setup that did well here can lose money next week.
Put in:
In the pool, with fees:
Just holding the same tokens:
Pool compared with holding:
FEES EARNED
PRICE AND MIX
what the price did to it
TIME IN RANGE
outside it earns nothing
over the period
Loading live prices…
// VAULT · IN DEVELOPMENT
Every trade leaves something behind
NOIRVE keeps 5% of each swap fee. The Vault is built to put that share back into the same pools as liquidity, so the pools get deeper as people trade.
TESTNET ONLY · NOT AUDITED
A swap pays a fee
95% goes to the people providing liquidity. 5% goes to the Vault.
The Vault collects it
It arrives as the two tokens of that pool: the stock token and USDG or ETH.
It goes back as liquidity
Stock tokens into the bins above the price, the other token into the bins below. Nothing is bought or sold.
The pool gets deeper
Bigger trades fit with less price impact, and the Vault’s bins earn fees too.
The Vault contract is not on this network yet.
Try the loop in the simulator
HOW MUCH WOULD THAT BE?
Trading volume per day ·
Average swap fee ·
Days ·
Then the stock prices move ·
Arithmetic, not a forecast. You choose every number. NOIRVE has no mainnet volume today. It assumes half the Vault is stock tokens, and leaves out fees the Vault earns and losses from the mix changing.
THE RULES IN THE CONTRACT
Swap tokens
Never. There is no swap function.
Pay holders
No. There is no claim. Holding $NOIR gives no right to the Vault.
Collect fees
Anyone can call it. The fees can only go to the Vault.
Place or move
Only the keeper or the owner. Placing also needs the price to be close to its own 10-minute average.
Take tokens out
Only the owner, after a public 7-day wait on chain.
The Vault can lose value. Stock tokens can fall, and a pool position can end up worth less than the tokens put in. The owner is trusted to run it: until that is a multisig, one key controls it.
TRY THE LOOP · SAMPLE TRADES IN YOUR BROWSER
SAMPLE TRADES
in stock pools
FEES WAITING
collected, not placed
VAULT LIQUIDITY
working in the pools
SHARE OF POOLS
of sample liquidity
Run 200 sample trades
Put the fees back to work
WAITING
PLACED BY THE VAULT
Run some trades first. Each one pays a fee, and 5% of it shows up here.
200 sample trades done.
Swap fees per day
To the Vault per day
Worth after the price move
Receives the 5% protocol share and puts it back into the pools as liquidity. Pays nobody; tokens leave only after a public 7-day wait.
THE STOCK VAULT
The $NOIR pool trades against a stock token instead of dollars. So its fees arrive as two things: stock tokens and $NOIR.
Stock tokens are kept
They go into the Stock Vault and stay there. Anyone can read the balance on chain.
$NOIR is burned
It goes to an address nobody can use, so it can never be sold again.
Nothing is bought
The fees already arrive as those two tokens. A quarter of each swap fee in this pool goes into this loop.
IN THE STOCK VAULT
BURNED
WAITING IN THE POOL
Planned for $NOIR, which has not launched. What runs today is on testnet, with tokens that have no value. The first trades were test trades by NOIRVE.
Holding $NOIR gives no right to the Stock Vault, and burning tokens does not mean a price goes up. The owner can take stock tokens out after a public 30-day wait on chain. Not audited.
Open the $NOIR test pool
See it on testnet
Keeps the stock tokens that $NOIR pool fees bring in. Pays nobody; tokens leave only after a public 30-day wait.
TEST TOKENS
These tokens have no value. Each click is one transaction that you approve in your wallet. Gas is paid in testnet ETH.
Get testnet ETH from the Robinhood Chain faucet ↗
Collect the waiting fees
Anyone can press this. You only pay the gas. The contract sends the stock tokens to the Stock Vault and burns the $NOIR. None of it goes to you.
Collecting fees…
Collected. The numbers are updated.`;
  const TR = {
    id: `// SIMULATOR · HARGA MASA LALU ASLI
Coba di harga masa lalu
Pilih token saham, bentuk, dan rentang, lalu lihat apa yang akan terjadi pada posisi itu di harga asli Robinhood Chain. Tanpa dompet, tanpa uang.
Memuat harga…
Harga gagal dimuat. Periksa koneksimu lalu buka halaman ini lagi.
harga
rentangmu
Nilai posisi
di pool, termasuk fee
hanya memegang token yang sama
Token saham
Periode
Setoran
Pindahkan rentang saat harga keluar darinya
RENTANG SAMA, TIAP BENTUK
FEE
DALAM RENTANG
HASIL
VS MEMEGANG
Cara menghitungnya
Harganya asli.
Candle per jam dari
, pool yang aktif di Robinhood Chain. Sumber: GeckoTerminal.
Posisinya tidak.
NOIRVE belum punya pool di mainnet. Ini hasil hitungan bin untuk jalur harga tersebut. Anggapannya, trader menjaga pool tetap sejalan dengan pasar; pool yang tidak dipakai siapa pun tidak menghasilkan apa-apa.
Fee.
Fee dasar dari bin step, 95% untukmu. Fee variabel tidak dihitung. Trading dalam satu jam yang berakhir di harga semula tidak ada di data, jadi di sini tidak menghasilkan apa-apa.
Separuh-separuh.
Setoran dimulai dengan separuh token saham dan separuh USDG. Memindahkan rentang membayar fee pool untuk bagian yang harus di-swap. Gas tidak dihitung.
Masa lalu bukan ramalan.
Pengaturan yang bagus di sini bisa rugi minggu depan.
Disetor:
Di pool, termasuk fee:
Hanya memegang token yang sama:
Pool dibanding memegang:
FEE DIDAPAT
HARGA DAN CAMPURAN
pengaruh harga terhadapnya
WAKTU DALAM RENTANG
di luar itu tidak menghasilkan
selama periode ini
Memuat harga langsung…
// VAULT · DALAM PENGEMBANGAN
Setiap trading meninggalkan sesuatu
NOIRVE menyimpan 5% dari setiap fee swap. Vault dirancang untuk mengembalikan bagian itu ke pool yang sama sebagai likuiditas, sehingga pool makin dalam seiring orang bertransaksi.
HANYA TESTNET · BELUM DIAUDIT
Swap membayar fee
95% untuk penyedia likuiditas. 5% masuk ke Vault.
Vault mengumpulkannya
Bentuknya dua token dari pool itu: token saham dan USDG atau ETH.
Kembali sebagai likuiditas
Token saham masuk ke bin di atas harga, token satunya ke bin di bawah harga. Tidak ada yang dibeli atau dijual.
Pool makin dalam
Trading lebih besar bisa masuk dengan dampak harga lebih kecil, dan bin milik Vault juga mendapat fee.
Kontrak Vault belum ada di jaringan ini.
Coba alurnya di simulator
JADI BERAPA JUMLAHNYA?
Volume trading per hari ·
Rata-rata fee swap ·
Hari ·
Lalu harga saham bergerak ·
Ini hitungan, bukan ramalan. Semua angka kamu yang pilih. NOIRVE belum punya volume mainnet. Anggapannya separuh isi Vault adalah token saham; fee yang didapat Vault dan rugi karena perubahan campuran tidak dihitung.
ATURAN DI DALAM KONTRAK
Menukar token
Tidak pernah. Tidak ada fungsi swap.
Membayar pemegang
Tidak. Tidak ada klaim. Memegang $NOIR tidak memberi hak atas Vault.
Mengumpulkan fee
Siapa pun bisa memanggilnya. Fee hanya bisa masuk ke Vault.
Memasang atau memindah
Hanya pengelola atau pemilik. Memasang juga butuh harga yang dekat dengan rata-rata 10 menitnya sendiri.
Mengeluarkan token
Hanya pemilik, setelah masa tunggu 7 hari yang terlihat publik di chain.
Nilai Vault bisa turun. Token saham bisa jatuh, dan posisi di pool bisa bernilai lebih kecil dari token yang dimasukkan. Pemilik dipercaya untuk menjalankannya: selama belum memakai multisig, satu kunci mengendalikannya.
COBA ALURNYA · TRADING CONTOH DI BROWSERMU
TRADING CONTOH
di pool saham
FEE MENUNGGU
terkumpul, belum dipasang
LIKUIDITAS VAULT
bekerja di pool
BAGIAN DARI POOL
dari likuiditas contoh
Jalankan 200 trading contoh
Pasang lagi fee-nya ke pool
MENUNGGU
DIPASANG OLEH VAULT
Jalankan trading dulu. Setiap trading membayar fee, dan 5%-nya muncul di sini.
200 trading contoh selesai.
Fee swap per hari
Masuk ke Vault per hari
Nilainya setelah harga bergerak
Menerima bagian protokol 5% dan mengembalikannya ke pool sebagai likuiditas. Tidak membayar siapa pun; token hanya keluar setelah masa tunggu publik 7 hari.
VAULT SAHAM
Pool $NOIR dipasangkan dengan token saham, bukan dolar. Jadi fee-nya datang dalam dua bentuk: token saham dan $NOIR.
Token saham disimpan
Masuk ke Vault Saham dan tetap di sana. Siapa pun bisa membaca saldonya di chain.
$NOIR dibakar
Dikirim ke alamat yang tidak bisa dipakai siapa pun, jadi tidak bisa dijual lagi.
Tidak ada yang dibeli
Fee-nya memang sudah datang sebagai dua token itu. Seperempat dari setiap fee swap di pool ini masuk ke alur ini.
DI VAULT SAHAM
DIBAKAR
MENUNGGU DI POOL
Direncanakan untuk $NOIR, yang belum diluncurkan. Yang berjalan sekarang ada di testnet, dengan token tanpa nilai. Trading pertamanya adalah trading uji coba oleh NOIRVE.
Memegang $NOIR tidak memberi hak atas Vault Saham, dan membakar token tidak berarti harga naik. Pemilik bisa mengeluarkan token saham setelah masa tunggu 30 hari yang terlihat publik di chain. Belum diaudit.
Buka pool uji $NOIR
Lihat di testnet
Menyimpan token saham dari fee pool $NOIR. Tidak membayar siapa pun; token hanya keluar setelah masa tunggu publik 30 hari.
TOKEN UJI
Token ini tidak bernilai. Setiap klik adalah satu transaksi yang kamu setujui di dompetmu. Gas dibayar dengan ETH testnet.
Ambil ETH testnet dari faucet Robinhood Chain ↗
Kumpulkan fee yang menunggu
Siapa pun boleh menekan ini. Kamu hanya membayar gas. Kontrak mengirim token saham ke Vault Saham dan membakar $NOIR. Tidak ada yang masuk ke kamu.
Mengumpulkan fee…
Terkumpul. Angkanya sudah diperbarui.
{1} hari
{1} · {2} bin
{1} · {2} bin (maksimal untuk bin step ini)
{1} bin terisi
termasuk {1} untuk pindah
{1} kali pindah
HARGA {1}
{1} · {2} sampai {3}
{1} · pool {2} · pegang {3}
{1} · fee {2}
Harga langsung, dimuat {1} UTC
Harga tersimpan, sampai {1} UTC
Masuk ke pool setelah {1} hari
{1} sekarang jadi likuiditas di pool.
Ambil {1}
{1} masuk ke dompetmu.`,
    zh: `// 模拟器 · 真实历史价格
用过去的行情试一试
选择一个股票代币、形状和范围，看看该仓位在 Robinhood Chain 真实价格下会怎样。无需钱包，无需资金。
正在加载价格…
价格未能加载。请检查网络后重新打开此页面。
价格
你的范围
仓位价值
在池子中，含手续费
只持有相同代币
股票代币
时间段
存入
价格离开范围时移动范围
相同范围，各种形状
手续费
在范围内
结果
对比持有
计算方法
价格是真实的。
每小时 K 线来自
，Robinhood Chain 上的一个真实池子。来源：GeckoTerminal。
仓位不是。
NOIRVE 没有主网池子。这是区间算法在该价格走势下得出的结果。它假设交易者会让池子与市场保持一致；没有人交易的池子不会有任何收益。
手续费。
按 bin step 的基础手续费计算，95% 归你。未计入可变手续费。一小时内回到起点的交易不在数据中，因此这里不产生收益。
各占一半。
存入时一半是股票代币，一半是 USDG。移动范围时，需要兑换的部分要支付池子手续费。未计入 gas。
过去不代表未来。
在这里表现好的设置，下周也可能亏钱。
投入：
在池子中，含手续费：
只持有相同代币：
池子对比持有：
已赚手续费
价格与构成
价格对它的影响
在范围内的时间
范围外没有收益
整个时间段
正在加载实时价格…
// 金库 · 开发中
每笔交易都会留下一点
NOIRVE 保留每笔兑换手续费的 5%。金库的设计是把这部分作为流动性放回同一个池子，让池子随着交易越来越深。
仅测试网 · 未审计
兑换支付手续费
95% 归流动性提供者，5% 进入金库。
金库收取
收到的是该池子的两种代币：股票代币和 USDG 或 ETH。
作为流动性放回
股票代币放入价格上方的区间，另一种代币放入下方的区间。不买也不卖。
池子更深
更大的交易对价格影响更小，金库的区间也能赚取手续费。
金库合约尚未部署到此网络。
在模拟器中试试这个循环
那会是多少？
每日交易量 ·
平均兑换手续费 ·
天数 ·
然后股票价格变动 ·
这是算术，不是预测。每个数字都由你选择。NOIRVE 目前没有主网交易量。假设金库一半是股票代币，未计入金库赚取的手续费和构成变化带来的损失。
合约中的规则
兑换代币
从不。没有兑换函数。
向持有者付款
不会。没有领取功能。持有 $NOIR 不代表对金库拥有任何权利。
收取手续费
任何人都可以调用。手续费只能进入金库。
放置或移动
只有管理员或所有者。放置时价格还必须接近其自身的 10 分钟均价。
取出代币
只有所有者，且须在链上公开等待 7 天之后。
金库可能贬值。股票代币可能下跌，池子仓位的价值也可能低于投入的代币。所有者受托运行金库：在改用多签之前，由一把密钥控制。
试试这个循环 · 浏览器中的示例交易
示例交易
在股票池子中
待处理手续费
已收取，未放置
金库流动性
在池子中运作
占池子比例
占示例流动性
运行 200 笔示例交易
把手续费放回池子
等待中
金库已放置
先运行一些交易。每笔都会支付手续费，其中 5% 会显示在这里。
200 笔示例交易已完成。
每日兑换手续费
每日进入金库
价格变动后的价值
接收 5% 的协议份额，并作为流动性放回池子。不向任何人付款；代币只有在公开等待 7 天后才能离开。
股票金库
$NOIR 池子以股票代币而不是美元配对，所以手续费以两种形式到来：股票代币和 $NOIR。
股票代币被保留
它们进入股票金库并留在那里。任何人都可以在链上查看余额。
$NOIR 被销毁
它被发送到无人能使用的地址，因此再也无法出售。
不买入任何东西
手续费本来就以这两种代币到来。该池子每笔兑换手续费的四分之一进入这个循环。
股票金库中
已销毁
在池子中等待
这是为 $NOIR 规划的，$NOIR 尚未发行。目前只在测试网运行，代币没有价值。最初的交易是 NOIRVE 的测试交易。
持有 $NOIR 不代表对股票金库拥有任何权利，销毁代币也不意味着价格上涨。所有者可在链上公开等待 30 天后取出股票代币。未审计。
打开 $NOIR 测试池子
在测试网查看
保留 $NOIR 池子手续费带来的股票代币。不向任何人付款；代币只有在公开等待 30 天后才能离开。
测试代币
这些代币没有价值。每次点击都是一笔需要你在钱包中批准的交易。Gas 用测试网 ETH 支付。
从 Robinhood Chain 水龙头领取测试网 ETH ↗
收取等待中的手续费
任何人都可以点击，你只需支付 gas。合约会把股票代币送入股票金库并销毁 $NOIR。你不会得到其中任何部分。
正在收取手续费…
已收取，数字已更新。
{1} 天
{1} · {2} 个区间
{1} · {2} 个区间（此 bin step 的上限）
{1} 次区间成交
包含 {1} 的移动成本
移动 {1} 次
{1} 价格
{1} · {2} 至 {3}
{1} · 池子 {2} · 持有 {3}
{1} · 手续费 {2}
实时价格，加载于 {1} UTC
已保存的价格，截至 {1} UTC
{1} 天后放入池子
{1} 现已成为池子中的流动性。
领取 {1}
{1} 已存入你的钱包。`,
    ja: `// シミュレーター · 実際の過去価格
過去の相場で試す
株式トークン、シェイプ、レンジを選ぶと、Robinhood Chain の実際の価格でそのポジションがどうなったかが分かります。ウォレットもお金も不要です。
価格を読み込み中…
価格を読み込めませんでした。接続を確認して、このページを開き直してください。
価格
あなたのレンジ
ポジションの価値
プール内（手数料込み）
同じトークンを保有しただけの場合
株式トークン
期間
預入額
価格がレンジを外れたらレンジを移動する
同じレンジ、シェイプ別
手数料
レンジ内
結果
保有との差
計算方法
価格は本物です。
1時間足の出典は
、Robinhood Chain で稼働中のプールです。データ元：GeckoTerminal。
ポジションは本物ではありません。
NOIRVE にはメインネットのプールがありません。これは、その価格推移に対するビンの計算結果です。トレーダーがプールを市場価格に合わせ続けると仮定しています。誰も取引しないプールは何も稼ぎません。
手数料。
bin step の基本手数料で、95% があなたの分です。変動手数料は含みません。1時間以内に元の価格へ戻った取引はデータにないため、ここでは収益になりません。
半分ずつ。
預入は株式トークン半分、USDG 半分で始まります。レンジを移動すると、スワップが必要な分にプール手数料がかかります。ガス代は含みません。
過去は予測ではありません。
ここで好成績だった設定でも、来週は損をすることがあります。
投入額：
プール内（手数料込み）：
同じトークンを保有しただけ：
プールと保有の差：
獲得した手数料
価格と構成
価格変動による影響
レンジ内の時間
レンジ外では収益なし
期間全体
最新価格を読み込み中…
// VAULT · 開発中
すべての取引が何かを残す
NOIRVE は各スワップ手数料の 5% を受け取ります。Vault はその分を同じプールに流動性として戻す設計で、取引されるほどプールが深くなります。
テストネットのみ · 未監査
スワップが手数料を払う
95% は流動性の提供者へ、5% は Vault へ。
Vault が受け取る
そのプールの2つのトークン（株式トークンと、USDG または ETH）で届きます。
流動性として戻る
株式トークンは価格より上のビンへ、もう一方は下のビンへ。売買は行いません。
プールが深くなる
大きな取引でも価格への影響が小さくなり、Vault のビンも手数料を得ます。
Vault コントラクトはまだこのネットワークにありません。
シミュレーターでこの流れを試す
どれくらいの額になる？
1日の取引高 ·
平均スワップ手数料 ·
日数 ·
その後の株価変動 ·
これは計算であり、予測ではありません。数字はすべてあなたが選びます。NOIRVE には現在メインネットの取引高はありません。Vault の半分が株式トークンと仮定し、Vault が得る手数料と構成変化による損失は含みません。
コントラクト内のルール
トークンのスワップ
しません。スワップ機能がありません。
保有者への支払い
ありません。請求機能もありません。$NOIR を保有しても Vault への権利は生じません。
手数料の回収
誰でも呼び出せます。手数料の行き先は Vault だけです。
配置や移動
キーパーまたはオーナーのみ。配置には、価格が自身の10分平均に近いことも必要です。
トークンの引き出し
オーナーのみ。チェーン上で公開される7日間の待機後に限ります。
Vault の価値は下がることがあります。株式トークンは値下がりすることがあり、プールのポジションが投入したトークンより低い価値になることもあります。運用はオーナーへの信頼に基づきます。マルチシグになるまでは1つの鍵が管理します。
流れを試す · ブラウザ内のサンプル取引
サンプル取引
株式プール内
待機中の手数料
回収済み、未配置
VAULT の流動性
プールで稼働中
プールに占める割合
サンプル流動性に対して
サンプル取引を200回実行
手数料をプールに戻す
待機中
VAULT が配置済み
まず取引を実行してください。取引ごとに手数料がかかり、その 5% がここに表示されます。
サンプル取引200回が完了しました。
1日のスワップ手数料
1日に Vault へ入る額
価格変動後の価値
プロトコル分の 5% を受け取り、流動性としてプールに戻します。誰にも支払わず、トークンは公開の7日間の待機後にのみ出せます。
株式 VAULT
$NOIR プールはドルではなく株式トークンと組になっています。そのため手数料は株式トークンと $NOIR の2つで届きます。
株式トークンは保管
株式 Vault に入り、そこに留まります。残高は誰でもチェーン上で確認できます。
$NOIR は焼却
誰も使えないアドレスへ送られるため、二度と売却できません。
何も購入しない
手数料は最初からその2つのトークンで届きます。このプールのスワップ手数料の4分の1がこの流れに入ります。
株式 VAULT 内
焼却済み
プールで待機中
$NOIR 向けの計画で、$NOIR はまだ公開されていません。現在はテストネットで、価値のないトークンで動いています。最初の取引は NOIRVE によるテスト取引です。
$NOIR を保有しても株式 Vault への権利は生じず、焼却は価格上昇を意味しません。オーナーは、チェーン上で公開される30日間の待機後に株式トークンを引き出せます。未監査です。
$NOIR テストプールを開く
テストネットで見る
$NOIR プールの手数料で入る株式トークンを保管します。誰にも支払わず、トークンは公開の30日間の待機後にのみ出せます。
テストトークン
これらのトークンに価値はありません。クリックごとに、ウォレットで承認するトランザクションが1件発生します。ガス代はテストネットの ETH で支払います。
Robinhood Chain のフォーセットでテストネット ETH を受け取る ↗
待機中の手数料を回収する
誰でも押せます。支払うのはガス代だけです。コントラクトは株式トークンを株式 Vault に送り、$NOIR をバーンします。あなたには何も入りません。
手数料を回収中…
回収しました。数字は更新済みです。
{1}日
{1} · {2} ビン
{1} · {2} ビン（この bin step の上限）
ビン約定 {1} 回
移動費用 {1} を含む
移動 {1} 回
{1} 価格
{1} · {2} ～ {3}
{1} · プール {2} · 保有 {3}
{1} · 手数料 {2}
最新価格、{1} UTC 取得
保存済みの価格、{1} UTC まで
{1}日後にプールへ入った額
{1} がプールの流動性になりました。
{1} を受け取る
{1} がウォレットに入りました。`,
    ko: `// 시뮬레이터 · 실제 과거 가격
과거 시세로 시험해 보기
주식 토큰, 셰이프, 범위를 고르면 실제 Robinhood Chain 가격에서 그 포지션이 어떻게 됐을지 보여줍니다. 지갑도 돈도 필요 없습니다.
가격을 불러오는 중…
가격을 불러오지 못했습니다. 연결을 확인하고 이 페이지를 다시 여세요.
가격
내 범위
포지션 가치
풀에 있을 때, 수수료 포함
같은 토큰을 보유만 할 때
주식 토큰
기간
예치금
가격이 범위를 벗어나면 범위 옮기기
같은 범위, 셰이프별
수수료
범위 안
결과
보유 대비
계산 방법
가격은 실제입니다.
시간봉 출처:
, Robinhood Chain에서 운영 중인 풀입니다. 출처: GeckoTerminal.
포지션은 실제가 아닙니다.
NOIRVE에는 메인넷 풀이 없습니다. 이 가격 흐름에 빈 계산을 적용한 결과입니다. 트레이더가 풀을 시장 가격에 맞춘다고 가정하며, 아무도 거래하지 않는 풀은 수익이 없습니다.
수수료.
bin step의 기본 수수료이며 95%가 당신 몫입니다. 변동 수수료는 제외합니다. 한 시간 안에 제자리로 돌아온 거래는 데이터에 없으므로 여기서는 수익이 없습니다.
반반.
예치금은 주식 토큰 절반, USDG 절반으로 시작합니다. 범위를 옮기면 스왑해야 하는 부분에 풀 수수료가 듭니다. 가스는 계산하지 않습니다.
과거는 예측이 아닙니다.
여기서 좋았던 설정도 다음 주에는 손실이 날 수 있습니다.
넣은 금액:
풀에 있을 때, 수수료 포함:
같은 토큰을 보유만 할 때:
풀과 보유의 차이:
받은 수수료
가격과 구성
가격이 미친 영향
범위 안에 있던 시간
범위 밖에서는 수익 없음
전체 기간
실시간 가격을 불러오는 중…
// 볼트 · 개발 중
모든 거래가 무언가를 남깁니다
NOIRVE는 스왑 수수료의 5%를 가져갑니다. 볼트는 그 몫을 같은 풀에 유동성으로 되돌리도록 설계되어, 거래될수록 풀이 깊어집니다.
테스트넷 전용 · 미감사
스왑이 수수료를 냅니다
95%는 유동성 제공자에게, 5%는 볼트로 갑니다.
볼트가 모읍니다
그 풀의 두 토큰, 즉 주식 토큰과 USDG 또는 ETH로 들어옵니다.
유동성으로 돌아갑니다
주식 토큰은 가격 위의 빈에, 다른 토큰은 아래의 빈에 넣습니다. 사고파는 일은 없습니다.
풀이 깊어집니다
더 큰 거래도 가격 영향이 줄고, 볼트의 빈도 수수료를 법니다.
볼트 컨트랙트는 아직 이 네트워크에 없습니다.
시뮬레이터에서 이 흐름을 시험해 보기
얼마나 될까요?
하루 거래량 ·
평균 스왑 수수료 ·
일수 ·
이후 주가 변동 ·
예측이 아니라 산수입니다. 모든 숫자는 당신이 고릅니다. NOIRVE는 현재 메인넷 거래량이 없습니다. 볼트의 절반이 주식 토큰이라고 가정하며, 볼트가 버는 수수료와 구성 변화로 인한 손실은 제외합니다.
컨트랙트의 규칙
토큰 스왑
하지 않습니다. 스왑 함수가 없습니다.
보유자에게 지급
없습니다. 청구 기능도 없습니다. $NOIR를 보유해도 볼트에 대한 권리는 없습니다.
수수료 수금
누구나 호출할 수 있습니다. 수수료는 볼트로만 갑니다.
배치 또는 이동
키퍼나 소유자만 가능합니다. 배치하려면 가격이 자체 10분 평균에 가까워야 합니다.
토큰 꺼내기
소유자만, 체인에 공개되는 7일 대기 후에 가능합니다.
볼트의 가치는 떨어질 수 있습니다. 주식 토큰이 하락할 수 있고, 풀 포지션이 넣은 토큰보다 가치가 낮아질 수 있습니다. 운영은 소유자를 신뢰해야 합니다. 멀티시그가 되기 전까지는 키 하나가 통제합니다.
흐름 시험하기 · 브라우저 안의 예시 거래
예시 거래
주식 풀에서
대기 중인 수수료
수금됨, 미배치
볼트 유동성
풀에서 운용 중
풀에서 차지하는 비중
예시 유동성 대비
예시 거래 200건 실행
수수료를 풀에 다시 넣기
대기 중
볼트가 배치함
먼저 거래를 실행하세요. 거래마다 수수료를 내고 그중 5%가 여기에 표시됩니다.
예시 거래 200건이 끝났습니다.
하루 스왑 수수료
하루에 볼트로 가는 금액
가격 변동 후 가치
프로토콜 몫 5%를 받아 풀에 유동성으로 되돌립니다. 누구에게도 지급하지 않으며, 토큰은 공개된 7일 대기 후에만 나갈 수 있습니다.
주식 볼트
$NOIR 풀은 달러가 아니라 주식 토큰과 짝을 이룹니다. 그래서 수수료가 주식 토큰과 $NOIR, 두 가지로 들어옵니다.
주식 토큰은 보관
주식 볼트에 들어가 그대로 남습니다. 누구나 체인에서 잔액을 볼 수 있습니다.
$NOIR는 소각
아무도 쓸 수 없는 주소로 보내지므로 다시는 팔 수 없습니다.
아무것도 사지 않음
수수료는 원래 그 두 토큰으로 들어옵니다. 이 풀의 스왑 수수료 4분의 1이 이 흐름으로 갑니다.
주식 볼트 보유량
소각됨
풀에서 대기 중
아직 출시되지 않은 $NOIR를 위한 계획입니다. 지금은 테스트넷에서 가치 없는 토큰으로 작동합니다. 첫 거래는 NOIRVE의 테스트 거래였습니다.
$NOIR를 보유해도 주식 볼트에 대한 권리는 없으며, 소각이 가격 상승을 뜻하지는 않습니다. 소유자는 체인에 공개되는 30일 대기 후 주식 토큰을 꺼낼 수 있습니다. 미감사.
$NOIR 테스트 풀 열기
테스트넷에서 보기
$NOIR 풀 수수료로 들어온 주식 토큰을 보관합니다. 누구에게도 지급하지 않으며, 토큰은 공개된 30일 대기 후에만 나갈 수 있습니다.
테스트 토큰
이 토큰은 가치가 없습니다. 클릭할 때마다 지갑에서 승인하는 트랜잭션이 하나씩 생깁니다. 가스는 테스트넷 ETH로 냅니다.
Robinhood Chain 포셋에서 테스트넷 ETH 받기 ↗
대기 중인 수수료 모으기
누구나 누를 수 있습니다. 가스만 내면 됩니다. 컨트랙트가 주식 토큰은 주식 볼트로 보내고 $NOIR는 소각합니다. 당신에게 가는 것은 없습니다.
수수료를 모으는 중…
모았습니다. 숫자가 업데이트되었습니다.
{1}일
{1} · 빈 {2}개
{1} · 빈 {2}개 (이 bin step의 최대치)
빈 체결 {1}회
이동 비용 {1} 포함
이동 {1}회
{1} 가격
{1} · {2} ~ {3}
{1} · 풀 {2} · 보유 {3}
{1} · 수수료 {2}
실시간 가격, {1} UTC에 불러옴
저장된 가격, {1} UTC까지
{1}일 후 풀에 넣은 금액
{1}이(가) 이제 풀의 유동성입니다.
{1} 받기
{1}이(가) 지갑에 들어왔습니다.`,
    es: `// SIMULADOR · PRECIOS PASADOS REALES
Pruébalo con el pasado
Elige un token de acción, una forma y un rango, y mira qué habría hecho esa posición con precios reales de Robinhood Chain. Sin wallet y sin dinero.
Cargando precios…
Los precios no se cargaron. Revisa tu conexión y vuelve a abrir esta página.
precio
tu rango
Valor de la posición
en el pool, con comisiones
solo mantener los mismos tokens
Token de acción
Periodo
Depósito
Mover el rango cuando el precio salga de él
MISMO RANGO, CADA FORMA
COMISIONES
EN RANGO
RESULTADO
VS MANTENER
Cómo se calcula
Los precios son reales.
Velas por hora de
, un pool activo en Robinhood Chain. Fuente: GeckoTerminal.
La posición no lo es.
NOIRVE no tiene pools en mainnet. Esto es lo que dan las cuentas de los bins para ese recorrido del precio. Supone que los traders mantienen el pool alineado con el mercado; un pool en el que nadie opera no gana nada.
Comisiones.
La comisión base del bin step, 95% para ti. No incluye la comisión variable. Las operaciones que en una misma hora terminan donde empezaron no están en los datos, así que aquí no ganan nada.
Mitad y mitad.
El depósito empieza con mitad token de acción y mitad USDG. Mover el rango paga la comisión del pool sobre la parte que hay que cambiar. El gas no se cuenta.
El pasado no es una previsión.
Una configuración que aquí fue bien puede perder dinero la semana que viene.
Aportado:
En el pool, con comisiones:
Solo mantener los mismos tokens:
Pool comparado con mantener:
COMISIONES GANADAS
PRECIO Y MEZCLA
lo que hizo el precio
TIEMPO EN RANGO
fuera no gana nada
durante el periodo
Cargando precios en vivo…
// VAULT · EN DESARROLLO
Cada operación deja algo
NOIRVE se queda con el 5% de cada comisión de swap. El Vault está pensado para devolver esa parte a los mismos pools como liquidez, para que sean más profundos a medida que la gente opera.
SOLO TESTNET · SIN AUDITAR
Un swap paga una comisión
El 95% va a quienes aportan liquidez. El 5% va al Vault.
El Vault la recoge
Llega en los dos tokens de ese pool: el token de acción y USDG o ETH.
Vuelve como liquidez
Los tokens de acción van a los bins por encima del precio y el otro token a los de abajo. No se compra ni se vende nada.
El pool gana profundidad
Caben operaciones mayores con menos impacto en el precio, y los bins del Vault también ganan comisiones.
El contrato del Vault aún no está en esta red.
Prueba el ciclo en el simulador
¿CUÁNTO SERÍA?
Volumen de trading por día ·
Comisión media de swap ·
Días ·
Luego los precios de las acciones se mueven ·
Es aritmética, no una previsión. Tú eliges todos los números. NOIRVE no tiene volumen en mainnet hoy. Supone que la mitad del Vault son tokens de acción y no incluye las comisiones que gana el Vault ni las pérdidas por el cambio de la mezcla.
LAS REGLAS DEL CONTRATO
Cambiar tokens
Nunca. No hay función de swap.
Pagar a los holders
No. No hay nada que reclamar. Tener $NOIR no da derecho sobre el Vault.
Recoger comisiones
Cualquiera puede llamarla. Las comisiones solo pueden ir al Vault.
Colocar o mover
Solo el gestor o el propietario. Para colocar, el precio también debe estar cerca de su propia media de 10 minutos.
Sacar tokens
Solo el propietario, tras una espera pública de 7 días en la cadena.
El Vault puede perder valor. Los tokens de acción pueden caer y una posición en un pool puede acabar valiendo menos que los tokens aportados. Se confía en el propietario para gestionarlo: hasta que sea un multisig, lo controla una sola clave.
PRUEBA EL CICLO · OPERACIONES DE EJEMPLO EN TU NAVEGADOR
OPERACIONES DE EJEMPLO
en pools de acciones
COMISIONES EN ESPERA
recogidas, sin colocar
LIQUIDEZ DEL VAULT
trabajando en los pools
PARTE DE LOS POOLS
de la liquidez de ejemplo
Ejecutar 200 operaciones de ejemplo
Devolver las comisiones a los pools
EN ESPERA
COLOCADO POR EL VAULT
Ejecuta primero algunas operaciones. Cada una paga una comisión y el 5% aparece aquí.
200 operaciones de ejemplo completadas.
Comisiones de swap por día
Al Vault por día
Valor tras el movimiento del precio
Recibe la parte del protocolo (5%) y la devuelve a los pools como liquidez. No paga a nadie; los tokens solo salen tras una espera pública de 7 días.
EL VAULT DE ACCIONES
El pool de $NOIR opera contra un token de acción en lugar de dólares. Por eso sus comisiones llegan en dos formas: tokens de acción y $NOIR.
Los tokens de acción se guardan
Van al Vault de acciones y se quedan ahí. Cualquiera puede leer el saldo en la cadena.
$NOIR se quema
Va a una dirección que nadie puede usar, así que no puede volver a venderse.
No se compra nada
Las comisiones ya llegan en esos dos tokens. Un cuarto de cada comisión de swap de este pool entra en este ciclo.
EN EL VAULT DE ACCIONES
QUEMADO
EN ESPERA EN EL POOL
Previsto para $NOIR, que aún no se ha lanzado. Lo que funciona hoy está en testnet, con tokens sin valor. Las primeras operaciones fueron pruebas de NOIRVE.
Tener $NOIR no da derecho sobre el Vault de acciones, y quemar tokens no significa que suba un precio. El propietario puede sacar tokens de acción tras una espera pública de 30 días en la cadena. Sin auditar.
Abrir el pool de prueba de $NOIR
Verlo en testnet
Guarda los tokens de acción que traen las comisiones del pool de $NOIR. No paga a nadie; los tokens solo salen tras una espera pública de 30 días.
TOKENS DE PRUEBA
Estos tokens no tienen valor. Cada clic es una transacción que apruebas en tu wallet. El gas se paga con ETH de testnet.
Consigue ETH de testnet en el faucet de Robinhood Chain ↗
Recoger las comisiones pendientes
Cualquiera puede pulsarlo. Solo pagas el gas. El contrato envía los tokens de acciones al Vault de acciones y quema los $NOIR. Nada de eso va a ti.
Recogiendo comisiones…
Recogidas. Las cifras están actualizadas.
{1} días
{1} · {2} bins
{1} · {2} bins (máximo para este bin step)
{1} bins ejecutados
incluye {1} por mover
{1} movimientos
PRECIO DE {1}
{1} · {2} a {3}
{1} · pool {2} · mantener {3}
{1} · comisión {2}
Precios en vivo, cargados a las {1} UTC
Precios guardados, hasta {1} UTC
Puesto en los pools tras {1} días
{1} ya es liquidez en los pools.
Obtener {1}
{1} ya está en tu wallet.`,
    pt: `// SIMULADOR · PREÇOS PASSADOS REAIS
Teste no passado
Escolha um token de ação, um formato e um intervalo e veja o que essa posição teria feito com preços reais da Robinhood Chain. Sem carteira e sem dinheiro.
Carregando preços…
Os preços não carregaram. Verifique sua conexão e abra esta página de novo.
preço
seu intervalo
Valor da posição
no pool, com taxas
só segurando os mesmos tokens
Token de ação
Período
Depósito
Mover o intervalo quando o preço sair dele
MESMO INTERVALO, CADA FORMATO
TAXAS
NO INTERVALO
RESULTADO
VS SEGURAR
Como isto é calculado
Os preços são reais.
Candles de hora em hora de
, um pool ativo na Robinhood Chain. Fonte: GeckoTerminal.
A posição não é.
A NOIRVE não tem pools na mainnet. Isto é o que a conta dos bins dá para esse caminho de preço. Supõe que os traders mantêm o pool alinhado ao mercado; um pool que ninguém negocia não rende nada.
Taxas.
A taxa base do bin step, 95% para você. A taxa variável fica de fora. Negociações que, dentro de uma hora, terminam onde começaram não estão nos dados, então aqui não rendem nada.
Meio a meio.
O depósito começa com metade em token de ação e metade em USDG. Mover o intervalo paga a taxa do pool sobre a parte que precisa ser trocada. O gas não é contado.
O passado não é previsão.
Uma configuração que foi bem aqui pode perder dinheiro na semana que vem.
Colocado:
No pool, com taxas:
Só segurando os mesmos tokens:
Pool comparado a segurar:
TAXAS GANHAS
PREÇO E MISTURA
o efeito do preço
TEMPO NO INTERVALO
fora dele não rende nada
no período
Carregando preços ao vivo…
// VAULT · EM DESENVOLVIMENTO
Cada negociação deixa algo
A NOIRVE fica com 5% de cada taxa de swap. O Vault foi projetado para devolver essa parte aos mesmos pools como liquidez, para que fiquem mais profundos conforme as pessoas negociam.
SÓ TESTNET · NÃO AUDITADO
Um swap paga uma taxa
95% vai para quem fornece liquidez. 5% vai para o Vault.
O Vault coleta
Chega nos dois tokens daquele pool: o token de ação e USDG ou ETH.
Volta como liquidez
Tokens de ação vão para os bins acima do preço e o outro token para os de baixo. Nada é comprado ou vendido.
O pool fica mais profundo
Negociações maiores cabem com menos impacto no preço, e os bins do Vault também ganham taxas.
O contrato do Vault ainda não está nesta rede.
Teste o ciclo no simulador
QUANTO SERIA?
Volume negociado por dia ·
Taxa média de swap ·
Dias ·
Depois os preços das ações mudam ·
É aritmética, não previsão. Você escolhe todos os números. A NOIRVE não tem volume na mainnet hoje. Supõe que metade do Vault são tokens de ação e deixa de fora as taxas que o Vault ganha e as perdas pela mudança da mistura.
AS REGRAS NO CONTRATO
Trocar tokens
Nunca. Não há função de swap.
Pagar holders
Não. Não há nada a resgatar. Ter $NOIR não dá direito ao Vault.
Coletar taxas
Qualquer pessoa pode chamar. As taxas só podem ir para o Vault.
Colocar ou mover
Só o gestor ou o dono. Para colocar, o preço também precisa estar perto da sua própria média de 10 minutos.
Retirar tokens
Só o dono, após uma espera pública de 7 dias na rede.
O Vault pode perder valor. Tokens de ação podem cair, e uma posição no pool pode acabar valendo menos que os tokens colocados. Confia-se no dono para operá-lo: até virar um multisig, uma única chave o controla.
TESTE O CICLO · NEGOCIAÇÕES DE EXEMPLO NO SEU NAVEGADOR
NEGOCIAÇÕES DE EXEMPLO
em pools de ações
TAXAS EM ESPERA
coletadas, não colocadas
LIQUIDEZ DO VAULT
trabalhando nos pools
PARTE DOS POOLS
da liquidez de exemplo
Rodar 200 negociações de exemplo
Devolver as taxas aos pools
EM ESPERA
COLOCADO PELO VAULT
Rode algumas negociações primeiro. Cada uma paga uma taxa, e 5% dela aparece aqui.
200 negociações de exemplo concluídas.
Taxas de swap por dia
Para o Vault por dia
Valor após a mudança de preço
Recebe a parte de 5% do protocolo e a devolve aos pools como liquidez. Não paga ninguém; tokens só saem após uma espera pública de 7 dias.
O VAULT DE AÇÕES
O pool de $NOIR negocia contra um token de ação em vez de dólares. Por isso as taxas chegam em duas formas: tokens de ação e $NOIR.
Tokens de ação são guardados
Vão para o Vault de ações e ficam lá. Qualquer pessoa pode ler o saldo na rede.
$NOIR é queimado
Vai para um endereço que ninguém pode usar, então nunca mais pode ser vendido.
Nada é comprado
As taxas já chegam nesses dois tokens. Um quarto de cada taxa de swap deste pool entra neste ciclo.
NO VAULT DE AÇÕES
QUEIMADO
EM ESPERA NO POOL
Planejado para o $NOIR, que ainda não foi lançado. O que funciona hoje está na testnet, com tokens sem valor. As primeiras negociações foram testes da NOIRVE.
Ter $NOIR não dá direito ao Vault de ações, e queimar tokens não significa que um preço suba. O dono pode retirar tokens de ação após uma espera pública de 30 dias na rede. Não auditado.
Abrir o pool de teste de $NOIR
Ver na testnet
Guarda os tokens de ação que as taxas do pool de $NOIR trazem. Não paga ninguém; tokens só saem após uma espera pública de 30 dias.
TOKENS DE TESTE
Estes tokens não têm valor. Cada clique é uma transação que você aprova na sua carteira. O gas é pago em ETH de testnet.
Pegue ETH de testnet no faucet da Robinhood Chain ↗
Coletar as taxas pendentes
Qualquer pessoa pode clicar. Você só paga o gas. O contrato envia os tokens de ações ao Vault de ações e queima os $NOIR. Nada disso vai para você.
Coletando taxas…
Coletadas. Os números foram atualizados.
{1} dias
{1} · {2} bins
{1} · {2} bins (máximo para este bin step)
{1} bins executados
inclui {1} para mover
{1} movimentos
PREÇO DE {1}
{1} · {2} a {3}
{1} · pool {2} · segurar {3}
{1} · taxa {2}
Preços ao vivo, carregados às {1} UTC
Preços salvos, até {1} UTC
Colocado nos pools após {1} dias
{1} agora é liquidez nos pools.
Pegar {1}
{1} já está na sua carteira.`,
    ru: `// СИМУЛЯТОР · РЕАЛЬНЫЕ ПРОШЛЫЕ ЦЕНЫ
Проверьте на прошлом
Выберите токен акции, форму и диапазон и посмотрите, что стало бы с такой позицией при реальных ценах Robinhood Chain. Без кошелька и без денег.
Загружаем цены…
Цены не загрузились. Проверьте соединение и откройте страницу снова.
цена
ваш диапазон
Стоимость позиции
в пуле, с комиссиями
просто держать те же токены
Токен акции
Период
Депозит
Сдвигать диапазон, когда цена выходит из него
ТОТ ЖЕ ДИАПАЗОН, КАЖДАЯ ФОРМА
КОМИССИИ
В ДИАПАЗОНЕ
ИТОГ
К УДЕРЖАНИЮ
Как это посчитано
Цены настоящие.
Часовые свечи из
, действующего пула в Robinhood Chain. Источник: GeckoTerminal.
Позиция — нет.
У NOIRVE нет пулов в основной сети. Это результат расчёта по бинам для такого движения цены. Предполагается, что трейдеры держат пул в соответствии с рынком; пул, где никто не торгует, ничего не приносит.
Комиссии.
Базовая комиссия для bin step, 95% вам. Переменная комиссия не учтена. Сделок, которые внутри часа вернулись к исходной цене, в данных нет, поэтому здесь они ничего не приносят.
Пополам.
Депозит начинается с половины в токене акции и половины в USDG. При сдвиге диапазона платится комиссия пула с той части, которую нужно обменять. Газ не учтён.
Прошлое — не прогноз.
Настройка, удачная здесь, может принести убыток на следующей неделе.
Внесено:
В пуле, с комиссиями:
Просто держать те же токены:
Пул против удержания:
ПОЛУЧЕНО КОМИССИЙ
ЦЕНА И СОСТАВ
влияние цены
ВРЕМЯ В ДИАПАЗОНЕ
вне его дохода нет
за период
Загружаем свежие цены…
// ХРАНИЛИЩЕ · В РАЗРАБОТКЕ
Каждая сделка что-то оставляет
NOIRVE оставляет себе 5% каждой комиссии за обмен. Хранилище задумано так, чтобы возвращать эту долю в те же пулы как ликвидность: чем больше торгуют, тем глубже пулы.
ТОЛЬКО ТЕСТНЕТ · БЕЗ АУДИТА
Обмен платит комиссию
95% получают поставщики ликвидности, 5% идёт в Хранилище.
Хранилище собирает её
Она приходит в двух токенах пула: токен акции и USDG или ETH.
Возвращается ликвидностью
Токены акций идут в бины выше цены, второй токен — в бины ниже. Ничего не покупается и не продаётся.
Пул становится глубже
Крупные сделки меньше влияют на цену, а бины Хранилища тоже получают комиссии.
Контракта Хранилища пока нет в этой сети.
Попробовать цикл в симуляторе
СКОЛЬКО ЭТО БУДЕТ?
Объём торгов в день ·
Средняя комиссия за обмен ·
Дней ·
Затем цены акций меняются ·
Это арифметика, а не прогноз. Все числа выбираете вы. Сейчас у NOIRVE нет объёма в основной сети. Считается, что половина Хранилища — токены акций; комиссии, которые оно получает, и потери от изменения состава не учтены.
ПРАВИЛА В КОНТРАКТЕ
Обменивать токены
Никогда. Функции обмена нет.
Платить держателям
Нет. Требовать нечего. Владение $NOIR не даёт прав на Хранилище.
Собирать комиссии
Вызвать может любой. Комиссии могут уйти только в Хранилище.
Размещать или перемещать
Только управляющий или владелец. Для размещения цена также должна быть близка к своему среднему за 10 минут.
Выводить токены
Только владелец, после публичного 7-дневного ожидания в сети.
Хранилище может потерять в стоимости. Токены акций могут упасть, а позиция в пуле может стоить меньше внесённых токенов. Управление основано на доверии к владельцу: пока это не мультисиг, всё контролирует один ключ.
ПОПРОБУЙТЕ ЦИКЛ · ПРИМЕРНЫЕ СДЕЛКИ В БРАУЗЕРЕ
ПРИМЕРНЫЕ СДЕЛКИ
в пулах акций
КОМИССИИ В ОЖИДАНИИ
собраны, не размещены
ЛИКВИДНОСТЬ ХРАНИЛИЩА
работает в пулах
ДОЛЯ В ПУЛАХ
от примерной ликвидности
Провести 200 примерных сделок
Вернуть комиссии в пулы
ОЖИДАЕТ
РАЗМЕЩЕНО ХРАНИЛИЩЕМ
Сначала проведите сделки. Каждая платит комиссию, и 5% от неё появится здесь.
200 примерных сделок выполнено.
Комиссии за обмен в день
В Хранилище в день
Стоимость после изменения цены
Получает долю протокола 5% и возвращает её в пулы как ликвидность. Никому не платит; токены выходят только после публичного 7-дневного ожидания.
ХРАНИЛИЩЕ АКЦИЙ
Пул $NOIR торгуется в паре с токеном акции, а не с долларом. Поэтому комиссии приходят в двух видах: токены акций и $NOIR.
Токены акций сохраняются
Они поступают в Хранилище акций и остаются там. Баланс в сети может посмотреть любой.
$NOIR сжигается
Он уходит на адрес, которым никто не может воспользоваться, и больше не может быть продан.
Ничего не покупается
Комиссии уже приходят в этих двух токенах. Четверть каждой комиссии за обмен в этом пуле идёт в этот цикл.
В ХРАНИЛИЩЕ АКЦИЙ
СОЖЖЕНО
ОЖИДАЕТ В ПУЛЕ
Запланировано для $NOIR, который ещё не запущен. Сейчас это работает в тестнете, с токенами без ценности. Первые сделки были тестовыми сделками NOIRVE.
Владение $NOIR не даёт прав на Хранилище акций, а сжигание токенов не означает рост цены. Владелец может вывести токены акций после публичного 30-дневного ожидания в сети. Без аудита.
Открыть тестовый пул $NOIR
Посмотреть в тестнете
Хранит токены акций, которые приносят комиссии пула $NOIR. Никому не платит; токены выходят только после публичного 30-дневного ожидания.
ТЕСТОВЫЕ ТОКЕНЫ
Эти токены ничего не стоят. Каждый клик — одна транзакция, которую вы одобряете в кошельке. Газ оплачивается в ETH тестнета.
Получить ETH тестнета в кране Robinhood Chain ↗
Собрать ожидающие комиссии
Нажать может любой. Вы платите только за газ. Контракт отправляет токены акций в Хранилище акций и сжигает $NOIR. Вам из этого ничего не достаётся.
Сбор комиссий…
Собрано. Цифры обновлены.
{1} дн.
{1} · бинов: {2}
{1} · бинов: {2} (максимум для этого bin step)
исполнено бинов: {1}
включая {1} на сдвиги
сдвигов: {1}
ЦЕНА {1}
{1} · {2} – {3}
{1} · пул {2} · удержание {3}
{1} · комиссия {2}
Свежие цены, загружены в {1} UTC
Сохранённые цены, до {1} UTC
Внесено в пулы за {1} дн.
{1} теперь ликвидность в пулах.
Получить {1}
{1} в вашем кошельке.`,
    tr: `// SİMÜLATÖR · GERÇEK GEÇMİŞ FİYATLAR
Geçmişte deneyin
Bir hisse token’ı, şekil ve aralık seçin; o pozisyonun gerçek Robinhood Chain fiyatlarında ne yapacağını görün. Cüzdan yok, para yok.
Fiyatlar yükleniyor…
Fiyatlar yüklenemedi. Bağlantınızı kontrol edip bu sayfayı yeniden açın.
fiyat
aralığınız
Pozisyonun değeri
havuzda, ücretlerle
aynı token’ları sadece tutmak
Hisse token’ı
Dönem
Yatırılan
Fiyat aralıktan çıkınca aralığı taşı
AYNI ARALIK, HER ŞEKİL
ÜCRETLER
ARALIKTA
SONUÇ
TUTMAYA GÖRE
Nasıl hesaplanıyor
Fiyatlar gerçek.
Saatlik mumların kaynağı
, Robinhood Chain’de çalışan bir havuz. Kaynak: GeckoTerminal.
Pozisyon gerçek değil.
NOIRVE’nin ana ağda havuzu yok. Bu, bin hesabının o fiyat hareketi için verdiği sonuçtur. İşlem yapanların havuzu piyasayla uyumlu tuttuğunu varsayar; kimsenin işlem yapmadığı havuz kazanç getirmez.
Ücretler.
Bin step’in taban ücreti, %95’i sizin. Değişken ücret dahil değildir. Bir saat içinde başladığı yere dönen işlemler veride yoktur, bu yüzden burada kazanç getirmez.
Yarı yarıya.
Yatırılan tutar yarı hisse token’ı, yarı USDG olarak başlar. Aralığı taşımak, takas edilmesi gereken kısım için havuz ücreti öder. Gas hesaba katılmaz.
Geçmiş, tahmin değildir.
Burada iyi giden bir ayar gelecek hafta para kaybettirebilir.
Yatırılan:
Havuzda, ücretlerle:
Aynı token’ları sadece tutmak:
Havuzun tutmaya göre farkı:
KAZANILAN ÜCRET
FİYAT VE KARIŞIM
fiyatın etkisi
ARALIKTA GEÇEN SÜRE
dışında kazanç yok
dönem boyunca
Canlı fiyatlar yükleniyor…
// VAULT · GELİŞTİRİLİYOR
Her işlem bir şey bırakır
NOIRVE her swap ücretinin %5’ini tutar. Vault, bu payı aynı havuzlara likidite olarak geri koymak için tasarlandı; insanlar işlem yaptıkça havuzlar derinleşir.
YALNIZCA TESTNET · DENETLENMEDİ
Swap ücret öder
%95 likidite sağlayanlara, %5 Vault’a gider.
Vault toplar
O havuzun iki token’ı olarak gelir: hisse token’ı ve USDG ya da ETH.
Likidite olarak geri döner
Hisse token’ları fiyatın üstündeki bin’lere, diğer token altındakilere girer. Hiçbir şey alınmaz ya da satılmaz.
Havuz derinleşir
Daha büyük işlemler fiyatı daha az etkiler ve Vault’un bin’leri de ücret kazanır.
Vault sözleşmesi henüz bu ağda değil.
Döngüyü simülatörde deneyin
BU NE KADAR EDER?
Günlük işlem hacmi ·
Ortalama swap ücreti ·
Gün ·
Sonra hisse fiyatları değişir ·
Bu bir hesap, tahmin değil. Tüm sayıları siz seçersiniz. NOIRVE’nin bugün ana ağda hacmi yok. Vault’un yarısının hisse token’ı olduğunu varsayar; Vault’un kazandığı ücretleri ve karışım değişiminden gelen kayıpları içermez.
SÖZLEŞMEDEKİ KURALLAR
Token takası
Asla. Swap fonksiyonu yok.
Sahiplere ödeme
Hayır. Talep edilecek bir şey yok. $NOIR tutmak Vault üzerinde hak vermez.
Ücret toplama
Herkes çağırabilir. Ücretler yalnızca Vault’a gidebilir.
Yerleştirme veya taşıma
Yalnızca yönetici ya da sahip. Yerleştirmek için fiyatın kendi 10 dakikalık ortalamasına yakın olması da gerekir.
Token çıkarma
Yalnızca sahip, zincirde herkese açık 7 günlük beklemeden sonra.
Vault değer kaybedebilir. Hisse token’ları düşebilir ve havuzdaki bir pozisyon, konulan token’lardan daha az değerli hale gelebilir. İşletmesi için sahibine güvenilir: multisig olana kadar tek bir anahtar kontrol eder.
DÖNGÜYÜ DENEYİN · TARAYICINIZDA ÖRNEK İŞLEMLER
ÖRNEK İŞLEMLER
hisse havuzlarında
BEKLEYEN ÜCRETLER
toplandı, yerleştirilmedi
VAULT LİKİDİTESİ
havuzlarda çalışıyor
HAVUZLARDAKİ PAY
örnek likiditeye göre
200 örnek işlem çalıştır
Ücretleri havuzlara geri koy
BEKLEYEN
VAULT’UN YERLEŞTİRDİĞİ
Önce birkaç işlem çalıştırın. Her biri ücret öder ve %5’i burada görünür.
200 örnek işlem tamamlandı.
Günlük swap ücretleri
Vault’a giden, günlük
Fiyat değişiminden sonraki değer
%5 protokol payını alır ve likidite olarak havuzlara geri koyar. Kimseye ödeme yapmaz; token’lar yalnızca herkese açık 7 günlük beklemeden sonra çıkar.
HİSSE VAULT’U
$NOIR havuzu dolar yerine bir hisse token’ı ile eşleşir. Bu yüzden ücretleri iki biçimde gelir: hisse token’ı ve $NOIR.
Hisse token’ları saklanır
Hisse Vault’una girer ve orada kalır. Bakiyeyi zincirde herkes görebilir.
$NOIR yakılır
Kimsenin kullanamayacağı bir adrese gider, bu yüzden bir daha satılamaz.
Hiçbir şey satın alınmaz
Ücretler zaten bu iki token olarak gelir. Bu havuzdaki her swap ücretinin dörtte biri bu döngüye girer.
HİSSE VAULT’UNDA
YAKILAN
HAVUZDA BEKLEYEN
Henüz çıkmamış olan $NOIR için planlandı. Bugün çalışan kısım testnet’te ve değeri olmayan token’larla. İlk işlemler NOIRVE’nin deneme işlemleriydi.
$NOIR tutmak Hisse Vault’u üzerinde hak vermez ve token yakmak fiyatın yükseleceği anlamına gelmez. Sahip, zincirde herkese açık 30 günlük beklemeden sonra hisse token’larını çıkarabilir. Denetlenmedi.
$NOIR deneme havuzunu aç
Testnet’te gör
$NOIR havuz ücretlerinin getirdiği hisse token’larını saklar. Kimseye ödeme yapmaz; token’lar yalnızca herkese açık 30 günlük beklemeden sonra çıkar.
TEST TOKENLERİ
Bu tokenlerin değeri yoktur. Her tıklama, cüzdanınızda onayladığınız bir işlemdir. Gas, testnet ETH ile ödenir.
Robinhood Chain faucet’inden testnet ETH alın ↗
Bekleyen ücretleri topla
Bunu herkes yapabilir. Yalnızca gas ödersiniz. Kontrat hisse tokenlerini Hisse Vault’una gönderir ve $NOIR’ı yakar. Bunların hiçbiri size gelmez.
Ücretler toplanıyor…
Toplandı. Rakamlar güncellendi.
{1} gün
{1} · {2} bin
{1} · {2} bin (bu bin step için en fazla)
{1} bin dolumu
taşıma için {1} dahil
{1} taşıma
{1} FİYATI
{1} · {2} – {3}
{1} · havuz {2} · tutma {3}
{1} · ücret {2}
Canlı fiyatlar, {1} UTC’de yüklendi
Kayıtlı fiyatlar, {1} UTC’ye kadar
{1} gün sonra havuzlara konan
{1} artık havuzlarda likidite.
{1} al
{1} cüzdanınıza eklendi.`,
    vi: `// TRÌNH MÔ PHỎNG · GIÁ QUÁ KHỨ THẬT
Thử với quá khứ
Chọn một token cổ phiếu, hình dạng và khoảng giá, rồi xem vị thế đó sẽ ra sao với giá thật trên Robinhood Chain. Không cần ví, không cần tiền.
Đang tải giá…
Không tải được giá. Hãy kiểm tra kết nối rồi mở lại trang này.
giá
khoảng của bạn
Giá trị vị thế
trong pool, gồm phí
chỉ giữ cùng các token đó
Token cổ phiếu
Thời gian
Số tiền nạp
Dời khoảng khi giá ra khỏi khoảng
CÙNG KHOẢNG, TỪNG HÌNH DẠNG
PHÍ
TRONG KHOẢNG
KẾT QUẢ
SO VỚI GIỮ
Cách tính
Giá là thật.
Nến theo giờ từ
, một pool đang chạy trên Robinhood Chain. Nguồn: GeckoTerminal.
Vị thế thì không.
NOIRVE chưa có pool trên mainnet. Đây là kết quả tính theo bin cho diễn biến giá đó. Giả định rằng người giao dịch giữ pool sát với thị trường; pool không ai giao dịch thì không kiếm được gì.
Phí.
Phí cơ bản của bin step, 95% thuộc về bạn. Không tính phí biến đổi. Các giao dịch trong một giờ rồi quay về giá ban đầu không có trong dữ liệu, nên ở đây không kiếm được gì.
Một nửa một nửa.
Khoản nạp bắt đầu với một nửa token cổ phiếu, một nửa USDG. Dời khoảng phải trả phí pool cho phần cần đổi. Không tính gas.
Quá khứ không phải dự báo.
Một thiết lập tốt ở đây có thể lỗ vào tuần sau.
Đã nạp:
Trong pool, gồm phí:
Chỉ giữ cùng các token đó:
Pool so với giữ:
PHÍ KIẾM ĐƯỢC
GIÁ VÀ TỶ LỆ
tác động của giá
THỜI GIAN TRONG KHOẢNG
ngoài khoảng không kiếm được gì
trong cả kỳ
Đang tải giá trực tiếp…
// VAULT · ĐANG PHÁT TRIỂN
Mỗi giao dịch đều để lại một chút
NOIRVE giữ 5% mỗi khoản phí swap. Vault được thiết kế để đưa phần đó trở lại chính các pool ấy dưới dạng thanh khoản, nên pool sâu hơn khi có người giao dịch.
CHỈ TESTNET · CHƯA KIỂM TOÁN
Swap trả phí
95% cho người cung cấp thanh khoản. 5% vào Vault.
Vault thu phí
Phí đến dưới dạng hai token của pool: token cổ phiếu và USDG hoặc ETH.
Trở lại thành thanh khoản
Token cổ phiếu vào các bin trên giá, token còn lại vào các bin dưới giá. Không mua bán gì cả.
Pool sâu hơn
Giao dịch lớn hơn ít tác động đến giá hơn, và các bin của Vault cũng kiếm được phí.
Hợp đồng Vault chưa có trên mạng này.
Thử vòng lặp trong trình mô phỏng
SẼ LÀ BAO NHIÊU?
Khối lượng giao dịch mỗi ngày ·
Phí swap trung bình ·
Số ngày ·
Sau đó giá cổ phiếu thay đổi ·
Đây là phép tính, không phải dự báo. Bạn chọn mọi con số. NOIRVE hiện chưa có khối lượng trên mainnet. Giả định một nửa Vault là token cổ phiếu, không tính phí Vault kiếm được và khoản lỗ do tỷ lệ thay đổi.
QUY TẮC TRONG HỢP ĐỒNG
Đổi token
Không bao giờ. Không có hàm swap.
Trả cho người nắm giữ
Không. Không có gì để nhận. Giữ $NOIR không cho quyền gì đối với Vault.
Thu phí
Ai cũng gọi được. Phí chỉ có thể vào Vault.
Đặt hoặc dời
Chỉ người quản lý hoặc chủ sở hữu. Khi đặt, giá còn phải gần mức trung bình 10 phút của chính nó.
Rút token ra
Chỉ chủ sở hữu, sau 7 ngày chờ công khai trên chuỗi.
Vault có thể mất giá trị. Token cổ phiếu có thể giảm, và một vị thế trong pool có thể có giá trị thấp hơn số token đã nạp. Việc vận hành dựa vào niềm tin ở chủ sở hữu: cho đến khi dùng multisig, một khóa kiểm soát tất cả.
THỬ VÒNG LẶP · GIAO DỊCH MẪU TRONG TRÌNH DUYỆT
GIAO DỊCH MẪU
trong các pool cổ phiếu
PHÍ ĐANG CHỜ
đã thu, chưa đặt
THANH KHOẢN VAULT
đang hoạt động trong pool
TỶ LỆ TRONG POOL
trên thanh khoản mẫu
Chạy 200 giao dịch mẫu
Đưa phí trở lại pool
ĐANG CHỜ
VAULT ĐÃ ĐẶT
Hãy chạy vài giao dịch trước. Mỗi giao dịch trả phí, và 5% phí đó hiện ở đây.
Đã xong 200 giao dịch mẫu.
Phí swap mỗi ngày
Vào Vault mỗi ngày
Giá trị sau khi giá thay đổi
Nhận 5% phần của giao thức và đưa trở lại pool dưới dạng thanh khoản. Không trả cho ai; token chỉ rời đi sau 7 ngày chờ công khai.
VAULT CỔ PHIẾU
Pool $NOIR được ghép với một token cổ phiếu thay vì đô la. Vì vậy phí đến dưới hai dạng: token cổ phiếu và $NOIR.
Token cổ phiếu được giữ lại
Chúng vào Vault cổ phiếu và ở lại đó. Ai cũng xem được số dư trên chuỗi.
$NOIR bị đốt
Nó được gửi đến địa chỉ không ai dùng được, nên không bao giờ bán lại được.
Không mua gì cả
Phí vốn đã đến dưới dạng hai token đó. Một phần tư mỗi khoản phí swap của pool này đi vào vòng lặp này.
TRONG VAULT CỔ PHIẾU
ĐÃ ĐỐT
ĐANG CHỜ TRONG POOL
Dự kiến cho $NOIR, hiện chưa ra mắt. Phần đang chạy hôm nay là trên testnet, với token không có giá trị. Các giao dịch đầu tiên là giao dịch thử của NOIRVE.
Giữ $NOIR không cho quyền gì đối với Vault cổ phiếu, và đốt token không có nghĩa là giá sẽ tăng. Chủ sở hữu có thể rút token cổ phiếu sau 30 ngày chờ công khai trên chuỗi. Chưa kiểm toán.
Mở pool thử $NOIR
Xem trên testnet
Giữ các token cổ phiếu do phí của pool $NOIR mang lại. Không trả cho ai; token chỉ rời đi sau 30 ngày chờ công khai.
TOKEN THỬ
Các token này không có giá trị. Mỗi lần bấm là một giao dịch bạn duyệt trong ví. Gas trả bằng ETH testnet.
Nhận ETH testnet từ faucet của Robinhood Chain ↗
Thu phí đang chờ
Ai cũng có thể bấm. Bạn chỉ trả gas. Hợp đồng gửi token cổ phiếu vào Vault cổ phiếu và đốt $NOIR. Bạn không nhận được phần nào.
Đang thu phí…
Đã thu. Các con số đã được cập nhật.
{1} ngày
{1} · {2} bin
{1} · {2} bin (tối đa cho bin step này)
{1} lần khớp bin
gồm {1} để dời
{1} lần dời
GIÁ {1}
{1} · {2} đến {3}
{1} · pool {2} · giữ {3}
{1} · phí {2}
Giá trực tiếp, tải lúc {1} UTC
Giá đã lưu, đến {1} UTC
Đưa vào pool sau {1} ngày
{1} giờ là thanh khoản trong pool.
Nhận {1}
{1} đã vào ví của bạn.`
  };
  const en = EN.split('\n'), T = {}, P = RE.map((r, i) => [r, 's_p' + i]), L = {};
  en.forEach((s, i) => T['s_' + i] = s);
  for (const l in TR) {
    const a = TR[l].split('\n'), o = L[l] = {};
    if (a.length !== en.length + RE.length) { console.error('i18n-sim: ' + l + ' has ' + a.length + ' lines, expected ' + (en.length + RE.length)); continue; }
    a.forEach((s, i) => o[i < en.length ? 's_' + i : 's_p' + (i - en.length)] = s);
  }
  window.NVX = { T, P, L };
})();
