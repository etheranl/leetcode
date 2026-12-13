# [2021. 街上最亮的位置 (Brightest Position on Street) 🔒](https://leetcode.cn/problems/brightest-position-on-street/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`有序集合`、`前缀和`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/brightest-position-on-street/description/) · [LeetCode 英文题面](https://leetcode.com/problems/brightest-position-on-street/description/) | 源码：[JavaScript](./2021%20Brightest%20Position%20on%20Street.js) · [Go](./2021%20Brightest%20Position%20on%20Street.go) · [Rust](./2021%20Brightest%20Position%20on%20Street.rs)

## 题目描述

<p>一条街上有很多的路灯，路灯的坐标由数组&nbsp;<code>lights&nbsp;</code>的形式给出。&nbsp;每个&nbsp;<code>lights[i] = [position<sub>i</sub>, range<sub>i</sub>]</code>&nbsp;代表坐标为&nbsp;<code>position<sub>i</sub></code>&nbsp;的路灯照亮的范围为&nbsp;<code>[position<sub>i</sub> - range<sub>i</sub>, position<sub>i</sub> + range<sub>i</sub>]</code>&nbsp;<strong>（包括顶点）。</strong></p>

<p>位置&nbsp;<code>p</code>&nbsp;的亮度由能够照到&nbsp;<code>p</code>的路灯的数量来决定的。</p>

<p>给出&nbsp;<code>lights</code>, 返回<strong>最亮</strong>的位置&nbsp;。如果有很多，返回坐标最小的。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>
<img src="./images/image-20210928155140-1.png" style="width: 700px; height: 165px;">
<pre><strong>输入:</strong> lights = [[-3,2],[1,2],[3,3]]
<strong>输出:</strong> -1
<strong>解释:</strong>
第一个路灯照亮的范围是[(-3) - 2, (-3) + 2] = [-5, -1].
第二个路灯照亮的范围是 [1 - 2, 1 + 2] = [-1, 3].
第三个路灯照亮的范围是 [3 - 3, 3 + 3] = [0, 6].

坐标-1被第一个和第二个路灯照亮，亮度为2
坐标0，1，2都被第二个和第三个路灯照亮，亮度为2.
对于以上坐标，-1最小，所以返回-1</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入:</strong> lights = [[1,0],[0,1]]
<strong>输出:</strong> 1
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入:</strong> lights = [[1,2]]
<strong>输出:</strong> -1
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= lights.length &lt;= 10<sup>5</sup></code></li>
	<li><code>lights[i].length == 2</code></li>
	<li><code>-10<sup>8</sup> &lt;= position<sub>i</sub> &lt;= 10<sup>8</sup></code></li>
	<li><code>0 &lt;= range<sub>i</sub> &lt;= 10<sup>8</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：差分数组 + 哈希表 + 排序

> **思考**
>
> 每个路灯照亮 $[\textit{pos}-r, \textit{pos}+r]$，求亮度最大的最左位置。坐标范围大，不能开真实数组；路灯数决定了变更点个数。
>
> 差分在 $l$ 加一、 $r+1$ 减一，哈希表收集后按坐标排序扫描，维护前缀和 $s$ 与历史最大 $mx$。
>
> $s$ 创新高时更新答案位置。

我们可以将每个路灯照亮的范围看作是一个区间，区间左端点 $l = \textit{position}_i - \textit{range}_i$，区间右端点 $r = \textit{position}_i + \textit{range}_i$。我们可以利用差分数组的思想，对于每个区间 $[l, r]$，将位置 $l$ 的值加 $1$，将位置 $r + 1$ 的值减 $1$，用哈希表维护每个位置的变化值。

然后从小到大遍历每个位置，计算当前位置的亮度 $s$，如果此前的最大亮度 $mx \lt s$，则更新最大亮度 $mx = s$，并记录当前位置 $\textit{ans} = i$。

最后返回 $\textit{ans}$ 即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为 $\textit{lights}$ 的长度。

## Solution Explanation (English)

### Solution 1: Difference Array + Hash Table + Sorting

