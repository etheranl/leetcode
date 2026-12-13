# [3158. 求出出现两次数字的 XOR 值 (Find the XOR of Numbers Which Appear Twice)](https://leetcode.cn/problems/find-the-xor-of-numbers-which-appear-twice/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-xor-of-numbers-which-appear-twice/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-xor-of-numbers-which-appear-twice/description/) | 源码：[JavaScript](./3158%20Find%20the%20XOR%20of%20Numbers%20Which%20Appear%20Twice.js) · [Go](./3158%20Find%20the%20XOR%20of%20Numbers%20Which%20Appear%20Twice.go) · [Rust](./3158%20Find%20the%20XOR%20of%20Numbers%20Which%20Appear%20Twice.rs)

## 题目描述

<p>给你一个数组&nbsp;<code>nums</code>&nbsp;，数组中的数字 <strong>要么</strong> 出现一次，<strong>要么</strong>&nbsp;出现两次。</p>

<p>请你返回数组中所有出现两次数字的按位<em>&nbsp;</em><code>XOR</code>&nbsp;值，如果没有数字出现过两次，返回 0 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,1,3]</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code>&nbsp;中唯一出现过两次的数字是 1 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3]</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code>&nbsp;中没有数字出现两次。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,2,1]</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>解释：</strong></p>

<p>数字 1 和&nbsp;2 出现过两次。<code>1 XOR 2 == 3</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 50</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 50</code></li>
	<li><code>nums</code>&nbsp;中每个数字要么出现过一次，要么出现过两次。</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 只把出现恰好两次的数异或起来。值域很小，计数后筛选即可。
>
> 一次遍历统计频次，再把频次为 $2$ 的键异或。空则得到 $0$。
>
> 用 `Counter` 后 `reduce(xor, ...)` 得到答案，时间为线性。

我们定义一个数组或哈希表 $\textit{cnt}$ 记录每个数字出现的次数。

接下来，遍历数组 $\textit{nums}$，当某个数字出现两次时，我们将其与答案进行异或运算。

最后返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(M)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $M$ 是数组 $\textit{nums}$ 中的最大值或数组 $\textit{nums}$ 不同数字的个数。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> XOR the values that occur exactly twice. The domain is tiny, so a frequency table is enough.
>
> Count in one pass and XOR keys whose frequency is $2$. An empty list yields $0$.
>
> `Counter` plus `reduce(xor, ...)` solves it in linear time.

We define an array or hash table `cnt` to record the occurrence of each number.

Next, we traverse the array `nums`. When a number appears twice, we perform an XOR operation with the answer.

Finally, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(M)$, where $n$ is the length of the array $\textit{nums}$, and $M$ is the maximum value in the array $\textit{nums}$ or the number of distinct numbers in the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化频次表 cnt 与 ans = 0"]
    A --> B["遍历元素 x"]
    B --> C["令 cnt[x] 自增 1"]
    C --> D{"cnt[x] = 2?"}
    D -->|"是"| E["ans ^= x"]
    D -->|"否"| B
    E --> B
    B --> Z(["遍历结束返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3158 Find the XOR of Numbers Which Appear Twice.js](./3158%20Find%20the%20XOR%20of%20Numbers%20Which%20Appear%20Twice.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-xor-of-numbers-which-appear-twice/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function duplicateNumbersXOR(nums) {
    const cnt = Array(51).fill(0);
    let ans = 0;
    for (const x of nums){
        if (++cnt[x] === 2) {
            ans ^= x;
        }
    }
    return ans;
}
```

### Go

> 源码：[3158 Find the XOR of Numbers Which Appear Twice.go](./3158%20Find%20the%20XOR%20of%20Numbers%20Which%20Appear%20Twice.go)

```go
// @desc see:https://leetcode.com/problems/find-the-xor-of-numbers-which-appear-twice/description/

func duplicateNumbersXOR(nums []int) (ans int) {
	cnt := [51]int{}
	for _, x := range nums {
		cnt[x]++
		if cnt[x] == 2 {
			ans ^= x
		}
	}
	return
}
```

### Rust

> 源码：[3158 Find the XOR of Numbers Which Appear Twice.rs](./3158%20Find%20the%20XOR%20of%20Numbers%20Which%20Appear%20Twice.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-xor-of-numbers-which-appear-twice/description/

impl Solution {
    pub fn duplicate_numbers_xor(nums: Vec<i32>) -> i32 {
        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let mut bits = 0_u64;

        for &num in &nums {
            bits |= 1 << num;
        }

        let mut xor = 0;

        while bits != 0 {
            let num = bits.trailing_zeros();

            xor ^= num;
            bits ^= 1 << num;
        }

        nums.iter().fold(xor, |xor, &num| xor ^ num).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3158](https://leetcode.cn/problems/find-the-xor-of-numbers-which-appear-twice/description/) · [LeetCode #3158](https://leetcode.com/problems/find-the-xor-of-numbers-which-appear-twice/description/)。
