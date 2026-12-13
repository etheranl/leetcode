# [3951. 维持亮度的最小总能量 (Minimum Energy to Maintain Brightness)](https://leetcode.cn/problems/minimum-energy-to-maintain-brightness/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-energy-to-maintain-brightness/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-energy-to-maintain-brightness/description/) | 源码：[JavaScript](./3951%20Minimum%20Energy%20to%20Maintain%20Brightness.js) · [Go](./3951%20Minimum%20Energy%20to%20Maintain%20Brightness.go) · [Rust](./3951%20Minimum%20Energy%20to%20Maintain%20Brightness.rs)

## 题目描述

<p>给你一个整数 <code>n</code>，表示有 <code>n</code> 个灯泡排成一排，下标从 0 到 <code>n - 1</code>。</p>

<p>同时给你一个整数 <code>brightness</code> 和一个二维整数数组 <code>intervals</code>，其中 <code>intervals[i] = [start<sub>i</sub>, end<sub>i</sub>]</code> 表示一个 <strong>闭</strong> 时间区间，在该时间区间内 <strong>必须</strong> 满足照明要求。</p>

<p>在每个时间单位，每个灯泡都可以独立地开启或关闭。开启的灯泡会 <strong>照亮</strong> 其自身的位置及其 <strong>相邻</strong> 的位置（如果存在）。</p>

<p>某个单位时间的 <strong>总照明度</strong> 是被 <strong>照亮</strong> 的位置数量。每个位置 <strong>至多</strong> 只计算 <strong>一次</strong>。</p>

<p>对于一个单位时间，如果它被 <code>intervals</code> 中 <strong>至少</strong> 一个时间区间覆盖，那么这个单位时间内&nbsp;<strong>总照明度</strong> 必须 <strong>至少</strong> 为 <code>brightness</code>。如果一个单位时间没有被任何时间区间覆盖，那么所有灯泡可以保持关闭。一个单位时间内开启的一个灯泡消耗 1 单位的能量。</p>

<p>返回一个整数，表示所需的 <strong>最小</strong> 总能量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 5, brightness = 5, intervals = [[6,12]]</span></p>

