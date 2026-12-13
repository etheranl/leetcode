# [3449. 最大化游戏分数的最小值 (Maximize the Minimum Game Score)](https://leetcode.cn/problems/maximize-the-minimum-game-score/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-the-minimum-game-score/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-the-minimum-game-score/description/) | 源码：[JavaScript](./3449%20Maximize%20the%20Minimum%20Game%20Score.js) · [Go](./3449%20Maximize%20the%20Minimum%20Game%20Score.go) · [Rust](./3449%20Maximize%20the%20Minimum%20Game%20Score.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;的数组&nbsp;<code>points</code>&nbsp;和一个整数&nbsp;<code>m</code>&nbsp;。同时有另外一个长度为&nbsp;<code>n</code>&nbsp;的数组&nbsp;<code>gameScore</code>&nbsp;，其中&nbsp;<code>gameScore[i]</code>&nbsp;表示第 <code>i</code>&nbsp;个游戏得到的分数。一开始对于所有的&nbsp;<code>i</code>&nbsp;都有&nbsp;<code>gameScore[i] == 0</code> 。</p>

<p>你开始于下标&nbsp;-1 处，该下标在数组以外（在下标 0 前面一个位置）。你可以执行 <strong>至多&nbsp;</strong><code>m</code>&nbsp;次操作，每一次操作中，你可以执行以下两个操作之一：</p>

<ul>
	<li>将下标增加 1 ，同时将&nbsp;<code>points[i]</code> 添加到&nbsp;<code>gameScore[i]</code>&nbsp;。</li>
	<li>将下标减少 1 ，同时将&nbsp;<code>points[i]</code> 添加到&nbsp;<code>gameScore[i]</code>&nbsp;。</li>
</ul>

<p><b>注意</b>，在第一次移动以后，下标必须始终保持在数组范围以内。</p>

<p>请你返回 <strong>至多</strong>&nbsp;<code>m</code>&nbsp;次操作以后，<code>gameScore</code>&nbsp;里面最小值 <strong>最大</strong>&nbsp;为多少。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>points = [2,4], m = 3</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><strong>解释：</strong></p>

<p>一开始，下标&nbsp;<code>i = -1</code>&nbsp;且&nbsp;<code>gameScore = [0, 0]</code>.</p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">移动</th>
			<th style="border: 1px solid black;">下标</th>
			<th style="border: 1px solid black;">gameScore</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">增加&nbsp;<code>i</code></td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;"><code>[2, 0]</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">增加&nbsp;<code>i</code></td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>[2, 4]</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">减少&nbsp;<code>i</code></td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;"><code>[4, 4]</code></td>
		</tr>
	</tbody>
</table>

<p><code>gameScore</code>&nbsp;中的最小值为 4 ，这是所有方案中可以得到的最大值，所以返回 4 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>points = [1,2,3], m = 5</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><b>解释：</b></p>

<p>一开始，下标&nbsp;<code>i = -1</code> 且&nbsp;<code>gameScore = [0, 0, 0]</code>&nbsp;。</p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">移动</th>
			<th style="border: 1px solid black;">下标</th>
			<th style="border: 1px solid black;">gameScore</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">增加&nbsp;<code>i</code></td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;"><code>[1, 0, 0]</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">增加 <code>i</code></td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>[1, 2, 0]</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">减少&nbsp;<code>i</code></td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;"><code>[2, 2, 0]</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">增加 <code>i</code></td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>[2, 4, 0]</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">增加 <code>i</code></td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>[2, 4, 3]</code></td>
		</tr>
	</tbody>
</table>

