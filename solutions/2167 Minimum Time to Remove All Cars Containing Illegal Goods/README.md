# [2167. 移除所有载有违禁货物车厢所需的最少时间 (Minimum Time to Remove All Cars Containing Illegal Goods)](https://leetcode.cn/problems/minimum-time-to-remove-all-cars-containing-illegal-goods/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-time-to-remove-all-cars-containing-illegal-goods/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-time-to-remove-all-cars-containing-illegal-goods/description/) | 源码：[JavaScript](./2167%20Minimum%20Time%20to%20Remove%20All%20Cars%20Containing%20Illegal%20Goods.js) · [Go](./2167%20Minimum%20Time%20to%20Remove%20All%20Cars%20Containing%20Illegal%20Goods.go) · [Rust](./2167%20Minimum%20Time%20to%20Remove%20All%20Cars%20Containing%20Illegal%20Goods.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的二进制字符串 <code>s</code> ，表示一个列车车厢序列。<code>s[i] = '0'</code> 表示第 <code>i</code> 节车厢 <strong>不</strong> 含违禁货物，而 <code>s[i] = '1'</code> 表示第 <code>i</code> 节车厢含违禁货物。</p>

<p>作为列车长，你需要清理掉所有载有违禁货物的车厢。你可以不限次数执行下述三种操作中的任意一个：</p>

<ol>
	<li>从列车 <strong>左</strong> 端移除一节车厢（即移除 <code>s[0]</code>），用去 1 单位时间。</li>
	<li>从列车 <strong>右</strong> 端移除一节车厢（即移除 <code>s[s.length - 1]</code>），用去 1 单位时间。</li>
	<li>从列车车厢序列的 <strong>任意位置</strong> 移除一节车厢，用去 2 单位时间。</li>
</ol>

<p>返回移除所有载有违禁货物车厢所需要的 <strong>最少</strong> 单位时间数。</p>

<p>注意，空的列车车厢序列视为没有车厢含违禁货物。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "<em><strong>11</strong></em>00<em><strong>1</strong></em>0<em><strong>1</strong></em>"
<strong>输出：</strong>5
<strong>解释：</strong>
一种从序列中移除所有载有违禁货物的车厢的方法是：
- 从左端移除一节车厢 2 次。所用时间是 2 * 1 = 2 。
- 从右端移除一节车厢 1 次。所用时间是 1 。
- 移除序列中间位置载有违禁货物的车厢。所用时间是 2 。
总时间是 2 + 1 + 2 = 5 。

一种替代方法是：
- 从左端移除一节车厢 2 次。所用时间是 2 * 1 = 2 。
- 从右端移除一节车厢 3 次。所用时间是 3 * 1 = 3 。
总时间也是 2 + 3 = 5 。

5 是移除所有载有违禁货物的车厢所需要的最少单位时间数。
没有其他方法能够用更少的时间移除这些车厢。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "00<em><strong>1</strong></em>0"
<strong>输出：</strong>2
<strong>解释：</strong>
一种从序列中移除所有载有违禁货物的车厢的方法是：
- 从左端移除一节车厢 3 次。所用时间是 3 * 1 = 3 。
总时间是 3.

另一种从序列中移除所有载有违禁货物的车厢的方法是：
- 移除序列中间位置载有违禁货物的车厢。所用时间是 2 。
总时间是 2.

另一种从序列中移除所有载有违禁货物的车厢的方法是：
- 从右端移除一节车厢 2 次。所用时间是 2 * 1 = 2 。
总时间是 2.

