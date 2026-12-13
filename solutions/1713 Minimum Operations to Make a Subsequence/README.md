# [1713. 得到子序列的最少操作次数 (Minimum Operations to Make a Subsequence)](https://leetcode.cn/problems/minimum-operations-to-make-a-subsequence/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`二分查找`、`最长上升子序列`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-a-subsequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-a-subsequence/description/) | 源码：[JavaScript](./1713%20Minimum%20Operations%20to%20Make%20a%20Subsequence.js) · [Go](./1713%20Minimum%20Operations%20to%20Make%20a%20Subsequence.go) · [Rust](./1713%20Minimum%20Operations%20to%20Make%20a%20Subsequence.rs)

## 题目描述

<p>给你一个数组 <code>target</code> ，包含若干 <strong>互不相同</strong> 的整数，以及另一个整数数组 <code>arr</code> ，<code>arr</code> <strong>可能</strong> 包含重复元素。</p>

<p>每一次操作中，你可以在 <code>arr</code> 的任意位置插入任一整数。比方说，如果 <code>arr = [1,4,1,2]</code> ，那么你可以在中间添加 <code>3</code> 得到 <code>[1,4,<strong>3</strong>,1,2]</code> 。你可以在数组最开始或最后面添加整数。</p>

<p>请你返回 <strong>最少</strong> 操作次数，使得<em> </em><code>target</code><em> </em>成为 <code>arr</code> 的一个子序列。</p>

