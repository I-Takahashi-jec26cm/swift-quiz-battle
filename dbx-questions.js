// データベース想定問題（日付関数・数値関数）。既存「データベース」単元と同難易度の選択式＋解説。
// 出典：授業資料「日付関数抜粋」「データベース4（並べ替えと関数）」。数値関数の主役は ROUND / TRUNCATE。
window.DBX_QUESTIONS = [
  // ===== 数値関数（ROUND / TRUNCATE を中心に、資料の実例に準拠） =====
  { unit:"データベース想定問題", prompt:"ROUND(245.6278, 2) の結果はどれ？（小数第2位に四捨五入）", choices:["245.62","245.63","245.6","246"], answer:1, explain:"ROUND(x, n) は小数第n位に四捨五入。第3位の7で繰り上がり 245.63。" },
  { unit:"データベース想定問題", prompt:"ROUND(245.6278) のように第2引数を省くとどうなる？", choices:["小数第1位まで","整数に四捨五入 → 246","そのまま 245.6278","エラー"], answer:1, explain:"第2引数省略で整数に四捨五入。245.6278 → 246。" },
  { unit:"データベース想定問題", prompt:"ROUND(245.6278, -1) の結果はどれ？（第2引数が負）", choices:["245.6","240","250","24"], answer:2, explain:"nが負だと整数部を丸める。-1 は10の位 → 250。" },
  { unit:"データベース想定問題", prompt:"TRUNCATE(245.6278, 2) の結果はどれ？", choices:["245.63","245.62","245.6","246"], answer:1, explain:"TRUNCATE は四捨五入せず切り捨て。第2位までで 245.62。" },
  { unit:"データベース想定問題", prompt:"四捨五入の ROUND に対して、切り捨てを行う関数はどれ？", choices:["TRUNCATE","CONCAT","INSTR","LPAD"], answer:0, explain:"端数処理の主役は四捨五入の ROUND と切り捨ての TRUNCATE。第2引数のルールは同じ。" },
  { unit:"データベース想定問題", prompt:"リテラル 254.567 を小数第2位まで四捨五入する式はどれ？（→254.57）", choices:["ROUND(254.567, 2)","TRUNCATE(254.567, 2)","ROUND(254.567, -2)","ROUND(254.567)"], answer:0, explain:"ROUND(254.567, 2) → 254.57。切り捨てなら TRUNCATE で 254.56 になる。" },
  { unit:"データベース想定問題", prompt:"ROUND・TRUNCATE の第2引数 n の意味として正しいのはどれ？", choices:["正=小数n位まで／負=整数部n桁／省略=整数に","常に小数第2位固定","負にするとエラー","文字数を表す"], answer:0, explain:"正なら小数n位、負なら整数部n桁、省略で整数に。ROUND も TRUNCATE も同じルール。" },
  { unit:"データベース想定問題", prompt:"「式だけ試したい」ときに使う、1行だけのダミー表はどれ？（Oracle互換）", choices:["FROM emp","FROM dual","FROM none","FROM test"], answer:1, explain:"dual は1行だけのダミー表。SELECT ROUND(254.567,2) FROM dual; のように関数の動作確認に使う。" },
  // ===== 日付関数 =====
  { unit:"データベース想定問題", prompt:"今日の日付だけ（時刻なし）を取り出す関数はどれ？", choices:["NOW()","CURDATE()","CURTIME()","SYSDATE()"], answer:1, explain:"CURDATE() は日付だけ。NOW() は日付＋時刻、CURTIME() は時刻だけ。" },
  { unit:"データベース想定問題", prompt:"d='1981-02-20' のとき MONTH(d) の結果はどれ？", choices:["1981","2","20","02-20"], answer:1, explain:"MONTH(d) は月を数値で返す → 2。YEAR(d)→1981、DAY(d)→20。" },
  { unit:"データベース想定問題", prompt:"d='1981-02-20' の「5日後」を求める式はどれ？", choices:["DATE_ADD(d, INTERVAL 5 DAY)","DATE_SUB(d, INTERVAL 5 DAY)","d + 5","ADDDATE(d, 5 DAY)"], answer:0, explain:"DATE_ADD(d, INTERVAL n 単位) で加算 → 1981-02-25。減算は DATE_SUB。" },
  { unit:"データベース想定問題", prompt:"LAST_DAY('1981-02-20') の結果はどれ？", choices:["1981-02-01","1981-02-20","1981-02-28","1981-03-01"], answer:2, explain:"LAST_DAY はその月の末日。1981年2月は28日まで → 1981-02-28。" },
  { unit:"データベース想定問題", prompt:"DATEDIFF('1981-03-01', '1981-02-20') の結果はどれ？", choices:["9","11","1","9日"], answer:0, explain:"DATEDIFF(終, 始) は日数差を数値で返す。3/1 と 2/20 の差は 9。" },
  { unit:"データベース想定問題", prompt:"DATE_FORMAT(NOW(), '%Y年%m月%d日') の役割はどれ？", choices:["日付を指定書式の文字列に整える","現在時刻を1秒進める","日付を数値に変換する","曜日だけ取り出す"], answer:0, explain:"DATE_FORMAT(日付, 書式) で表示形式を整える。例 2026年11月09日。" },
  { unit:"データベース想定問題", prompt:"今日の「4ヶ月後」を求める式はどれ？", choices:["DATE_ADD(CURDATE(), INTERVAL 4 MONTH)","DATE_SUB(CURDATE(), INTERVAL 4 MONTH)","CURDATE() + 4","MONTH_ADD(CURDATE(), 4)"], answer:0, explain:"DATE_ADD(CURDATE(), INTERVAL 4 MONTH)。INTERVAL の単位は DAY・MONTH・HOUR など。" },
  // ===== 並べ替え・LIMIT・文字関数（資料「データベース4」より・少なめ） =====
  { unit:"データベース想定問題", prompt:"sal の降順で並べ替える句はどれ？（SELECT文の最後に書く）", choices:["ORDER BY sal DESC","ORDER BY sal ASC","SORT BY sal DESC","GROUP BY sal DESC"], answer:0, explain:"並べ替えは ORDER BY。降順は DESC、昇順は ASC（省略で昇順）。文末に書く。" },
  { unit:"データベース想定問題", prompt:"「deptno を降順、その中で mgr を昇順」の複数列並べ替えはどれ？", choices:["ORDER BY deptno DESC, mgr ASC","ORDER BY deptno, mgr DESC","ORDER BY deptno ASC, mgr ASC","ORDER BY deptno DESC AND mgr ASC"], answer:0, explain:"複数列はカンマ区切りで優先する列から。向きは列ごとに指定する。" },
  { unit:"データベース想定問題", prompt:"並べ替えた結果から「上位5件」だけ取り出す句はどれ？", choices:["TOP 5","LIMIT 5","FIRST 5","ROWNUM 5"], answer:1, explain:"MySQL では LIMIT 件数。ORDER BY sal DESC LIMIT 5 で多い順に5件。" },
  { unit:"データベース想定問題", prompt:"多い順で「6〜10位」を取り出す句はどれ？（5件とばして5件）", choices:["LIMIT 5 OFFSET 5","LIMIT 10 OFFSET 6","OFFSET 5 LIMIT 10","LIMIT 5 SKIP 6"], answer:0, explain:"OFFSET で先頭から読み飛ばす。LIMIT 5 OFFSET 5 → 6〜10位。" },
  { unit:"データベース想定問題", prompt:"CONCAT_WS('-', 'John', 'Lennon') の結果はどれ？", choices:["JohnLennon","John-Lennon","-JohnLennon","John Lennon"], answer:1, explain:"CONCAT_WS は第1引数を区切り文字にして連結。→ John-Lennon。CONCAT は区切りなし。" },
  { unit:"データベース想定問題", prompt:"SUBSTR('Oracle Taro', 3, 6) の結果はどれ？（1から数える・空白も1文字）", choices:["racle ","acle T","cle Ta","Oracle"], answer:1, explain:"3文字目から6文字ぶん。開始位置は1から。空白も1文字 → 'acle T'。" },
  { unit:"データベース想定問題", prompt:"LENGTH と CHAR_LENGTH の違いとして正しいのはどれ？", choices:["LENGTH=バイト数／CHAR_LENGTH=文字数","どちらも文字数","LENGTH=文字数／CHAR_LENGTH=バイト数","どちらもバイト数"], answer:0, explain:"LENGTH はバイト数、CHAR_LENGTH は文字数。utf8mb4 の日本語は1字3バイトなので差が出る。" }
];
