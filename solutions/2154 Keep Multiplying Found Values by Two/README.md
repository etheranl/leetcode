# [2154. 将找到的值乘以 2 (Keep Multiplying Found Values by Two)](https://leetcode.cn/problems/keep-multiplying-found-values-by-two/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`排序`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/keep-multiplying-found-values-by-two/description/) · [LeetCode 英文题面](https://leetcode.com/problems/keep-multiplying-found-values-by-two/description/) | 源码：[JavaScript](./2154%20Keep%20Multiplying%20Found%20Values%20by%20Two.js) · [Go](./2154%20Keep%20Multiplying%20Found%20Values%20by%20Two.go) · [Rust](./2154%20Keep%20Multiplying%20Found%20Values%20by%20Two.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，另给你一个整数 <code>original</code> ，这是需要在 <code>nums</code> 中搜索的第一个数字。</p>

<p>接下来，你需要按下述步骤操作：</p>

<ol>
	<li>如果在 <code>nums</code> 中找到 <code>original</code> ，将 <code>original</code>&nbsp;<strong>乘以</strong> 2 ，得到新 <code>original</code>（即，令 <code>original = 2 * original</code>）。</li>
	<li>否则，停止这一过程。</li>
	<li>只要能在数组中找到新 <code>original</code> ，就对新 <code>original</code> 继续 <strong>重复</strong> 这一过程<strong>。</strong></li>
</ol>

<p>返回<em> </em><code>original</code> 的 <strong>最终</strong> 值。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [5,3,6,1,12], original = 3
<strong>输出：</strong>24
<strong>解释：</strong> 
- 3 能在 nums 中找到。3 * 2 = 6 。
- 6 能在 nums 中找到。6 * 2 = 12 。
- 12 能在 nums 中找到。12 * 2 = 24 。
- 24 不能在 nums 中找到。因此，返回 24 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,7,9], original = 4
<strong>输出：</strong>4
<strong>解释：</strong>
- 4 不能在 nums 中找到。因此，返回 4 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i], original &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 只要 $\textit{original}$ 仍在数组中就乘 $2$。数组长度与值域有限，乘二很快超出集合。线性查找每次 $O(n)$，最坏乘若干次仍可接受，但哈希可把存在性降到均摊 $O(1)$。
>
> 把 $\textit{nums}$ 放入集合，循环左移 $\textit{original}$ 直到不在集合中。
>
> 答案即最终的 $\textit{original}$。

我们用一个哈希表 $s$ 记录数组 $\textit{nums}$ 中的所有数字。

接下来，我们从 $\textit{original}$ 开始，如果 $\textit{original}$ 在 $s$ 中，我们将 $\textit{original}$ 乘以 $2$，直到 $\textit{original}$ 不在 $s$ 中，返回 $\textit{original}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> While $\textit{original}$ occurs in the array, replace it by twice itself. The value grows quickly, so only a few multiplications occur. A hash set makes each membership test expected $O(1)$.
>
> Insert $\textit{nums}$ into a set and left-shift $\textit{original}$ until it is absent.
>
> That final value is the answer.

We use a hash table $s$ to record all the numbers in the array $\textit{nums}$.

Next, starting from $\textit{original}$, if $\textit{original}$ is in $s$, we multiply $\textit{original}$ by $2$ until $\textit{original}$ is not in $s$ anymore, then return $\textit{original}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与初始整数 original"]) --> A["将 nums 中全部元素存入哈希集合 s"]
    A --> B{"哈希集合 s 中是否存在 original?"}
    B -->|"是"| C["将 original 乘以 2 (左移一位)"]
    C --> B
    B -->|"否"| Z(["返回最终不再存在于集合的 original"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2154 Keep Multiplying Found Values by Two.js](./2154%20Keep%20Multiplying%20Found%20Values%20by%20Two.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/keep-multiplying-found-values-by-two/description/
 */

/**
 * @param {number[]} nums
 * @param {number} original
 * @return {number}
 */
function findFinalValue(nums, original) {
    const s = new Set([
        ...nums
    ]);
    while(s.has(original)){
        original <<= 1;
    }
    return original;
}
```

### Go

> 源码：[2154 Keep Multiplying Found Values by Two.go](./2154%20Keep%20Multiplying%20Found%20Values%20by%20Two.go)

```go
// @desc see:https://leetcode.com/problems/keep-multiplying-found-values-by-two/description/

func findFinalValue(nums []int, original int) int {
	s := map[int]bool{}
	for _, x := range nums {
		s[x] = true
	}
	for s[original] {
		original <<= 1
	}
	return original
}
```

### Rust

> 源码：[2154 Keep Multiplying Found Values by Two.rs](./2154%20Keep%20Multiplying%20Found%20Values%20by%20Two.rs)

```rust
// @desc see:https://leetcode.com/problems/keep-multiplying-found-values-by-two/description/

impl Solution {
    pub fn find_final_value(nums: Vec<i32>, original: i32) -> i32 {
        use std::collections::HashSet;
        let s: HashSet<i32> = nums.into_iter().collect();
        let mut original = original;
        while s.contains(&original) {
            original <<= 1;
        }
        original
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2154](https://leetcode.cn/problems/keep-multiplying-found-values-by-two/description/) · [LeetCode #2154](https://leetcode.com/problems/keep-multiplying-found-values-by-two/description/)。
