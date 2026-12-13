# [3551. 数位和排序需要的最小交换次数 (Minimum Swaps to Sort by Digit Sum)](https://leetcode.cn/problems/minimum-swaps-to-sort-by-digit-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-swaps-to-sort-by-digit-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-swaps-to-sort-by-digit-sum/description/) | 源码：[JavaScript](./3551%20Minimum%20Swaps%20to%20Sort%20by%20Digit%20Sum.js) · [Go](./3551%20Minimum%20Swaps%20to%20Sort%20by%20Digit%20Sum.go) · [Rust](./3551%20Minimum%20Swaps%20to%20Sort%20by%20Digit%20Sum.rs)

## 题目描述

<p>给你一个由 <strong>互不相同</strong>&nbsp;的正整数组成的数组 <code>nums</code>，需要根据每个数字的数位和（即每一位数字相加求和）按&nbsp;<strong>升序&nbsp;</strong>对数组进行排序。如果两个数字的数位和相等，则较小的数字排在前面。</p>

<p>返回将 <code>nums</code> 排列为上述排序顺序所需的&nbsp;<strong>最小&nbsp;</strong>交换次数。</p>

<p>一次&nbsp;<strong>交换&nbsp;</strong>定义为交换数组中两个不同位置的值。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [37,100]</span></p>

<p><strong>输出:</strong> <span class="example-io">1</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>计算每个整数的数位和：<code>[3 + 7 = 10, 1 + 0 + 0 = 1] → [10, 1]</code></li>
	<li>根据数位和排序：<code>[100, 37]</code>。将 <code>37</code> 与 <code>100</code> 交换，得到排序后的数组。</li>
	<li>因此，将 <code>nums</code> 排列为排序顺序所需的最小交换次数为 1。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [22,14,33,7]</span></p>

<p><strong>输出:</strong> <span class="example-io">0</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>计算每个整数的数位和：<code>[2 + 2 = 4, 1 + 4 = 5, 3 + 3 = 6, 7 = 7] → [4, 5, 6, 7]</code></li>
	<li>根据数位和排序：<code>[22, 14, 33, 7]</code>。数组已经是排序好的。</li>
	<li>因此，将 <code>nums</code> 排列为排序顺序所需的最小交换次数为 0。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [18,43,34,16]</span></p>

<p><strong>输出:</strong> <span class="example-io">2</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>计算每个整数的数位和：<code>[1 + 8 = 9, 4 + 3 = 7, 3 + 4 = 7, 1 + 6 = 7] → [9, 7, 7, 7]</code></li>
	<li>根据数位和排序：<code>[16, 34, 43, 18]</code>。将 <code>18</code> 与 <code>16</code> 交换，再将 <code>43</code> 与 <code>34</code> 交换，得到排序后的数组。</li>
	<li>因此，将 <code>nums</code> 排列为排序顺序所需的最小交换次数为 2。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>nums</code> 由 <strong>互不相同</strong> 的正整数组成。</li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 置换环

> **思考**
>
> 任意两个位置都可以交换。先求出目标序列，再逐个把错位元素换到目标位置，在样例上能够得到正确答案，但 $n$ 达到 $10^5$ 时，每一步重新扫描剩余元素会退化成平方时间。任意交换下，最少次数由当前排列到目标排列的循环分解决定：长度为 $\ell$ 的循环只需 $\ell-1$ 次即可归位，总数等于 $n$ 减去循环个数。目标序由 $(\textit{digitSum}(x), x)$ 唯一确定，因此先排序建立每个值到目标下标的映射，再沿这条映射逐环访问；哈希表与遍历顺序都来自该置换本身。

我们先计算每个元素的数位和，把元素与数位和组成二元组，并按数位和升序排序；数位和相同时，数值较小的排在前面。排序后的顺序就是目标序列。

记数组长度为 $n$。把原数组看作一个置换：下标 $i$ 上的数值应当放到它在目标序列中的下标。若该置换含有 $c$ 个循环，则最少交换次数为 $n - c$。实现时用哈希表记下每个数值的目标下标，从每个尚未访问的位置出发，不断跳到当前数值应去的下标，直到进入已访问位置，这样就找出一个循环。答案初始化为 $n$，每发现一个循环就减一。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Permutation Cycles

> **Thinking**
>
> Any two positions may be swapped. Computing the target order and then moving each misplaced value into place is correct on the samples, but $n$ reaches $10^5$ and a fresh scan at every step is quadratic. Under arbitrary swaps, the minimum count is given by the cycle decomposition of the permutation from the current array to the target order: a cycle of length $\ell$ needs $\ell-1$ swaps, so the total is $n$ minus the number of cycles. The target order is fixed by $(\textit{digitSum}(x), x)$, so we sort to build a map from each value to its destination index and walk that map cycle by cycle; both the hash table and the traversal order come from the permutation itself.

