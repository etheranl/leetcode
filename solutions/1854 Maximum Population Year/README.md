# [1854. 人口最多的年份 (Maximum Population Year)](https://leetcode.cn/problems/maximum-population-year/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`计数`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-population-year/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-population-year/description/) | 源码：[JavaScript](./1854%20Maximum%20Population%20Year.js) · [Go](./1854%20Maximum%20Population%20Year.go) · [Rust](./1854%20Maximum%20Population%20Year.rs)

## 题目描述

<p>给你一个二维整数数组 <code>logs</code> ，其中每个 <code>logs[i] = [birth<sub>i</sub>, death<sub>i</sub>]</code> 表示第 <code>i</code> 个人的出生和死亡年份。</p>

<p>年份 <code>x</code> 的 <strong>人口</strong> 定义为这一年期间活着的人的数目。第 <code>i</code> 个人被计入年份 <code>x</code> 的人口需要满足：<code>x</code> 在闭区间 <code>[birth<sub>i</sub>, death<sub>i</sub> - 1]</code> 内。注意，人不应当计入他们死亡当年的人口中。</p>

<p>返回 <strong>人口最多</strong> 且 <strong>最早</strong> 的年份。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>logs = [[1993,1999],[2000,2010]]
<strong>输出：</strong>1993
<strong>解释：</strong>人口最多为 1 ，而 1993 是人口为 1 的最早年份。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>logs = [[1950,1961],[1960,1971],[1970,1981]]
<strong>输出：</strong>1960
<strong>解释：</strong> 
人口最多为 2 ，分别出现在 1960 和 1970 。
其中最早年份是 1960 。</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= logs.length &lt;= 100</code></li>
	<li><code>1950 &lt;= birth<sub>i</sub> &lt; death<sub>i</sub> &lt;= 2050</code></li>
</ul>

## 解题思路（中文）

### 方法一：差分数组

> **思考**
>
> 求存活人数最多且最早的年份，年份仅在 $[1950,2050]$。若按年枚举再扫全部人生卒， $O(C \times n)$ 虽可通过，但每次都重复计数。
>
> 值域很小，用差分数组在出生年 $+1$、死亡年 $-1$，再扫一遍前缀和即可得到每年人口。记录最大前缀及其下标，加回偏移即答案。

我们注意到，年份的范围是 $[1950,..2050]$，因此我们可以将这些年份映射到一个长度为 $101$ 的数组 $d$ 中，数组的下标表示年份减去 $1950$ 的值。

接下来遍历 $\textit{logs}$，对于每个人，我们将 $d[\textit{birth}_i - 1950]$ 加 $1$，将 $d[\textit{death}_i - 1950]$ 减 $1$。最后遍历数组 $d$，求出前缀和的最大值，即为人口最多的年份，再加上 $1950$ 即为答案。

时间复杂度 $O(n)$，空间复杂度 $O(C)$。其中 $n$ 为数组 $\textit{logs}$ 的长度；而 $C$ 为年份的范围大小，即 $2050 - 1950 + 1 = 101$。

## Solution Explanation (English)

### Solution 1: Difference Array

> **Thinking**
>
> We need the earliest year with the maximum population; years lie in $[1950,2050]$. Recounting every life for every year repeats work.
>
> The domain is tiny, so a difference array adds $1$ at birth and subtracts $1$ at death. A prefix-sum scan yields the population of each year; the first maximum, shifted back by $1950$, is the answer.

We notice that the range of years is $[1950,..2050]$. Therefore, we can map these years to an array $d$ of length $101$, where the index of the array represents the value of the year minus $1950$.

Next, we traverse $\textit{logs}$. For each person, we increment $d[\textit{birth}_i - 1950]$ by $1$ and decrement $d[\textit{death}_i - 1950]$ by $1$. Finally, we traverse the array $d$, find the maximum value of the prefix sum, which is the year with the most population, and add $1950$ to get the answer.

The time complexity is $O(n)$, and the space complexity is $O(C)$, where $n$ is the length of the array $\textit{logs}$, and $C$ is the range size of the years, i.e., $2050 - 1950 + 1 = 101$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["创建长 101 差分数组 d (基准 1950)"]) --> A["遍历生卒年份 [a, b]: d[a-1950]++, d[b-1950]--"]
    A --> B["从 0 到 100 累加前缀和 s 统计当年人口"]
    B --> C{"s 严格大于当前最大 mx?"}
    C -->|"是"| D["更新 mx = s 与最佳年份下标 j"]
    C -->|"否"| B
    D --> B
    B -->|"扫描完成"| Z(["返回 1950 + j"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1854 Maximum Population Year.js](./1854%20Maximum%20Population%20Year.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-population-year/description/
 */

/**
 * @param {number[][]} logs
 * @return {number}
 */
var maximumPopulation = function (logs) {
    const d = new Array(101).fill(0);
    const offset = 1950;
    for (let [a, b] of logs) {
        a -= offset;
        b -= offset;
        d[a]++;
        d[b]--;
    }
    let j = 0;
    for (let i = 0, s = 0, mx = 0; i < 101; ++i) {
        s += d[i];
        if (mx < s) {
            mx = s;
            j = i;
        }
    }
    return j + offset;
};
```

### Go

> 源码：[1854 Maximum Population Year.go](./1854%20Maximum%20Population%20Year.go)

```go
// @desc see:https://leetcode.com/problems/maximum-population-year/description/

func maximumPopulation(logs [][]int) int {
	d := [101]int{}
	offset := 1950
	for _, log := range logs {
		a, b := log[0]-offset, log[1]-offset
		d[a]++
		d[b]--
	}
	var s, mx, j int
	for i, x := range d {
		s += x
		if mx < s {
			mx = s
			j = i
		}
	}
	return j + offset
}
```

### Rust

> 源码：[1854 Maximum Population Year.rs](./1854%20Maximum%20Population%20Year.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-population-year/description/

impl Solution {
    pub fn maximum_population(logs: Vec<Vec<i32>>) -> i32 {
        const MIN_YEAR: usize = 1950;

        let mut diffs = [0_i8; 101];

        for log in logs {
            let [birth, death] = log.try_into().ok().unwrap();

            diffs[birth.cast_unsigned() as usize - MIN_YEAR] += 1;
            diffs[death.cast_unsigned() as usize - MIN_YEAR] -= 1;
        }

        let mut max_population = 0;
        let mut max_population_year = 0;
        let mut population = 0;

        for (year, diff) in (MIN_YEAR..).zip(diffs) {
            population += diff;

            if population > max_population {
                max_population = population;
                max_population_year = year;
            }
        }

        max_population_year as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1854](https://leetcode.cn/problems/maximum-population-year/description/) · [LeetCode #1854](https://leetcode.com/problems/maximum-population-year/description/)。
