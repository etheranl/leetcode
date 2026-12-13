# [3281. 范围内整数的最大得分 (Maximize Score of Numbers in Ranges)](https://leetcode.cn/problems/maximize-score-of-numbers-in-ranges/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-score-of-numbers-in-ranges/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-score-of-numbers-in-ranges/description/) | 源码：[JavaScript](./3281%20Maximize%20Score%20of%20Numbers%20in%20Ranges.js) · [Go](./3281%20Maximize%20Score%20of%20Numbers%20in%20Ranges.go) · [Rust](./3281%20Maximize%20Score%20of%20Numbers%20in%20Ranges.rs)

## 题目描述

<p>给你一个整数数组 <code>start</code> 和一个整数 <code>d</code>，代表 <code>n</code> 个区间 <code>[start[i], start[i] + d]</code>。</p>

<p>你需要选择 <code>n</code> 个整数，其中第 <code>i</code> 个整数必须属于第 <code>i</code> 个区间。所选整数的 <strong>得分</strong> 定义为所选整数两两之间的 <strong>最小 </strong>绝对差。</p>

<p>返回所选整数的 <strong>最大可能得分 </strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">start = [6,0,3], d = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>可以选择整数 8, 0 和 4 获得最大可能得分，得分为 <code>min(|8 - 0|, |8 - 4|, |0 - 4|)</code>，等于 4。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">start = [2,6,13,13], d = 5</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>可以选择整数 2, 7, 13 和 18 获得最大可能得分，得分为 <code>min(|2 - 7|, |2 - 13|, |2 - 18|, |7 - 13|, |7 - 18|, |13 - 18|)</code>，等于 5。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= start.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= start[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= d &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 二分查找

> **思考**
>
> 每个区间 $[\textit{start}_i,\textit{start}_i+d]$ 选一个整数，最大化相邻所选值之差的最小值。 $n\le 10^5$，枚举选值不可行。排序后该最小差具有单调性：能达到 $x$ 则也能达到更小值。
>
> 二分 $x$，从左贪心：在区间内选不小于 $\textit{last}+x$ 的最小可行点，选不出则失败。左闭右开二分最大可行 $x$。

我们不妨先对 $\textit{start}$ 数组进行排序，然后我们考虑从左到右选择整数，那么得分就等于我们选择的相邻两个整数的差值的最小值。

如果一个差值 $x$ 满足条件，那么对于任意 $x' \lt x$，也一定满足条件。因此我们可以使用二分查找的方法来找到最大的满足条件的差值。

我们定义二分查找的左边界 $l = 0$，右边界 $r = \textit{start}[-1] + d - \textit{start}[0]$，然后我们每次取中间值 $\textit{mid} = \left\lfloor \frac{l + r + 1}{2} \right\rfloor$，然后判断是否满足条件。

我们定义一个函数 $\textit{check}(mi)$ 来判断是否满足条件，具体实现如下：

- 我们定义一个变量 $\textit{last} = -\infty$，表示上一个选择的整数。
- 我们遍历 $\textit{start}$ 数组，如果 $\textit{last} + mi > st + d$，那么说明我们无法选择整数 $st$，返回 $\textit{false}$。否则，我们更新 $\textit{last} = \max(st, \textit{last} + mi)$。
- 如果遍历完整个 $\textit{start}$ 数组都满足条件，那么返回 $\textit{true}$。

时间复杂度 $O(n \log M)$，空间复杂度 $O(1)$。其中 $n$ 和 $M$ 分别是 $\textit{start}$ 数组的长度和最大值。

## Solution Explanation (English)

### Solution 1: Sorting + Binary Search

> **Thinking**
>
> Pick an integer in each $[\textit{start}_i,\textit{start}_i+d]$ to maximize the minimum gap between consecutive picks. $n\le 10^5$ forbids enumerating values. After sorting, the gap is monotone: if $x$ works, every smaller gap works.
>
> Binary-search $x$ and sweep left to right, taking the earliest point at least $\textit{last}+x$ inside each interval. The largest feasible $x$ is the answer.

We can first sort the $\textit{start}$ array. Then, we consider selecting integers from left to right, where the score is equal to the minimum difference between any two adjacent selected integers.

If a difference $x$ satisfies the condition, then any $x' < x$ will also satisfy the condition. Therefore, we can use binary search to find the largest difference that satisfies the condition.

We define the left boundary of the binary search as $l = 0$ and the right boundary as $r = \textit{start}[-1] + d - \textit{start}[0]$. Each time, we take the middle value $\textit{mid} = \left\lfloor \frac{l + r + 1}{2} \right\rfloor$ and check whether it satisfies the condition.

We define a function $\textit{check}(mi)$ to determine whether the condition is satisfied, implemented as follows:

- We define a variable $\textit{last} = -\infty$, representing the last selected integer.
- We traverse the $\textit{start}$ array. If $\textit{last} + mi > st + d$, it means we cannot select the integer $st$, and we return $\textit{false}$. Otherwise, we update $\textit{last} = \max(st, \textit{last} + mi)$.
- If we traverse the entire $\textit{start}$ array and all conditions are satisfied, we return $\textit{true}$.

The time complexity is $O(n \log M)$, and the space complexity is $O(1)$, where $n$ and $M$ are the length and the maximum value of the $\textit{start}$ array, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入起点数组 start 与区间长度 d"]) --> A["将 start 升序排序，设二分区间 [0, 末尾+d-首项]"]
    A --> B["取中点间隔 mid，从左到右贪心校验"]
    B --> C{"每段能否选出 ≥ last + mid 且 ≤ st + d 的数?"}
    C -->|"是"| D["mid 可行，提高下界 l = mid"]
    C -->|"否"| E["mid 过大，降低上界 r = mid - 1"]
    D --> F{"二分是否收敛 (l == r)?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回最大最小差值 l"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3281 Maximize Score of Numbers in Ranges.js](./3281%20Maximize%20Score%20of%20Numbers%20in%20Ranges.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-score-of-numbers-in-ranges/description/
 */

/**
 * @param {number[]} start
 * @param {number} d
 * @return {number}
 */
function maxPossibleScore(start, d) {
    start.sort((a, b)=>a - b);
    let [l, r] = [
        0,
        start.at(-1) + d - start[0]
    ];
    const check = (mi)=>{
        let last = -Infinity;
        for (const st of start){
            if (last + mi > st + d) {
                return false;
            }
            last = Math.max(st, last + mi);
        }
        return true;
    };
    while(l < r){
        const mid = l + (r - l + 1 >> 1);
        if (check(mid)) {
            l = mid;
        } else {
            r = mid - 1;
        }
    }
    return l;
}
```

### Go

> 源码：[3281 Maximize Score of Numbers in Ranges.go](./3281%20Maximize%20Score%20of%20Numbers%20in%20Ranges.go)

```go
// @desc see:https://leetcode.com/problems/maximize-score-of-numbers-in-ranges/description/

func maxPossibleScore(start []int, d int) int {
	check := func(mi int) bool {
		last := math.MinInt64
		for _, st := range start {
			if last+mi > st+d {
				return false
			}
			last = max(st, last+mi)
		}
		return true
	}
	sort.Ints(start)
	l, r := 0, start[len(start)-1]+d-start[0]
	for l < r {
		mid := (l + r + 1) >> 1
		if check(mid) {
			l = mid
		} else {
			r = mid - 1
		}
	}
	return l
}
```

### Rust

> 源码：[3281 Maximize Score of Numbers in Ranges.rs](./3281%20Maximize%20Score%20of%20Numbers%20in%20Ranges.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-score-of-numbers-in-ranges/description/

impl Solution {
    fn check(start: &[u32], d: u32, interval: u32) -> bool {
        let mut iter = start.iter().copied();

        iter.next().is_none_or(|mut prev| {
            iter.all(|start| {
                let candidate = prev + interval;
                let is_valid = candidate <= start + d;

                if is_valid {
                    prev = start.max(candidate);
                }

                is_valid
            })
        })
    }

    pub fn max_possible_score(start: Vec<i32>, d: i32) -> i32 {
        let mut start = start.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();

        start.sort_unstable();

        let d = d.cast_unsigned();
        let mut left = 0;
        let mut right = start.last().unwrap() - start.first().unwrap() + d;

        while left < right {
            let left_plus_1 = left + 1;
            let middle = left_plus_1.midpoint(right);

            if Self::check(&start, d, middle) {
                left = middle;
            } else {
                right = middle - 1;
            }
        }

        left.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3281](https://leetcode.cn/problems/maximize-score-of-numbers-in-ranges/description/) · [LeetCode #3281](https://leetcode.com/problems/maximize-score-of-numbers-in-ranges/description/)。
