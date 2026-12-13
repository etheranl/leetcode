# [3443. K 次修改后的最大曼哈顿距离 (Maximum Manhattan Distance After K Changes)](https://leetcode.cn/problems/maximum-manhattan-distance-after-k-changes/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`数学`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-manhattan-distance-after-k-changes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-manhattan-distance-after-k-changes/description/) | 源码：[JavaScript](./3443%20Maximum%20Manhattan%20Distance%20After%20K%20Changes.js) · [Go](./3443%20Maximum%20Manhattan%20Distance%20After%20K%20Changes.go) · [Rust](./3443%20Maximum%20Manhattan%20Distance%20After%20K%20Changes.rs)

## 题目描述

<p>给你一个由字符 <code>'N'</code>、<code>'S'</code>、<code>'E'</code> 和 <code>'W'</code> 组成的字符串 <code>s</code>，其中 <code>s[i]</code> 表示在无限网格中的移动操作：</p>

<ul>
	<li><code>'N'</code>：向北移动 1 个单位。</li>
	<li><code>'S'</code>：向南移动 1 个单位。</li>
	<li><code>'E'</code>：向东移动 1 个单位。</li>
	<li><code>'W'</code>：向西移动 1 个单位。</li>
</ul>

<p>初始时，你位于原点 <code>(0, 0)</code>。你 <strong>最多</strong> 可以修改 <code>k</code> 个字符为任意四个方向之一。</p>

<p>请找出在 <strong>按顺序</strong> 执行所有移动操作过程中的 <strong>任意时刻</strong> ，所能达到的离原点的&nbsp;<strong>最大曼哈顿距离&nbsp;</strong>。</p>

<p><strong>曼哈顿距离&nbsp;</strong>定义为两个坐标点 <code>(x<sub>i</sub>, y<sub>i</sub>)</code> 和 <code>(x<sub>j</sub>, y<sub>j</sub>)</code> 的横向距离绝对值与纵向距离绝对值之和，即 <code>|x<sub>i</sub> - x<sub>j</sub>| + |y<sub>i</sub> - y<sub>j</sub>|</code>。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "NWSE", k = 1</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><b>解释：</b></p>

<p>将&nbsp;<code>s[2]</code>&nbsp;从&nbsp;<code>'S'</code>&nbsp;改为&nbsp;<code>'N'</code> ，字符串&nbsp;<code>s</code>&nbsp;变为&nbsp;<code>"NWNE"</code> 。</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">移动操作</th>
			<th style="border: 1px solid black;">位置 (x, y)</th>
			<th style="border: 1px solid black;">曼哈顿距离</th>
			<th style="border: 1px solid black;">最大值</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">s[0] == 'N'</td>
			<td style="border: 1px solid black;">(0, 1)</td>
			<td style="border: 1px solid black;">0 + 1 = 1</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">s[1] == 'W'</td>
			<td style="border: 1px solid black;">(-1, 1)</td>
			<td style="border: 1px solid black;">1 + 1 = 2</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">s[2] == 'N'</td>
			<td style="border: 1px solid black;">(-1, 2)</td>
			<td style="border: 1px solid black;">1 + 2 = 3</td>
			<td style="border: 1px solid black;">3</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">s[3] == 'E'</td>
			<td style="border: 1px solid black;">(0, 2)</td>
			<td style="border: 1px solid black;">0 + 2 = 2</td>
			<td style="border: 1px solid black;">3</td>
		</tr>
	</tbody>
</table>

<p>执行移动操作过程中，距离原点的最大曼哈顿距离是 3 。</p>
</div>

<p><b>示例 2：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "NSWWEW", k = 3</span></p>

<p><span class="example-io"><b>输出：</b>6</span></p>

<p><b>解释：</b></p>

<p>将&nbsp;<code>s[1]</code>&nbsp;从&nbsp;<code>'S'</code>&nbsp;改为&nbsp;<code>'N'</code> ，将&nbsp;<code>s[4]</code>&nbsp;从&nbsp;<code>'E'</code>&nbsp;改为&nbsp;<code>'W'</code> 。字符串&nbsp;<code>s</code>&nbsp;变为&nbsp;<code>"NNWWWW"</code>&nbsp;。</p>

<p>执行移动操作过程中，距离原点的最大曼哈顿距离是 6&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= k &lt;= s.length</code></li>
	<li><code>s</code>&nbsp;仅由&nbsp;<code>'N'</code>、<code>'S'</code>、<code>'E'</code>&nbsp;和&nbsp;<code>'W'</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 贪心

> **思考**
>
> 每一步改变方向，至多改 $k$ 次，最大化某一前缀结束后的曼哈顿距离。若搜索改哪些步， $4^{n}$ 不可行。
>
> 曼哈顿距离在平面上由最终的主导象限决定。把目标象限固定为四种对角方向之一后，朝该象限的步直接加一，其它步优先用改写次数变成加一，用尽则减一。
>
> 对 $\textit{SE}/\textit{SW}/\textit{NE}/\textit{NW}$ 各跑一遍贪心，取过程中 $mx$ 的最大值。

我们可以枚举四种情况，分别为 $\textit{SE}$, $\textit{SW}$, $\textit{NE}$, $\textit{NW}$，然后计算每种情况下的最大曼哈顿距离。