<p><code>gameScore</code>&nbsp;中的最小值为 2&nbsp;，这是所有方案中可以得到的最大值，所以返回 2&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == points.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= points[i] &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= m &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 在一条线上往返走 $m$ 步，第 $i$ 个点每被访问一次加 $\textit{points}[i]$，最大化所有点得分的最小值。 $m$ 可达 $10^9$，不能模拟步伐。
>
> 最小化最大值的对偶——最大化最小值——适合二分答案。判定「能否让每个点得分 $\ge x$」时，点 $i$ 至少要被访问 $\lceil x/\textit{points}[i]\rceil$ 次。
>
> 从左到右贪心：当前点还缺的访问必须靠走到它再折返来补，把额外步数累加，最后与 $m$ 比较。二分最小可行 $x$ 即答案。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We walk back and forth for $m$ steps on a line; visiting $i$ adds $\textit{points}[i]$. Maximize the minimum score. $m$ can be $10^9$, so steps cannot be simulated.
>
> Maximizing a minimum is a binary search. Feasibility for $x$ means point $i$ is visited at least $\lceil x/\textit{points}[i]\rceil$ times.
>
> A left-to-right greedy covers leftover visits by walking to the point and turning back, accumulating extra steps, then compares with $m$. The smallest feasible $x$ is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 points 与步数 m"]) --> A{"m 小于 n?"}
    A -->|"是"| B(["无法遍历全部点，返回 0"])
    A -->|"否"| C["二分目标最小分数 mid"]
    C --> D["从左到右贪心计算所有点达 mid 所需往返步数 cnt"]
    D --> E{"总步数 cnt ≤ m?"}
    E -->|"是"| F["mid 可行，提高下界 l = mid"]
    E -->|"否"| G["步数超限，降低上界 r = mid - 1"]
    F --> C
    G --> C
    C -->|"二分结束"| Z(["返回最大可行分数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3449 Maximize the Minimum Game Score.js](./3449%20Maximize%20the%20Minimum%20Game%20Score.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-the-minimum-game-score/description/
 */

/**
 * @param {number[]} points
 * @param {number} m
 * @return {number}
 */
var maxScore = function(points, m) {
    const n = points.length;
    if (m < n) return 0;

    let minP = points[0];
    for (let i = 1; i < n; i++) {
        if (points[i] < minP) minP = points[i];
    }

    const check = (x) => {
        let cnt = 0;
        let prev = 0;
        for (let i = 0; i < n; i++) {
            const p = points[i];
            const need = Math.floor((x + p - 1) / p);
            const remain = need - prev;
            if (remain >= 1) {
                prev = remain - 1;
                cnt += 2 * remain - 1;
            } else if (i !== n - 1) {
                prev = 0;
                cnt += 1;
            }
            if (cnt > m) return false;
        }
        return true;
    };

    let left = 1;
    let right = minP * Math.floor((m + 1) / 2);
    while (left <= right) {
        const mid = left + Math.floor((right - left) / 2);
        if (check(mid)) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return right;
};
```

### Go

> 源码：[3449 Maximize the Minimum Game Score.go](./3449%20Maximize%20the%20Minimum%20Game%20Score.go)

```go
// @desc see:https://leetcode.com/problems/maximize-the-minimum-game-score/description/

func maxScore(points []int, m int) int64 {
	n := len(points)
	if m < n {
		return 0
	}

	minP := int64(points[0])
	for i := 1; i < n; i++ {
		if int64(points[i]) < minP {
			minP = int64(points[i])
		}
	}

	m64 := int64(m)
	check := func(x int64) bool {
		var cnt, prev int64
		for i := 0; i < n; i++ {
			p := int64(points[i])
			need := (x + p - 1) / p
			remain := need - prev
			if remain >= 1 {
				prev = remain - 1
				cnt += 2*remain - 1
			} else if i != n-1 {
				prev = 0
				cnt++
			}
			if cnt > m64 {
				return false
			}
		}
		return true
	}

	var left int64 = 1
	right := minP * ((m64 + 1) / 2)
	for left <= right {
		mid := left + (right-left)/2
		if check(mid) {
			left = mid + 1
		} else {
			right = mid - 1
		}
	}
	return right
}
```

### Rust

> 源码：[3449 Maximize the Minimum Game Score.rs](./3449%20Maximize%20the%20Minimum%20Game%20Score.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-the-minimum-game-score/description/

impl Solution {
    pub fn max_score(points: Vec<i32>, m: i32) -> i64 {
        let n = points.len();
        let m = m as i64;
        if m < n as i64 {
            return 0;
        }

        let min_p = *points.iter().min().unwrap() as i64;
        let check = |x: i64| -> bool {
            let mut cnt = 0i64;
            let mut prev = 0i64;
            for (i, &p) in points.iter().enumerate() {
                let p = p as i64;
                let need = (x + p - 1) / p;
                let remain = need - prev;
                if remain >= 1 {
                    prev = remain - 1;
                    cnt += 2 * remain - 1;
                } else if i != n - 1 {
                    prev = 0;
                    cnt += 1;
                }
                if cnt > m {
                    return false;
                }
            }
            true
        };

        let mut left = 1i64;
        let mut right = min_p * ((m + 1) / 2);
        while left <= right {
            let mid = left + (right - left) / 2;
            if check(mid) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        right
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3449](https://leetcode.cn/problems/maximize-the-minimum-game-score/description/) · [LeetCode #3449](https://leetcode.com/problems/maximize-the-minimum-game-score/description/)。
