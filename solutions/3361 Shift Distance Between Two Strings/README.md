# [3361. 两个字符串的切换距离 (Shift Distance Between Two Strings)](https://leetcode.cn/problems/shift-distance-between-two-strings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/shift-distance-between-two-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shift-distance-between-two-strings/description/) | 源码：[JavaScript](./3361%20Shift%20Distance%20Between%20Two%20Strings.js) · [Go](./3361%20Shift%20Distance%20Between%20Two%20Strings.go) · [Rust](./3361%20Shift%20Distance%20Between%20Two%20Strings.rs)

## 题目描述

<p>给你两个长度相同的字符串&nbsp;<code>s</code> 和&nbsp;<code>t</code>&nbsp;，以及两个整数数组&nbsp;<code>nextCost</code> 和&nbsp;<code>previousCost</code>&nbsp;。</p>

<p>一次操作中，你可以选择 <code>s</code>&nbsp;中的一个下标 <code>i</code>&nbsp;，执行以下操作 <strong>之一</strong>&nbsp;：</p>

<ul>
	<li>将&nbsp;<code>s[i]</code>&nbsp;切换为字母表中的下一个字母，如果&nbsp;<code>s[i] == 'z'</code>&nbsp;，切换后得到&nbsp;<code>'a'</code>&nbsp;。操作的代价为&nbsp;<code>nextCost[j]</code>&nbsp;，其中&nbsp;<code>j</code>&nbsp;表示&nbsp;<code>s[i]</code>&nbsp;在字母表中的下标。</li>
	<li>将&nbsp;<code>s[i]</code>&nbsp;切换为字母表中的上一个字母，如果&nbsp;<code>s[i] == 'a'</code>&nbsp;，切换后得到&nbsp;<code>'z'</code>&nbsp;。操作的代价为&nbsp;<code>previousCost[j]</code>&nbsp;，其中&nbsp;<code>j</code> 是&nbsp;<code>s[i]</code>&nbsp;在字母表中的下标。</li>
</ul>

<p><strong>切换距离</strong>&nbsp;指的是将字符串 <code>s</code>&nbsp;变为字符串 <code>t</code>&nbsp;的 <strong>最少</strong>&nbsp;操作代价总和。</p>

