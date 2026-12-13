# [1953. 你可以工作的最大周数 (Maximum Number of Weeks for Which You Can Work)](https://leetcode.cn/problems/maximum-number-of-weeks-for-which-you-can-work/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-weeks-for-which-you-can-work/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-weeks-for-which-you-can-work/description/) | 源码：[JavaScript](./1953%20Maximum%20Number%20of%20Weeks%20for%20Which%20You%20Can%20Work.js) · [Go](./1953%20Maximum%20Number%20of%20Weeks%20for%20Which%20You%20Can%20Work.go) · [Rust](./1953%20Maximum%20Number%20of%20Weeks%20for%20Which%20You%20Can%20Work.rs)

## 题目描述

<p>给你&nbsp;<code>n</code> 个项目，编号从 <code>0</code> 到 <code>n - 1</code> 。同时给你一个整数数组 <code>milestones</code> ，其中每个 <code>milestones[i]</code> 表示第 <code>i</code> 个项目中的阶段任务数量。</p>

<p>你可以按下面两个规则参与项目中的工作：</p>

<ul>
	<li>每周，你将会完成 <strong>某一个</strong> 项目中的 <strong>恰好一个</strong>&nbsp;阶段任务。你每周都 <strong>必须</strong> 工作。</li>
	<li>在 <strong>连续的</strong> 两周中，你 <strong>不能</strong> 参与并完成同一个项目中的两个阶段任务。</li>
</ul>

<p>一旦所有项目中的全部阶段任务都完成，或者执行仅剩的一个阶段任务将会导致你违反上面的规则，你将 <strong>停止工作</strong>。注意，由于这些条件的限制，你可能无法完成所有阶段任务。</p>

