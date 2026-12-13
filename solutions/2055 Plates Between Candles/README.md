# [2055. 蜡烛之间的盘子 (Plates Between Candles)](https://leetcode.cn/problems/plates-between-candles/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`二分查找`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/plates-between-candles/description/) · [LeetCode 英文题面](https://leetcode.com/problems/plates-between-candles/description/) | 源码：[JavaScript](./2055%20Plates%20Between%20Candles.js) · [Go](./2055%20Plates%20Between%20Candles.go) · [Rust](./2055%20Plates%20Between%20Candles.rs)

## 题目描述

<p>给你一个长桌子，桌子上盘子和蜡烛排成一列。给你一个下标从 <strong>0</strong>&nbsp;开始的字符串&nbsp;<code>s</code>&nbsp;，它只包含字符&nbsp;<code>'*'</code> 和&nbsp;<code>'|'</code>&nbsp;，其中&nbsp;<code>'*'</code>&nbsp;表示一个 <strong>盘子</strong>&nbsp;，<code>'|'</code>&nbsp;表示一支&nbsp;<strong>蜡烛</strong>&nbsp;。</p>

<p>同时给你一个下标从 <strong>0</strong>&nbsp;开始的二维整数数组&nbsp;<code>queries</code>&nbsp;，其中&nbsp;<code>queries[i] = [left<sub>i</sub>, right<sub>i</sub>]</code>&nbsp;表示 <strong>子字符串</strong>&nbsp;<code>s[left<sub>i</sub>...right<sub>i</sub>]</code>&nbsp;（<strong>包含左右端点的字符</strong>）。对于每个查询，你需要找到 <strong>子字符串中</strong>&nbsp;在 <strong>两支蜡烛之间</strong>&nbsp;的盘子的 <b>数目</b>&nbsp;。如果一个盘子在 <strong>子字符串中</strong>&nbsp;左边和右边 <strong>都</strong>&nbsp;至少有一支蜡烛，那么这个盘子满足在 <strong>两支蜡烛之间</strong>&nbsp;。</p>

<ul>
	<li>比方说，<code>s = "||**||**|*"</code>&nbsp;，查询&nbsp;<code>[3, 8]</code>&nbsp;，表示的是子字符串&nbsp;<code>"*||<strong><em>**</em></strong>|"</code>&nbsp;。子字符串中在两支蜡烛之间的盘子数目为&nbsp;<code>2</code>&nbsp;，子字符串中右边两个盘子在它们左边和右边 <strong>都 </strong>至少有一支蜡烛。</li>
</ul>

<p>请你返回一个整数数组&nbsp;<code>answer</code>&nbsp;，其中&nbsp;<code>answer[i]</code>&nbsp;是第&nbsp;<code>i</code>&nbsp;个查询的答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><img alt="ex-1" src="./images/ex-1.png" style="width: 400px; height: 134px;"></p>

<pre><b>输入：</b>s = "**|**|***|", queries = [[2,5],[5,9]]
<b>输出：</b>[2,3]
<b>解释：</b>
- queries[0] 有两个盘子在蜡烛之间。
- queries[1] 有三个盘子在蜡烛之间。
</pre>

<p><strong>示例 2:</strong></p>

<p><img alt="ex-2" src="./images/ex-2.png" style="width: 600px; height: 193px;"></p>

<pre><b>输入：</b>s = "***|**|*****|**||**|*", queries = [[1,17],[4,5],[14,17],[5,11],[15,16]]
<b>输出：</b>[9,0,0,0,0]
<strong>解释：</strong>
- queries[0] 有 9 个盘子在蜡烛之间。
- 另一个查询没有盘子在蜡烛之间。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code>&nbsp;只包含字符&nbsp;<code>'*'</code> 和&nbsp;<code>'|'</code>&nbsp;。</li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i].length == 2</code></li>
	<li><code>0 &lt;= left<sub>i</sub> &lt;= right<sub>i</sub> &lt; s.length</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 询问次数与串长均为 $10^5$，不能对每个区间再扫盘子。一段盘子被计入当且仅当左右都有蜡烛夹住。