<p>请你返回从 <code>s</code>&nbsp;到 <code>t</code>&nbsp;的 <strong>切换距离</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "abab", t = "baba", nextCost = [100,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0], previousCost = [1,100,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><b>解释：</b></p>

<ul>
	<li>选择下标&nbsp;<code>i = 0</code>&nbsp;并将&nbsp;<code>s[0]</code>&nbsp;向前切换 25 次，总代价为 1 。</li>
	<li>选择下标&nbsp;<code>i = 1</code>&nbsp;并将&nbsp;<code>s[1]</code>&nbsp;向后切换 25 次，总代价为 0 。</li>
	<li>选择下标&nbsp;<code>i = 2</code>&nbsp;并将&nbsp;<code>s[2]</code>&nbsp;向前切换 25 次，总代价为 1 。</li>
	<li>选择下标&nbsp;<code>i = 3</code>&nbsp;并将&nbsp;<code>s[3]</code>&nbsp;向后切换 25 次，总代价为 0 。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "leet", t = "code", nextCost = [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1], previousCost = [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]</span></p>

<p><span class="example-io"><b>输出：</b>31</span></p>

<p><b>解释：</b></p>

<ul>
	<li>选择下标&nbsp;<code>i = 0</code>&nbsp;并将&nbsp;<code>s[0]</code>&nbsp;向前切换 9 次，总代价为 9 。</li>
	<li>选择下标&nbsp;<code>i = 1</code>&nbsp;并将&nbsp;<code>s[1]</code>&nbsp;向后切换 10 次，总代价为 10 。</li>
	<li>选择下标&nbsp;<code>i = 2</code> 并将&nbsp;<code>s[2]</code>&nbsp;向前切换 1 次，总代价为 1 。</li>
	<li>选择下标 <code>i = 3</code> 并将&nbsp;<code>s[3]</code>&nbsp;向后切换 11 次，总代价为 11 。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length == t.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 和&nbsp;<code>t</code>&nbsp;都只包含小写英文字母。</li>
	<li><code>nextCost.length == previousCost.length == 26</code></li>
	<li><code>0 &lt;= nextCost[i], previousCost[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每位字母可沿字母表正向或反向循环移动，费用分别为 $\textit{nextCost}$ 与 $\textit{previousCost}$。 $n \le 10^5$，需对每位在 $O(1)$ 内求出两种方向的代价。
>
> 把费用数组复制一份接在后面，前缀和即可在环上取任意弧长。
>
> 正向用 $\textit{s1}[y]-\textit{s1}[x]$（必要时 $y$ 加 $26$），反向对称，取较小者累加。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each letter may move forward or backward around the alphabet with costs $\textit{nextCost}$ and $\textit{previousCost}$. With $n \le 10^5$ both directions must be $O(1)$ per character.
>
> Duplicating the cost arrays and taking prefix sums lets us read any circular arc.
>
> The forward cost is $\textit{s1}[y]-\textit{s1}[x]$ (adding $26$ to $y$ when needed); the backward cost is symmetric. We add the smaller of the two.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s, t 与代价数组"]) --> A["构造倍长数组并求前缀和 s1 与 s2"]
    A --> B["遍历下标 i，取字母偏移 x 与 y"]
    B --> C{"需要绕环计算?"}
    C -->|"正向"| D["求正向弧代价 s1 差值"]
    C -->|"反向"| E["求反向弧代价 s2 差值"]
    D --> F["取正反代价较小值累加进 ans"]
    E --> F
    F --> Z(["返回切换总距离 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3361 Shift Distance Between Two Strings.js](./3361%20Shift%20Distance%20Between%20Two%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shift-distance-between-two-strings/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @param {number[]} nextCost
 * @param {number[]} previousCost
 * @return {number}
 */
function shiftDistance(s, t, nextCost, previousCost) {
    const m = 26;
    const s1 = Array((m << 1) + 1).fill(0);
    const s2 = Array((m << 1) + 1).fill(0);
    for(let i = 0; i < m << 1; i++){
        s1[i + 1] = s1[i] + nextCost[i % m];
        s2[i + 1] = s2[i] + previousCost[(i + 1) % m];
    }
    let ans = 0;
    const a = 'a'.charCodeAt(0);
    for(let i = 0; i < s.length; i++){
        const x = s.charCodeAt(i) - a;
        const y = t.charCodeAt(i) - a;
        const c1 = s1[y + (y < x ? m : 0)] - s1[x];
        const c2 = s2[x + (x < y ? m : 0)] - s2[y];
        ans += Math.min(c1, c2);
    }
    return ans;
}
```

### Go

> 源码：[3361 Shift Distance Between Two Strings.go](./3361%20Shift%20Distance%20Between%20Two%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/shift-distance-between-two-strings/description/

func shiftDistance(s string, t string, nextCost []int, previousCost []int) (ans int64) {
	m := 26
	s1 := make([]int64, (m<<1)+1)
	s2 := make([]int64, (m<<1)+1)
	for i := 0; i < (m << 1); i++ {
		s1[i+1] = s1[i] + int64(nextCost[i%m])
		s2[i+1] = s2[i] + int64(previousCost[(i+1)%m])
	}
	for i := 0; i < len(s); i++ {
		x := int(s[i] - 'a')
		y := int(t[i] - 'a')
		z := y
		if y < x {
			z += m
		}
		c1 := s1[z] - s1[x]
		z = x
		if x < y {
			z += m
		}
		c2 := s2[z] - s2[y]
		ans += min(c1, c2)
	}
	return
}
```

### Rust

> 源码：[3361 Shift Distance Between Two Strings.rs](./3361%20Shift%20Distance%20Between%20Two%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/shift-distance-between-two-strings/description/

impl Solution {
    pub fn shift_distance(
        s: String,
        t: String,
        next_cost: Vec<i32>,
        previous_cost: Vec<i32>,
    ) -> i64 {
        const M: usize = 26;
        let mut s1 = [0i64; M * 2 + 1];
        let mut s2 = [0i64; M * 2 + 1];
        for i in 0..(M * 2) {
            s1[i + 1] = s1[i] + next_cost[i % M] as i64;
            s2[i + 1] = s2[i] + previous_cost[(i + 1) % M] as i64;
        }

        let mut ans = 0i64;
        for (sb, tb) in s.bytes().zip(t.bytes()) {
            let x = (sb - b'a') as usize;
            let y = (tb - b'a') as usize;
            let z1 = if y < x { y + M } else { y };
            let c1 = s1[z1] - s1[x];
            let z2 = if x < y { x + M } else { x };
            let c2 = s2[z2] - s2[y];
            ans += c1.min(c2);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3361](https://leetcode.cn/problems/shift-distance-between-two-strings/description/) · [LeetCode #3361](https://leetcode.com/problems/shift-distance-between-two-strings/description/)。
