# [774. 最小化去加油站的最大距离 (Minimize Max Distance to Gas Station) 🔒](https://leetcode.cn/problems/minimize-max-distance-to-gas-station/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/minimize-max-distance-to-gas-station/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimize-max-distance-to-gas-station/description/) | 源码：[JavaScript](./774%20Minimize%20Max%20Distance%20to%20Gas%20Station.js) · [Go](./774%20Minimize%20Max%20Distance%20to%20Gas%20Station.go) · [Rust](./774%20Minimize%20Max%20Distance%20to%20Gas%20Station.rs)

## 题目描述

<p>整数数组 <code>stations</code> 表示 <strong>水平数轴</strong> 上各个加油站的位置。给你一个整数 <code>k</code> 。</p>

<p>请你在数轴上增设 <code>k</code> 个加油站，新增加油站可以位于 <strong>水平数轴</strong> 上的任意位置，而不必放在整数位置上。</p>

<p>设 <code>penalty()</code> 是：增设 <code>k</code> 个新加油站后，<strong>相邻</strong> 两个加油站间的最大距离。</p>
请你返回 <code>penalty()</code><strong> </strong>可能的最小值。与实际答案误差在 <code>10<sup>-6</sup></code> 范围内的答案将被视作正确答案。

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>stations = [1,2,3,4,5,6,7,8,9,10], k = 9
<strong>输出：</strong>0.50000
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>stations = [23,24,36,39,46,56,57,65,84,98], k = 1
<strong>输出：</strong>14.00000
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>10 <= stations.length <= 2000</code></li>
	<li><code>0 <= stations[i] <= 10<sup>8</sup></code></li>
	<li><code>stations</code> 按 <strong>严格递增</strong> 顺序排列</li>
	<li><code>1 <= k <= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找（浮点数二分）

> **思考**
>
> 在已有站之间插入至多 $k$ 个新站，最小化相邻站的最大间距。 $k$ 可达 $10^6$，不能枚举每段插几个。
>
> 答案关于「最大间距 $x$」单调：间距越小需要的插入越多。一段长 $d$ 需要 $\lfloor d/x\rfloor$ 个新站才能把间距压到 $x$ 以下。
>
> 对 $x$ 做浮点二分，判定插入总数是否 $\le k$。精度 $10^{-6}$。

我们二分枚举相邻两个加油站间的距离，找到最小的距离，使得加油站的数量不超过 $k$。

时间复杂度 $O(n \log M)$。其中 $n$ 为加油站的数量；而 $M$ 为答案的范围，即 $10^8$ 除以答案的精度 $10^{-6}$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Insert at most $k$ stations to minimize the maximum gap. $k$ can be $10^6$, so we cannot try every allocation.
>
> Feasibility is monotone in the cap $x$: a gap $d$ needs $\lfloor d/x\rfloor$ inserts. Smaller $x$ needs more inserts.
>
> Binary-search $x$ on floats until the width is $10^{-6}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入站点 stations 与 k"]) --> A["算出相邻间距 gaps，置二分范围 [0, maxGap]"]
    A --> B{"right - left 大于 1e-6?"}
    B -->|"否"| Z(["返回 left"])
    B -->|"是"| C["取中点 mid，累加各段 floor(gap / mid)"]
    C --> D{"需插入新站总数 ≤ k?"}
    D -->|"是"| E["收缩右边界 right = mid"]
    D -->|"否"| F["抬高左边界 left = mid"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[774 Minimize Max Distance to Gas Station.js](./774%20Minimize%20Max%20Distance%20to%20Gas%20Station.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimize-max-distance-to-gas-station/description/
 */

/**
 * @param {number[]} stations
 * @param {number} k
 * @return {number}
 */
var minmaxGasDist = function(stations, k) {
  const gaps = [];
  for (let i = 1; i < stations.length; i++) {
    gaps.push(stations[i] - stations[i - 1]);
  }

  let left = 0;
  let right = Math.max(...gaps);

  while (right - left > 1e-6) {
    const mid = (left + right) / 2;

    let stationsNeeded = 0;
    for (const gap of gaps) {
      stationsNeeded += Math.floor(gap / mid);
    }

    if (stationsNeeded <= k) {
      right = mid;
    } else {
      left = mid;
    }
  }

  return right;
};
```

### Go

> 源码：[774 Minimize Max Distance to Gas Station.go](./774%20Minimize%20Max%20Distance%20to%20Gas%20Station.go)

```go
// @desc see:https://leetcode.com/problems/minimize-max-distance-to-gas-station/description/

func minmaxGasDist(stations []int, k int) float64 {
	check := func(x float64) bool {
		s := 0
		for i, v := range stations[:len(stations)-1] {
			s += int(float64(stations[i+1]-v) / x)
		}
		return s <= k
	}
	var left, right float64 = 0, 1e8
	for right-left > 1e-6 {
		mid := (left + right) / 2.0
		if check(mid) {
			right = mid
		} else {
			left = mid
		}
	}
	return left
}
```

### Rust

> 源码：[774 Minimize Max Distance to Gas Station.rs](./774%20Minimize%20Max%20Distance%20to%20Gas%20Station.rs)

```rust
// @desc see:https://leetcode.com/problems/minimize-max-distance-to-gas-station/description/

impl Solution {
    pub fn minmax_gas_dist(mut stations: Vec<i32>, k: i32) -> f64 {
        stations.sort_unstable();
        let stations: Vec<f64> = stations.into_iter().map(|x| x as f64).collect();
        let mut lo = 0.0;
        let mut hi = 1e8;
        while (hi - lo) > 1e-6 {
            let mi = (hi + lo) / 2.0;
            if Self::possible(mi, &stations, k) {
                hi = mi;
            } else {
                lo = mi;
            }
        }
        lo
    }

    fn possible(dist: f64, stations: &[f64], k: i32) -> bool {
        let mut count = 0;
        for i in 1..stations.len() {
            count += ((stations[i] - stations[i - 1]) / dist) as i32;
        }
        count <= k
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #774](https://leetcode.cn/problems/minimize-max-distance-to-gas-station/description/) · [LeetCode #774](https://leetcode.com/problems/minimize-max-distance-to-gas-station/description/)。
