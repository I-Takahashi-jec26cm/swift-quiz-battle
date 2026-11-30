// データベース想定問題（日付関数・数値関数）。既存「データベース」単元と同難易度の選択式＋解説。
// 出典：授業資料「日付関数抜粋」＋数値関数（ROUND など標準的な MySQL 関数）。
window.DBX_QUESTIONS = [
  // ===== 数値関数 =====
  { unit:"データベース想定問題", prompt:"ROUND(3.456, 1) の結果はどれ？（小数第1位に四捨五入）", choices:["3.4","3.5","3.46","4"], answer:1, explain:"ROUND(x, 桁) は指定桁で四捨五入。第2位の 5 を繰り上げて 3.5。" },
  { unit:"データベース想定問題", prompt:"ROUND(1234.5, -2) のように第2引数が負のときの意味はどれ？", choices:["小数第2位で四捨五入","100の位で四捨五入（整数側）","常にエラー","切り捨てになる"], answer:1, explain:"桁が負だと整数側を丸める。-2 なら100の位 → 1234.5 は 1200。" },
  { unit:"データベース想定問題", prompt:"TRUNCATE(3.456, 1) の結果はどれ？", choices:["3.5","3.4","3.46","3"], answer:1, explain:"TRUNCATE は四捨五入せず切り捨て。第1位までなので 3.4。" },
  { unit:"データベース想定問題", prompt:"「四捨五入する ROUND」と「切り捨てる」関数の正しい組み合わせはどれ？", choices:["ROUND と TRUNCATE","ROUND と CEIL","ROUND と ABS","ROUND と MOD"], answer:0, explain:"TRUNCATE は指定桁で切り捨て。ROUND は四捨五入。似て非なるので要注意。" },
  { unit:"データベース想定問題", prompt:"CEIL(3.2) の結果はどれ？（切り上げ）", choices:["3","3.2","4","3.5"], answer:2, explain:"CEIL（CEILING）は正方向に切り上げて整数に。3.2 → 4。" },
  { unit:"データベース想定問題", prompt:"FLOOR(3.9) の結果はどれ？（切り捨て）", choices:["3","4","3.9","3.5"], answer:0, explain:"FLOOR は小さい側の整数に切り捨て。3.9 → 3。" },
  { unit:"データベース想定問題", prompt:"MOD(10, 3) の結果（10を3で割った余り）はどれ？", choices:["3","1","0","3.33"], answer:1, explain:"MOD(a,b) は a÷b の余り。10÷3 の余りは 1。10 % 3 とも書ける。" },
  { unit:"データベース想定問題", prompt:"ABS(-7) の結果はどれ？", choices:["-7","7","0","49"], answer:1, explain:"ABS は絶対値（符号を取った大きさ）。-7 → 7。" },
  { unit:"データベース想定問題", prompt:"POWER(2, 3)（2の3乗）の結果はどれ？", choices:["6","8","9","23"], answer:1, explain:"POWER(x,y) は x の y 乗。2³ = 8。POW(2,3) とも書ける。" },
  // ===== 日付関数 =====
  { unit:"データベース想定問題", prompt:"今日の日付だけ（時刻なし）を取り出す関数はどれ？", choices:["NOW()","CURDATE()","CURTIME()","SYSDATE()"], answer:1, explain:"CURDATE() は日付だけ。NOW() は日付＋時刻、CURTIME() は時刻だけ。" },
  { unit:"データベース想定問題", prompt:"d='1981-02-20' のとき MONTH(d) の結果はどれ？", choices:["1981","2","20","02-20"], answer:1, explain:"MONTH(d) は月を数値で返す。2月なので 2。YEAR/DAY も同様。" },
  { unit:"データベース想定問題", prompt:"d='1981-02-20' の「5日後」を求める式はどれ？", choices:["DATE_ADD(d, INTERVAL 5 DAY)","DATE_SUB(d, INTERVAL 5 DAY)","d + 5","ADDDATE(d, 5 DAY)"], answer:0, explain:"DATE_ADD(d, INTERVAL n 単位) で加算。→ 1981-02-25。SUB は減算。" },
  { unit:"データベース想定問題", prompt:"d='1981-02-20' の「2ヶ月前」を求める式はどれ？", choices:["DATE_ADD(d, INTERVAL 2 MONTH)","DATE_SUB(d, INTERVAL 2 MONTH)","d - 2","MONTH_SUB(d, 2)"], answer:1, explain:"DATE_SUB で減算。INTERVAL 2 MONTH → 1980-12-20。" },
  { unit:"データベース想定問題", prompt:"LAST_DAY('1981-02-20') の結果はどれ？", choices:["1981-02-01","1981-02-20","1981-02-28","1981-03-01"], answer:2, explain:"LAST_DAY はその月の末日を返す。1981年2月は28日まで → 1981-02-28。" },
  { unit:"データベース想定問題", prompt:"DATEDIFF('1981-03-01', '1981-02-20') の結果はどれ？", choices:["9","11","1","9日"], answer:0, explain:"DATEDIFF(終, 始) は日数差を返す。3/1 と 2/20 の差は 9（数値）。" },
  { unit:"データベース想定問題", prompt:"DATE_FORMAT(NOW(), '%Y年%m月%d日') の役割はどれ？", choices:["日付を指定の書式の文字列に整える","現在時刻を1秒進める","日付を数値に変換する","曜日だけ取り出す"], answer:0, explain:"DATE_FORMAT(日付, 書式) で表示形式を整える。例 2026年11月09日。" },
  { unit:"データベース想定問題", prompt:"動作確認で「SELECT ROUND(3.456,1);」のように表のいらない計算を試すとき、MySQLで慣用的に付ける擬似表はどれ？", choices:["FROM emp","FROM dual","FROM none","FROM system"], answer:1, explain:"FROM dual は1行だけのダミー表。関数の動作確認に使う（省略可の環境も多い）。" }
];