我们定义一个函数 $\textit{calc}(a, b)$，用于计算最终生效方向为 $a$ 和 $b$ 时的最大曼哈顿距离。

我们定义变量 $mx$ 用于记录当前的曼哈顿距离，定义 $\textit{cnt}$ 用于记录已经修改的次数，答案 $\textit{ans}$ 初始化为 $0$。

遍历字符串 $s$，如果当前字符为 $a$ 或 $b$，则 $mx$ 加 $1$，否则如果 $\textit{cnt} < k$，则 $mx$ 加 $1$，而 $\textit{cnt}$ 加 $1$，否则 $mx$ 减 $1$。然后更新 $\textit{ans} = \max(\textit{ans}, mx)$。

最后返回四种情况下的最大值。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration + Greedy

> **Thinking**
>
> We may change at most $k$ steps and want the maximum Manhattan distance of any prefix. Searching which steps to change is exponential.
>
> The distance is governed by a dominant quadrant. After fixing one of the four diagonal targets, steps already toward it add one; other steps are rewritten while $k$ remains, then subtract.
>
> We run that greedy for $\textit{SE}/\textit{SW}/\textit{NE}/\textit{NW}$ and keep the best $mx$ seen along the way.

We can enumerate four cases: $\textit{SE}$, $\textit{SW}$, $\textit{NE}$, and $\textit{NW}$, and then calculate the maximum Manhattan distance for each case.

We define a function $\textit{calc}(a, b)$ to calculate the maximum Manhattan distance when the effective directions are $a$ and $b$.

We define a variable $mx$ to record the current Manhattan distance, a variable $\textit{cnt}$ to record the number of changes made, and initialize the answer $\textit{ans}$ to $0$.

Traverse the string $s$. If the current character is $a$ or $b$, increment $mx$ by $1$. Otherwise, if $\textit{cnt} < k$, increment $mx$ by $1$ and increment $\textit{cnt}$ by $1$. Otherwise, decrement $mx$ by $1$. Then update $\textit{ans} = \max(\textit{ans}, mx)$.

Finally, return the maximum value among the four cases.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入方向串 s 与修改上限 k"]) --> A["枚举四种目标象限 NE、NW、SE、SW"]
    A --> B["遍历 s 每一步，同向字符距离 mx 加一"]
    B --> C{"异向且已修改次数 cnt 小于 k?"}
    C -->|"是"| D["消耗修改次数 cnt++，mx 加一"]
    C -->|"否"| E["mx 减一"]
    D --> F["用 mx 更新全局最大距离 ans"]
    E --> F
    F --> B
    B -->|"四象限完成"| Z(["返回最大曼哈顿距离 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3443 Maximum Manhattan Distance After K Changes.js](./3443%20Maximum%20Manhattan%20Distance%20After%20K%20Changes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-manhattan-distance-after-k-changes/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
function maxDistance(s, k) {
    const calc = (a, b)=>{
        let [ans, mx, cnt] = [
            0,
            0,
            0
        ];
        for (const c of s){
            if (c === a || c === b) {
                ++mx;
            } else if (cnt < k) {
                ++mx;
                ++cnt;
            } else {
                --mx;
            }
            ans = Math.max(ans, mx);
        }
        return ans;
    };
    const a = calc('S', 'E');
    const b = calc('S', 'W');
    const c = calc('N', 'E');
    const d = calc('N', 'W');
    return Math.max(a, b, c, d);
}
```

### Go

> 源码：[3443 Maximum Manhattan Distance After K Changes.go](./3443%20Maximum%20Manhattan%20Distance%20After%20K%20Changes.go)

```go
// @desc see:https://leetcode.com/problems/maximum-manhattan-distance-after-k-changes/description/

func maxDistance(s string, k int) int {
	calc := func(a rune, b rune) int {
		var ans, mx, cnt int
		for _, c := range s {
			if c == a || c == b {
				mx++
			} else if cnt < k {
				mx++
				cnt++
			} else {
				mx--
			}
			ans = max(ans, mx)
		}
		return ans
	}
	a := calc('S', 'E')
	b := calc('S', 'W')
	c := calc('N', 'E')
	d := calc('N', 'W')
	return max(a, b, c, d)
}
```

### Rust

> 源码：[3443 Maximum Manhattan Distance After K Changes.rs](./3443%20Maximum%20Manhattan%20Distance%20After%20K%20Changes.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-manhattan-distance-after-k-changes/description/

impl Solution {
    pub fn max_distance(s: String, k: i32) -> i32 {
        fn calc(s: &str, a: char, b: char, k: i32) -> i32 {
            let mut ans = 0;
            let mut mx = 0;
            let mut cnt = 0;
            for c in s.chars() {
                if c == a || c == b {
                    mx += 1;
                } else if cnt < k {
                    mx += 1;
                    cnt += 1;
                } else {
                    mx -= 1;
                }
                ans = ans.max(mx);
            }
            ans
        }

        let a = calc(&s, 'S', 'E', k);
        let b = calc(&s, 'S', 'W', k);
        let c = calc(&s, 'N', 'E', k);
        let d = calc(&s, 'N', 'W', k);
        a.max(b).max(c).max(d)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3443](https://leetcode.cn/problems/maximum-manhattan-distance-after-k-changes/description/) · [LeetCode #3443](https://leetcode.com/problems/maximum-manhattan-distance-after-k-changes/description/)。
