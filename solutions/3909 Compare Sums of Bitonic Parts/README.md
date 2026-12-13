# [3909. 比较双调部分的和 (Compare Sums of Bitonic Parts)](https://leetcode.cn/problems/compare-sums-of-bitonic-parts/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/compare-sums-of-bitonic-parts/description/) · [LeetCode 英文题面](https://leetcode.com/problems/compare-sums-of-bitonic-parts/description/) | 源码：[JavaScript](./3909%20Compare%20Sums%20of%20Bitonic%20Parts.js) · [Go](./3909%20Compare%20Sums%20of%20Bitonic%20Parts.go) · [Rust](./3909%20Compare%20Sums%20of%20Bitonic%20Parts.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的 <strong>双调</strong> 数组 <code>nums</code>。</p>

<p>将数组分为 <strong>两</strong> 部分：</p>

<ul>
	<li><strong>递增部分</strong>：从下标 0 到峰值元素（包含）。</li>
	<li><strong>递减部分</strong>：从峰值元素到下标 <code>n - 1</code>（包含）。</li>
</ul>

<p>峰值元素同时属于这两部分。</p>

<p>返回：</p>

<ul>
	<li>如果 <strong>递增</strong> 部分的和更大，返回 0。</li>
	<li>如果 <strong>递减</strong> 部分的和更大，返回 1。</li>
	<li>如果两部分的和 <strong>相等</strong>，返回 -1。</li>
</ul>

<p><strong>注意</strong>：</p>

<ul>
	<li><strong>双调</strong> 数组是指在达到 <strong>单个峰值</strong> 元素之前 <strong>严格递增</strong>，然后 <strong>严格递减</strong> 的数组。</li>
	<li>如果一个数组的每个元素都 <strong>严格大于</strong> 它的 <strong>前一个</strong> 元素（如果存在），则称该数组是 <strong>严格递增</strong> 的。</li>
	<li>如果一个数组的每个元素都 <strong>严格小于</strong> 它的 <strong>前一个</strong> 元素（如果存在），则称该数组是 <strong>严格递减</strong> 的。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,3,2,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>峰值元素是 <code>nums[1] = 3</code></li>
	<li>递增部分 = <code>[1, 3]</code>，和为 <code>1 + 3 = 4</code></li>
	<li>递减部分 = <code>[3, 2, 1]</code>，和为 <code>3 + 2 + 1 = 6</code></li>
	<li>因为递减部分的和更大，返回 1。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,4,5,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>峰值元素是 <code>nums[2] = 5</code></li>
	<li>递增部分 = <code>[2, 4, 5]</code>，和为 <code>2 + 4 + 5 = 11</code></li>
	<li>递减部分 = <code>[5, 2]</code>，和为 <code>5 + 2 = 7</code></li>
	<li>因为递增部分的和更大，返回 0。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,4,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>峰值元素是 <code>nums[2] = 4</code></li>
	<li>递增部分 = <code>[1, 2, 4]</code>，和为 <code>1 + 2 + 4 = 7</code></li>
	<li>递减部分 = <code>[4, 3]</code>，和为 <code>4 + 3 = 7</code></li>
	<li>因为两部分的和相等，返回 -1。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>nums</code> 是一个双调数组。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 数组已保证为双调，峰值唯一，不必再验证升降形态。若先找峰再分别求和，需要两次扫描；一次扫描即可同时切开左右两段。
>
> 令 $l$ 为递增段之和、 $r$ 初值为全数组之和。沿相邻对向右走，只要仍在上升，就把新元素并入 $l$、把旧元素从 $r$ 中去掉（峰值留在右侧）。遇到下降即停。
>
> 最后比较 $l$ 与 $r$ 即可判定哪一侧更大。

我们用两个变量 $l$ 和 $r$ 分别记录递增部分和递减部分的和。初始时， $l$ 等于数组的第一个元素， $r$ 等于数组所有元素的和。

