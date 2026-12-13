# [2936. 包含相等值数字块的数量 (Number of Equal Numbers Blocks) 🔒](https://leetcode.cn/problems/number-of-equal-numbers-blocks/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`交互`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-equal-numbers-blocks/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-equal-numbers-blocks/description/) | 源码：[JavaScript](./2936%20Number%20of%20Equal%20Numbers%20Blocks.js) · [Go](./2936%20Number%20of%20Equal%20Numbers%20Blocks.go) · [Rust](./2936%20Number%20of%20Equal%20Numbers%20Blocks.rs)

## 题目描述

<p>给定一个整数数组 <code>nums</code>，其&nbsp;<strong>下标从 0 开始</strong>。对于 <code>nums</code>，有以下性质：</p>

<ul>
	<li>所有相同值的元素都是相邻的。换句话说，如果存在两个下标 <code>i &lt; j</code>，使得 <code>nums[i] == nums[j]</code>，那么对于所有下标 <code>k</code>，满足 <code>i &lt; k &lt; j</code>，都有 <code>nums[k] == nums[i]</code>。</li>
</ul>

<p>由于 <code>nums</code> 是一个非常大的数组，这里提供了一个 <code>BigArray</code> 类的实例，该实例具有以下函数：</p>

<ul>
	<li><code>int at(long long index)</code>: 返回 <code>nums[i]</code> 的值。</li>
	<li><code>long long size()</code>: 返回 <code>nums.length</code>。</li>
</ul>

<p>让我们把数组分成 <strong>最大</strong>&nbsp;的块，使得每个块包含 <strong>相等的值</strong>。返回这些块的数量。</p>

<p><strong>请注意</strong>，如果要使用自定义测试测试解决方案，对于 <code>nums.length &gt; 10</code> 的测试行为是未定义的。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [3,3,3,3,3]
<b>输出：</b>1
<b>解释：</b>这里只有一个块，也就是整个数组（因为所有数字都相等），即：[3,3,3,3,3]。因此答案是 1。 
</pre>

<p><b>示例 2：</b></p>

<pre>
<b>输入：</b>nums = [1,1,1,3,9,9,9,2,10,10]
<b>输出：</b>5
<b>解释：</b>这里有 5 个块：
块号 1: [<u>1,1,1</u>,3,9,9,9,2,10,10]
块号 2: [1,1,1,<u>3</u>,9,9,9,2,10,10]
块号 3: [1,1,1,3,<u>9,9,9</u>,2,10,10]
块号 4: [1,1,1,3,9,9,9,<u>2</u>,10,10]
块号 5: [1,1,1,3,9,9,9,2,<u>10,10</u>]
因此答案是 5。</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,3,4,5,6,7]
<b>输出：</b>7
<b>解释：</b>由于所有数字都是不同的，这里有 7 个块，每个元素代表一个块。因此答案是 7。 
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>15</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li>在生成的输入中所有相同值的元素是相邻的。</li>
	<li><code>nums</code> 的所有元素之和最多为<meta charset="UTF-8" />&nbsp;<code>10<sup>15</sup></code>。</li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 数组以接口提供，长度可达 $10^{15}$，不能逐格扫描。相同值已经连成一段，故每一段只需定位右端。在 $[i,n)$ 上二分「第一个不等于 $\textit{nums}.at(i)$ 的下标」，段数即二分次数。
>
> 相邻两格已不同时可直接右移一格，减少一次二分。总访问次数与段数的对数有关，受元素和上界约束。

我们可以使用二分查找来找到每个块的右边界。具体地，我们从左到右遍历数组，对于每个下标 $i$，我们使用二分查找找到最小的下标 $j$，使得 $[i,j)$ 之间的所有元素都等于 $\textit{nums}[i]$。然后我们将 $i$ 更新为 $j$，并继续遍历数组，直到 $i$ 大于等于数组的长度。

