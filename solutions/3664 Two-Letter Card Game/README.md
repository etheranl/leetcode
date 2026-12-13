# [3664. 两个字母卡牌游戏 (Two-Letter Card Game)](https://leetcode.cn/problems/two-letter-card-game/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`计数`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/two-letter-card-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/two-letter-card-game/description/) | 源码：[JavaScript](./3664%20Two-Letter%20Card%20Game.js) · [Go](./3664%20Two-Letter%20Card%20Game.go) · [Rust](./3664%20Two-Letter%20Card%20Game.rs)

## 题目描述

<p>给你一副由字符串数组 <code>cards</code> 表示的牌，每张牌上都显示两个小写字母。</p>

<p>同时给你一个字母 <code>x</code>。你按照以下规则进行游戏：</p>

<ul>
	<li>从 0 分开始。</li>
	<li>在每一轮中，你必须从牌堆中找到两张&nbsp;<strong>兼容的&nbsp;</strong>牌，这两张牌对应的字符串都包含字母 <code>x</code>。</li>
	<li>移除这对牌并获得 <strong>1 分</strong>。</li>
	<li>当你再也找不到兼容的牌对时，游戏结束。</li>
</ul>

<p>返回在最优策略下你能获得的&nbsp;<strong>最大&nbsp;</strong>分数。</p>

<p>如果两张牌的字符串在&nbsp;<strong>恰好</strong> 1 个位置上不同，则它们是<strong>兼容的</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">cards = ["aa","ab","ba","ac"], x = "a"</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第一轮，选择并移除 <code>"ab"</code> 和 <code>"ac"</code>，它们是兼容的，因为仅在下标&nbsp;1 处不同。</li>
	<li>第二轮，选择并移除 <code>"aa"</code> 和 <code>"ba"</code>，它们是兼容的，因为仅在下标&nbsp;0 处不同。</li>
</ul>

<p>因为没有更多兼容的牌对，总分为 2。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">cards = ["aa","ab","ba"], x = "a"</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第一轮，选择并移除 <code>"aa"</code> 和 <code>"ba"</code>。</li>
</ul>

<p>因为没有更多兼容的牌对，总分为 1。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">cards = ["aa","ab","ba","ac"], x = "b"</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>唯一包含字符 <code>'b'</code> 的牌是 <code>"ab"</code> 和 <code>"ba"</code>。然而，它们在两个下标上都不同，所以它们不兼容。因此，输出为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>2 &lt;= cards.length &lt;= 10<sup>5</sup></code></li>
	<li><code>cards[i].length == 2</code></li>
	<li>每个 <code>cards[i]</code> 仅由 <code>'a'</code> 到 <code>'j'</code> 之间的小写英文字母组成。</li>
	<li><code>x</code> 是一个 <code>'a'</code> 到 <code>'j'</code> 之间的小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每张牌是两个字母，一次出牌消耗两张共享恰好一个给定字母 $x$ 的牌。求最多回合数。按是否含 $x$ 以及另一字母分类计数。
