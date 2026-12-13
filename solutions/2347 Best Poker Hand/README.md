# [2347. 最好的扑克手牌 (Best Poker Hand)](https://leetcode.cn/problems/best-poker-hand/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/best-poker-hand/description/) · [LeetCode 英文题面](https://leetcode.com/problems/best-poker-hand/description/) | 源码：[JavaScript](./2347%20Best%20Poker%20Hand.js) · [Go](./2347%20Best%20Poker%20Hand.go) · [Rust](./2347%20Best%20Poker%20Hand.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>ranks</code>&nbsp;和一个字符数组&nbsp;<code>suit</code>&nbsp;。你有&nbsp;<code>5</code>&nbsp;张扑克牌，第&nbsp;<code>i</code>&nbsp;张牌大小为&nbsp;<code>ranks[i]</code>&nbsp;，花色为&nbsp;<code>suits[i]</code>&nbsp;。</p>

<p>下述是从好到坏你可能持有的 <strong>手牌类型&nbsp;</strong>：</p>

<ol>
	<li><code>"Flush"</code>：同花，五张相同花色的扑克牌。</li>
	<li><code>"Three of a Kind"</code>：三条，有 3 张大小相同的扑克牌。</li>
	<li><code>"Pair"</code>：对子，两张大小一样的扑克牌。</li>
	<li><code>"High Card"</code>：高牌，五张大小互不相同的扑克牌。</li>
</ol>

<p>请你返回一个字符串，表示给定的 5 张牌中，你能组成的 <strong>最好手牌类型</strong>&nbsp;。</p>

<p><strong>注意：</strong>返回的字符串&nbsp;<strong>大小写</strong>&nbsp;需与题目描述相同。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>ranks = [13,2,3,1,9], suits = ["a","a","a","a","a"]
<b>输出：</b>"Flush"
<b>解释：</b>5 张扑克牌的花色相同，所以返回 "Flush" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>ranks = [4,4,2,4,4], suits = ["d","a","a","b","c"]
<b>输出：</b>"Three of a Kind"
<b>解释：</b>第一、二和四张牌组成三张相同大小的扑克牌，所以得到 "Three of a Kind" 。
注意我们也可以得到 "Pair" ，但是 "Three of a Kind" 是更好的手牌类型。
有其他的 3 张牌也可以组成 "Three of a Kind" 手牌类型。</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>ranks = [10,10,2,12,9], suits = ["a","b","c","a","d"]
<b>输出：</b>"Pair"
<b>解释：</b>第一和第二张牌大小相同，所以得到 "Pair" 。
我们无法得到 "Flush" 或者 "Three of a Kind" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>ranks.length == suits.length == 5</code></li>
	<li><code>1 &lt;= ranks[i] &lt;= 13</code></li>
	<li><code>'a' &lt;= suits[i] &lt;= 'd'</code></li>
	<li>任意两张扑克牌不会同时有相同的大小和花色。</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 五张牌判定同花、三条、对子或高牌，按优先级只返回一种。牌数固定，计数即可。
>
> 先看花色是否全同；再用点数频次判断是否存在 $\ge 3$ 或恰好 $2$。都不满足则为高牌。

我们可以先遍历数组 $\textit{suits}$，判断相邻两个元素是否均相等，如果是，则返回 `"Flush"`。

接下来，我们用哈希表或数组 $\textit{cnt}$ 统计每张牌的数量：

- 如果有任意一张牌的数量等于 $3$，返回 `"Three of a Kind"`；
- 否则，如果有任意一张牌的数量等于 $2$，返回 `"Pair"`；
- 否则，返回 `"High Card"`。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{ranks}$ 的长度。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Five cards yield Flush, Three of a Kind, Pair, or High Card, in that order. The hand is tiny, so counting suffices.
>
> Test a uniform suit first, then rank frequencies for $\ge 3$ or exactly $2$. Otherwise it is High Card.

We first traverse the array $\textit{suits}$ to check if adjacent elements are equal. If they are, we return `"Flush"`.

Next, we use a hash table or array $\textit{cnt}$ to count the quantity of each card:

- If any card appears $3$ times, return `"Three of a Kind"`;
- Otherwise, if any card appears $2$ times, return `"Pair"`;
- Otherwise, return `"High Card"`.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{ranks}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点数 ranks 与花色 suits"]) --> A{"五张牌花色全相同?"}
    A -->|"是"| B(["返回 Flush"])
    A -->|"否"| C["用数组 count 统计各点数出现次数"]
    C --> D{"存在次数 ≥ 3 的点数?"}
    D -->|"是"| E(["返回 Three of a Kind"])
    D -->|"否"| F{"存在次数等于 2 的点数?"}
    F -->|"是"| G(["返回 Pair"])
    F -->|"否"| Z(["返回 High Card"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2347 Best Poker Hand.js](./2347%20Best%20Poker%20Hand.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/best-poker-hand/description/
 */

/**
 * @param {number[]} ranks
 * @param {character[]} suits
 * @return {string}
 */
function bestHand(ranks, suits) {
    if (suits.every((v)=>v === suits[0])) {
        return 'Flush';
    }
    const count = new Array(14).fill(0);
    let isPair = false;
    for (const v of ranks){
        if (++count[v] === 3) {
            return 'Three of a Kind';
        }
        isPair = isPair || count[v] === 2;
    }
    if (isPair) {
        return 'Pair';
    }
    return 'High Card';
}
```

### Go

> 源码：[2347 Best Poker Hand.go](./2347%20Best%20Poker%20Hand.go)

```go
// @desc see:https://leetcode.com/problems/best-poker-hand/description/

func bestHand(ranks []int, suits []byte) string {
	flush := true
	for i := 1; i < 5 && flush; i++ {
		flush = suits[i] == suits[i-1]
	}
	if flush {
		return "Flush"
	}
	cnt := [14]int{}
	pair := false
	for _, x := range ranks {
		cnt[x]++
		if cnt[x] == 3 {
			return "Three of a Kind"
		}
		pair = pair || cnt[x] == 2
	}
	if pair {
		return "Pair"
	}
	return "High Card"
}
```

### Rust

> 源码：[2347 Best Poker Hand.rs](./2347%20Best%20Poker%20Hand.rs)

```rust
// @desc see:https://leetcode.com/problems/best-poker-hand/description/

impl Solution {
    pub fn best_hand(ranks: Vec<i32>, suits: Vec<char>) -> String {
        if suits.iter().all(|v| *v == suits[0]) {
            return "Flush".to_string();
        }
        let mut count = [0; 14];
        let mut is_pair = false;
        for &v in ranks.iter() {
            let i = v as usize;
            count[i] += 1;
            if count[i] == 3 {
                return "Three of a Kind".to_string();
            }
            is_pair = is_pair || count[i] == 2;
        }
        (if is_pair { "Pair" } else { "High Card" }).to_string()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2347](https://leetcode.cn/problems/best-poker-hand/description/) · [LeetCode #2347](https://leetcode.com/problems/best-poker-hand/description/)。
