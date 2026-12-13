# [3712. 出现次数能被 K 整除的元素总和 (Sum of Elements With Frequency Divisible by K)](https://leetcode.cn/problems/sum-of-elements-with-frequency-divisible-by-k/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-elements-with-frequency-divisible-by-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-elements-with-frequency-divisible-by-k/description/) | 源码：[JavaScript](./3712%20Sum%20of%20Elements%20With%20Frequency%20Divisible%20by%20K.js) · [Go](./3712%20Sum%20of%20Elements%20With%20Frequency%20Divisible%20by%20K.go) · [Rust](./3712%20Sum%20of%20Elements%20With%20Frequency%20Divisible%20by%20K.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>请返回一个整数，表示 <code>nums</code> 中所有其 <strong>出现次数</strong> 能被 <code>k</code> 整除的元素的<strong>总和</strong>；如果没有这样的元素，则返回 0 。</p>

<p><strong>注意：</strong> 若某个元素在数组中的总出现次数能被 <code>k</code> 整除，则它在求和中会被计算 <strong>恰好</strong> 与其出现次数相同的次数。</p>

<p>元素 <code>x</code> 的&nbsp;<strong>出现次数&nbsp;</strong>指它在数组中出现的次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,2,3,3,3,3,4], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">16</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>数字 1 出现 1 次（奇数次）。</li>
	<li>数字 2 出现 2 次（偶数次）。</li>
	<li>数字 3 出现 4 次（偶数次）。</li>
	<li>数字 4 出现 1 次（奇数次）。</li>
</ul>

<p>因此总和为 <code>2 + 2 + 3 + 3 + 3 + 3 = 16</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,4,5], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>没有元素出现偶数次，因此总和为 0。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,4,4,1,2,3], k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">12</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>数字 1 出现 1 次。</li>
	<li>数字 2 出现 1 次。</li>
	<li>数字 3 出现 1 次。</li>
	<li>数字 4 出现 3 次。</li>
</ul>

<p>因此总和为 <code>4 + 4 + 4 = 12</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
	<li><code>1 &lt;= k &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 判定只看每个值的出现次数是否被 $k$ 整除，与位置无关。 $n\le 100$，先计数再筛即可；满足条件的值按其出现次数计入总和。

我们用一个哈希表 $\textit{cnt}$ 来记录每个数字的出现次数。遍历数组 $\textit{nums}$，对于每个数字 $x$，我们将 $\textit{cnt}[x]$ 增加 $1$。

然后，我们遍历哈希表 $\textit{cnt}$，对于每个元素 $x$，如果它的出现次数 $\textit{cnt}[x]$ 能被 $k$ 整除，就将 $x$ 乘以它的出现次数加到结果中。

时间复杂度 $O(n)$，空间复杂度 $O(m)$。其中 $n$ 是数组的长度，而 $m$ 是数组中不同元素的数量。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> The condition depends only on whether each value's frequency is divisible by $k$, not on positions. With $n\le 100$, a frequency map is enough; each qualifying value is added as many times as it occurs.

We use a hash table $\textit{cnt}$ to record the frequency of each number. We traverse the array $\textit{nums}$, and for each number $x$, we increment $\textit{cnt}[x]$ by $1$.

Then, we traverse the hash table $\textit{cnt}$. For each element $x$, if its frequency $\textit{cnt}[x]$ is divisible by $k$, we add $x$ multiplied by its frequency to the result.

The time complexity is $O(n)$, and the space complexity is $O(m)$, where $n$ is the length of the array, and $m$ is the number of distinct elements in the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与整数 k"]) --> A["用哈希表 cnt 统计各元素频次"]
    A --> B["初始化总和 ans = 0"]
    B --> C{"遍历哈希表条目 (x, v)?"}
    C -->|"是"| D{"频次 v % k == 0?"}
    D -->|"是"| E["ans 累加 x * v"]
    E --> C
    D -->|"否"| C
    C -->|"否"| Z(["返回总和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3712 Sum of Elements With Frequency Divisible by K.js](./3712%20Sum%20of%20Elements%20With%20Frequency%20Divisible%20by%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-elements-with-frequency-divisible-by-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function sumDivisibleByK(nums, k) {
    const cnt = new Map();
    for (const x of nums){
        cnt.set(x, (cnt.get(x) || 0) + 1);
    }
    let ans = 0;
    for (const [x, v] of cnt.entries()){
        if (v % k === 0) {
            ans += x * v;
        }
    }
    return ans;
}
```

### Go

> 源码：[3712 Sum of Elements With Frequency Divisible by K.go](./3712%20Sum%20of%20Elements%20With%20Frequency%20Divisible%20by%20K.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-elements-with-frequency-divisible-by-k/description/

func sumDivisibleByK(nums []int, k int) (ans int) {
	cnt := map[int]int{}
	for _, x := range nums {
		cnt[x]++
	}
	for x, v := range cnt {
		if v%k == 0 {
			ans += x * v
		}
	}
	return
}
```

### Rust

> 源码：[3712 Sum of Elements With Frequency Divisible by K.rs](./3712%20Sum%20of%20Elements%20With%20Frequency%20Divisible%20by%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-elements-with-frequency-divisible-by-k/description/

use std::num::NonZero;

impl Solution {
    pub fn sum_divisible_by_k(nums: Vec<i32>, k: i32) -> i32 {
        let k = NonZero::new(k.cast_unsigned()).unwrap();
        let mut counts = [0_u32; 100];

        for num in nums {
            counts[num.cast_unsigned() as usize - 1] += 1;
        }

        let mut result = 0;

        (1..).zip(&counts).for_each(|(i, &count)| {
            if count % k == 0 {
                result += i * count;
            }
        });

        result.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3712](https://leetcode.cn/problems/sum-of-elements-with-frequency-divisible-by-k/description/) · [LeetCode #3712](https://leetcode.com/problems/sum-of-elements-with-frequency-divisible-by-k/description/)。