<p><strong>输出：</strong> <span class="example-io">14</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>开启位于位置 1 和 4 的灯泡。</li>
	<li>当前序列状态：<code>0 1 0 0 1.</code></li>
	<li>全部 5 个位置都被照亮，因此达到了要求的亮度。</li>
	<li>有效区间长度为 <code>12 - 6 + 1 = 7</code>，因此总能量为 <code>2 * 7 = 14</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 2, brightness = 1, intervals = [[0,0],[2,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>在每个有效区间开启一个灯泡。</li>
	<li>每个区间长度为 1，因此总有效时间为 <code>1 + 1 = 2</code>。</li>
	<li>总能量为 <code>1 * 2 = 2</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4, brightness = 2, intervals = [[1,3],[2,4]]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>开启一个灯泡。它可以照亮至少 2 个位置。</li>
	<li>有效区间有重叠，因此总有效时间是 <code>[1,4]</code> 的长度，即 4。</li>
	<li>总能量为 <code>1 * 4 = 4</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= brightness &lt;= n</code></li>
	<li><code>1 &lt;= intervals.length &lt;= 10<sup>5</sup></code></li>
	<li><code>intervals[i] == [start<sub>i</sub>, end<sub>i</sub>]</code></li>
	<li><code>0 &lt;= start<sub>i</sub> &lt;= end<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：区间合并

> **思考**
>
> 位置坐标可达 $10^9$，不能按点展开。每个位置需要 $\lceil\textit{brightness}/3\rceil$ 份能量，重叠区间对同一位置只计一次，故先合并区间。
>
> 排序后把相交或相接的段落合成互不相交的段，每段长度乘以每点所需能量再累加。 $n$ 在题面中的路长并不进入复杂度，真正规模是区间个数。

一个灯泡最多可以照亮 3 个位置，要使得总照明度至少为 $\textit{brightness}$，需要开启的灯泡数为 $\lceil \frac{\textit{brightness}}{3} \rceil$，在计算机中通常写成整除形式：`(brightness + 2) / 3`。

本题可以通过以下步骤解决：

1. **合并重叠区间**：将所有有交集的区间进行合并，得到若干个互不相交的连续区间。
2. **计算长度贡献**：对于合并后的每个区间 $[\textit{start}, \textit{end}]$，其覆盖的整数点个数（即位置数）为 $m = \textit{end} - \textit{start} + 1$。由于区间内的每个位置都需要满足最小照明度，因此该区间所需的总能量为：
   $$\text{能量} = \lceil \frac{\textit{brightness}}{3} \rceil \times m$$
3. **累加求和**：将所有不相交区间的能量累加即为最终答案 $\textit{ans}$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是区间的数量。

## Solution Explanation (English)

### Solution 1: Interval Merge

> **Thinking**
>
> Coordinates reach $10^9$, so we cannot expand every point. Each covered point needs $\lceil\textit{brightness}/3\rceil$ energy, and overlapping intervals share a point, so the intervals are merged first.
>
> Sort and fuse touching segments into disjoint ones, then multiply each length by the per-point energy. Complexity follows the number of intervals, not the numeric road length.

A single bulb can illuminate at most 3 positions. To ensure the total brightness is at least $\textit{brightness}$, the number of bulbs required to be turned on is $\lceil \frac{\textit{brightness}}{3} \rceil$. In programming, this is commonly written in integer division form as `(brightness + 2) / 3`.

This problem can be solved through the following steps:

1. **Merge Overlapping Intervals**: Merge all intervals that intersect with each other to obtain a set of mutually disjoint continuous intervals.
2. **Calculate Length Contribution**: For each merged interval $[\textit{start}, \textit{end}]$, the number of integer points (i.e., positions) it covers is $m = \textit{end} - \textit{start} + 1$. Since every position within the interval must satisfy the minimum brightness, the total energy required for this interval is:
   $$\textit{Energy} = \lceil \frac{\textit{brightness}}{3} \rceil \times m$$
3. **Accumulate and Sum**: Accumulate the energy of all disjoint intervals to get the final answer $\textit{ans}$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of intervals.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入路长、brightness 与区间"]) --> A["计算每点所需灯泡能量 ⌈brightness / 3⌉"]
    A --> B["按左端点升序排序所有区间"]
    B --> C["合并重叠或相接区间为互不相交忙碌段"]
    C --> D["累加各段长度乘以单点所需能量"]
    D --> Z(["返回维持亮度的最小总能量"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3951 Minimum Energy to Maintain Brightness.js](./3951%20Minimum%20Energy%20to%20Maintain%20Brightness.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-energy-to-maintain-brightness/description/
 */

/**
 * @param {number} n
 * @param {number} brightness
 * @param {number[][]} intervals
 * @return {number}
 */
function minEnergy(n, brightness, intervals) {
    intervals.sort((a, b)=>a[0] - b[0]);
    const merged = [
        intervals[0]
    ];
    for(let i = 1; i < intervals.length; i++){
        const x = intervals[i];
        if (merged[merged.length - 1][1] < x[0]) {
            merged.push(x);
        } else {
            merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], x[1]);
        }
    }
    let ans = 0;
    for (const [start, end] of merged){
        const m = end - start + 1;
        ans += Math.ceil(brightness / 3) * m;
    }
    return ans;
}
```

### Go

> 源码：[3951 Minimum Energy to Maintain Brightness.go](./3951%20Minimum%20Energy%20to%20Maintain%20Brightness.go)

```go
// @desc see:https://leetcode.com/problems/minimum-energy-to-maintain-brightness/description/

func minEnergy(n int, brightness int, intervals [][]int) int64 {
	sort.Slice(intervals, func(i, j int) bool {
		return intervals[i][0] < intervals[j][0]
	})
	merged := [][]int{intervals[0]}
	for _, x := range intervals[1:] {
		if merged[len(merged)-1][1] < x[0] {
			merged = append(merged, x)
		} else {
			if x[1] > merged[len(merged)-1][1] {
				merged[len(merged)-1][1] = x[1]
			}
		}
	}
	ans := 0
	for _, interval := range merged {
		start := interval[0]
		end := interval[1]
		m := end - start + 1
		ans += (brightness + 2) / 3 * m
	}
	return int64(ans)
}
```

### Rust

> 源码：[3951 Minimum Energy to Maintain Brightness.rs](./3951%20Minimum%20Energy%20to%20Maintain%20Brightness.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-energy-to-maintain-brightness/description/

impl Solution {
    pub fn min_energy(_n: i32, brightness: i32, mut intervals: Vec<Vec<i32>>) -> i64 {
        if intervals.is_empty() {
            return 0;
        }
        intervals.sort_unstable_by_key(|x| x[0]);
        let mut merged: Vec<[i32; 2]> = vec![[intervals[0][0], intervals[0][1]]];
        for x in intervals.into_iter().skip(1) {
            let last = merged.last_mut().unwrap();
            if last[1] < x[0] {
                merged.push([x[0], x[1]]);
            } else {
                last[1] = last[1].max(x[1]);
            }
        }
        let cost_per_unit = (brightness as i64 + 2) / 3;
        merged
            .into_iter()
            .map(|[start, end]| cost_per_unit * (end - start + 1) as i64)
            .sum()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3951](https://leetcode.cn/problems/minimum-energy-to-maintain-brightness/description/) · [LeetCode #3951](https://leetcode.com/problems/minimum-energy-to-maintain-brightness/description/)。
