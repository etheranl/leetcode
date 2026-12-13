# [3837. 相等元素的延迟计数 (Delayed Count of Equal Elements) 🔒](https://leetcode.cn/problems/delayed-count-of-equal-elements/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/delayed-count-of-equal-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/delayed-count-of-equal-elements/description/) | 源码：[JavaScript](./3837%20Delayed%20Count%20of%20Equal%20Elements.js) · [Go](./3837%20Delayed%20Count%20of%20Equal%20Elements.go) · [Rust](./3837%20Delayed%20Count%20of%20Equal%20Elements.rs)

## 题目描述

<p>给定一个长度为&nbsp;<code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code>。</p>

<p>对于每个下标&nbsp;<code>i</code>，将 <strong>延迟计数</strong> 定义为满足以下条件的索引 <code>j</code> 的数量：</p>

<ul>
	<li><code>i + k &lt; j &lt;= n - 1</code>，且</li>
	<li><code>nums[j] == nums[i]</code></li>
</ul>

<p>返回一个数组&nbsp;<code>ans</code>，其中&nbsp;<code>ans[i]</code>&nbsp;是下标&nbsp;<code>i</code>&nbsp;的 <strong>延迟计数</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,1,1], k = 1</span></p>

<p><span class="example-io"><b>输出：</b>[2,0,0,0]</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><code>nums[i]</code></th>
			<th style="border: 1px solid black;">可能的&nbsp;<code>j</code></th>
			<th style="border: 1px solid black;"><code>nums[j]</code></th>
			<th style="border: 1px solid black;">满足<br />
			<code>nums[j] == nums[i]</code></th>
			<th style="border: 1px solid black;"><code>ans[i]</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[2, 3]</td>
			<td style="border: 1px solid black;">[1, 1]</td>
			<td style="border: 1px solid black;">[2, 3]</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">[3]</td>
			<td style="border: 1px solid black;">[1]</td>
			<td style="border: 1px solid black;">[]</td>
			<td style="border: 1px solid black;">0</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[]</td>
			<td style="border: 1px solid black;">[]</td>
			<td style="border: 1px solid black;">[]</td>
			<td style="border: 1px solid black;">0</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[]</td>
			<td style="border: 1px solid black;">[]</td>
			<td style="border: 1px solid black;">[]</td>
			<td style="border: 1px solid black;">0</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>ans = [2, 0, 0, 0]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [3,1,3,1], k = 0</span></p>

<p><span class="example-io"><b>输出：</b>[1,1,0,0]</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><code>nums[i]</code></th>
			<th style="border: 1px solid black;">可能的&nbsp;<code>j</code></th>
			<th style="border: 1px solid black;"><code>nums[j]</code></th>
			<th style="border: 1px solid black;">满足<br />
			<code>nums[j] == nums[i]</code></th>
			<th style="border: 1px solid black;"><code>ans[i]</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">[1, 2, 3]</td>
			<td style="border: 1px solid black;">[1, 3, 1]</td>
			<td style="border: 1px solid black;">[2]</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[2, 3]</td>
			<td style="border: 1px solid black;">[3, 1]</td>
			<td style="border: 1px solid black;">[3]</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">[3]</td>
			<td style="border: 1px solid black;">[1]</td>
			<td style="border: 1px solid black;">[]</td>
			<td style="border: 1px solid black;">0</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[]</td>
			<td style="border: 1px solid black;">[]</td>
			<td style="border: 1px solid black;">[]</td>
			<td style="border: 1px solid black;">0</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>ans = [1, 1, 0, 0]</code>​​​​​​​.</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= k &lt;= n - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 倒序枚举

> **思考**
>
> $\textit{ans}[i]$ 统计满足 $j > i+k$ 且 $\textit{nums}[j]=\textit{nums}[i]$ 的个数。 $n \le 10^5$，对每个 $i$ 向右扫描不可行。
>
> 窗口 $(i+k,n-1]$ 随 $i$ 减小而扩大，新进入的是下标 $i+k+1$。
>
> 自 $n-k-2$ 倒序枚举 $i$，先把 $\textit{nums}[i+k+1]$ 计入哈希表，再读取 $\textit{nums}[i]$ 的出现次数。
>
> 每个下标恰好加入一次，线性完成全部查询。