> **Thinking**
>
> Each light covers $[\textit{pos}-r, \textit{pos}+r]$; we want the leftmost brightest coordinate. Coordinates are huge, so only the $O(n)$ change points matter.
>
> Difference $+1$ at $l$ and $-1$ at $r+1$, sort keys, and scan with running sum $s$ and maximum $mx$.
>
> When $s$ sets a new maximum, record that position.

We can consider the range illuminated by each street light as an interval, with the left endpoint $l = \textit{position}_i - \textit{range}_i$ and the right endpoint $r = \textit{position}_i + \textit{range}_i$. We can use the idea of a difference array. For each interval $[l, r]$, we add $1$ to the value at position $l$ and subtract $1$ from the value at position $r + 1$. We use a hash table to maintain the change value at each position.

Then we traverse each position in ascending order, calculate the brightness $s$ at the current position. If the previous maximum brightness $mx < s$, then update the maximum brightness $mx = s$ and record the current position $\textit{ans} = i$.

Finally, return $\textit{ans}$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{lights}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入路灯数组 lights"]) --> A["用哈希表 d 记录区间差分：l 处加 1，r + 1 处减 1"]
    A --> B["提取所有变更坐标并按升序排序"]
    B --> C["遍历排序坐标，累加差分得到当前亮度 s"]
    C --> D{"当前亮度 s 严格大于历史最大 mx?"}
    D -->|"是"| E["更新最大亮度 mx = s 与最亮位置 ans = pos"]
    D -->|"否"| C
    E --> C
    C -->|"扫描结束"| Z(["返回最靠左的最亮位置 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2021 Brightest Position on Street.js](./2021%20Brightest%20Position%20on%20Street.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/brightest-position-on-street/description/
 */

/**
 * @param {number[][]} lights
 * @return {number}
 */
var brightestPosition = function (lights) {
    const d = new Map();
    for (const [i, j] of lights) {
        const l = i - j;
        const r = i + j;
        d.set(l, (d.get(l) ?? 0) + 1);
        d.set(r + 1, (d.get(r + 1) ?? 0) - 1);
    }
    const keys = [];
    for (const k of d.keys()) {
        keys.push(k);
    }
    keys.sort((a, b) => a - b);
    let ans = 0;
    let s = 0;
    let mx = 0;
    for (const i of keys) {
        s += d.get(i);
        if (mx < s) {
            mx = s;
            ans = i;
        }
    }
    return ans;
};
```

### Go

> 源码：[2021 Brightest Position on Street.go](./2021%20Brightest%20Position%20on%20Street.go)

```go
// @desc see:https://leetcode.com/problems/brightest-position-on-street/description/

func brightestPosition(lights [][]int) (ans int) {
	d := map[int]int{}
	for _, x := range lights {
		l, r := x[0]-x[1], x[0]+x[1]
		d[l]++
		d[r+1]--
	}
	keys := make([]int, 0, len(d))
	for i := range d {
		keys = append(keys, i)
	}
	sort.Ints(keys)
	mx, s := 0, 0
	for _, i := range keys {
		s += d[i]
		if mx < s {
			mx = s
			ans = i
		}
	}
	return
}
```

### Rust

> 源码：[2021 Brightest Position on Street.rs](./2021%20Brightest%20Position%20on%20Street.rs)

```rust
// @desc see:https://leetcode.com/problems/brightest-position-on-street/description/

use std::collections::BTreeMap;

impl Solution {
    pub fn brightest_position(lights: Vec<Vec<i32>>) -> i32 {
        let mut diff: BTreeMap<i64, i32> = BTreeMap::new();
        for light in lights {
            let pos = light[0] as i64;
            let r = light[1] as i64;
            *diff.entry(pos - r).or_insert(0) += 1;
            *diff.entry(pos + r + 1).or_insert(0) -= 1;
        }
        let mut mx = 0;
        let mut cur = 0;
        let mut ans = 0i32;
        for (pos, delta) in diff {
            cur += delta;
            if cur > mx {
                mx = cur;
                ans = pos as i32;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2021](https://leetcode.cn/problems/brightest-position-on-street/description/) · [LeetCode #2021](https://leetcode.com/problems/brightest-position-on-street/description/)。
