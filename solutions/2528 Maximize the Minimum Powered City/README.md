# [2528. 最大化城市的最小电量 (Maximize the Minimum Powered City)](https://leetcode.cn/problems/maximize-the-minimum-powered-city/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`队列`、`数组`、`二分查找`、`前缀和`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-the-minimum-powered-city/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-the-minimum-powered-city/description/) | 源码：[JavaScript](./2528%20Maximize%20the%20Minimum%20Powered%20City.js) · [Go](./2528%20Maximize%20the%20Minimum%20Powered%20City.go) · [Rust](./2528%20Maximize%20the%20Minimum%20Powered%20City.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>stations</code>&nbsp;，其中&nbsp;<code>stations[i]</code>&nbsp;表示第 <code>i</code>&nbsp;座城市的供电站数目。</p>

<p>每个供电站可以在一定 <strong>范围</strong>&nbsp;内给所有城市提供电力。换句话说，如果给定的范围是&nbsp;<code>r</code>&nbsp;，在城市&nbsp;<code>i</code>&nbsp;处的供电站可以给所有满足&nbsp;<code>|i - j| &lt;= r</code> 且&nbsp;<code>0 &lt;= i, j &lt;= n - 1</code>&nbsp;的城市&nbsp;<code>j</code>&nbsp;供电。</p>

<ul>
	<li><code>|x|</code>&nbsp;表示 <code>x</code>&nbsp;的 <strong>绝对值</strong>&nbsp;。比方说，<code>|7 - 5| = 2</code>&nbsp;，<code>|3 - 10| = 7</code>&nbsp;。</li>
</ul>

<p>一座城市的 <strong>电量</strong>&nbsp;是所有能给它供电的供电站数目。</p>

<p>政府批准了可以额外建造 <code>k</code>&nbsp;座供电站，你需要决定这些供电站分别应该建在哪里，这些供电站与已经存在的供电站有相同的供电范围。</p>

<p>给你两个整数&nbsp;<code>r</code> 和&nbsp;<code>k</code>&nbsp;，如果以最优策略建造额外的发电站，返回所有城市中，最小电量的最大值是多少。</p>

