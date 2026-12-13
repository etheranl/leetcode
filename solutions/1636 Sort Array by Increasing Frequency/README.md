# [1636. 按照频率将数组升序排序 (Sort Array by Increasing Frequency)](https://leetcode.cn/problems/sort-array-by-increasing-frequency/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/sort-array-by-increasing-frequency/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sort-array-by-increasing-frequency/description/) | 源码：[JavaScript](./1636%20Sort%20Array%20by%20Increasing%20Frequency.js) · [Go](./1636%20Sort%20Array%20by%20Increasing%20Frequency.go) · [Rust](./1636%20Sort%20Array%20by%20Increasing%20Frequency.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，请你将数组按照每个值的频率 <strong>升序</strong> 排序。如果有多个值的频率相同，请你按照数值本身将它们 <strong>降序</strong> 排序。 </p>

<p>请你返回排序后的数组。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [1,1,2,2,2,3]
<b>输出：</b>[3,1,1,2,2,2]
<b>解释：</b>'3' 频率为 1，'1' 频率为 2，'2' 频率为 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [2,3,1,3,2]
<b>输出：</b>[1,3,3,2,2]
<b>解释：</b>'2' 和 '3' 频率都为 2 ，所以它们之间按照数值本身降序排序。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>nums = [-1,1,-6,4,5,-6,1,4,1]
<b>输出：</b>[5,-1,4,4,-6,-6,1,1,1]</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>-100 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：数组或哈希表计数

> **思考**
>
> 排序关键字是频次升序、频次相同则数值降序。 $n \le 100$，先计数再自定义排序即可。
>
> 哈希表（或平移后的数组）得到 $\textit{cnt}$，排序键取 $(\textit{cnt}[x], -x)$。

用数组或者哈希表统计 `nums` 中每个数字出现的次数，由于题目中数字的范围是 $[-100, 100]$，我们可以直接创建一个大小为 $201$ 的数组来统计。

然后对 `nums` 按照数字出现次数升序排序，如果出现次数相同，则按照数字降序排序。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The order is increasing frequency, then decreasing value on ties. $n \le 100$, so count then sort with a key.
>
> A counter (or a shifted array) yields $\textit{cnt}$; the sort key is $(\textit{cnt}[x], -x)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["用哈希表或计数数组统计每个数值频次 cnt"]
    A --> B["对 nums 执行自定义排序"]
    B --> C{"两元素频次 cnt[a] 与 cnt[b] 是否相等?"}
    C -->|"否"| D["按频次 cnt[a] - cnt[b] 升序排列"]
    C -->|"是"| E["按元素值 b - a 降序排列"]
    D --> Z(["返回排序后数组 nums"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1636 Sort Array by Increasing Frequency.js](./1636%20Sort%20Array%20by%20Increasing%20Frequency.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sort-array-by-increasing-frequency/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var frequencySort = function (nums) {
    const m = new Map();
    for (let i = 0; i < nums.length; i++) {
        m.set(nums[i], (m.get(nums[i]) || 0) + 1);
    }
    nums.sort((a, b) => (m.get(a) != m.get(b) ? m.get(a) - m.get(b) : b - a));
    return nums;
};
```

### Go

> 源码：[1636 Sort Array by Increasing Frequency.go](./1636%20Sort%20Array%20by%20Increasing%20Frequency.go)

```go
// @desc see:https://leetcode.com/problems/sort-array-by-increasing-frequency/description/

func frequencySort(nums []int) []int {
	cnt := make([]int, 201)
	for _, v := range nums {
		cnt[v+100]++
	}
	sort.Slice(nums, func(i, j int) bool {
		a, b := nums[i]+100, nums[j]+100
		return cnt[a] < cnt[b] || cnt[a] == cnt[b] && a > b
	})
	return nums
}
```

### Rust

> 源码：[1636 Sort Array by Increasing Frequency.rs](./1636%20Sort%20Array%20by%20Increasing%20Frequency.rs)

```rust
// @desc see:https://leetcode.com/problems/sort-array-by-increasing-frequency/description/

use std::collections::HashMap;
impl Solution {
    pub fn frequency_sort(mut nums: Vec<i32>) -> Vec<i32> {
        let n = nums.len();
        let mut map = HashMap::new();
        for &num in nums.iter() {
            *map.entry(num).or_insert(0) += 1;
        }
        nums.sort_by(|a, b| {
            if map.get(a) == map.get(b) {
                return b.cmp(a);
            }
            map.get(a).cmp(&map.get(b))
        });
        nums
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1636](https://leetcode.cn/problems/sort-array-by-increasing-frequency/description/) · [LeetCode #1636](https://leetcode.com/problems/sort-array-by-increasing-frequency/description/)。
