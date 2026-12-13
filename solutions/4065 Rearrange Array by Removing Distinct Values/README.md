# [4065. 移除不同值重排数组 (Rearrange Array by Removing Distinct Values)](https://leetcode.cn/problems/rearrange-array-by-removing-distinct-values/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`、`有序集合`、`排序`、`模拟`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/rearrange-array-by-removing-distinct-values/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rearrange-array-by-removing-distinct-values/description/) | 源码：[JavaScript](./4065%20Rearrange%20Array%20by%20Removing%20Distinct%20Values.js) · [Go](./4065%20Rearrange%20Array%20by%20Removing%20Distinct%20Values.go) · [Rust](./4065%20Rearrange%20Array%20by%20Removing%20Distinct%20Values.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>初始时，你有一个&nbsp;<strong>空</strong>&nbsp;数组 <code>ans</code>。重复执行以下操作，直到 <code>nums</code> 变为&nbsp;<strong>空&nbsp;</strong>：</p>

<ul>
	<li>找出当前 <code>nums</code> 中<strong>&nbsp;所有不同&nbsp;</strong>的值。</li>
	<li>将当前 <code>nums</code> 中每个&nbsp;<strong>不同</strong>&nbsp;的值各移除<strong>一个</strong>，并按<strong>&nbsp;升序&nbsp;</strong>将这些值依次添加到 <code>ans</code> 中。</li>
</ul>

<p>返回数组 <code>ans</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,1,3,2,1,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,2,3,1,3,3]</span></p>

<p><strong>解释：</strong></p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">操作</th>
			<th scope="col" style="text-align:center;">添加到 <code>ans</code> 的值</th>
			<th scope="col" style="text-align:center;">操作后的 <code>nums</code></th>
			<th scope="col" style="text-align:center;">操作后的 <code>ans</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1, 2, 3</td>
			<td style="text-align:center;"><code>[3, 1, 3]</code></td>
			<td style="text-align:center;"><code>[1, 2, 3]</code></td>
		</tr>
		<tr>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">1, 3</td>
			<td style="text-align:center;"><code>[3]</code></td>
			<td style="text-align:center;"><code>[1, 2, 3, 1, 3]</code></td>
		</tr>
		<tr>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;"><code>[]</code></td>
			<td style="text-align:center;"><code>[1, 2, 3, 1, 3, 3]</code></td>
		</tr>
	</tbody>
</table>

