# [3862. 找出最小平衡下标 (Find the Smallest Balanced Index)](https://leetcode.cn/problems/find-the-smallest-balanced-index/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-smallest-balanced-index/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-smallest-balanced-index/description/) | 源码：[JavaScript](./3862%20Find%20the%20Smallest%20Balanced%20Index.js) · [Go](./3862%20Find%20the%20Smallest%20Balanced%20Index.go) · [Rust](./3862%20Find%20the%20Smallest%20Balanced%20Index.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果某个下标&nbsp;<code>i</code> 满足以下条件，则称其为 <strong>平衡下标</strong>：&nbsp;<code>i</code> 左侧所有元素的总和等于 <code>i</code> 右侧所有元素的乘积。</p>

<p>如果左侧没有元素，则总和视为 0。同样，如果右侧没有元素，则乘积视为 1。</p>

<p>要求返回最小的 <strong>平衡下标</strong>，如果不存在平衡下标，则返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>对于下标&nbsp;<code>i = 1</code>：</p>

<ul>
	<li>左侧总和 = <code>nums[0] = 2</code></li>
	<li>右侧乘积 = <code>nums[2] = 2</code></li>
	<li>由于左侧总和等于右侧乘积，下标 1 是平衡下标。</li>
</ul>

<p>没有更小的下标满足条件，因此答案是 1。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,8,2,2,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>对于下标&nbsp;<code>i = 2</code>：</p>

<ul>
	<li>左侧总和 = <code>2 + 8 = 10</code></li>
	<li>右侧乘积 = <code>2 * 5 = 10</code></li>
	<li>由于左侧总和等于右侧乘积，下标&nbsp;2 是平衡下标。</li>
</ul>

<p>没有更小的下标满足条件，因此答案是 2。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p>对于下标&nbsp;<code>i = 0</code>：</p>

<ul>
	<li>左侧为空，因此左侧总和为 0。</li>
	<li>右侧为空，因此右侧乘积为 1。</li>
	<li>由于左侧总和不等于右侧乘积，下标&nbsp;0 不是平衡下标。</li>
</ul>

<p>因此，不存在平衡下标，答案是 -1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 平衡下标满足左侧和等于右侧积。 $n \le 10^5$，元素为正，右侧积随下标左移严格增大。
>
> 下标左移时左侧和减小、右侧积增大，等式至多成立一次，故存在则唯一，不必从左扫完全部位置。
>
> 自右向左维护剩余左侧和与右侧积，相等即返回；若积已不小于剩余和，其后更不可能相等。
>
> 一次逆序遍历即可判定。

我们先计算出数组中所有元素的总和 $s$，然后，我们从右向左枚举每个下标 $i$，在枚举过程中，我们维护一个变量 $p$ 来记录下标 $i$ 右侧所有元素的乘积。当枚举到下标 $i$ 时，我们先将 $s$ 减去 $\textit{nums}[i]$，然后判断 $s$ 是否等于 $p$，如果相等，则返回下标 $i$。最后，我们将 $p$ 乘以 $\textit{nums}[i]$，如果 $p$ 大于或等于 $s$，则说明后续的乘积只会越来越大，不可能再找到平衡下标了，因此我们可以提前结束枚举。Java、C++ 和 Go 把乘积放在 64 位有符号整数里。乘法前若发现结果会溢出，真实乘积已经大于剩余的左侧和，同样提前结束。

枚举结束后，如果没有找到平衡下标，则返回 -1。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> A balanced index has left sum equal to right product. $n \le 10^5$ and entries are positive, so the right product grows as the index moves left.
>
> Moving left decreases the left sum and increases the right product, so the equality holds at most once. If it exists it is unique.
>
> Walk right to left with the remaining left sum and the right product; return on equality. Once the product is already at least the remaining sum, later indices cannot match.
>
> One reverse pass decides the answer.

We first compute the total sum $s$ of all elements in the array. Then we enumerate each index $i$ from right to left, maintaining a variable $p$ to record the product of all elements to the right of index $i$. When we reach index $i$, we first subtract $\textit{nums}[i]$ from $s$, then check whether $s$ equals $p$; if so, we return index $i$. Next, we multiply $p$ by $\textit{nums}[i]$. If $p$ is greater than or equal to $s$, the product will only keep growing and no balanced index can be found afterwards, so we can terminate the enumeration early. Java, C++, and Go store this product in a 64-bit signed integer. If the multiplication would overflow, the true product is already greater than the remaining left sum, so the scan stops as well.

If no balanced index is found after the enumeration, we return -1.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums"]) --> A["求全部元素总和 s，初始化右侧乘积 p = 1"]
    A --> B["从右向左枚举下标 i: 先更新左侧和 s -= nums[i]"]
    B --> C{"s 等于 p?"}
    C -->|"是"| D(["返回当前唯一平衡下标 i"])
    C -->|"否"| E["更新 p *= nums[i]"]
    E --> F{"p ≥ s?"}
    F -->|"是"| Z(["提前结束，返回 -1"])
    F -->|"否"| B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3862 Find the Smallest Balanced Index.js](./3862%20Find%20the%20Smallest%20Balanced%20Index.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-smallest-balanced-index/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function smallestBalancedIndex(nums) {
    let s = 0;
    for (const x of nums){
        s += x;
    }
    for(let i = nums.length - 1, p = 1; i >= 0; --i){
        s -= nums[i];
        if (s === p) {
            return i;
        }
        p *= nums[i];
        if (p >= s) {
            break;
        }
    }
    return -1;
}
```

### Go

> 源码：[3862 Find the Smallest Balanced Index.go](./3862%20Find%20the%20Smallest%20Balanced%20Index.go)

```go
// @desc see:https://leetcode.com/problems/find-the-smallest-balanced-index/description/

func smallestBalancedIndex(nums []int) int {
	s, p := 0, 1
	for _, x := range nums {
		s += x
	}
	for i := len(nums) - 1; i >= 0; i-- {
		s -= nums[i]
		if s == p {
			return i
		}
		if p > math.MaxInt64/nums[i] {
			break
		}
		p *= nums[i]
		if p >= s {
			break
		}
	}
	return -1
}
```

### Rust

> 源码：[3862 Find the Smallest Balanced Index.rs](./3862%20Find%20the%20Smallest%20Balanced%20Index.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-smallest-balanced-index/description/

impl Solution {
    pub fn smallest_balanced_index(nums: Vec<i32>) -> i32 {
        let mut s: i64 = nums.iter().map(|&x| x as i64).sum();
        let mut p: i64 = 1;
        for (i, &x) in nums.iter().enumerate().rev() {
            let x = x as i64;
            s -= x;
            if s == p {
                return i as i32;
            }
            match p.checked_mul(x) {
                Some(np) => {
                    p = np;
                    if p >= s {
                        break;
                    }
                }
                None => break,
            }
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3862](https://leetcode.cn/problems/find-the-smallest-balanced-index/description/) · [LeetCode #3862](https://leetcode.com/problems/find-the-smallest-balanced-index/description/)。