2 是移除所有载有违禁货物的车厢所需要的最少单位时间数。
没有其他方法能够用更少的时间移除这些车厢。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>s[i]</code> 为 <code>'0'</code> 或 <code>'1'</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 非法车厢可从左端连续删、从右端连续删，或花 $2$ 单独拆掉。需要三种手段的最小总代价。枚举左右切断点若每次重算中间拆卸则为二次以上。
>
> 令 $\textit{pre}[i]$ 为处理前缀 $s[:i]$ 的最小代价：遇到 `'0'` 则等于 $\textit{pre}[i-1]$，遇到 `'1'` 则在「单独拆 $2$」与「整段从左边删掉 $i$」中取小。后缀 $\textit{suf}$ 对称。
>
> 答案为所有分割 $\textit{pre}[i]+\textit{suf}[i]$ 的最小值（前缀含 $s[i-1]$，后缀从 $s[i]$ 起）。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Illegal cars may be removed as a left prefix, a right suffix, or individually at cost $2$. We need the cheapest mix. Enumerating the two cuts and rescanning the middle is at least quadratic.
>
> $\textit{pre}[i]$ is the min cost for the prefix of length $i$: a `'0'` copies the previous value, a `'1'` takes $\min(\textit{pre}[i-1]+2,i)$. $\textit{suf}$ is the symmetric suffix DP.
>
> The answer is $\min_i(\textit{pre}[i]+\textit{suf}[i])$ over splits that cover the whole string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入违禁车厢串 s (长 n), 置 leftCost=0, ans=n"]) --> A["从左到右遍历位置 i = 0..n-1"]
    A --> B["遇 1 单拆代价 2 否则 0, 转移 leftCost = min(leftCost + c, i + 1)"]
    B --> C["计算右侧整段清除代价 rightCost = n - 1 - i"]
    C --> D["更新最小总时间 ans = min(ans, leftCost + rightCost)"]
    D --> E{"全部位置枚举完毕?"}
    E -->|"否"| A
    E -->|"是"| Z(["返回移除全部违禁车厢的最少时间 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2167 Minimum Time to Remove All Cars Containing Illegal Goods.js](./2167%20Minimum%20Time%20to%20Remove%20All%20Cars%20Containing%20Illegal%20Goods.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-remove-all-cars-containing-illegal-goods/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var minimumTime = function(s) {
  let leftCost = 0;
  let result = s.length;

  for (let i = 0; i < s.length; i++) {
    leftCost = Math.min(leftCost + (s[i] === '1' ? 2 : 0), i + 1);
    const rightCost = s.length - i - 1;
    result = Math.min(result, leftCost + rightCost);
  }

  return result;
};
```

### Go

> 源码：[2167 Minimum Time to Remove All Cars Containing Illegal Goods.go](./2167%20Minimum%20Time%20to%20Remove%20All%20Cars%20Containing%20Illegal%20Goods.go)

```go
// @desc see:https://leetcode.com/problems/minimum-time-to-remove-all-cars-containing-illegal-goods/description/

func minimumTime(s string) int {
	n := len(s)
	pre := make([]int, n+1)
	suf := make([]int, n+1)
	for i, c := range s {
		pre[i+1] = pre[i]
		if c == '1' {
			pre[i+1] = min(pre[i]+2, i+1)
		}
	}
	for i := n - 1; i >= 0; i-- {
		suf[i] = suf[i+1]
		if s[i] == '1' {
			suf[i] = min(suf[i+1]+2, n-i)
		}
	}
	ans := 0x3f3f3f3f
	for i := 1; i <= n; i++ {
		ans = min(ans, pre[i]+suf[i])
	}
	return ans
}
```

### Rust

> 源码：[2167 Minimum Time to Remove All Cars Containing Illegal Goods.rs](./2167%20Minimum%20Time%20to%20Remove%20All%20Cars%20Containing%20Illegal%20Goods.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-time-to-remove-all-cars-containing-illegal-goods/description/

impl Solution {
    pub fn minimum_time(s: String) -> i32 {
        let n = s.len() as u32;
        let mut left = 0_u32;
        let mut result = n;

        for (i, c) in (1..).zip(s.into_bytes()) {
            left = i.min(left + (u32::from(c) - u32::from(b'0')) * 2);
            result = result.min(left + (n - i));
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2167](https://leetcode.cn/problems/minimum-time-to-remove-all-cars-containing-illegal-goods/description/) · [LeetCode #2167](https://leetcode.com/problems/minimum-time-to-remove-all-cars-containing-illegal-goods/description/)。