<p>返回在不违反上面规则的情况下你&nbsp;<strong>最多</strong>&nbsp;能工作多少周。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>milestones = [1,2,3]
<strong>输出：</strong>6
<strong>解释：</strong>一种可能的情形是：
​​​​- 第 1 周，你参与并完成项目 0 中的一个阶段任务。
- 第 2 周，你参与并完成项目 2 中的一个阶段任务。
- 第 3 周，你参与并完成项目 1 中的一个阶段任务。
- 第 4 周，你参与并完成项目 2 中的一个阶段任务。
- 第 5 周，你参与并完成项目 1 中的一个阶段任务。
- 第 6 周，你参与并完成项目 2 中的一个阶段任务。
总周数是 6 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>milestones = [5,2,1]
<strong>输出：</strong>7
<strong>解释：</strong>一种可能的情形是：
- 第 1 周，你参与并完成项目 0 中的一个阶段任务。
- 第 2 周，你参与并完成项目 1 中的一个阶段任务。
- 第 3 周，你参与并完成项目 0 中的一个阶段任务。
- 第 4 周，你参与并完成项目 1 中的一个阶段任务。
- 第 5 周，你参与并完成项目 0 中的一个阶段任务。
- 第 6 周，你参与并完成项目 2 中的一个阶段任务。
- 第 7 周，你参与并完成项目 0 中的一个阶段任务。
总周数是 7 。
注意，你不能在第 8 周参与完成项目 0 中的最后一个阶段任务，因为这会违反规则。
因此，项目 0 中会有一个阶段任务维持未完成状态。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == milestones.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= milestones[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 相邻周不能做同一项目。若某一项目阶段数超过其余之和加一，多出的部分永远插不进去。
>
> 记总和 $s$、最大 $mx$、其余 $\textit{rest}=s-mx$。若 $mx>\textit{rest}+1$，最多完成 $2\cdot \textit{rest}+1$ 周；否则可以做完全部 $s$ 周。
>
> 一次求最大与求和即可，无需模拟周进度。

我们考虑什么情况下不能完成所有阶段任务。如果存在一个项目 $i$，它的阶段任务数大于其余所有项目的阶段任务数之和再加 $1$，那么就不能完成所有阶段任务。否则，我们一定可以通过不同项目之间来回穿插的方式完成所有阶段任务。

我们记所有项目的阶段任务数之和为 $s$，最大的阶段任务数为 $mx$，那么其余所有项目的阶段任务数之和为 $\textit{rest} = s - mx$。

如果 $mx \gt \textit{rest} + 1$，那么就不能完成所有阶段任务，最多只能完成 $\textit{rest} \times 2 + 1$ 个阶段任务。否则，我们可以完成所有阶段任务，数量为 $s$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为项目数。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Consecutive weeks cannot share a project. If one project exceeds the sum of the others plus one, the surplus can never be scheduled.
>
> Let $s$ be the total, $mx$ the largest, and $\textit{rest}=s-mx$. If $mx>\textit{rest}+1$ the limit is $2\cdot \textit{rest}+1$; otherwise all $s$ weeks are feasible.
>
> One pass for the max and the sum decides the answer without simulating weeks.

We consider under what circumstances we cannot complete all stage tasks. If there is a project $i$ whose number of stage tasks is greater than the sum of the number of stage tasks of all other projects plus $1$, then we cannot complete all stage tasks. Otherwise, we can definitely complete all stage tasks by interlacing between different projects.

We denote the sum of the number of stage tasks of all projects as $s$, and the maximum number of stage tasks as $mx$, then the sum of the number of stage tasks of all other projects is $\textit{rest} = s - mx$.

If $mx > \textit{rest} + 1$, then we cannot complete all stage tasks, and at most we can complete $\textit{rest} \times 2 + 1$ stage tasks. Otherwise, we can complete all stage tasks, the number is $s$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the number of projects.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入各项目阶段数 milestones"]) --> A["计算总阶段数 s = sum(milestones) 与最大项目 mx"]
    A --> B["计算其余项目总和 rest = s - mx"]
    B --> C{"mx 大于 rest + 1?"}
    C -->|"是"| D(["无法全插入，返回 2 × rest + 1"])
    C -->|"否"| Z(["可交替完成全部，返回 s"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1953 Maximum Number of Weeks for Which You Can Work.js](./1953%20Maximum%20Number%20of%20Weeks%20for%20Which%20You%20Can%20Work.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-weeks-for-which-you-can-work/description/
 */

/**
 * @param {number[]} milestones
 * @return {number}
 */
function numberOfWeeks(milestones) {
    const mx = Math.max(...milestones);
    const s = milestones.reduce((a, b)=>a + b, 0);
    const rest = s - mx;
    return mx > rest + 1 ? rest * 2 + 1 : s;
}
```

### Go

> 源码：[1953 Maximum Number of Weeks for Which You Can Work.go](./1953%20Maximum%20Number%20of%20Weeks%20for%20Which%20You%20Can%20Work.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-weeks-for-which-you-can-work/description/

func numberOfWeeks(milestones []int) int64 {
	mx := slices.Max(milestones)
	s := 0
	for _, x := range milestones {
		s += x
	}
	rest := s - mx
	if mx > rest+1 {
		return int64(rest*2 + 1)
	}
	return int64(s)
}
```

### Rust

> 源码：[1953 Maximum Number of Weeks for Which You Can Work.rs](./1953%20Maximum%20Number%20of%20Weeks%20for%20Which%20You%20Can%20Work.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-weeks-for-which-you-can-work/description/

impl Solution {
    fn helper(milestones: Vec<u32>) -> u64 {
        let (sum, max) = milestones
            .iter()
            .fold((0_u64, 0_u32), |(sum, max), &x| (sum + u64::from(x), max.max(x)));

        let other = sum - u64::from(max);

        if u64::from(max) <= other + 1 {
            sum
        } else {
            other * 2 + 1
        }
    }

    pub fn number_of_weeks(milestones: Vec<i32>) -> i64 {
        Self::helper(milestones.into_iter().map(i32::cast_unsigned).collect()) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1953](https://leetcode.cn/problems/maximum-number-of-weeks-for-which-you-can-work/description/) · [LeetCode #1953](https://leetcode.com/problems/maximum-number-of-weeks-for-which-you-can-work/description/)。