>
> 盘子前缀和给出任意开区间内的 `*` 个数；再预处理每个位置左侧最近与右侧最近的 `|`。询问 $[l,r]$ 取右侧第一根蜡烛 $i$ 与左侧最后一根 $j$，若 $i<j$ 则答案为 $\textit{presum}[j]-\textit{presum}[i+1]$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Both the string and the query count reach $10^5$, so each query cannot scan. Plates count only when candles bound them on both sides.
>
> A prefix of `*` gives any open-interval count; nearest-left and nearest-right `|` are precomputed. For $[l,r]$ take the first candle $i$ to the right of $l$ and the last $j$ to the left of $r$; if $i<j$ the answer is $\textit{presum}[j]-\textit{presum}[i+1]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与查询列表 queries"]) --> A["一次扫描构建盘子前缀和及左右最近蜡烛下标数组"]
    A --> B["遍历每个查询区间 [l, r]"]
    B --> C["取右侧最近蜡烛 i = right[l] 与左侧最近蜡烛 j = left[r]"]
    C --> D{"i 小于 j?"}
    D -->|"是"| E["答案记为 prefix[j] - prefix[i + 1]"]
    D -->|"否"| F["有效盘子数为 0"]
    E --> B
    F --> B
    B -->|"全部处理完毕"| Z(["返回结果数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2055 Plates Between Candles.js](./2055%20Plates%20Between%20Candles.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/plates-between-candles/description/
 */

/**
 * @param {string} s
 * @param {number[][]} queries
 * @return {number[]}
 */
var platesBetweenCandles = function(s, queries) {
  const n = s.length;
  const prefixPlates = new Array(n + 1).fill(0);
  const leftCandle = new Array(n).fill(-1);
  const rightCandle = new Array(n).fill(-1);

  for (let i = 0, candle = -1; i < n; i++) {
    prefixPlates[i + 1] = prefixPlates[i] + (s[i] === '*' ? 1 : 0);
    if (s[i] === '|') candle = i;
    leftCandle[i] = candle;
  }

  for (let i = n - 1, candle = -1; i >= 0; i--) {
    if (s[i] === '|') candle = i;
    rightCandle[i] = candle;
  }

  const result = new Array(queries.length).fill(0);
  for (let i = 0; i < queries.length; i++) {
    const [start, end] = queries[i];
    const left = rightCandle[start];
    const right = leftCandle[end];
    if (left !== -1 && right !== -1 && left < right) {
      result[i] = prefixPlates[right] - prefixPlates[left];
    }
  }

  return result;
};
```

### Go

> 源码：[2055 Plates Between Candles.go](./2055%20Plates%20Between%20Candles.go)

```go
// @desc see:https://leetcode.com/problems/plates-between-candles/description/

func platesBetweenCandles(s string, queries [][]int) []int {
	n := len(s)
	presum := make([]int, n+1)
	for i := range s {
		if s[i] == '*' {
			presum[i+1] = 1
		}
		presum[i+1] += presum[i]
	}
	left, right := make([]int, n), make([]int, n)
	for i, l := 0, -1; i < n; i++ {
		if s[i] == '|' {
			l = i
		}
		left[i] = l
	}
	for i, r := n-1, -1; i >= 0; i-- {
		if s[i] == '|' {
			r = i
		}
		right[i] = r
	}
	ans := make([]int, len(queries))
	for k, q := range queries {
		i, j := right[q[0]], left[q[1]]
		if i >= 0 && j >= 0 && i < j {
			ans[k] = presum[j] - presum[i+1]
		}
	}
	return ans
}
```

### Rust

> 源码：[2055 Plates Between Candles.rs](./2055%20Plates%20Between%20Candles.rs)

```rust
// @desc see:https://leetcode.com/problems/plates-between-candles/description/

impl Solution {
    pub fn plates_between_candles(s: String, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let mut prefix_sums = vec![(0_u32, 0_u32); s.len()].into_boxed_slice();
        let mut full_plates = 0;
        let mut current_plates = 0;

        for (target, c) in prefix_sums.iter_mut().zip(s.bytes()) {
            if c == b'|' {
                full_plates += current_plates;
                current_plates = 0;
            } else {
                current_plates += 1;
            }

            target.1 = full_plates;
        }

        full_plates += current_plates;
        current_plates = 0;

        for (target, c) in prefix_sums.iter_mut().zip(s.bytes()).rev() {
            if c == b'|' {
                full_plates -= current_plates;
                current_plates = 0;
            } else {
                current_plates += 1;
            }

            target.0 = full_plates;
        }

        queries
            .into_iter()
            .map(|query| {
                let [left, right] = query.try_into().ok().unwrap();
                let right_sum = prefix_sums[right.cast_unsigned() as usize].1;
                let left_sum = prefix_sums[left.cast_unsigned() as usize].0;

                right_sum.saturating_sub(left_sum) as _
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2055](https://leetcode.cn/problems/plates-between-candles/description/) · [LeetCode #2055](https://leetcode.com/problems/plates-between-candles/description/)。
