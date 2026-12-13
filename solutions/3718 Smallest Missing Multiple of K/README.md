# [3718. 缺失的最小倍数 (Smallest Missing Multiple of K)](https://leetcode.cn/problems/smallest-missing-multiple-of-k/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-missing-multiple-of-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-missing-multiple-of-k/description/) | 源码：[JavaScript](./3718%20Smallest%20Missing%20Multiple%20of%20K.js) · [Go](./3718%20Smallest%20Missing%20Multiple%20of%20K.go) · [Rust](./3718%20Smallest%20Missing%20Multiple%20of%20K.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code>，请返回从 <code>nums</code> 中<strong>缺失的</strong>、<strong>最小的正整数</strong> <code>k</code> 的<strong>倍数</strong>。</p>

<p><strong>倍数</strong> 指能被 <code>k</code> 整除的任意正整数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [8,2,3,4,6], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">10</span></p>

<p><strong>解释：</strong></p>

<p>当 <code>k = 2</code> 时，其倍数为 2、4、6、8、10、12……，其中在 <code>nums</code> 中缺失的最小倍数是 10。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,4,7,10,15], k = 5</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>当 <code>k = 5</code> 时，其倍数为 5、10、15、20……，其中在 <code>nums</code> 中缺失的最小倍数是 5。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
	<li><code>1 &lt;= k &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 枚举

> **思考**
>
> 所求是最小的正倍数 $k,2k,\ldots$ 中未出现者。 $n$ 与 $k$ 都不超过 $100$，先把数组放入集合，再从小到大枚举倍数即可。

我们先用一个哈希表 $s$ 存储数组 $\textit{nums}$ 中出现的数字。然后从 $k$ 的第一个正倍数 $k \times 1$ 开始，依次枚举每个正倍数，直到找到第一个不在哈希表 $s$ 中出现的倍数，即为答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Enumeration

> **Thinking**
>
> We need the smallest positive multiple $k,2k,\ldots$ that is absent. Both $n$ and $k$ are at most $100$, so a set of the array plus an increasing scan of multiples suffices.

We first use a hash table $s$ to store the numbers that appear in the array $\textit{nums}$. Then, starting from the first positive multiple of $k$, which is $k \times 1$, we enumerate each positive multiple in sequence until we find the first multiple that does not appear in the hash table $s$, which is the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与整数 k"]) --> A["将 nums 所有元素存入哈希集合 s"]
    A --> B["初始化倍数系数 i = 1"]
    B --> C{"x = k * i 是否在集合 s 中?"}
    C -->|"是"| D["系数 i 自增 1"]
    D --> C
    C -->|"否"| Z(["返回缺失的最小正倍数 x"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3718 Smallest Missing Multiple of K.js](./3718%20Smallest%20Missing%20Multiple%20of%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-missing-multiple-of-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function missingMultiple(nums, k) {
    const s = new Set(nums);
    for(let i = 1;; ++i){
        const x = k * i;
        if (!s.has(x)) {
            return x;
        }
    }
}
```

### Go

> 源码：[3718 Smallest Missing Multiple of K.go](./3718%20Smallest%20Missing%20Multiple%20of%20K.go)

```go
// @desc see:https://leetcode.com/problems/smallest-missing-multiple-of-k/description/

func missingMultiple(nums []int, k int) int {
	s := map[int]bool{}
	for _, x := range nums {
		s[x] = true
	}
	for i := 1; ; i++ {
		if x := k * i; !s[x] {
			return x
		}
	}
}
```

### Rust

> 源码：[3718 Smallest Missing Multiple of K.rs](./3718%20Smallest%20Missing%20Multiple%20of%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-missing-multiple-of-k/description/

impl Solution {
    pub fn missing_multiple(nums: Vec<i32>, k: i32) -> i32 {
        let k = k.cast_unsigned() as usize;
        let mut exists = [false; 201];

        for num in nums {
            exists[num.cast_unsigned() as usize] = true;
        }

        let mut candidate = k;

        while matches!(exists.get(candidate), Some(true)) {
            candidate += k;
        }

        candidate as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3718](https://leetcode.cn/problems/smallest-missing-multiple-of-k/description/) · [LeetCode #3718](https://leetcode.com/problems/smallest-missing-multiple-of-k/description/)。
