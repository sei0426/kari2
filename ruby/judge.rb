require 'json'

# Node.jsから渡されたJSONデータを読み込む
input_data = JSON.parse(STDIN.read)
selected_cards = input_data['selectedCards'] || []

guilt_score = 0
star_count = 0

# カードごとの罪悪感とスター（免罪符）を計算
selected_cards.each do |card|
  guilt_score += card['guilt'].to_i
  star_count += 1 if card['star']
end

# Ruby側の判定ロジック（罪悪感30以下 または スター2個以上で無罪）
is_innocent = (guilt_score <= 30) || (star_count >= 2)
verdict = is_innocent ? '無罪' : '有罪'

# スコア計算
final_score = if is_innocent
                100 - guilt_score + (star_count * 20)
              else
                [10, 50 - guilt_score].max
              end

# 結果メッセージの作成
result_info = if is_innocent
                {
                  verdict: '無罪',
                  foodText: 'ヘルシーごはん',
                  detail: 'サラダ・豆腐・黒ウーロン茶',
                  comment: '【Ruby裁判官】免罪符の力でヘルシーと認められました！'
                }
              else
                {
                  verdict: '有罪',
                  foodText: '太りそうなごはん',
                  detail: 'マシマシラーメン・ハイカロリー飯',
                  comment: '【Ruby裁判官】言い訳無用！これは完全にアウトです！'
                }
              end

# Node.jsへ結果をJSON形式で返す
output = {
  verdict: verdict,
  score: final_score,
  starCount: star_count,
  guiltScore: guilt_score,
  resultInfo: result_info
}

puts JSON.generate(output)