我们可以使用一个哈希表 $\textit{cnt}$ 来记录每个数字在索引范围 $(i + k, n - 1]$ 内出现的次数。我们从下标 $n - k - 2$ 开始倒序枚举索引 $i$，在枚举的过程中先将索引 $i + k + 1$ 处的数字加入哈希表 $\textit{cnt}$ 中，然后将 $\textit{cnt}[\textit{nums}[i]]$ 的值赋给答案数组 $\textit{ans}[i]$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Reverse Enumeration

> **Thinking**
>
> $\textit{ans}[i]$ counts indices $j > i+k$ with $\textit{nums}[j]=\textit{nums}[i]$. $n \le 10^5$ forbids a rightward scan per $i$.
>
> The window $(i+k,n-1]$ grows as $i$ decreases; the newly included index is $i+k+1$.
>
> Enumerate $i$ downward from $n-k-2$, add $\textit{nums}[i+k+1]$ to a hash map, then read the count of $\textit{nums}[i]$.
>
> Each index is inserted once, so all answers are linear.

We can use a hash table $\textit{cnt}$ to record the number of occurrences of each number within the index range $(i + k, n - 1]$. We enumerate index $i$ in reverse order starting from index $n - k - 2$. During the enumeration, we first add the number at index $i + k + 1$ to the hash table $\textit{cnt}$, then assign the value of $\textit{cnt}[\textit{nums}[i]]$ to the answer array $\textit{ans}[i]$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与延迟距离 k"]) --> A["初始化频次表 cnt 与结果数组 ans (全 0)"]
    A --> B["从 i = n - k - 2 倒序遍历至 0"]
    B --> C["将延迟下标元素 nums[i + k + 1] 频次加一"]
    C --> D["读取并记录 ans[i] = cnt[nums[i]]"]
    D --> B
    B -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3837 Delayed Count of Equal Elements.js](./3837%20Delayed%20Count%20of%20Equal%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/delayed-count-of-equal-elements/description/
 */

function delayedCount(nums, k) {
    const n = nums.length;
    const cnt = new Map();
    const ans = Array(n).fill(0);
    for(let i = n - k - 2; i >= 0; i--){
        cnt.set(nums[i + k + 1], (cnt.get(nums[i + k + 1]) ?? 0) + 1);
        ans[i] = cnt.get(nums[i]) ?? 0;
    }
    return ans;
}
```

### Go

> 源码：[3837 Delayed Count of Equal Elements.go](./3837%20Delayed%20Count%20of%20Equal%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/delayed-count-of-equal-elements/description/

func delayedCount(nums []int, k int) []int {
	n := len(nums)
	cnt := map[int]int{}
	ans := make([]int, n)
	for i := n - k - 2; i >= 0; i-- {
		cnt[nums[i+k+1]]++
		ans[i] = cnt[nums[i]]
	}
	return ans
}
```

### Rust

> 源码：[3837 Delayed Count of Equal Elements.rs](./3837%20Delayed%20Count%20of%20Equal%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/delayed-count-of-equal-elements/description/

use std::collections::HashMap;

impl Solution {
    pub fn delayed_count(nums: Vec<i32>, k: i32) -> Vec<i32> {
        let n = nums.len();
        let mut cnt: HashMap<i32, i32> = HashMap::new();
        let mut ans = vec![0; n];
        let k = k as usize;
        let mut i = n as i32 - k as i32 - 2;
        while i >= 0 {
            let idx = i as usize;
            *cnt.entry(nums[idx + k + 1]).or_insert(0) += 1;
            ans[idx] = *cnt.get(&nums[idx]).unwrap_or(&0);
            i -= 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3837](https://leetcode.cn/problems/delayed-count-of-equal-elements/description/) · [LeetCode #3837](https://leetcode.com/problems/delayed-count-of-equal-elements/description/)。
