# [2966. 划分数组并满足最大差限制 (Divide Array Into Arrays With Max Difference)](https://leetcode.cn/problems/divide-array-into-arrays-with-max-difference/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/divide-array-into-arrays-with-max-difference/description/) · [LeetCode 英文题面](https://leetcode.com/problems/divide-array-into-arrays-with-max-difference/description/) | 源码：[JavaScript](./2966%20Divide%20Array%20Into%20Arrays%20With%20Max%20Difference.js) · [Go](./2966%20Divide%20Array%20Into%20Arrays%20With%20Max%20Difference.go) · [Rust](./2966%20Divide%20Array%20Into%20Arrays%20With%20Max%20Difference.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>，以及一个正整数 <code>k</code> 。</p>

<p>将这个数组划分为&nbsp;<code>n / 3</code>&nbsp;个长度为 <code>3</code> 的子数组，并满足以下条件：</p>

<ul>
	<li>子数组中<strong> 任意 </strong>两个元素的差必须 <strong>小于或等于</strong> <code>k</code> 。</li>
</ul>

<p>返回一个<em> </em><strong>二维数组 </strong>，包含所有的子数组。如果不可能满足条件，就返回一个空数组。如果有多个答案，返回 <strong>任意一个</strong> 即可。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,3,4,8,7,9,3,5,1], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>[[1,1,3],[3,4,5],[7,8,9]]</span></p>

<p><strong>解释：</strong></p>

<p>每个数组中任何两个元素之间的差小于或等于 2。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b></span><span class="example-io">nums = [2,4,2,2,5,2], k = 2</span></p>

<p><span class="example-io"><b>输出：</b></span><span class="example-io">[]</span></p>

<p><strong>解释：</strong></p>

<p>将&nbsp;<code>nums</code>&nbsp;划分为 2 个长度为 3 的数组的不同方式有：</p>

<ul>
	<li>[[2,2,2],[2,4,5]] （及其排列）</li>
	<li>[[2,2,4],[2,2,5]] （及其排列）</li>
</ul>

<p>因为有四个 2，所以无论我们如何划分，都会有一个包含元素 2 和 5 的数组。因为&nbsp;<code>5 - 2 = 3 &gt; k</code>，条件无法被满足，所以没有合法的划分。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b></span><span class="example-io">nums = [4,2,9,8,2,12,7,12,10,5,8,5,5,7,9,2,5,11], k = 14</span></p>

<p><span class="example-io"><b>输出：</b></span><span class="example-io">[[2,2,2],[4,5,5],[5,5,7],[7,8,8],[9,9,10],[11,12,12]]</span></p>

<p><strong>解释：</strong></p>

<p>每个数组中任何两个元素之间的差小于或等于 14。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>n</code> 是 <code>3</code> 的倍数</li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 把数组分成若干长为 $3$ 的组，组内最大差 $\le k$，并按任意顺序返回。排序后相邻三元组是差最小的分法：跨更远的元素只会增大极差。
>
> 每三段检查 $t[2]-t[0]$，超限则无解。 $n$ 为 $3$ 的倍数且可达 $10^5$，排序后线性分组。

我们先对数组进行排序，然后每次取出三个元素，如果这三个元素的最大值和最小值的差大于 $k$，则无法满足条件，返回空数组。否则，我们将这三个元素组成的数组加入答案数组中。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> Split into triples whose max-min is at most $k$. After sorting, adjacent triples minimize the range; reaching farther only widens it.
>
> Every three elements, test $t[2]-t[0]$ and fail if it exceeds $k$. $n$ is a multiple of $3$ up to $10^5$, so sort then group linearly.

First, we sort the array. Then, we take out three elements each time. If the difference between the maximum and minimum values of these three elements is greater than $k$, then the condition cannot be satisfied, and we return an empty array. Otherwise, we add the array composed of these three elements to the answer array.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 k"]) --> A["对 nums 升序排序，设步长 i=0、ans=[]"]
    A --> B{"i 小于 nums.length?"}
    B -->|"否"| Z(["返回 ans"])
    B -->|"是"| C["取连续三元组 t = nums[i..i+2]"]
    C --> D{"t[2] - t[0] 大于 k?"}
    D -->|"是"| E(["返回空数组 []"])
    D -->|"否"| F["将 t 推入 ans，i += 3"]
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2966 Divide Array Into Arrays With Max Difference.js](./2966%20Divide%20Array%20Into%20Arrays%20With%20Max%20Difference.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/divide-array-into-arrays-with-max-difference/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[][]}
 */
function divideArray(nums, k) {
    nums.sort((a, b)=>a - b);
    const ans = [];
    for(let i = 0; i < nums.length; i += 3){
        const t = nums.slice(i, i + 3);
        if (t[2] - t[0] > k) {
            return [];
        }
        ans.push(t);
    }
    return ans;
}
```

### Go

> 源码：[2966 Divide Array Into Arrays With Max Difference.go](./2966%20Divide%20Array%20Into%20Arrays%20With%20Max%20Difference.go)

```go
// @desc see:https://leetcode.com/problems/divide-array-into-arrays-with-max-difference/description/

func divideArray(nums []int, k int) [][]int {
	sort.Ints(nums)
	ans := [][]int{}
	for i := 0; i < len(nums); i += 3 {
		t := slices.Clone(nums[i : i+3])
		if t[2]-t[0] > k {
			return [][]int{}
		}
		ans = append(ans, t)
	}
	return ans
}
```

### Rust

> 源码：[2966 Divide Array Into Arrays With Max Difference.rs](./2966%20Divide%20Array%20Into%20Arrays%20With%20Max%20Difference.rs)

```rust
// @desc see:https://leetcode.com/problems/divide-array-into-arrays-with-max-difference/description/

impl Solution {
    pub fn divide_array(mut nums: Vec<i32>, k: i32) -> Vec<Vec<i32>> {
        nums.sort();
        let mut ans = Vec::new();
        let n = nums.len();

        for i in (0..n).step_by(3) {
            if i + 2 >= n {
                return vec![];
            }

            let t = &nums[i..i + 3];
            if t[2] - t[0] > k {
                return vec![];
            }

            ans.push(t.to_vec());
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2966](https://leetcode.cn/problems/divide-array-into-arrays-with-max-difference/description/) · [LeetCode #2966](https://leetcode.com/problems/divide-array-into-arrays-with-max-difference/description/)。
