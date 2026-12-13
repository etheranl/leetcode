# [3289. 数字小镇中的捣蛋鬼 (The Two Sneaky Numbers of Digitville)](https://leetcode.cn/problems/the-two-sneaky-numbers-of-digitville/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/the-two-sneaky-numbers-of-digitville/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-two-sneaky-numbers-of-digitville/description/) | 源码：[JavaScript](./3289%20The%20Two%20Sneaky%20Numbers%20of%20Digitville.js) · [Go](./3289%20The%20Two%20Sneaky%20Numbers%20of%20Digitville.go) · [Rust](./3289%20The%20Two%20Sneaky%20Numbers%20of%20Digitville.rs)

## 题目描述

<p>数字小镇 Digitville 中，存在一个数字列表 <code>nums</code>，其中包含从 <code>0</code> 到 <code>n - 1</code> 的整数。每个数字本应 <strong>只出现一次</strong>，然而，有 <strong>两个 </strong>顽皮的数字额外多出现了一次，使得列表变得比正常情况下更长。</p>

<p>为了恢复 Digitville 的和平，作为小镇中的名侦探，请你找出这两个顽皮的数字。</p>

<p>返回一个长度为 2 的数组，包含这两个数字（顺序任意）。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [0,1,1,0]</span></p>

<p><strong>输出：</strong> <span class="example-io">[0,1]</span></p>

<p><strong>解释：</strong></p>

<p>数字 0 和 1 分别在数组中出现了两次。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [0,3,2,1,3,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,3]</span></p>

<p><strong>解释: </strong></p>

<p>数字 2 和 3 分别在数组中出现了两次。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [7,1,5,4,3,4,6,0,9,5,8,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">[4,5]</span></p>

<p><strong>解释: </strong></p>

<p>数字 4 和 5 分别在数组中出现了两次。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 100</code></li>
	<li><code>nums.length == n + 2</code></li>
	<li><code>0 &lt;= nums[i] &lt; n</code></li>
	<li>输入保证 <code>nums</code> 中<strong> 恰好 </strong>包含两个重复的元素。</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 数组含 $0\ldots n-1$ 各一次，另有两个数各多一次。 $n\le 100$，计数后收集频数为 $2$ 的值即可。
>
> 哈希或长为 $n$ 的数组统计出现次数，等于 $2$ 的两个数就是答案。

我们可以用一个数组 $\textit{cnt}$ 记录每个数字出现的次数。

遍历数组 $\textit{nums}$，当某个数字出现次数为 $2$ 时，将其加入答案数组中。

遍历结束后，返回答案数组即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> The array holds $0\ldots n-1$ once each, plus two extra repeats. $n\le 100$, so a count of frequencies equal to $2$ is enough.
>
> A map or a length-$n$ array records occurrences; the two values with count $2$ are the answer.

We can use an array $\textit{cnt}$ to record the number of occurrences of each number.

Traverse the array $\textit{nums}$, and when a number appears for the second time, add it to the answer array.

After the traversal, return the answer array.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化频次计数数组 cnt 与结果列表 ans"]
    A --> B["遍历数字 x"]
    B --> C["频次 cnt[x] += 1"]
    C --> D{"cnt[x] == 2?"}
    D -->|"是"| E["将重复数字 x 加入 ans"]
    D -->|"否"| B
    E --> B
    B -->|"遍历结束"| Z(["返回两个捣蛋数字 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3289 The Two Sneaky Numbers of Digitville.js](./3289%20The%20Two%20Sneaky%20Numbers%20of%20Digitville.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/the-two-sneaky-numbers-of-digitville/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function getSneakyNumbers(nums) {
    const ans = [];
    const cnt = Array(100).fill(0);
    for (const x of nums){
        if (++cnt[x] > 1) {
            ans.push(x);
        }
    }
    return ans;
}
```

### Go

> 源码：[3289 The Two Sneaky Numbers of Digitville.go](./3289%20The%20Two%20Sneaky%20Numbers%20of%20Digitville.go)

```go
// @desc see:https://leetcode.com/problems/the-two-sneaky-numbers-of-digitville/description/

func getSneakyNumbers(nums []int) (ans []int) {
	cnt := [100]int{}
	for _, x := range nums {
		cnt[x]++
		if cnt[x] == 2 {
			ans = append(ans, x)
		}
	}
	return
}
```

### Rust

> 源码：[3289 The Two Sneaky Numbers of Digitville.rs](./3289%20The%20Two%20Sneaky%20Numbers%20of%20Digitville.rs)

```rust
// @desc see:https://leetcode.com/problems/the-two-sneaky-numbers-of-digitville/description/

use std::collections::HashMap;

impl Solution {
    pub fn get_sneaky_numbers(nums: Vec<i32>) -> Vec<i32> {
        let mut cnt = HashMap::new();
        for x in nums {
            *cnt.entry(x).or_insert(0) += 1;
        }
        let mut ans = Vec::new();
        for (x, v) in cnt {
            if v == 2 {
                ans.push(x);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3289](https://leetcode.cn/problems/the-two-sneaky-numbers-of-digitville/description/) · [LeetCode #3289](https://leetcode.com/problems/the-two-sneaky-numbers-of-digitville/description/)。