时间复杂度 $O(m \log n)$，空间复杂度 $O(1)$。其中 $m$ 是数组 $\textit{num}$ 中不同元素的个数，而 $n$ 是数组 $\textit{num}$ 的长度。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> The array is an interface of length up to $10^{15}$, so a linear scan is impossible. Equal values already form blocks, and each block only needs its right end. Binary search on $[i,n)$ finds the first index whose value differs from $\textit{nums}.at(i)$.
>
> If two adjacent cells already differ, step by one and skip a search. The number of probes follows the number of blocks times a logarithm.

We can use binary search to find the right boundary of each block. Specifically, we traverse the array from left to right. For each index $i$, we use binary search to find the smallest index $j$ such that all elements between $[i,j)$ are equal to $\textit{nums}[i]$. Then we update $i$ to $j$ and continue to traverse the array until $i$ is greater than or equal to the length of the array.

The time complexity is $O(m \log n)$, and the space complexity is $O(1)$, where $m$ is the number of different elements in the array $\textit{num}$, and $n$ is the length of the array $\textit{num}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入交互数组接口 nums"]) --> A["初始化块计数 ans=0 与起点 i=0"]
    A --> B{"i 小于 nums.size()?"}
    B -->|"否"| Z(["返回相等数字块总数 ans"])
    B -->|"是"| C["读取当前块值 x = nums.at(i)"]
    C --> D["在 [i, n) 上二分查找首个 ≠ x 的位置 j"]
    D --> E["更新 i = j 且块计数 ans 加 1"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2936 Number of Equal Numbers Blocks.js](./2936%20Number%20of%20Equal%20Numbers%20Blocks.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-equal-numbers-blocks/description/
 */

function countBlocks(nums) {
    const n = nums.size();
    const search = (l)=>{
        let r = n;
        const x = nums.at(l);
        while(l < r){
            const mid = l + Math.floor((r - l) / 2);
            if (nums.at(mid) !== x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    };
    let ans = 0;
    for(let i = 0; i < n; ++ans){
        i = search(i);
    }
    return ans;
}
```

### Go

> 源码：[2936 Number of Equal Numbers Blocks.go](./2936%20Number%20of%20Equal%20Numbers%20Blocks.go)

```go
// @desc see:https://leetcode.com/problems/number-of-equal-numbers-blocks/description/

/**
 * Definition for BigArray.
 * type BigArray interface {
 *     At(index int64) int
 *     Size() int64
 * }
 */

func countBlocks(nums BigArray) int {
	n := nums.Size()
	search := func(l int64) int64 {
		r := n
		x := nums.At(l)
		for l < r {
			mid := l + (r-l)/2
			if nums.At(mid) != x {
				r = mid
			} else {
				l = mid + 1
			}
		}
		return l
	}

	ans := 0
	for i := int64(0); i < n; ans++ {
		i = search(i)
	}
	return ans
}
```

### Rust

> 源码：[2936 Number of Equal Numbers Blocks.rs](./2936%20Number%20of%20Equal%20Numbers%20Blocks.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-equal-numbers-blocks/description/

pub struct BigArray;

impl BigArray {
    pub fn at(&self, _index: i64) -> i32 {
        0
    }
    pub fn size(&self) -> i64 {
        0
    }
}

impl Solution {
    pub fn count_blocks(nums: &BigArray) -> i32 {
        let n = nums.size();
        let mut ans = 0;
        let mut i = 0i64;
        while i < n {
            let x = nums.at(i);
            let mut l = i;
            let mut r = n;
            while l < r {
                let mid = l + (r - l) / 2;
                if nums.at(mid) != x {
                    r = mid;
                } else {
                    l = mid + 1;
                }
            }
            i = l;
            ans += 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2936](https://leetcode.cn/problems/number-of-equal-numbers-blocks/description/) · [LeetCode #2936](https://leetcode.com/problems/number-of-equal-numbers-blocks/description/)。
