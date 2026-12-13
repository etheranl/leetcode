# [3468. 可行数组的数目 (Find the Number of Copy Arrays)](https://leetcode.cn/problems/find-the-number-of-copy-arrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-number-of-copy-arrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-number-of-copy-arrays/description/) | 源码：[JavaScript](./3468%20Find%20the%20Number%20of%20Copy%20Arrays.js) · [Go](./3468%20Find%20the%20Number%20of%20Copy%20Arrays.go) · [Rust](./3468%20Find%20the%20Number%20of%20Copy%20Arrays.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的数组 <code>original</code> 和一个长度为 <code>n x 2</code> 的二维数组 <code>bounds</code>，其中 <code>bounds[i] = [u<sub>i</sub>, v<sub>i</sub>]</code>。</p>

<p>你需要找到长度为 <code>n</code>&nbsp;且满足以下条件的&nbsp;<strong>可能的&nbsp;</strong>数组 <code>copy</code> 的数量：</p>

<ol>
	<li>对于 <code>1 &lt;= i &lt;= n - 1</code>&nbsp;，都有&nbsp;<code>(copy[i] - copy[i - 1]) == (original[i] - original[i - 1])</code>&nbsp;。</li>
	<li>对于 <code>0 &lt;= i &lt;= n - 1</code>&nbsp;，都有&nbsp;<code>u<sub>i</sub> &lt;= copy[i] &lt;= v<sub>i</sub></code><sub>&nbsp;</sub>。</li>
</ol>

<p>返回满足这些条件的数组数目。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">original = [1,2,3,4], bounds = [[1,2],[2,3],[3,4],[4,5]]</span></p>

<p><strong>输出：</strong><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>可能的数组为：</p>

<ul>
	<li><code>[1, 2, 3, 4]</code></li>
	<li><code>[2, 3, 4, 5]</code></li>
</ul>
</div>

<p><strong class="example">示例 2</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">original = [1,2,3,4], bounds = [[1,10],[2,9],[3,8],[4,7]]</span></p>

<p><strong>输出：</strong><span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>可能的数组为：</p>

<ul>
	<li><code>[1, 2, 3, 4]</code></li>
	<li><code>[2, 3, 4, 5]</code></li>
	<li><code>[3, 4, 5, 6]</code></li>
	<li><code>[4, 5, 6, 7]</code></li>
</ul>
</div>

<p><strong class="example">示例 3</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">original = [1,2,1,2], bounds = [[1,1],[2,3],[3,3],[2,3]]</span></p>

<p><strong>输出：</strong><span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>没有可行的数组。</p>
</div>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>2 &lt;= n == original.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= original[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>bounds.length == n</code></li>
	<li><code>bounds[i].length == 2</code></li>
	<li><code>1 &lt;= bounds[i][0] &lt;= bounds[i][1] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 复制数组要落在每维给定区间内，且相邻差与原数组相同。区间个数即数组长度，差值一旦固定，整个数组由首项决定。
>
> 设首项为 $x$，则第 $i$ 项为 $x+\textit{pref}[i]$，必须落入 $[\textit{bounds}[i][0],\textit{bounds}[i][1]]$。这给出 $x$ 的一组不等式。
>
> 把各维对 $x$ 的可行区间求交，交集长度（整数个数）即方案数；空则 $0$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A copy must lie in the given per-index bounds and keep the same adjacent differences as the original. The whole array is determined by its first term once the differences are fixed.
>
> If the first term is $x$, index $i$ is $x+\textit{pref}[i]$ and must fall in $[\textit{bounds}[i][0],\textit{bounds}[i][1]]$. That is a set of inequalities on $x$.
>
> Intersect those intervals; the number of integer points in the intersection is the number of copies, or $0$ if empty.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 original 与 bounds"]) --> A["初始化首项可行区间 [l, r] = bounds[0]"]
    A --> B{"遍历后续位置 i = 1..n-1?"}
    B -->|"是"| C["计算差值 diff = original[i] - original[i-1]"]
    C --> D["平移区间并求交集 [max(l+diff, bl), min(r+diff, br)]"]
    D --> B
    B -->|"否"| E{"r ≥ l?"}
    E -->|"是"| F(["返回可行整数个数 r - l + 1"])
    E -->|"否"| Z(["返回 0"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3468 Find the Number of Copy Arrays.js](./3468%20Find%20the%20Number%20of%20Copy%20Arrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-number-of-copy-arrays/description/
 */

/**
 * @param {number[]} original
 * @param {number[][]} bounds
 * @return {number}
 */
var countArrays = function(original, bounds) {
    let left = bounds[0][0];
    let right = bounds[0][1];
    for (let i = 1; i < original.length; i++) {
        const diff = original[i] - original[i - 1];
        const nl = left + diff;
        const nr = right + diff;
        left = nl > bounds[i][0] ? nl : bounds[i][0];
        right = nr < bounds[i][1] ? nr : bounds[i][1];
        if (left > right) return 0;
    }
    return right - left + 1;
};
```

### Go

> 源码：[3468 Find the Number of Copy Arrays.go](./3468%20Find%20the%20Number%20of%20Copy%20Arrays.go)

```go
// @desc see:https://leetcode.com/problems/find-the-number-of-copy-arrays/description/

func countArrays(original []int, bounds [][]int) int {
	left := int64(bounds[0][0])
	right := int64(bounds[0][1])
	for i := 1; i < len(original); i++ {
		diff := int64(original[i]) - int64(original[i-1])
		left = max(left+diff, int64(bounds[i][0]))
		right = min(right+diff, int64(bounds[i][1]))
		if left > right {
			return 0
		}
	}
	return int(right - left + 1)
}
```

### Rust

> 源码：[3468 Find the Number of Copy Arrays.rs](./3468%20Find%20the%20Number%20of%20Copy%20Arrays.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-number-of-copy-arrays/description/

impl Solution {
    pub fn count_arrays(original: Vec<i32>, bounds: Vec<Vec<i32>>) -> i32 {
        let mut max_low = i32::MIN;
        let mut min_high = i32::MAX;

        original.iter().zip(bounds).for_each(|(&middle, bounds)| {
            let [low, high] = bounds.try_into().unwrap_or_default();

            max_low = max_low.max(low - middle);
            min_high = min_high.min(high - middle);
        });

        min_high.wrapping_sub(max_low).wrapping_add(1).max(0)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3468](https://leetcode.cn/problems/find-the-number-of-copy-arrays/description/) · [LeetCode #3468](https://leetcode.com/problems/find-the-number-of-copy-arrays/description/)。
