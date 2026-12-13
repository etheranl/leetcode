# [2948. 交换得到字典序最小的数组 (Make Lexicographically Smallest Array by Swapping Elements)](https://leetcode.cn/problems/make-lexicographically-smallest-array-by-swapping-elements/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`并查集`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/make-lexicographically-smallest-array-by-swapping-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/make-lexicographically-smallest-array-by-swapping-elements/description/) | 源码：[JavaScript](./2948%20Make%20Lexicographically%20Smallest%20Array%20by%20Swapping%20Elements.js) · [Go](./2948%20Make%20Lexicographically%20Smallest%20Array%20by%20Swapping%20Elements.go) · [Rust](./2948%20Make%20Lexicographically%20Smallest%20Array%20by%20Swapping%20Elements.rs)

## 题目描述

<p>给你一个下标从 <strong>0 </strong>开始的 <strong>正整数</strong> 数组 <code>nums</code> 和一个 <strong>正整数</strong> <code>limit</code> 。</p>

<p>在一次操作中，你可以选择任意两个下标 <code>i</code> 和 <code>j</code>，<strong>如果</strong> 满足 <code>|nums[i] - nums[j]| &lt;= limit</code> ，则交换 <code>nums[i]</code> 和 <code>nums[j]</code> 。</p>

<p>返回执行任意次操作后能得到的 <strong>字典序最小的数组</strong><em> </em>。</p>

<p>如果在数组 <code>a</code> 和数组 <code>b</code> 第一个不同的位置上，数组 <code>a</code> 中的对应元素比数组 <code>b</code> 中的对应元素的字典序更小，则认为数组 <code>a</code> 就比数组 <code>b</code> 字典序更小。例如，数组 <code>[2,10,3]</code> 比数组 <code>[10,2,3]</code> 字典序更小，下标 <code>0</code> 处是两个数组第一个不同的位置，且 <code>2 &lt; 10</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,5,3,9,8], limit = 2
<strong>输出：</strong>[1,3,5,8,9]
<strong>解释：</strong>执行 2 次操作：
- 交换 nums[1] 和 nums[2] 。数组变为 [1,3,5,9,8] 。
- 交换 nums[3] 和 nums[4] 。数组变为 [1,3,5,8,9] 。
即便执行更多次操作，也无法得到字典序更小的数组。
注意，执行不同的操作也可能会得到相同的结果。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,7,6,18,2,1], limit = 3
<strong>输出：</strong>[1,6,7,18,1,2]
<strong>解释：</strong>执行 3 次操作：
- 交换 nums[1] 和 nums[2] 。数组变为 [1,6,7,18,2,1] 。
- 交换 nums[0] 和 nums[4] 。数组变为 [2,6,7,18,1,1] 。
- 交换 nums[0] 和 nums[5] 。数组变为 [1,6,7,18,1,2] 。
即便执行更多次操作，也无法得到字典序更小的数组。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,7,28,19,10], limit = 3
<strong>输出：</strong>[1,7,28,19,10]
<strong>解释：</strong>[1,7,28,19,10] 是字典序最小的数组，因为不管怎么选择下标都无法执行操作。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= limit &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 差值不超过 $\textit{limit}$ 的元素可交换，传递后形成一个连通块。排序后相邻差 $\le \textit{limit}$ 的一段即可两两到达，块与块之间不能交换。
>
> 每个块内的值可任意重排到该块原下标上。将 $(\text{值},\text{下标})$ 排序后切块，再把块内下标排序，按值从小到大填回，即得全局字典序最小。 $n \le 10^5$。

根据题目描述，排序后的数组 $\textit{nums}$ 可以划分成若干个子数组，使得每个子数组中的相邻元素之差不超过 $\textit{limit}$。

那么，可以通过交换得到的字典序最小的数组就是将每个子数组中的元素排序后，依次填入原数组所在位置得到的数组。

我们首先将数组 $\textit{nums}$ 中的元素和它们的下标组成一个二元组数组，并按照元素的值进行排序。然后，我们遍历排序后的二元组数组，找到每个子数组的范围，并将子数组中的元素按照下标进行排序后，填入原数组所在位置得到最终的结果。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> Values differing by at most $\textit{limit}$ may be swapped, and transitivity yields connected components. After sorting, a run whose adjacent gaps are $\le \textit{limit}$ is a component; different runs cannot mix.
>
> Values inside a component may be reassigned to that component’s original indices. Sort $(\textit{value},\textit{index})$ pairs, cut runs, sort the indices, and write values back in increasing order. $n \le 10^5$.