<p>此时 <code>nums</code> 已为空，因此答案为 <code>[1, 2, 3, 1, 3, 3]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [7,7,4,4,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">[4,7,4,7,4]</span></p>

<p><strong>解释：</strong></p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">操作</th>
			<th scope="col" style="text-align:center;">添加到 <code>ans</code> 的值</th>
			<th scope="col" style="text-align:center;">操作后的 <code>nums</code></th>
			<th scope="col" style="text-align:center;">操作后的 <code>ans</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">4, 7</td>
			<td style="text-align:center;"><code>[7, 4, 4]</code></td>
			<td style="text-align:center;"><code>[4, 7]</code></td>
		</tr>
		<tr>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">4, 7</td>
			<td style="text-align:center;"><code>[4]</code></td>
			<td style="text-align:center;"><code>[4, 7, 4, 7]</code></td>
		</tr>
		<tr>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">4</td>
			<td style="text-align:center;"><code>[]</code></td>
			<td style="text-align:center;"><code>[4, 7, 4, 7, 4]</code></td>
		</tr>
	</tbody>
</table>

<p>此时 <code>nums</code> 已为空，因此答案为 <code>[4, 7, 4, 7, 4]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> $n$ 和每个元素都不超过 $100$，按题意一轮轮取出剩余的不同值是来得及的。每一轮都要收集当前还在的值并按升序各删一个，若直接在原数组里查找再删除，下标会不断挪动。
>
> 一个值被取走的次数就是它的出现次数，每一轮内部的先后只由数值大小决定，与原来的下标无关。
>
> 因此先按值计数。值域是 $[1,m]$，从小到大扫描，次数仍为正就写入答案并减一。外层重复到答案长度等于 $n$，每一遍扫描对应一轮操作。

设 $m=\max(\textit{nums})$， $\textit{cnt}[x]$ 为值 $x$ 的出现次数。第 $k$ 轮（从 $0$ 计）按升序取走所有当时仍有剩余的值，也就是最初出现次数大于 $k$ 的那些值。

用长度为 $m+1$ 的数组记下次数。答案还不满 $n$ 个元素时，把 $x$ 从 $1$ 扫到 $m$： $\textit{cnt}[x]>0$ 就把 $x$ 追加进答案，并把次数减一。一轮扫描对应一次操作，追加的顺序就是升序。

时间复杂度 $O(nm)$，空间复杂度 $O(m)$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Both $n$ and every value are at most $100$, so taking one copy of each remaining value per round fits the limits. Each round has to collect the values still present and delete one of each in ascending order. Searching and deleting inside the original array keeps moving the indices.
>
> A value is emitted once for every time it occurs, and the order inside a round depends only on the value, not on its original index.
>
> Count by value. The range is $[1,m]$. Scan from small to large, and while a count is still positive, append that value and decrease the count. Repeat until the answer has length $n$. Each scan is one operation.

Let $m=\max(\textit{nums})$ and let $\textit{cnt}[x]$ be the number of times $x$ occurs. Round $k$, starting from $0$, appends every value that still remains, in ascending order. Those are exactly the values whose original frequency is greater than $k$.

Store the frequencies in an array of length $m+1$. While the answer has fewer than $n$ elements, scan $x$ from $1$ to $m$. If $\textit{cnt}[x]>0$, append $x$ and decrease the count. One scan is one operation, and the appended values are already sorted.

The time complexity is $O(nm)$, and the space complexity is $O(m)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums"]) --> A["求最大值 mx 并用 cnt 数组统计各值频次"]
    A --> B{"答案数组长度是否等于 n?"}
    B -->|"否"| C["从小到大扫描 x = 1..mx"]
    C --> D{"cnt[x] 大于 0?"}
    D -->|"是"| E["将 x 写入答案并令 cnt[x] 减 1"]
    D -->|"否"| C
    E --> B
    B -->|"是"| Z(["返回重排后的答案数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4065 Rearrange Array by Removing Distinct Values.js](./4065%20Rearrange%20Array%20by%20Removing%20Distinct%20Values.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/rearrange-array-by-removing-distinct-values/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function rearrangeArray(nums) {
    const mx = Math.max(...nums);
    const cnt = new Array(mx + 1).fill(0);
    for (const x of nums){
        cnt[x]++;
    }
    const ans = [];
    while(ans.length < nums.length){
        for(let x = 1; x <= mx; x++){
            if (cnt[x]) {
                ans.push(x);
                cnt[x]--;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[4065 Rearrange Array by Removing Distinct Values.go](./4065%20Rearrange%20Array%20by%20Removing%20Distinct%20Values.go)

```go
// @desc see:https://leetcode.com/problems/rearrange-array-by-removing-distinct-values/description/

func rearrangeArray(nums []int) []int {
	mx := slices.Max(nums)

	cnt := make([]int, mx+1)
	for _, x := range nums {
		cnt[x]++
	}

	ans := make([]int, 0, len(nums))
	for len(ans) < len(nums) {
		for x := 1; x <= mx; x++ {
			if cnt[x] > 0 {
				ans = append(ans, x)
				cnt[x]--
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[4065 Rearrange Array by Removing Distinct Values.rs](./4065%20Rearrange%20Array%20by%20Removing%20Distinct%20Values.rs)

```rust
// @desc see:https://leetcode.com/problems/rearrange-array-by-removing-distinct-values/description/

impl Solution {
    pub fn rearrange_array(nums: Vec<i32>) -> Vec<i32> {
        let mut nums = nums;
        let n = nums.len() as u8;
        let mut counts = [0_u8; 100];

        for &num in &nums {
            counts[num.cast_unsigned() as usize - 1] += 1;
        }

        nums.clear();

        while (nums.len() as u8) < n {
            (1..).zip(&mut counts).for_each(|(i, count)| {
                if *count != 0 {
                    *count -= 1;
                    nums.push(i);
                }
            });
        }

        nums
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4065](https://leetcode.cn/problems/rearrange-array-by-removing-distinct-values/description/) · [LeetCode #4065](https://leetcode.com/problems/rearrange-array-by-removing-distinct-values/description/)。
