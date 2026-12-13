# [1176. 健身计划评估 (Diet Plan Performance) 🔒](https://leetcode.cn/problems/diet-plan-performance/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/diet-plan-performance/description/) · [LeetCode 英文题面](https://leetcode.com/problems/diet-plan-performance/description/) | 源码：[JavaScript](./1176%20Diet%20Plan%20Performance.js) · [Go](./1176%20Diet%20Plan%20Performance.go) · [Rust](./1176%20Diet%20Plan%20Performance.rs)

## 题目描述

<p>一个节食者在第 <code>i</code> 天消耗 <code>calories[i]</code> 卡路里。</p>

<p>给定一个整数 <code>k</code>，对于&nbsp;<strong>每个</strong>&nbsp;连续的&nbsp;<code>k</code> 天序列（对于所有的&nbsp;<code>0 &lt;= i &lt;= n-k</code>，有&nbsp;<code>calories[i], calories[i+1], ..., calories[i+k-1]</code>），他们想要知道&nbsp;<em>T</em>，即在这 <code>k</code> 天序列期间消耗的总卡路里（<code>calories[i] + calories[i+1] + ... + calories[i+k-1]</code>）：</p>

<ul>
	<li>如果&nbsp;<code>T &lt; lower</code>，那么这份计划相对糟糕，并失去 1 分；&nbsp;</li>
	<li>如果 <code>T &gt; upper</code>，那么这份计划相对优秀，并获得 1 分；</li>
	<li>否则，这份计划普普通通，分值不做变动。</li>
</ul>

<p>请返回统计完所有&nbsp;<code>calories.length</code>&nbsp;天后得到的总分作为评估结果。</p>

<p>注意：总分可能是负数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>calories = [1,2,3,4,5], k = 1, lower = 3, upper = 3
<strong>输出：</strong>0
<strong>解释：</strong>calories[0], calories[1] &lt; lower 而 calories[3], calories[4] &gt; upper, 总分 = 0.</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>calories = [3,2], k = 2, lower = 0, upper = 1
<strong>输出：</strong>1
<strong>解释：</strong>calories[0] + calories[1] &gt; upper, 总分 = 1.
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>calories = [6,5,0,0], k = 2, lower = 1, upper = 5
<strong>输出：</strong>0
<strong>解释：</strong>calories[0] + calories[1] &gt; upper, calories[2] + calories[3] &lt; lower, 总分 = 0.
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= calories.length &lt;= 10^5</code></li>
	<li><code>0 &lt;= calories[i] &lt;= 20000</code></li>
	<li><code>0 &lt;= lower &lt;= upper</code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和

> **思考**
>
> 连续 $k$ 天热量与上下界比较后加减分。前缀和使任意窗口和 $s[i+k]-s[i]$ 为 $O(1)$，枚举起点即可。

我们先预处理出长度为 $n+1$ 的前缀和数组 $s$，其中 $s[i]$ 表示前 $i$ 天的卡路里总和。

然后遍历前缀和数组 $s$，对于每个位置 $i$，计算 $s[i+k]-s[i]$，即为第 $i$ 天开始的连续 $k$ 天的卡路里总和。根据题意，对于每个 $s[i+k]-s[i]$，判断值与 $\textit{lower}$ 和 $\textit{upper}$ 的关系，更新答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{calories}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum

> **Thinking**
>
> Each $k$-day calorie sum is compared with the two bounds. Prefix sums make $s[i+k]-s[i]$ $O(1)$, so we only enumerate window starts.

First, we preprocess a prefix sum array $s$ of length $n+1$, where $s[i]$ represents the total calories of the first $i$ days.

Then we traverse the prefix sum array $s$. For each position $i$, we calculate $s[i+k]-s[i]$, which is the total calories for the consecutive $k$ days starting from the $i$th day. According to the problem description, for each $s[i+k]-s[i]$, we judge its value with $\textit{lower}$ and $\textit{upper}$, and update the answer accordingly.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the $\textit{calories}$ array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入热量数组 calories 与 k, lower, upper"]) --> A["构建长度 n+1 的前缀和数组 s"]
    A --> B["枚举起点 i 计算连续 k 天总和 t = s[i+k] - s[i]"]
    B --> C{"比较 t 与上下界?"}
    C -->|"t 小于 lower"| D["总分减 1"]
    C -->|"t 大于 upper"| E["总分加 1"]
    C -->|"区间内"| F["总分不变"]
    D --> Z(["遍历完所有窗口返回总分"])
    E --> Z
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1176 Diet Plan Performance.js](./1176%20Diet%20Plan%20Performance.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/diet-plan-performance/description/
 */

function dietPlanPerformance(calories, k, lower, upper) {
    const n = calories.length;
    const s = new Array(n + 1).fill(0);
    for(let i = 0; i < n; ++i){
        s[i + 1] = s[i] + calories[i];
    }
    let ans = 0;
    for(let i = 0; i < n - k + 1; ++i){
        const t = s[i + k] - s[i];
        if (t < lower) {
            --ans;
        } else if (t > upper) {
            ++ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[1176 Diet Plan Performance.go](./1176%20Diet%20Plan%20Performance.go)

```go
// @desc see:https://leetcode.com/problems/diet-plan-performance/description/

func dietPlanPerformance(calories []int, k int, lower int, upper int) (ans int) {
	n := len(calories)
	s := make([]int, n+1)
	for i, x := range calories {
		s[i+1] = s[i] + x
	}
	for i := 0; i < n-k+1; i++ {
		t := s[i+k] - s[i]
		if t < lower {
			ans--
		} else if t > upper {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[1176 Diet Plan Performance.rs](./1176%20Diet%20Plan%20Performance.rs)

```rust
// @desc see:https://leetcode.com/problems/diet-plan-performance/description/

impl Solution {
    pub fn update(sum: i32, lower: i32, upper: i32, point: &mut i32) {
        if sum < lower {
            *point -= 1;
        }
        if sum > upper {
            *point += 1;
        }
    }
    fn diet_plan_performance(calories: Vec<i32>, k: i32, lower: i32, upper: i32) -> i32 {
        let mut sum = 0;
        let mut point = 0;
        let n = calories.len();
        let k = k as usize;
        for i in 0..k {
            sum += calories[i];
        }
        Self::update(sum, lower, upper, &mut point);
        for i in 0..n - k {
            sum -= calories[i];
            sum += calories[i + k];
            Self::update(sum, lower, upper, &mut point);
        }
        point
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1176](https://leetcode.cn/problems/diet-plan-performance/description/) · [LeetCode #1176](https://leetcode.com/problems/diet-plan-performance/description/)。