我们从数组的第二个元素开始遍历，直到找到峰值元素为止。在遍历过程中，我们将当前元素加入 $l$ 中，并将前一个元素从 $r$ 中减去。

最后，我们比较 $l$ 和 $r$ 的大小关系，并返回相应的结果。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The array is already bitonic, so the peak is unique and we need not re-check the rise/fall shape. Finding the peak and summing both sides separately takes two scans; one scan can split the sums at the same time.
>
> Let $l$ be the rising-part sum and $r$ start as the total sum. While adjacent pairs still increase, fold the new value into $l$ and drop the previous value from $r$ (the peak stays on the right). Stop at the first descent.
>
> Comparing $l$ and $r$ then tells which side is larger.

We use two variables, $l$ and $r$, to record the sums of the ascending and descending parts, respectively. Initially, $l$ is set to the first element of the array, and $r$ is set to the sum of all elements in the array.

We iterate from the second element of the array until we find the peak element. During the iteration, we add the current element to $l$ and subtract the previous element from $r$.

Finally, we compare the values of $l$ and $r$ and return the corresponding result.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入双调数组 nums"]) --> A["初始化左侧和 l = nums[0]，右侧和 r = 数组总和"]
    A --> B["从下标 i = 1 向右扫描相邻元素"]
    B --> C{"nums[i - 1] 大于 nums[i] (开始下降)?"}
    C -->|"是"| D["停止移动，峰值保留在右侧"]
    C -->|"否"| E["将 nums[i] 并入 l，并从 r 中减去 nums[i - 1]"]
    E --> B
    D --> Z(["比较 l 与 r: 相等返 -1，l 大返 0，否则返 1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3909 Compare Sums of Bitonic Parts.js](./3909%20Compare%20Sums%20of%20Bitonic%20Parts.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/compare-sums-of-bitonic-parts/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function compareBitonicSums(nums) {
    let l = nums[0];
    let r = nums.reduce((acc, curr)=>acc + curr, 0);
    for(let i = 1; i < nums.length; i++){
        if (nums[i - 1] > nums[i]) {
            break;
        }
        l += nums[i];
        r -= nums[i - 1];
    }
    if (l === r) {
        return -1;
    }
    return l > r ? 0 : 1;
}
```

### Go

> 源码：[3909 Compare Sums of Bitonic Parts.go](./3909%20Compare%20Sums%20of%20Bitonic%20Parts.go)

```go
// @desc see:https://leetcode.com/problems/compare-sums-of-bitonic-parts/description/

func compareBitonicSums(nums []int) int {
	var l, r int64
	l = int64(nums[0])
	r = 0
	for _, x := range nums {
		r += int64(x)
	}
	for i := 1; i < len(nums); i++ {
		if nums[i-1] > nums[i] {
			break
		}
		l += int64(nums[i])
		r -= int64(nums[i-1])
	}
	if l == r {
		return -1
	}
	if l > r {
		return 0
	}
	return 1
}
```

### Rust

> 源码：[3909 Compare Sums of Bitonic Parts.rs](./3909%20Compare%20Sums%20of%20Bitonic%20Parts.rs)

```rust
// @desc see:https://leetcode.com/problems/compare-sums-of-bitonic-parts/description/

impl Solution {
    pub fn compare_bitonic_sums(nums: Vec<i32>) -> i32 {
        let mut l = nums[0] as i64;
        let mut r: i64 = nums.iter().map(|&x| x as i64).sum();
        for i in 1..nums.len() {
            if nums[i - 1] > nums[i] {
                break;
            }
            l += nums[i] as i64;
            r -= nums[i - 1] as i64;
        }
        if l == r {
            -1
        } else if l > r {
            0
        } else {
            1
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3909](https://leetcode.cn/problems/compare-sums-of-bitonic-parts/description/) · [LeetCode #3909](https://leetcode.com/problems/compare-sums-of-bitonic-parts/description/)。
