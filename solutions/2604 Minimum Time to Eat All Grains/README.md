# [2604. 吃掉所有谷子的最短时间 (Minimum Time to Eat All Grains) 🔒](https://leetcode.cn/problems/minimum-time-to-eat-all-grains/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-time-to-eat-all-grains/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-time-to-eat-all-grains/description/) | 源码：[JavaScript](./2604%20Minimum%20Time%20to%20Eat%20All%20Grains.js) · [Go](./2604%20Minimum%20Time%20to%20Eat%20All%20Grains.go) · [Rust](./2604%20Minimum%20Time%20to%20Eat%20All%20Grains.rs)

## 题目描述

<p>一条线上有 <code>n</code> 只母鸡和 <code>m</code> 颗谷子。给定两个整数数组 <code>hens</code> 和 <code>grains</code> ，它们的大小分别为 <code>n</code> 和 <code>m</code> ，表示母鸡和谷子的初始位置。</p>

<p>如果一只母鸡和一颗谷子在同一个位置，那么这只母鸡可以吃掉这颗谷子。吃掉一颗谷子的时间可以忽略不计。一只母鸡也可以吃掉多颗谷子。</p>

<p>在 <code>1</code> 秒钟内，一只母鸡可以向左或向右移动 <code>1</code> 个单位。母鸡可以同时且独立地移动。</p>

<p>如果母鸡行动得当，返回吃掉所有谷子的 <strong>最短</strong> 时间。</p>

<p>&nbsp;</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1 ：</strong></p>

<pre>
<b>输入：</b>hens = [3,6,7], grains = [2,4,7,9]
<b>输出：</b>2
<b>解释：</b>
母鸡吃掉所有谷子的一种方法如下：
- 第一只母鸡在 1 秒钟内吃掉位置 2 处的谷子。
- 第二只母鸡在 2 秒钟内吃掉位置 4 处的谷子。
- 第三只母鸡在 2 秒钟内吃掉位置 7 和 9 处的谷子。 
所以，需要的最长时间为2秒。 
可以证明，在2秒钟之前，母鸡不能吃掉所有谷子。</pre>

<p><strong class="example">示例 2 ：</strong></p>

<pre>
<b>输入：</b>hens = [4,6,109,111,213,215], grains = [5,110,214]
<b>输出：</b>1
<b>解释：</b>
母鸡吃掉所有谷子的一种方法如下：
- 第一只母鸡在 1 秒钟内吃掉位置 5 处的谷子。
- 第四只母鸡在 1 秒钟内吃掉位置 110 处的谷子。
- 第六只母鸡在 1 秒钟内吃掉位置 214 处的谷子。
- 其他母鸡不动。 
所以，需要的最长时间为 1 秒。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= hens.length, grains.length &lt;= 2*10<sup>4</sup></code></li>
	<li><code>0 &lt;= hens[i], grains[j] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 二分查找

> **思考**
>
> 若干只鸡同时出发吃完所有谷物，一只鸡一段连续行程的耗时取决于折返。若枚举每只鸡负责哪一段谷物，划分方案随只数指数增长； $n,m \le 2\times 10^4$，不可直接搜索。
>
> 时间 $t$ 具有单调性：能在 $t$ 内吃完则更大时间亦可。排序后，位置更左的谷物应优先交给更左的鸡，于是可用双指针检验给定 $t$。
>
> 对每只鸡，根据谷物在其左或右计算折返代价，尽量向右多吃，直到下一粒会超过 $t$。二分最小可行 $t$ 即可。

我们先将鸡和谷物按照位置从小到大排序，接下来二分枚举时间 $t$，找到一个最小的 $t$ 使得所有谷物能在 $t$ 秒内被吃完。

对于每个鸡，我们用指针 $j$ 指向当前还未被吃的谷物中最左边的谷物，记当前鸡的位置为 $x$，谷物的位置为 $y$，则有以下几种情况：

- 如果 $y \leq x$，我们记 $d = x - y$，如果 $d \gt t$，那么当前谷物无法被吃掉，直接返回 `false`。否则，我们向右移动指针 $j$，直到 $j=m$ 或者 $\textit{grains}[j] \gt x$。此时我们需要判断鸡是否能吃到 $j$ 指向的谷物，如果能吃到，我们继续向右移动指针 $j$，直到 $j=m$ 或者 $\min(d, \textit{grains}[j] - x) + \textit{grains}[j] - y \gt t$。
- 如果 $y \lt x$，我们向右移动指针 $j$，直到 $j=m$ 或者 $\textit{grains}[j] - x \gt t$。

如果 $j=m$，说明所有谷物都被吃完了，返回 `true`，否则返回 `false`。

时间复杂度 $O(n \log n + m \log m + (m + n) \log U)$，空间复杂度 $O(\log m + \log n)$。其中 $n$ 和 $m$ 分别为鸡和谷物的数量，而 $U$ 为所有鸡和谷物的位置的最大值。

## Solution Explanation (English)

### Solution 1: Sorting + Binary Search

> **Thinking**
>
> Several hens eat all grains concurrently; one hen's time is the length of a possibly folded walk. Assigning contiguous grain segments to hens explodes with the number of hens. $n,m \le 2\times 10^4$ rules out search.
>
> Time $t$ is monotone: if everything can be eaten in $t$, a larger time also works. After sorting, left grains should go to left hens, so a two-pointer check decides a candidate $t$.
>
> For each hen we compute the fold cost according to whether the next grain lies left or right, and keep eating rightward until the next grain would exceed $t$. Binary search yields the minimal feasible $t$.

