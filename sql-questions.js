// SQL 確認テスト（日本電子専門学校 内部フォームの内容より）。選択式＋解説。
window.SQL_QUESTIONS = [
  { unit:"データベース", prompt:"emp 表にどんな列があるか（列の定義・型）を確認するコマンドはどれ？", choices:["DESC emp;","SHOW emp;","SELECT def emp;","LIST emp;"], answer:0, explain:"DESC（DESCRIBE）で表定義を確認できる。" },
  { unit:"データベース", prompt:"次のうち、構文エラー（ERROR 1064）になる SQL はどれ？", choices:["SELECT * FROM emp;","SELECT sal, ename FROM emp;","SELECT ename, sal FORM emp;","SELECT ename FROM emp;"], answer:2, explain:"FROM の綴りが FORM。キーワードのタイプミスは構文エラーになる。" },
  { unit:"データベース", prompt:"comm が NULL の行「だけ」を取り出す条件はどれ？", choices:["WHERE comm = NULL","WHERE comm IS NULL","WHERE comm == NULL","WHERE comm = ''"], answer:1, explain:"NULL の判定は IS NULL。= NULL は unknown になり0行（定番ミス）。" },
  { unit:"データベース", prompt:"入社日 hiredate が「1982年1月1日以後」を正しく絞れるのはどれ？", choices:["WHERE hiredate >= 1982-01-01","WHERE hiredate >= 82-01-01","WHERE hiredate LIKE '1982'","WHERE hiredate >= '1982-01-01'"], answer:3, explain:"日付リテラルは ' で囲む。囲まないと引き算と解釈されて誤りになる。" },
  { unit:"データベース", prompt:"WHERE sal BETWEEN 1000 AND 1999 と同じ意味はどれ？", choices:["sal >= 1000 AND sal <= 1999","sal > 1000 AND sal < 1999","sal >= 1000 OR sal <= 1999","sal = 1000 AND sal <= 1999"], answer:0, explain:"BETWEEN は「以上かつ以下」。両端（境界）を含む。" },
  { unit:"データベース", prompt:"job が 'CLERK' か 'MANAGER' を IN 演算子で書くとどれ？", choices:["WHERE job IN ('CLERK' OR 'MANAGER')","WHERE job = ('CLERK','MANAGER')","WHERE job IN ('CLERK','MANAGER')","WHERE job IN 'CLERK','MANAGER'"], answer:2, explain:"IN (値1, 値2) の形。候補をカンマで並べ、全体を括弧で囲む。" },
  { unit:"データベース", prompt:"ename が「S で始まる」を LIKE で表すとどれ？", choices:["WHERE ename LIKE 'S_'","WHERE ename LIKE 'S%'","WHERE ename LIKE '%S'","WHERE ename LIKE 'S*'"], answer:1, explain:"% は0文字以上、_ は1文字。* はワイルドカードではない。" },
  { unit:"データベース", prompt:"job 列の重複を除いて表示するにはどれ？", choices:["SELECT UNIQUE job FROM emp;","SELECT job DISTINCT FROM emp;","SELECT DISTINCT(job) ALL FROM emp;","SELECT DISTINCT job FROM emp;"], answer:3, explain:"DISTINCT は SELECT の直後に1回だけ書く。" },
  { unit:"データベース", prompt:"ORDER BY 句を書く位置はどれ？", choices:["SELECT 文のいちばん最後","FROM の前","WHERE の前","SELECT の直後"], answer:0, explain:"ORDER BY は常に文末（WHERE などの後ろ）に書く。" },
  { unit:"データベース", prompt:"給与 sal の高い順に上位5件を取り出すにはどれ？", choices:["... ORDER BY sal LIMIT 5","... LIMIT 5 ORDER BY sal DESC","... ORDER BY sal DESC LIMIT 5","... ORDER BY sal ASC LIMIT 5"], answer:2, explain:"降順は DESC、件数制限は LIMIT（ORDER BY の後ろ）。" },
  { unit:"データベース", prompt:"SELECT sal + comm で、comm が NULL の行の結果はどうなる？", choices:["sal の値のまま","NULL","0","エラーになる"], answer:1, explain:"NULL との計算結果は必ず NULL になる。" },
  { unit:"データベース", prompt:"SUBSTR('Oracle Taro', 3, 6) の結果はどれ？（1文字目から数える）", choices:["'racle '","'cle Ta'","'acle Ta'","'acle T'"], answer:3, explain:"3文字目から6文字ぶん。空白も1文字に数えるので 'acle T'。" },
  { unit:"データベース", prompt:"REPLACE('ALLEN', 'A', 'U') の結果はどれ？", choices:["'ULLEN'","'ALLEN'","'ULLUN'","'ALLUN'"], answer:0, explain:"文字 A を U に置換。ALLEN の先頭 A が対象で 'ULLEN'。" }
];