According to the problem description, the sorted array $\textit{nums}$ can be partitioned into several subarrays such that the difference between adjacent elements in each subarray does not exceed $\textit{limit}$.

The lexicographically smallest array obtainable through swapping is thus the one where the elements within each subarray are sorted and placed back into their original positions in order.

We first pair each element in $\textit{nums}$ with its index to form an array of tuples, then sort by element value. We then traverse the sorted tuple array, identify the range of each subarray, sort the elements within each subarray by their original indices, and fill them back into the corresponding positions to obtain the final result.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 limit"]) --> A["将下标按 nums[i] 升序排序"]
    A --> B["按相邻差值 ≤ limit 切分连通块"]
    B --> C["提取当前块原下标并升序排列"]
    C --> D["按值从小到大依次填回 ans 对应下标"]
    D --> E{"还有未处理连通块?"}
    E -->|"是"| B
    E -->|"否"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2948 Make Lexicographically Smallest Array by Swapping Elements.js](./2948%20Make%20Lexicographically%20Smallest%20Array%20by%20Swapping%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/make-lexicographically-smallest-array-by-swapping-elements/description/
 */

/**
 * @param {number[]} nums
 * @param {number} limit
 * @return {number[]}
 */
function lexicographicallySmallestArray(nums, limit) {
    const n = nums.length;
    const idx = Array.from({
        length: n
    }, (_, i)=>i);
    idx.sort((i, j)=>nums[i] - nums[j]);
    const ans = Array(n).fill(0);
    for(let i = 0; i < n;){
        let j = i + 1;
        while(j < n && nums[idx[j]] - nums[idx[j - 1]] <= limit){
            j++;
        }
        const t = idx.slice(i, j).sort((a, b)=>a - b);
        for(let k = i; k < j; k++){
            ans[t[k - i]] = nums[idx[k]];
        }
        i = j;
    }
    return ans;
}
```

### Go

> 源码：[2948 Make Lexicographically Smallest Array by Swapping Elements.go](./2948%20Make%20Lexicographically%20Smallest%20Array%20by%20Swapping%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/make-lexicographically-smallest-array-by-swapping-elements/description/

func lexicographicallySmallestArray(nums []int, limit int) []int {
	n := len(nums)
	idx := make([]int, n)
	for i := range idx {
		idx[i] = i
	}
	slices.SortFunc(idx, func(i, j int) int { return nums[i] - nums[j] })
	ans := make([]int, n)
	for i := 0; i < n; {
		j := i + 1
		for j < n && nums[idx[j]]-nums[idx[j-1]] <= limit {
			j++
		}
		t := slices.Clone(idx[i:j])
		slices.Sort(t)
		for k := i; k < j; k++ {
			ans[t[k-i]] = nums[idx[k]]
		}
		i = j
	}
	return ans
}
```

### Rust

> 源码：[2948 Make Lexicographically Smallest Array by Swapping Elements.rs](./2948%20Make%20Lexicographically%20Smallest%20Array%20by%20Swapping%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/make-lexicographically-smallest-array-by-swapping-elements/description/

impl Solution {
    pub fn lexicographically_smallest_array(nums: Vec<i32>, limit: i32) -> Vec<i32> {
        let n = nums.len();
        let mut idx: Vec<usize> = (0..n).collect();

        idx.sort_by_key(|&i| nums[i]);

        let mut ans = vec![0; n];

        let mut i = 0;
        while i < n {
            let mut j = i + 1;
            while j < n && nums[idx[j]] - nums[idx[j - 1]] <= limit {
                j += 1;
            }

            let mut t = idx[i..j].to_vec();
            t.sort();

            for k in i..j {
                ans[t[k - i]] = nums[idx[k]];
            }

            i = j;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2948](https://leetcode.cn/problems/make-lexicographically-smallest-array-by-swapping-elements/description/) · [LeetCode #2948](https://leetcode.com/problems/make-lexicographically-smallest-array-by-swapping-elements/description/)。
