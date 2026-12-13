# [2863. 最长半递减子数组的长度 (Maximum Length of Semi-Decreasing Subarrays) 🔒](https://leetcode.cn/problems/maximum-length-of-semi-decreasing-subarrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`排序`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-length-of-semi-decreasing-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-length-of-semi-decreasing-subarrays/description/) | 源码：[JavaScript](./2863%20Maximum%20Length%20of%20Semi-Decreasing%20Subarrays.js) · [Go](./2863%20Maximum%20Length%20of%20Semi-Decreasing%20Subarrays.go) · [Rust](./2863%20Maximum%20Length%20of%20Semi-Decreasing%20Subarrays.rs)

## 题目描述

<p>给定一个整数数组 <code>nums</code>。</p>

<p>返回 <code>nums</code> 的&nbsp;<em><strong>最长半递减子数组&nbsp;</strong></em>的长度，如果没有这样的子数组则返回 <code>0</code>。</p>

<ul>
	<li><strong>子数组</strong> 是数组内的连续非空元素序列。</li>
	<li>一个非空数组是 <strong>半递减</strong> 的，如果它的第一个元素 <strong>严格大于</strong> 它的最后一个元素。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong> nums = [7,6,5,4,3,2,1,6,10,11]
<b>输出：</b> 8
<b>解释：</b> 取子数组 [7,6,5,4,3,2,1,6]。
第一个元素是 7，最后一个元素是 6，因此满足条件。
因此，答案是子数组的长度，即 8。
可以证明，在给定条件下，没有长度大于 8 的子数组。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b> nums = [57,55,50,60,61,58,63,59,64,60,63]
<b>输出：</b> 6
<b>解释：</b> 取子数组 [61,58,63,59,64,60].
第一个元素是 61，最后一个元素是 60，因此满足条件。
因此，答案是子数组的长度，即 6。
可以证明，在给定条件下，没有长度大于 6 的子数组。
</pre>

<p><b>示例 3:</b></p>

<pre>
<b>输入：</b> nums = [1,2,3,4]
<b>输出：</b> 0
<b>解释：</b> 由于给定数组中没有半递减子数组，答案为 0。
</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 排序

> **思考**
>
> 半递减子数组要求左端大于右端，等价于最长的逆序端点对。按值从大到小扫描，维护此前出现过的最小下标 $k$，当前值的最右下标与 $k$ 即可构成候选长度。

题目实际上是求逆序对的最大长度，我们不妨用哈希表 $d$ 记录数组中每个数字 $x$ 对应的下标 $i$。

接下来，我们按照数字从大到小的顺序遍历哈希表的键，用一个数字 $k$ 维护此前出现过的最小的下标，那么对于当前的数字 $x$，我们可以得到一个最大的逆序对长度 $d[x][|d[x]|-1]-k + 1$，其中 $|d[x]|$ 表示数组 $d[x]$ 的长度，即数字 $x$ 在原数组中出现的次数，我们更新答案即可。然后，我们将 $k$ 更新为 $d[x][0]$，即数字 $x$ 在原数组中第一次出现的下标。继续遍历哈希表的键，直到遍历完所有的键。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Sorting

> **Thinking**
>
> A semi-decreasing subarray only needs its first element larger than its last. Scanning values from large to small and keeping the smallest index $k$ seen so far, the rightmost occurrence of the current value together with $k$ is a candidate length.

The problem is essentially finding the maximum length of the inverse pairs. We can use a hash table $d$ to record the index $i$ corresponding to each number $x$ in the array.

Next, we traverse the keys of the hash table in descending order of the numbers. We maintain a number $k$ to keep track of the smallest index that has appeared so far. For the current number $x$, we can get a maximum inverse pair length of $d[x][|d[x]|-1]-k + 1$, where $|d[x]|$ represents the length of the array $d[x]$, i.e., the number of times the number $x$ appears in the original array. We update the answer accordingly. Then, we update $k$ to $d[x][0]$, which is the index where the number $x$ first appears in the original array. We continue to traverse the keys of the hash table until all keys are traversed.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["用哈希表 d 记录每个值出现的所有下标"]
    A --> B["将键按数值从大到小排序，初始化最小下标 k = inf"]
    B --> C["遍历每个键值 x 及其下标列表 idx"]
    C --> D["用最大右端 idx[last] 减 k + 1 更新 ans"]
    D --> E["用最小左端 idx[0] 更新历史最小下标 k"]
    E --> C
    C -->|"遍历结束"| Z(["返回最长长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2863 Maximum Length of Semi-Decreasing Subarrays.js](./2863%20Maximum%20Length%20of%20Semi-Decreasing%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-length-of-semi-decreasing-subarrays/description/
 */

function maxSubarrayLength(nums) {
    const d = new Map();
    for(let i = 0; i < nums.length; ++i){
        if (!d.has(nums[i])) {
            d.set(nums[i], []);
        }
        d.get(nums[i]).push(i);
    }
    const keys = Array.from(d.keys()).sort((a, b)=>b - a);
    let ans = 0;
    let k = Infinity;
    for (const x of keys){
        const idx = d.get(x);
        ans = Math.max(ans, idx.at(-1) - k + 1);
        k = Math.min(k, idx[0]);
    }
    return ans;
}
```

### Go

> 源码：[2863 Maximum Length of Semi-Decreasing Subarrays.go](./2863%20Maximum%20Length%20of%20Semi-Decreasing%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/maximum-length-of-semi-decreasing-subarrays/description/

func maxSubarrayLength(nums []int) (ans int) {
	d := map[int][]int{}
	for i, x := range nums {
		d[x] = append(d[x], i)
	}
	keys := []int{}
	for x := range d {
		keys = append(keys, x)
	}
	sort.Slice(keys, func(i, j int) bool { return keys[i] > keys[j] })
	k := 1 << 30
	for _, x := range keys {
		idx := d[x]
		ans = max(ans, idx[len(idx)-1]-k+1)
		k = min(k, idx[0])
	}
	return ans
}
```

### Rust

> 源码：[2863 Maximum Length of Semi-Decreasing Subarrays.rs](./2863%20Maximum%20Length%20of%20Semi-Decreasing%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-length-of-semi-decreasing-subarrays/description/

use std::collections::HashMap;

impl Solution {
    pub fn max_subarray_length(nums: Vec<i32>) -> i32 {
        let mut d: HashMap<i32, Vec<usize>> = HashMap::new();
        for (i, x) in nums.into_iter().enumerate() {
            d.entry(x).or_default().push(i);
        }
        let mut keys: Vec<i32> = d.keys().copied().collect();
        keys.sort_unstable_by(|a, b| b.cmp(a));
        let mut k = usize::MAX;
        let mut ans = 0i32;
        for x in keys {
            let idx = &d[&x];
            let last = idx[idx.len() - 1];
            if last >= k {
                ans = ans.max((last - k + 1) as i32);
            }
            k = k.min(idx[0]);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2863](https://leetcode.cn/problems/maximum-length-of-semi-decreasing-subarrays/description/) · [LeetCode #2863](https://leetcode.com/problems/maximum-length-of-semi-decreasing-subarrays/description/)。
