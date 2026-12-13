# [495. 提莫攻击 (Teemo Attacking)](https://leetcode.cn/problems/teemo-attacking/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/teemo-attacking/description/) · [LeetCode 英文题面](https://leetcode.com/problems/teemo-attacking/description/) | 源码：[JavaScript](./495%20Teemo%20Attacking.js) · [Go](./495%20Teemo%20Attacking.go) · [Rust](./495%20Teemo%20Attacking.rs)

## 题目描述

<p>在《英雄联盟》的世界中，有一个叫 “提莫” 的英雄。他的攻击可以让敌方英雄艾希（编者注：寒冰射手）进入中毒状态。</p>

<p>当提莫攻击艾希，艾希的中毒状态正好持续&nbsp;<code>duration</code> 秒。</p>

<p>正式地讲，提莫在 <code>t</code> 发起攻击意味着艾希在时间区间 <code>[t, t + duration - 1]</code>（含 <code>t</code> 和 <code>t + duration - 1</code>）处于中毒状态。如果提莫在中毒影响结束 <strong>前</strong> 再次攻击，中毒状态计时器将会 <strong>重置</strong> ，在新的攻击之后，中毒影响将会在 <code>duration</code> 秒后结束。</p>

<p>给你一个 <strong>非递减</strong> 的整数数组 <code>timeSeries</code> ，其中 <code>timeSeries[i]</code> 表示提莫在 <code>timeSeries[i]</code> 秒时对艾希发起攻击，以及一个表示中毒持续时间的整数 <code>duration</code> 。</p>

<p>返回艾希处于中毒状态的 <strong>总</strong> 秒数。</p>
&nbsp;

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>timeSeries = [1,4], duration = 2
<strong>输出：</strong>4
<strong>解释：</strong>提莫攻击对艾希的影响如下：
- 第 1 秒，提莫攻击艾希并使其立即中毒。中毒状态会维持 2 秒，即第 1 秒和第 2 秒。
- 第 4 秒，提莫再次攻击艾希，艾希中毒状态又持续 2 秒，即第 4 秒和第 5 秒。
艾希在第 1、2、4、5 秒处于中毒状态，所以总中毒秒数是 4 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>timeSeries = [1,2], duration = 2
<strong>输出：</strong>3
<strong>解释：</strong>提莫攻击对艾希的影响如下：
- 第 1 秒，提莫攻击艾希并使其立即中毒。中毒状态会维持 2 秒，即第 1 秒和第 2 秒。
- 第 2 秒，提莫再次攻击艾希，并重置中毒计时器，艾希中毒状态需要持续 2 秒，即第 2 秒和第 3 秒。
艾希在第 1、2、3 秒处于中毒状态，所以总中毒秒数是 3 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= timeSeries.length &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= timeSeries[i], duration &lt;= 10<sup>7</sup></code></li>
	<li><code>timeSeries</code> 按 <strong>非递减</strong> 顺序排列</li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 每次攻击刷新中毒，持续时间 $\textit{duration}$，重叠只算一次。模拟每个时刻过慢。
>
> 最后一次攻击一定贡献完整 $\textit{duration}$。相邻两次间隔若小于 $\textit{duration}$，前一次只贡献间隔，否则贡献完整时长。
>
> 按相邻差取 $\min(\textit{duration},b-a)$，一次遍历覆盖所有重叠。

我们先考虑最后一次攻击，此次攻击一定可以使得艾希处于中毒状态，所以总中毒时间至少为 $\textit{duration}$。

接下来，我们考虑前 $n-1$ 次攻击，每一次攻击的中毒持续时间为 $\min(\textit{duration}, \textit{timeSeries}[i] - \textit{timeSeries}[i-1])$，其中 $i$ 从 1 开始。我们将这些中毒持续时间累加起来，即为总中毒时间。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{timeSeries}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each attack refreshes poison for $\textit{duration}$; overlaps count once. Simulating every time tick is unnecessary.
>
> The last attack always contributes a full $\textit{duration}$. Between two attacks, the earlier one contributes the gap if it is shorter than $\textit{duration}$, otherwise the full length.
>
> Adding $\min(\textit{duration},b-a)$ for each adjacent pair covers every overlap in one pass.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入攻击时刻 timeSeries 与 duration"]) --> A["初始化总时长 total = 0, 遍历下标 i"]
    A --> B{"存在下一次攻击 i + 1 小于 n?"}
    B -->|"是"| C["计算间隔 gap = timeSeries[i+1] - timeSeries[i]"]
    B -->|"否"| D["令 gap = duration"]
    C --> E["累加 min(gap, duration) 至 total"]
    D --> E
    E --> F(["遍历结束返回 total"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[495 Teemo Attacking.js](./495%20Teemo%20Attacking.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/teemo-attacking/description/
 */

/**
 * @param {number[]} timeSeries
 * @param {number} duration
 * @return {number}
 */
var findPoisonedDuration = function (timeSeries, duration) {
  let total = 0;
  for (let i = 0; i < timeSeries.length; i++) {
    const gap = i + 1 < timeSeries.length ? timeSeries[i + 1] - timeSeries[i] : duration;
    total += Math.min(gap, duration);
  }
  return total;
};
```

### Go

> 源码：[495 Teemo Attacking.go](./495%20Teemo%20Attacking.go)

```go
// @desc see:https://leetcode.com/problems/teemo-attacking/description/

func findPoisonedDuration(timeSeries []int, duration int) (ans int) {
	ans = duration
	for i, x := range timeSeries[1:] {
		ans += min(duration, x-timeSeries[i])
	}
	return
}
```

### Rust

> 源码：[495 Teemo Attacking.rs](./495%20Teemo%20Attacking.rs)

```rust
// @desc see:https://leetcode.com/problems/teemo-attacking/description/

impl Solution {
    pub fn find_poisoned_duration(time_series: Vec<i32>, duration: i32) -> i32 {
        let mut result = 0;
        let mut poisoned = i32::MIN;
        let mut healed = i32::MIN;

        for time_point in time_series {
            if time_point > healed {
                result += healed - poisoned;
                poisoned = time_point;
            }

            healed = time_point + duration;
        }

        result + healed - poisoned
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #495](https://leetcode.cn/problems/teemo-attacking/description/) · [LeetCode #495](https://leetcode.com/problems/teemo-attacking/description/)。