We first compute the digit sum of each element, pair it with the element, and sort these pairs in ascending order of digit sum. When two digit sums are equal, the smaller value comes first. The sorted order is the target sequence.

Let $n$ be the length of the array. Treat the original array as a permutation: the value at index $i$ should move to its index in the target sequence. If this permutation contains $c$ cycles, the minimum number of swaps is $n - c$. We store each value's target index in a hash table. Starting from every unvisited index, we repeatedly jump to the index where the current value belongs, until we reach a visited index and thus close one cycle. The answer starts at $n$ and decreases by one for each cycle.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入互异整数数组 nums"]) --> A["计算各数数位和并按 (数位和, 原值) 排序"]
    A --> B["建立原下标到目标下标的置换映射"]
    B --> C["遍历未访问位置沿置换环追踪并标记"]
    C --> D["统计独立置换环总数 cycles"]
    D --> Z(["返回最少交换次数 n - cycles"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3551 Minimum Swaps to Sort by Digit Sum.js](./3551%20Minimum%20Swaps%20to%20Sort%20by%20Digit%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-swaps-to-sort-by-digit-sum/description/
 */

function f(x) {
    let s = 0;
    while (x !== 0) {
        s += x % 10;
        x = Math.floor(x / 10);
    }
    return s;
}

/**
 * @param {number[]} nums
 * @return {number}
 */
var minSwaps = function (nums) {
    const n = nums.length;
    const arr = new Array(n);
    for (let i = 0; i < n; i++) {
        arr[i] = [f(nums[i]), nums[i]];
    }
    arr.sort((a, b) => (a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]));
    const d = new Map();
    for (let i = 0; i < n; i++) {
        d.set(arr[i][1], i);
    }
    const vis = new Array(n).fill(false);
    let ans = n;
    for (let i = 0; i < n; i++) {
        if (!vis[i]) {
            ans--;
            let j = i;
            while (!vis[j]) {
                vis[j] = true;
                j = d.get(nums[j]);
            }
        }
    }
    return ans;
};
```

### Go

> 源码：[3551 Minimum Swaps to Sort by Digit Sum.go](./3551%20Minimum%20Swaps%20to%20Sort%20by%20Digit%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/minimum-swaps-to-sort-by-digit-sum/description/

func minSwaps(nums []int) int {
	n := len(nums)
	arr := make([][2]int, n)
	for i := 0; i < n; i++ {
		arr[i][0] = f(nums[i])
		arr[i][1] = nums[i]
	}
	sort.Slice(arr, func(i, j int) bool {
		if arr[i][0] != arr[j][0] {
			return arr[i][0] < arr[j][0]
		}
		return arr[i][1] < arr[j][1]
	})
	d := make(map[int]int, n)
	for i := 0; i < n; i++ {
		d[arr[i][1]] = i
	}
	vis := make([]bool, n)
	ans := n
	for i := 0; i < n; i++ {
		if !vis[i] {
			ans--
			j := i
			for !vis[j] {
				vis[j] = true
				j = d[nums[j]]
			}
		}
	}
	return ans
}

func f(x int) int {
	s := 0
	for x != 0 {
		s += x % 10
		x /= 10
	}
	return s
}
```

### Rust

> 源码：[3551 Minimum Swaps to Sort by Digit Sum.rs](./3551%20Minimum%20Swaps%20to%20Sort%20by%20Digit%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-swaps-to-sort-by-digit-sum/description/

use std::collections::HashMap;

impl Solution {
    pub fn min_swaps(nums: Vec<i32>) -> i32 {
        fn digit_sum(mut x: i32) -> i32 {
            let mut s = 0;
            while x != 0 {
                s += x % 10;
                x /= 10;
            }
            s
        }

        let n = nums.len();
        let mut arr: Vec<(i32, i32)> = nums.iter().map(|&x| (digit_sum(x), x)).collect();
        arr.sort();
        let mut d = HashMap::new();
        for (i, &(_, x)) in arr.iter().enumerate() {
            d.insert(x, i);
        }
        let mut vis = vec![false; n];
        let mut ans = n as i32;
        for i in 0..n {
            if !vis[i] {
                ans -= 1;
                let mut j = i;
                while !vis[j] {
                    vis[j] = true;
                    j = d[&nums[j]];
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3551](https://leetcode.cn/problems/minimum-swaps-to-sort-by-digit-sum/description/) · [LeetCode #3551](https://leetcode.com/problems/minimum-swaps-to-sort-by-digit-sum/description/)。