<p>这 <code>k</code>&nbsp;座供电站可以建在多个城市。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>stations = [1,2,4,5,0], r = 1, k = 2
<b>输出：</b>5
<b>解释：</b>
最优方案之一是把 2 座供电站都建在城市 1 。
每座城市的供电站数目分别为 [1,4,4,5,0] 。
- 给城市 0 供电的供电站数目为 1 + 4 = 5 。
- 给城市 1 供电的供电站数目为 1 + 4 + 4 = 9 。
- 给城市 2 供电的供电站数目为 4 + 4 + 5 = 13 。
- 给城市 3 供电的供电站数目为 5 + 4 = 9 。
- 给城市 4 供电的供电站数目为 5 + 0 = 5 。
供电站数目最少是 5 。
无法得到更优解，所以我们返回 5 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>stations = [4,4,4,4], r = 0, k = 3
<b>输出：</b>4
<b>解释：</b>
无论如何安排，总有一座城市的供电站数目是 4 ，所以最优解是 4 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == stations.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= stations[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= r&nbsp;&lt;= n - 1</code></li>
	<li><code>0 &lt;= k&nbsp;&lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找 + 差分数组 + 贪心

> **思考**
>
> 一座电站覆盖半径 $r$ 内的城市，还可再新建至多 $k$ 座，目标是最大化“供电最少的那座城市”的电量。 $n\le 10^5$，不能对每个 $k$ 的分配方案搜索。
>
> 最小电量对新建数量单调，故二分目标值 $x$。差分数组先算出每座城市的初始供电。检验时从左到右：当前城市不足 $x$ 则把缺口建在能覆盖它的最右侧，使后续城市尽量受益，并用差分数组记录这段增量。缺口超过剩余 $k$ 则 $x$ 不可行。

根据题目描述，最小供电站数目随着 $k$ 值的增大而增大，因此，我们可以用二分查找，找到一个最大的最小供电站数目，并且需要额外建造的供电站不超过 $k$ 座。

我们先利用差分数组以及前缀和算出初始时每座城市的供电站数目，记录在数组 $s$ 中，其中 $s[i]$ 表示第 $i$ 座城市的供电站数目。

接下来，我们定义二分查找的左边界为 $0$，右边界为 $2^{40}$。然后实现一个 $\textit{check}(x, k)$ 函数，用于判断是否城市供电站数目的最小值是否可以为 $x$，使得额外建造的供电站不超过 $k$ 座。

函数 $\textit{check}(x, k)$ 的实现逻辑是：

遍历每座城市，如果当前城市 $i$ 的供电站数目小于 $x$，此时我们可以贪心地在尽可能右边的位置上建造供电站，位置 $j = \min(i + r, n - 1)$，这样可以使得供电站覆盖尽可能多的城市。过程中我们可以借助差分数组，给一段连续的位置加上某个值。如果需要额外建造的供电站数量超过 $k$，那么 $x$ 不满足条件，返回 `false`。否则遍历结束后，返回 `true`。

时间复杂度 $O(n \log M)$，空间复杂度 $O(n)$。其中 $n$ 为城市数量，而 $M$ 我们固定取 $2^{40}$。

## Solution Explanation (English)

### Solution 1: Binary Search + Difference Array + Greedy

> **Thinking**
>
> Each station covers a radius $r$, and at most $k$ extra stations may be built. We want to maximize the minimum power among cities. Searching allocations is impossible at $n\le 10^5$.
>
> The achievable minimum is monotone in $k$, so binary-search a target $x$. A difference array first computes the initial power of every city. When checking, walk left to right: if city $i$ is short of $x$, place the deficit as far right as still covers $i$, so later cities benefit, and record the range add with another difference array. Exceeding the remaining $k$ rejects $x$.

According to the problem description, the minimum number of power stations increases as the value of $k$ increases. Therefore, we can use binary search to find the largest minimum number of power stations, ensuring that the additional power stations needed do not exceed $k$.

First, we use a difference array and prefix sum to calculate the initial number of power stations in each city, recording it in the array $s$, where $s[i]$ represents the number of power stations in the $i$-th city.

Next, we define the left boundary of the binary search as $0$ and the right boundary as $2^{40}$. Then, we implement a function $\textit{check}(x, k)$ to determine whether the minimum number of power stations in the cities can be $x$, ensuring that the additional power stations needed do not exceed $k$.

The implementation logic of the function $\textit{check}(x, k)$ is as follows:

Traverse each city. If the number of power stations in the current city $i$ is less than $x$, we can greedily build a power station at the rightmost possible position, $j = \min(i + r, n - 1)$, to cover as many cities as possible. During this process, we can use the difference array to add a certain value to a continuous segment. If the number of additional power stations needed exceeds $k$, then $x$ does not meet the condition, and we return `false`. Otherwise, after the traversal, return `true`.

The time complexity is $O(n \log M)$, and the space complexity is $O(n)$, where $n$ is the number of cities, and $M$ is fixed at $2^{40}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入电站数组 stations、半径 r 与新建数 k"]) --> A["差分预处理每座城市的初始电量"]
    A --> B["二分目标最小电量 mid 并重置差分增量"]
    B --> C["从左向右扫描：若电量不足 mid 则在最右覆盖点补建"]
    C --> D{"累计新建电站数超过 k?"}
    D -->|"是"| E["mid 不可行，收缩右边界"]
    D -->|"否"| F["mid 可行，记录答案并抬高左边界"]
    E --> G{"左边界 ≤ 右边界?"}
    F --> G
    G -->|"是"| B
    G -->|"否"| Z(["返回最大化的最小城市电量"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2528 Maximize the Minimum Powered City.js](./2528%20Maximize%20the%20Minimum%20Powered%20City.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-the-minimum-powered-city/description/
 */

/**
 * @param {number[]} stations
 * @param {number} r
 * @param {number} k
 * @return {number}
 */
function maxPower(stations, r, k) {
    function check(x, k) {
        d.fill(0n);
        let t = 0n;
        for(let i = 0; i < n; ++i){
            t += d[i];
            const dist = x - (s[i] + t);
            if (dist > 0) {
                if (k < dist) {
                    return false;
                }
                k -= dist;
                const j = Math.min(i + r, n - 1);
                const left = Math.max(0, j - r);
                const right = Math.min(j + r, n - 1);
                d[left] += dist;
                d[right + 1] -= dist;
                t += dist;
            }
        }
        return true;
    }
    const n = stations.length;
    const d = new Array(n + 1).fill(0n);
    const s = new Array(n + 1).fill(0n);
    for(let i = 0; i < n; ++i){
        const left = Math.max(0, i - r);
        const right = Math.min(i + r, n - 1);
        d[left] += BigInt(stations[i]);
        d[right + 1] -= BigInt(stations[i]);
    }
    s[0] = d[0];
    for(let i = 1; i < n + 1; ++i){
        s[i] = s[i - 1] + d[i];
    }
    let left = 0n, right = 1n << 40n;
    while(left < right){
        const mid = left + right + 1n >> 1n;
        if (check(mid, BigInt(k))) {
            left = mid;
        } else {
            right = mid - 1n;
        }
    }
    return Number(left);
}
```

### Go

> 源码：[2528 Maximize the Minimum Powered City.go](./2528%20Maximize%20the%20Minimum%20Powered%20City.go)

```go
// @desc see:https://leetcode.com/problems/maximize-the-minimum-powered-city/description/

func maxPower(stations []int, r int, k int) int64 {
	n := len(stations)
	d := make([]int, n+1)
	s := make([]int, n+1)
	for i, v := range stations {
		left, right := max(0, i-r), min(i+r, n-1)
		d[left] += v
		d[right+1] -= v
	}
	s[0] = d[0]
	for i := 1; i < n+1; i++ {
		s[i] = s[i-1] + d[i]
	}
	check := func(x, k int) bool {
		d := make([]int, n+1)
		t := 0
		for i := range stations {
			t += d[i]
			dist := x - (s[i] + t)
			if dist > 0 {
				if k < dist {
					return false
				}
				k -= dist
				j := min(i+r, n-1)
				left, right := max(0, j-r), min(j+r, n-1)
				d[left] += dist
				d[right+1] -= dist
				t += dist
			}
		}
		return true
	}
	left, right := 0, 1<<40
	for left < right {
		mid := (left + right + 1) >> 1
		if check(mid, k) {
			left = mid
		} else {
			right = mid - 1
		}
	}
	return int64(left)
}
```

### Rust

> 源码：[2528 Maximize the Minimum Powered City.rs](./2528%20Maximize%20the%20Minimum%20Powered%20City.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-the-minimum-powered-city/description/

impl Solution {
    pub fn max_power(stations: Vec<i32>, r: i32, k: i32) -> i64 {
        let n = stations.len();
        let mut d = vec![0i64; n + 2];
        for i in 0..n {
            let left = i.saturating_sub(r as usize);
            let right = (i + r as usize).min(n - 1);
            d[left] += stations[i] as i64;
            d[right + 1] -= stations[i] as i64;
        }

        let mut s = vec![0i64; n + 1];
        s[0] = d[0];
        for i in 1..=n {
            s[i] = s[i - 1] + d[i];
        }

        let check = |x: i64, mut k: i64| -> bool {
            let mut d = vec![0i64; n + 2];
            let mut t = 0i64;
            for i in 0..n {
                t += d[i];
                let dist = x - (s[i] + t);
                if dist > 0 {
                    if k < dist {
                        return false;
                    }
                    k -= dist;
                    let j = (i + r as usize).min(n - 1);
                    let left = j.saturating_sub(r as usize);
                    let right = (j + r as usize).min(n - 1);
                    d[left] += dist;
                    d[right + 1] -= dist;
                    t += dist;
                }
            }
            true
        };

        let (mut left, mut right) = (0i64, 1_000_000_000_000i64);
        while left < right {
            let mid = (left + right + 1) >> 1;
            if check(mid, k as i64) {
                left = mid;
            } else {
                right = mid - 1;
            }
        }
        left
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2528](https://leetcode.cn/problems/maximize-the-minimum-powered-city/description/) · [LeetCode #2528](https://leetcode.com/problems/maximize-the-minimum-powered-city/description/)。
