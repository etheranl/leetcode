# [821. 字符的最短距离 (Shortest Distance to a Character)](https://leetcode.cn/problems/shortest-distance-to-a-character/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-distance-to-a-character/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-distance-to-a-character/description/) | 源码：[JavaScript](./821%20Shortest%20Distance%20to%20a%20Character.js) · [Go](./821%20Shortest%20Distance%20to%20a%20Character.go) · [Rust](./821%20Shortest%20Distance%20to%20a%20Character.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> 和一个字符 <code>c</code> ，且 <code>c</code> 是 <code>s</code> 中出现过的字符。</p>

<p>返回一个整数数组 <code>answer</code> ，其中 <code>answer.length == s.length</code> 且 <code>answer[i]</code> 是 <code>s</code> 中从下标 <code>i</code> 到离它 <strong>最近</strong> 的字符 <code>c</code> 的 <strong>距离</strong> 。</p>

<p>两个下标&nbsp;<code>i</code> 和 <code>j</code> 之间的 <strong>距离</strong> 为 <code>abs(i - j)</code> ，其中 <code>abs</code> 是绝对值函数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "loveleetcode", c = "e"
<strong>输出：</strong>[3,2,1,0,1,0,0,1,2,2,1,0]
<strong>解释：</strong>字符 'e' 出现在下标 3、5、6 和 11 处（下标从 0 开始计数）。
距下标 0 最近的 'e' 出现在下标 3 ，所以距离为 abs(0 - 3) = 3 。
距下标 1 最近的 'e' 出现在下标 3 ，所以距离为 abs(1 - 3) = 2 。
对于下标 4 ，出现在下标 3 和下标 5 处的 'e' 都离它最近，但距离是一样的 abs(4 - 3) == abs(4 - 5) = 1 。
距下标 8 最近的 'e' 出现在下标 6 ，所以距离为 abs(8 - 6) = 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "aaab", c = "b"
<strong>输出：</strong>[3,2,1,0]
</pre>

<p>&nbsp;</p>
<strong>提示：</strong>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>4</sup></code></li>
	<li><code>s[i]</code> 和 <code>c</code> 均为小写英文字母</li>
	<li>题目数据保证 <code>c</code> 在 <code>s</code> 中至少出现一次</li>
</ul>

## 解题思路（中文）

### 方法一：两次遍历

> **思考**
>
> 对每个位置求到最近字符 $c$ 的距离。若对每个下标向两侧扫描， $n\le 10^4$ 时平方级偏慢。注意到最近的 $c$ 只可能来自左侧或右侧。
>
> 从左向右记录最近的 $c$ 下标，再从右向左扫一遍取更近者。两遍线性扫描即可填满答案数组。

我们先创建一个长度为 $n$ 的答案数组 $\textit{ans}$。

接下来，我们从左到右遍历字符串 $s$，记录最近出现的字符 $c$ 的位置 $\textit{pre}$，那么对于位置 $i$，答案就是 $i - \textit{pre}$，即 $\textit{ans}[i] = i - \textit{pre}$。

然后，我们从右到左遍历字符串 $s$，记录最近出现的字符 $c$ 的位置 $\textit{suf}$，那么对于位置 $i$，答案就是 $\textit{suf} - i$，即 $\textit{ans}[i] = \min(\textit{ans}[i], \textit{suf} - i)$。

最后返回答案数组 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each index needs its distance to the nearest $c$. Scanning both sides from every position is quadratic and unnecessary for $n\le 10^4$. The nearest $c$ is either to the left or to the right.
>
> A left-to-right pass records the latest $c$; a right-to-left pass keeps the closer of the two. Two linear sweeps fill the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与目标字符 c"]) --> A["初始化距离数组 ans 为 +∞"]
    A --> B["从左向右扫描，记录最近 c 位置 pre，置 ans[i] = i - pre"]
    B --> C["从右向左扫描，记录最近 c 位置 suf"]
    C --> D["更新 ans[i] = min(ans[i], suf - i)"]
    D --> Z(["两遍扫描结束后返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[821 Shortest Distance to a Character.js](./821%20Shortest%20Distance%20to%20a%20Character.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-distance-to-a-character/description/
 */

/**
 * @param {string} s
 * @param {character} c
 * @return {number[]}
 */
function shortestToChar(s, c) {
    const n = s.length;
    const inf = 1 << 30;
    const ans = new Array(n).fill(inf);
    for(let i = 0, pre = -inf; i < n; ++i){
        if (s[i] === c) {
            pre = i;
        }
        ans[i] = i - pre;
    }
    for(let i = n - 1, suf = inf; i >= 0; --i){
        if (s[i] === c) {
            suf = i;
        }
        ans[i] = Math.min(ans[i], suf - i);
    }
    return ans;
}
```

### Go

> 源码：[821 Shortest Distance to a Character.go](./821%20Shortest%20Distance%20to%20a%20Character.go)

```go
// @desc see:https://leetcode.com/problems/shortest-distance-to-a-character/description/

func shortestToChar(s string, c byte) []int {
	n := len(s)
	ans := make([]int, n)
	const inf int = 1 << 30
	pre := -inf
	for i := range s {
		if s[i] == c {
			pre = i
		}
		ans[i] = i - pre
	}
	suf := inf
	for i := n - 1; i >= 0; i-- {
		if s[i] == c {
			suf = i
		}
		ans[i] = min(ans[i], suf-i)
	}
	return ans
}
```

### Rust

> 源码：[821 Shortest Distance to a Character.rs](./821%20Shortest%20Distance%20to%20a%20Character.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-distance-to-a-character/description/

impl Solution {
    pub fn shortest_to_char(s: String, c: char) -> Vec<i32> {
        let c = c as u8;
        let s = s.as_bytes();
        let n = s.len();
        let mut res = vec![i32::MAX; n];
        let mut pre = i32::MAX;
        for i in 0..n {
            if s[i] == c {
                pre = i as i32;
            }
            res[i] = i32::abs((i as i32) - pre);
        }
        pre = i32::MAX;
        for i in (0..n).rev() {
            if s[i] == c {
                pre = i as i32;
            }
            res[i] = res[i].min(i32::abs((i as i32) - pre));
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #821](https://leetcode.cn/problems/shortest-distance-to-a-character/description/) · [LeetCode #821](https://leetcode.com/problems/shortest-distance-to-a-character/description/)。