<p>一个数组的 <strong>子序列</strong> 指的是删除原数组的某些元素（可能一个元素都不删除），同时不改变其余元素的相对顺序得到的数组。比方说，<code>[2,7,4]</code> 是 <code>[4,<strong>2</strong>,3,<strong>7</strong>,2,1,<strong>4</strong>]</code> 的子序列（加粗元素），但 <code>[2,4,2]</code> 不是子序列。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>target = [5,1,3], <code>arr</code> = [9,4,2,3,4]
<b>输出：</b>2
<b>解释：</b>你可以添加 5 和 1 ，使得 arr 变为 [<strong>5</strong>,9,4,<strong>1</strong>,2,3,4] ，target 为 arr 的子序列。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>target = [6,4,8,1,3,2], <code>arr</code> = [4,7,6,2,3,8,6,1]
<b>输出：</b>3
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= target.length, arr.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= target[i], arr[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>target</code> 不包含任何重复元素。</li>
</ul>

## 解题思路（中文）

### 方法一：最长递增子序列 + 树状数组

> **思考**
>
> 最少插入次数等于 $|\textit{target}|$ 减去最长公共子序列长度。标准 LCS 为 $O(mn)$，两边长度均达 $10^5$，不可行。
>
> $\textit{target}$ 元素互异，因此 $\textit{arr}$ 中出现在 $\textit{target}$ 里的值可映射为 $\textit{target}$ 下标。LCS 退化为该下标序列的最长递增子序列。
>
> 用树状数组维护「小于当前下标的最大 LIS」，每次查询 $x-1$ 再更新 $x$。答案为 $m$ 减去 LIS 长度。

根据题意， $\textit{target}$ 和 $\textit{arr}$ 这两个数组的公共子序列越长，需要添加的元素就越少。因此，最少添加的元素个数等于 $\textit{target}$ 的长度减去 $\textit{target}$ 和 $\textit{arr}$ 的最长公共子序列的长度。

但是，[求最长公共子序列](https://github.com/doocs/leetcode/blob/main/solution/1100-1199/1143.Longest%20Common%20Subsequence/README.md)的时间复杂度为 $O(mn)$，无法通过本题，需要转变思路。

我们可以用一个哈希表记录 $\textit{target}$ 数组中每个元素的下标，然后遍历 $\textit{arr}$ 数组，对于 $\textit{arr}$ 数组中的每个元素，如果哈希表中存在该元素，则将该元素的下标加入到一个数组中，这样就得到了一个新的数组 `nums`，该数组是 $\textit{arr}$ 中的元素在 $\textit{target}$ 数组中的下标（去掉了不在 $\textit{target}$ 中的元素），该数组的最长递增子序列的长度就是 $\textit{target}$ 和 $\textit{arr}$ 的最长公共子序列的长度。

因此，问题转化为求 `nums` 数组的最长递增子序列的长度。参考 [300. 最长递增子序列](https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0300.Longest%20Increasing%20Subsequence/README.md)。

时间复杂度 $O(n \log m)$，空间复杂度 $O(m)$。其中 $m$ 和 $n$ 分别为 $\textit{target}$ 和 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Longest Increasing Subsequence + Binary Indexed Tree

> **Thinking**
>
> The fewest insertions equal $|\textit{target}|$ minus the LCS length. Classic LCS is $O(mn)$ and both arrays can have length $10^5$.
>
> $\textit{target}$ has distinct values, so tokens of $\textit{arr}$ that occur in $\textit{target}$ map to indices. The LCS becomes the LIS of that index sequence.
>
> A Fenwick tree stores the best LIS ending below the current index: query $x-1$, then update $x$. The answer is $m$ minus that LIS length.

According to the problem statement, the longer the common subsequence between $\textit{target}$ and $\textit{arr}$, the fewer elements need to be added. Therefore, the minimum number of elements to be added equals the length of $\textit{target}$ minus the length of the longest common subsequence between $\textit{target}$ and $\textit{arr}$.

However, the time complexity of [finding the longest common subsequence](https://github.com/doocs/leetcode/blob/main/solution/1100-1199/1143.Longest%20Common%20Subsequence/README.md) is $O(mn)$, which cannot pass this problem. We need to change our approach.

We can use a hash table to record the index of each element in the $\textit{target}$ array, then iterate through the $\textit{arr}$ array. For each element in the $\textit{arr}$ array, if the hash table contains that element, we add the index of that element to an array. This gives us a new array `nums`, which represents the indices in the $\textit{target}$ array of elements from $\textit{arr}$ (excluding elements not in $\textit{target}$). The length of the longest increasing subsequence of this array `nums` is the length of the longest common subsequence between $\textit{target}$ and $\textit{arr}$.

Therefore, the problem is transformed into finding the length of the longest increasing subsequence of the `nums` array. Refer to [300. Longest Increasing Subsequence](https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0300.Longest%20Increasing%20Subsequence/README.md).

The time complexity is $O(n \log m)$, and the space complexity is $O(m)$, where $m$ and $n$ are the lengths of $\textit{target}$ and $\textit{arr}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入互异目标 target 与数组 arr"]) --> A["哈希表记录 target 各元素对应的 1-based 下标"]
    A --> B["将 arr 中存在于 target 的元素转为下标序列"]
    B --> C["初始化树状数组 BIT 维护前缀最大 LIS 长度"]
    C --> D["遍历下标 x：查询 query(x - 1) + 1 并 update(x)"]
    D --> E["记录全局最长递增子序列长度 mx"]
    E --> Z(["返回 target.length - mx"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1713 Minimum Operations to Make a Subsequence.js](./1713%20Minimum%20Operations%20to%20Make%20a%20Subsequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-a-subsequence/description/
 */

class BinaryIndexedTree {
    n;
    c;
    constructor(n){
        this.n = n;
        this.c = Array(n + 1).fill(0);
    }
    update(x, v) {
        for(; x <= this.n; x += x & -x){
            this.c[x] = Math.max(this.c[x], v);
        }
    }
    query(x) {
        let ans = 0;
        for(; x > 0; x -= x & -x){
            ans = Math.max(ans, this.c[x]);
        }
        return ans;
    }
}
/**
 * @param {number[]} target
 * @param {number[]} arr
 * @return {number}
 */
function minOperations(target, arr) {
    const m = target.length;
    const d = new Map();
    target.forEach((x, i)=>d.set(x, i + 1));
    const nums = [];
    arr.forEach((x)=>{
        if (d.has(x)) {
            nums.push(d.get(x));
        }
    });
    const tree = new BinaryIndexedTree(m);
    let ans = 0;
    nums.forEach((x)=>{
        const v = tree.query(x - 1) + 1;
        ans = Math.max(ans, v);
        tree.update(x, v);
    });
    return m - ans;
}
```

### Go

> 源码：[1713 Minimum Operations to Make a Subsequence.go](./1713%20Minimum%20Operations%20to%20Make%20a%20Subsequence.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-a-subsequence/description/

type BinaryIndexedTree struct {
	n int
	c []int
}

func NewBinaryIndexedTree(n int) BinaryIndexedTree {
	return BinaryIndexedTree{n: n, c: make([]int, n+1)}
}

func (bit *BinaryIndexedTree) Update(x, v int) {
	for ; x <= bit.n; x += x & -x {
		if v > bit.c[x] {
			bit.c[x] = v
		}
	}
}

func (bit *BinaryIndexedTree) Query(x int) int {
	ans := 0
	for ; x > 0; x -= x & -x {
		if bit.c[x] > ans {
			ans = bit.c[x]
		}
	}
	return ans
}

func minOperations(target []int, arr []int) int {
	m := len(target)
	d := make(map[int]int)
	for i, x := range target {
		d[x] = i + 1
	}
	var nums []int
	for _, x := range arr {
		if pos, exists := d[x]; exists {
			nums = append(nums, pos)
		}
	}
	tree := NewBinaryIndexedTree(m)
	ans := 0
	for _, x := range nums {
		v := tree.Query(x-1) + 1
		if v > ans {
			ans = v
		}
		tree.Update(x, v)
	}
	return m - ans
}
```

### Rust

> 源码：[1713 Minimum Operations to Make a Subsequence.rs](./1713%20Minimum%20Operations%20to%20Make%20a%20Subsequence.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-a-subsequence/description/

use std::collections::HashMap;

impl Solution {
    pub fn min_operations(target: Vec<i32>, arr: Vec<i32>) -> i32 {
        let ranks = (0_u32..)
            .zip(target)
            .map(|(i, num)| (num, i))
            .collect::<HashMap<_, _>>();

        let mut length_to_min_rank = Vec::with_capacity(ranks.len());

        for target in arr {
            if let Some(&rank) = ranks.get(&target) {
                let length = length_to_min_rank.partition_point(|&left_index| left_index < rank);

                if let Some(min_rank) = length_to_min_rank.get_mut(length) {
                    *min_rank = rank;
                } else {
                    length_to_min_rank.push(rank);
                }
            }
        }

        (ranks.len() - length_to_min_rank.len()) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1713](https://leetcode.cn/problems/minimum-operations-to-make-a-subsequence/description/) · [LeetCode #1713](https://leetcode.com/problems/minimum-operations-to-make-a-subsequence/description/)。