First, sort the chickens and grains by their position from left to right. Then enumerate the time $t$ using binary search to find the smallest $t$ such that all the grains can be eaten up in $t$ seconds.

For each chicken, we use the pointer $j$ to point to the leftmost grain that has not been eaten, and the current position of the chicken is $x$ and the position of the grain is $y$. There are the following cases:

- If $y \leq x$, we note that $d = x - y$. If $d \gt t$, the current grain cannot be eaten, so directly return `false`. Otherwise, move the pointer $j$ to the right until $j=m$ or $\textit{grains}[j] \gt x$. At this point, we need to check whether the chicken can eat the grain pointed to by $j$. If it can, continue to move the pointer $j$ to the right until $j=m$ or $\min(d, \textit{grains}[j] - x) + \textit{grains}[j] - y \gt t$.
- If $y \lt x$, move the pointer $j$ to the right until $j=m$ or $\textit{grains}[j] - x \gt t$.

If $j=m$, it means that all the grains have been eaten, return `true`, otherwise return `false`.

The time complexity is $O(n \log n + m \log m + (m + n) \log U)$, and the space complexity is $O(\log m + \log n)$, where $n$ and $m$ are the number of chickens and grains respectively, and $U$ is the maximum value of all the chicken and grain positions.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 hens 与 grains"]) --> A["分别将鸡与谷物位置升序排序"]
    A --> B["初始化二分界 left=0, right=maxDist"]
    B --> C{"left 小于 right?"}
    C -->|"否"| Z(["返回最短时间 left"])
    C -->|"是"| D["取中点 t, 双指针按顺序为每只鸡分配谷物"]
    D --> E{"所有谷物均能在 t 内吃完?"}
    E -->|"是"| F["收缩右界 right = t"]
    E -->|"否"| G["收缩左界 left = t + 1"]
    F --> C
    G --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2604 Minimum Time to Eat All Grains.js](./2604%20Minimum%20Time%20to%20Eat%20All%20Grains.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-eat-all-grains/description/
 */

function minimumTime(hens, grains) {
    hens.sort((a, b)=>a - b);
    grains.sort((a, b)=>a - b);
    const m = grains.length;
    let l = 0;
    let r = Math.abs(hens[0] - grains[0]) + grains[m - 1] - grains[0] + 1;
    const check = (t)=>{
        let j = 0;
        for (const x of hens){
            if (j === m) {
                return true;
            }
            const y = grains[j];
            if (y <= x) {
                const d = x - y;
                if (d > t) {
                    return false;
                }
                while(j < m && grains[j] <= x){
                    ++j;
                }
                while(j < m && Math.min(d, grains[j] - x) + grains[j] - y <= t){
                    ++j;
                }
            } else {
                while(j < m && grains[j] - x <= t){
                    ++j;
                }
            }
        }
        return j === m;
    };
    while(l < r){
        const mid = l + r >> 1;
        if (check(mid)) {
            r = mid;
        } else {
            l = mid + 1;
        }
    }
    return l;
}
```

### Go

> 源码：[2604 Minimum Time to Eat All Grains.go](./2604%20Minimum%20Time%20to%20Eat%20All%20Grains.go)

```go
// @desc see:https://leetcode.com/problems/minimum-time-to-eat-all-grains/description/

func minimumTime(hens []int, grains []int) int {
	sort.Ints(hens)
	sort.Ints(grains)
	m := len(grains)
	l, r := 0, abs(hens[0]-grains[0])+grains[m-1]-grains[0]
	check := func(t int) bool {
		j := 0
		for _, x := range hens {
			if j == m {
				return true
			}
			y := grains[j]
			if y <= x {
				d := x - y
				if d > t {
					return false
				}
				for j < m && grains[j] <= x {
					j++
				}
				for j < m && min(d, grains[j]-x)+grains[j]-y <= t {
					j++
				}
			} else {
				for j < m && grains[j]-x <= t {
					j++
				}
			}
		}
		return j == m
	}
	for l < r {
		mid := (l + r) >> 1
		if check(mid) {
			r = mid
		} else {
			l = mid + 1
		}
	}
	return l
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[2604 Minimum Time to Eat All Grains.rs](./2604%20Minimum%20Time%20to%20Eat%20All%20Grains.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-time-to-eat-all-grains/description/

impl Solution {
    pub fn minimum_time(mut hens: Vec<i32>, mut grains: Vec<i32>) -> i32 {
        hens.sort_unstable();
        grains.sort_unstable();
        let m = grains.len();
        let mut l = 0i64;
        let mut r = (hens[0] as i64 - grains[0] as i64).abs()
            + (grains[m - 1] as i64 - grains[0] as i64);

        let check = |t: i64| -> bool {
            let mut j = 0usize;
            for &hx in &hens {
                if j == m {
                    return true;
                }
                let x = hx as i64;
                let y = grains[j] as i64;
                if y <= x {
                    let d = x - y;
                    if d > t {
                        return false;
                    }
                    while j < m && (grains[j] as i64) <= x {
                        j += 1;
                    }
                    while j < m && d.min(grains[j] as i64 - x) + (grains[j] as i64 - y) <= t {
                        j += 1;
                    }
                } else {
                    while j < m && grains[j] as i64 - x <= t {
                        j += 1;
                    }
                }
            }
            j == m
        };

        while l < r {
            let mid = l + ((r - l) >> 1);
            if check(mid) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        l as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2604](https://leetcode.cn/problems/minimum-time-to-eat-all-grains/description/) · [LeetCode #2604](https://leetcode.com/problems/minimum-time-to-eat-all-grains/description/)。