>
> 含 $x$ 的牌可写成 $x?$ 或 $?x$。两张能配对当且仅当另一字母不同或位置不同。将各类张数贪心配对，剩余再与不含 $x$ 的牌无法配对。
>
> 枚举作为关键字母的 $x$（至多 $26$），对每类计数做有上限的配对，取回合数最大者。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each card is two letters. A move spends two cards that share exactly a prescribed letter $x$. Count cards by whether they contain $x$ and by the other letter.
>
> Cards containing $x$ are $x?$ or $?x$. Two such cards pair when the other letters or the positions differ. Pair those piles greedily; cards without $x$ never pair.
>
> Try each of the $26$ choices of $x$, pair within the counted piles under their caps, and keep the maximum number of moves.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入卡牌数组 cards 与字母 x"]) --> A["按 x?、?x、xx 分类统计频次 cnt1, cnt2, cnt3"]
    A --> B["枚举将 cnt3 分配给左半与右半的张数"]
    B --> C["组内受最大同字母数限制进行两两配对"]
    C --> D["计算当前分配下的最多可出牌回合数"]
    D --> E["取所有分配方案中的最大回合数"]
    E --> Z(["返回最大得分"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3664 Two-Letter Card Game.js](./3664%20Two-Letter%20Card%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/two-letter-card-game/description/
 */

/**
 * @param {string[]} cards
 * @param {character} x
 * @return {number}
 */
var score = function(cards, x) {
  const cnt1 = new Int32Array(26);
  const cnt2 = new Int32Array(26);
  let cnt3 = 0;
  const xCode = x.charCodeAt(0);

  for (const s of cards) {
    const c0 = s.charCodeAt(0);
    const c1 = s.charCodeAt(1);
    if (c0 === xCode && c1 === xCode) {
      cnt3++;
    } else if (c0 === xCode) {
      cnt1[c1 - 97]++;
    } else if (c1 === xCode) {
      cnt2[c0 - 97]++;
    }
  }

  let total1 = 0;
  let mx1 = 0;
  let total2 = 0;
  let mx2 = 0;
  for (let i = 0; i < 26; i++) {
    total1 += cnt1[i];
    if (cnt1[i] > mx1) mx1 = cnt1[i];
    total2 += cnt2[i];
    if (cnt2[i] > mx2) mx2 = cnt2[i];
  }

  const pair1 = Math.min(total1 - mx1, Math.floor(total1 / 2));
  const pair2 = Math.min(total2 - mx2, Math.floor(total2 / 2));
  const pair3 = Math.min((total1 - 2 * pair1) + (total2 - 2 * pair2), cnt3);
  return pair1 + pair2 + pair3 + Math.min(pair1 + pair2, Math.floor((cnt3 - pair3) / 2));
};
```

### Go

> 源码：[3664 Two-Letter Card Game.go](./3664%20Two-Letter%20Card%20Game.go)

```go
// @desc see:https://leetcode.com/problems/two-letter-card-game/description/

// 计算这一组的得分（配对个数），以及剩余元素个数
func calc(cnt []int, x byte) (int, int) {
	sum, mx := 0, 0
	for i, c := range cnt {
		if i != int(x-'a') {
			sum += c
			mx = max(mx, c)
		}
	}
	pairs := min(sum/2, sum-mx)
	return pairs, sum - pairs*2
}

func score(cards []string, x byte) int {
	var cnt1, cnt2 [10]int
	for _, s := range cards {
		if s[0] == x {
			cnt1[s[1]-'a']++
		} else if s[1] == x {
			cnt2[s[0]-'a']++
		}
	}

	pairs1, left1 := calc(cnt1[:], x)
	pairs2, left2 := calc(cnt2[:], x)
	ans := pairs1 + pairs2 // 不考虑 xx 时的得分

	cntXX := cnt1[x-'a']
	// 把 xx 和剩下的 x? 和 ?x 配对
	// 每有 1 个 xx，得分就能增加一，但这不能超过剩下的 x? 和 ?x 的个数 left1+left2
	if cntXX > 0 {
		mn := min(cntXX, left1+left2)
		ans += mn
		cntXX -= mn
	}

	// 如果还有 xx，就撤销之前的配对，比如 (ax,bx) 改成 (ax,xx) 和 (bx,xx)
	// 每有 2 个 xx，得分就能增加一，但这不能超过之前的配对个数 pairs1+pairs2
	// 由于这种方案平均每个 xx 只能增加 0.5 分，不如上面的，所以先考虑把 xx 和剩下的 x? 和 ?x 配对，再考虑撤销之前的配对
	if cntXX > 0 {
		ans += min(cntXX/2, pairs1+pairs2)
	}

	return ans
}
```

### Rust

> 源码：[3664 Two-Letter Card Game.rs](./3664%20Two-Letter%20Card%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/two-letter-card-game/description/

impl Solution {
    pub fn score(cards: Vec<String>, x: char) -> i32 {
        let xb = x as u8;
        let xi = (xb - b'a') as usize;
        let mut cnt1 = [0i32; 26];
        let mut cnt2 = [0i32; 26];
        for s in &cards {
            let b = s.as_bytes();
            if b[0] == xb {
                cnt1[(b[1] - b'a') as usize] += 1;
            } else if b[1] == xb {
                cnt2[(b[0] - b'a') as usize] += 1;
            }
        }

        let calc = |cnt: &[i32; 26]| -> (i32, i32) {
            let mut sum = 0;
            let mut mx = 0;
            for (i, &c) in cnt.iter().enumerate() {
                if i != xi {
                    sum += c;
                    mx = mx.max(c);
                }
            }
            let pairs = (sum / 2).min(sum - mx);
            (pairs, sum - pairs * 2)
        };

        let (pairs1, left1) = calc(&cnt1);
        let (pairs2, left2) = calc(&cnt2);
        let mut ans = pairs1 + pairs2;

        let mut cnt_xx = cnt1[xi];
        if cnt_xx > 0 {
            let mn = cnt_xx.min(left1 + left2);
            ans += mn;
            cnt_xx -= mn;
        }
        if cnt_xx > 0 {
            ans += (cnt_xx / 2).min(pairs1 + pairs2);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3664](https://leetcode.cn/problems/two-letter-card-game/description/) · [LeetCode #3664](https://leetcode.com/problems/two-letter-card-game/description/)。
