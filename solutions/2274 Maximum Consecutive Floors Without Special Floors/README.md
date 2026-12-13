# [2274. 不含特殊楼层的最大连续楼层数 (Maximum Consecutive Floors Without Special Floors)](https://leetcode.cn/problems/maximum-consecutive-floors-without-special-floors/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-consecutive-floors-without-special-floors/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-consecutive-floors-without-special-floors/description/) | 源码：[JavaScript](./2274%20Maximum%20Consecutive%20Floors%20Without%20Special%20Floors.js) · [Go](./2274%20Maximum%20Consecutive%20Floors%20Without%20Special%20Floors.go) · [Rust](./2274%20Maximum%20Consecutive%20Floors%20Without%20Special%20Floors.rs)

## 题目描述

<p>Alice 管理着一家公司，并租用大楼的部分楼层作为办公空间。Alice 决定将一些楼层作为 <strong>特殊楼层</strong> ，仅用于放松。</p>

<p>给你两个整数 <code>bottom</code> 和 <code>top</code> ，表示 Alice 租用了从 <code>bottom</code> 到 <code>top</code>（含 <code>bottom</code> 和 <code>top</code> 在内）的所有楼层。另给你一个整数数组 <code>special</code> ，其中 <code>special[i]</code> 表示&nbsp; Alice 指定用于放松的特殊楼层。</p>

<p>返回不含特殊楼层的 <strong>最大</strong> 连续楼层数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>bottom = 2, top = 9, special = [4,6]
<strong>输出：</strong>3
<strong>解释：</strong>下面列出的是不含特殊楼层的连续楼层范围：
- (2, 3) ，楼层数为 2 。
- (5, 5) ，楼层数为 1 。
- (7, 9) ，楼层数为 3 。
因此，返回最大连续楼层数 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>bottom = 6, top = 8, special = [7,6,8]
<strong>输出：</strong>0
<strong>解释：</strong>每层楼都被规划为特殊楼层，所以返回 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示</strong></p>

<ul>
	<li><code>1 &lt;= special.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= bottom &lt;= special[i] &lt;= top &lt;= 10<sup>9</sup></code></li>
	<li><code>special</code> 中的所有值 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 特殊楼层把 $[\textit{bottom},\textit{top}]$ 切成若干空段，求最长空段。楼层编号达 $10^9$，不能逐层扫描。空段只出现在相邻特殊楼层之间，以及两端到边界。
>
> 排序特殊楼层后，答案是 $\textit{special}[0]-\textit{bottom}$、 $\textit{top}-\textit{special}[-1]$ 以及相邻差减一的最大值。

我们可以将特殊楼层按照升序排序，然后计算相邻两个特殊楼层之间的楼层数，最后再计算第一个特殊楼层和 $\textit{bottom}$ 之间的楼层数，以及最后一个特殊楼层和 $\textit{top}$ 之间的楼层数，取这些楼层数的最大值即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{special}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> Special floors split $[\textit{bottom},\textit{top}]$ into empty runs; we want the longest. Floor numbers reach $10^9$, so we cannot walk them. Empty runs sit between adjacent specials and at the two ends.
>
> Sort the specials; the answer is the max of $\textit{special}[0]-\textit{bottom}$, $\textit{top}-\textit{special}[-1]$, and $y-x-1$ for adjacent pairs.

We can sort the special floors in ascending order, then calculate the number of floors between each pair of adjacent special floors. Finally, we calculate the number of floors between the first special floor and $\textit{bottom}$, as well as the number of floors between the last special floor and $\textit{top}$. The maximum of these floor counts is the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{special}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 bottom, top 与 special"]) --> A["将特殊楼层 special 升序排序"]
    A --> B["计算首尾空段 special[0]-bottom 与 top-special[-1]"]
    B --> C["遍历相邻特殊楼层间距 special[i]-special[i-1]-1"]
    C --> D["不断取最大值更新最大连续楼层数"]
    D --> Z(["返回最大不含特殊楼层数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2274 Maximum Consecutive Floors Without Special Floors.js](./2274%20Maximum%20Consecutive%20Floors%20Without%20Special%20Floors.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-consecutive-floors-without-special-floors/description/
 */

/**
 * @param {number} bottom
 * @param {number} top
 * @param {number[]} special
 * @return {number}
 */
function maxConsecutive(bottom, top, special) {
    special.sort((a, b)=>a - b);
    const n = special.length;
    let ans = Math.max(special[0] - bottom, top - special[n - 1]);
    for(let i = 1; i < n; ++i){
        ans = Math.max(ans, special[i] - special[i - 1] - 1);
    }
    return ans;
}
```

### Go

> 源码：[2274 Maximum Consecutive Floors Without Special Floors.go](./2274%20Maximum%20Consecutive%20Floors%20Without%20Special%20Floors.go)

```go
// @desc see:https://leetcode.com/problems/maximum-consecutive-floors-without-special-floors/description/

func maxConsecutive(bottom int, top int, special []int) int {
	sort.Ints(special)
	ans := max(special[0]-bottom, top-special[len(special)-1])
	for i, x := range special[1:] {
		ans = max(ans, x-special[i]-1)
	}
	return ans
}
```

### Rust

> 源码：[2274 Maximum Consecutive Floors Without Special Floors.rs](./2274%20Maximum%20Consecutive%20Floors%20Without%20Special%20Floors.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-consecutive-floors-without-special-floors/description/

impl Solution {
    pub fn max_consecutive(bottom: i32, top: i32, special: Vec<i32>) -> i32 {
        let (bottom, top) = (bottom.cast_unsigned(), top.cast_unsigned());
        let mut special = special.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();

        special.sort_unstable();

        let mut prev = bottom - 1;
        let mut result = 0;

        for floor in special {
            result = result.max(floor - prev);
            prev = floor;
        }

        (result - 1).max(top - prev) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2274](https://leetcode.cn/problems/maximum-consecutive-floors-without-special-floors/description/) · [LeetCode #2274](https://leetcode.com/problems/maximum-consecutive-floors-without-special-floors/description/)。
