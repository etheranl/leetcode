# [1403. 非递增顺序的最小子序列 (Minimum Subsequence in Non-Increasing Order)](https://leetcode.cn/problems/minimum-subsequence-in-non-increasing-order/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-subsequence-in-non-increasing-order/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-subsequence-in-non-increasing-order/description/) | 源码：[JavaScript](./1403%20Minimum%20Subsequence%20in%20Non-Increasing%20Order.js) · [Go](./1403%20Minimum%20Subsequence%20in%20Non-Increasing%20Order.go) · [Rust](./1403%20Minimum%20Subsequence%20in%20Non-Increasing%20Order.rs)

## 题目描述

<p>给你一个数组 <code>nums</code>，请你从中抽取一个子序列，满足该子序列的元素之和 <strong>严格</strong> 大于未包含在该子序列中的各元素之和。</p>

<p>如果存在多个解决方案，只需返回 <strong>长度最小</strong> 的子序列。如果仍然有多个解决方案，则返回 <strong>元素之和最大</strong> 的子序列。</p>

<p>与子数组不同的地方在于，「数组的子序列」不强调元素在原数组中的连续性，也就是说，它可以通过从数组中分离一些（也可能不分离）元素得到。</p>

<p><strong>注意</strong>，题目数据保证满足所有约束条件的解决方案是 <strong>唯一</strong> 的。同时，返回的答案应当按 <strong>非递增顺序</strong> 排列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,3,10,9,8]
<strong>输出：</strong>[10,9] 
<strong>解释：</strong>子序列 [10,9] 和 [10,8] 是最小的、满足元素之和大于其他各元素之和的子序列。但是 [10,9] 的元素之和最大。&nbsp;
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,4,7,6,7]
<strong>输出：</strong>[7,7,6] 
<strong>解释：</strong>子序列 [7,7] 的和为 14 ，不严格大于剩下的其他元素之和（14 = 4 + 4 + 6）。因此，[7,6,7] 是满足题意的最小子序列。注意，元素按非递增顺序返回。  
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 500</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> $n\le 500$，枚举全部子序列并比较其和与补集之和是可行的，但需同时满足长度最短、元素之和最大、非递增输出，枚举后还要排序筛选。
>
> 要在和超过其余元素的前提下尽量短，应优先取最大的若干个数。将数组降序扫描，累加和 $t$，一旦 $t>s-t$ 即得到满足条件的最短子序列，且已按非递增排列。

我们可以先对数组 $\textit{nums}$ 按照从大到小的顺序排序，然后依次从大到小加入数组中的元素，每次加入后判断当前元素之和是否大于剩余元素之和，如果大于则返回当前数组。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> $n\le 500$ allows enumerating subsequences, but we also need the shortest one, then the one with the largest sum, written in non-increasing order.
>
> To beat the complement with as few elements as possible, take the largest values first. Scan the array in descending order and stop when the running sum $t$ exceeds $s-t$; the collected prefix is already the required subsequence.

We can first sort the array $\textit{nums}$ in descending order, then add the elements to the array from largest to smallest. After each addition, we check whether the sum of the current elements is greater than the sum of the remaining elements. If it is, we return the current array.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["降序排序 nums 并计算总和 s"]
    A --> B["初始化当前和 t = 0，下标 i = 0"]
    B --> C["累加 t = t + nums[i]"]
    C --> D{"t 大于 s - t?"}
    D -->|"是"| E(["返回前 i + 1 个元素切片"])
    D -->|"否"| F["i 加 1，继续选取下一个最大元素"]
    F --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1403 Minimum Subsequence in Non-Increasing Order.js](./1403%20Minimum%20Subsequence%20in%20Non-Increasing%20Order.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-subsequence-in-non-increasing-order/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function minSubsequence(nums) {
    nums.sort((a, b)=>b - a);
    const s = nums.reduce((r, c)=>r + c);
    let t = 0;
    for(let i = 0;; ++i){
        t += nums[i];
        if (t > s - t) {
            return nums.slice(0, i + 1);
        }
    }
}
```

### Go

> 源码：[1403 Minimum Subsequence in Non-Increasing Order.go](./1403%20Minimum%20Subsequence%20in%20Non-Increasing%20Order.go)

```go
// @desc see:https://leetcode.com/problems/minimum-subsequence-in-non-increasing-order/description/

func minSubsequence(nums []int) (ans []int) {
	sort.Ints(nums)
	s, t := 0, 0
	for _, x := range nums {
		s += x
	}
	for i := len(nums) - 1; ; i-- {
		t += nums[i]
		ans = append(ans, nums[i])
		if t > s-t {
			return
		}
	}
}
```

### Rust

> 源码：[1403 Minimum Subsequence in Non-Increasing Order.rs](./1403%20Minimum%20Subsequence%20in%20Non-Increasing%20Order.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-subsequence-in-non-increasing-order/description/

impl Solution {
    pub fn min_subsequence(mut nums: Vec<i32>) -> Vec<i32> {
        nums.sort_by(|a, b| b.cmp(a));
        let sum = nums.iter().sum::<i32>();
        let mut res = vec![];
        let mut t = 0;
        for num in nums.into_iter() {
            t += num;
            res.push(num);
            if t > sum - t {
                break;
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1403](https://leetcode.cn/problems/minimum-subsequence-in-non-increasing-order/description/) · [LeetCode #1403](https://leetcode.com/problems/minimum-subsequence-in-non-increasing-order/description/)。
