# [1814. 统计一个数组中好对子的数目 (Count Nice Pairs in an Array)](https://leetcode.cn/problems/count-nice-pairs-in-an-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/count-nice-pairs-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-nice-pairs-in-an-array/description/) | 源码：[JavaScript](./1814%20Count%20Nice%20Pairs%20in%20an%20Array.js) · [Go](./1814%20Count%20Nice%20Pairs%20in%20an%20Array.go) · [Rust](./1814%20Count%20Nice%20Pairs%20in%20an%20Array.rs)

## 题目描述

<p>给你一个数组 <code>nums</code> ，数组中只包含非负整数。定义 <code>rev(x)</code> 的值为将整数 <code>x</code> 各个数字位反转得到的结果。比方说 <code>rev(123) = 321</code> ， <code>rev(120) = 21</code> 。我们称满足下面条件的下标对 <code>(i, j)</code> 是 <strong>好的</strong> ：</p>

<ul>
	<li><code>0 &lt;= i &lt; j &lt; nums.length</code></li>
	<li><code>nums[i] + rev(nums[j]) == nums[j] + rev(nums[i])</code></li>
</ul>

<p>请你返回好下标对的数目。由于结果可能会很大，请将结果对 <code>10<sup>9</sup> + 7</code> <b>取余</b> 后返回。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [42,11,1,97]
<b>输出：</b>2
<b>解释：</b>两个坐标对为：
 - (0,3)：42 + rev(97) = 42 + 79 = 121, 97 + rev(42) = 97 + 24 = 121 。
 - (1,2)：11 + rev(1) = 11 + 1 = 12, 1 + rev(11) = 1 + 11 = 12 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [13,10,35,24,76]
<b>输出：</b>4
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：式子变换 + 哈希表

> **思考**
>
> 好数对满足 $\textit{nums}[i]+\textit{rev}(\textit{nums}[j])=\textit{nums}[j]+\textit{rev}(\textit{nums}[i])$。直接枚举 $(i,j)$ 再计算翻转，时间为 $O(n^2 \log M)$。 $n\le 10^5$，无法通过。
>
> 移项后条件变为 $\textit{nums}[i]-\textit{rev}(\textit{nums}[i])=\textit{nums}[j]-\textit{rev}(\textit{nums}[j])$。对每个数计算该差值并计数，答案即各差值出现次数的组合数 $C(v,2)$，再对 $10^9+7$ 取模。

对于下标对 $(i, j)$，如果满足条件，那么有 $\textit{nums}[i] + \textit{rev}(\textit{nums}[j]) = \textit{nums}[j] + \textit{rev}(\textit{nums}[i])$，即 $\textit{nums}[i] - \textit{nums}[j] = \textit{rev}(\textit{nums}[j]) - \textit{rev}(\textit{nums}[i])$。

因此，我们可以将 $\textit{nums}[i] - \textit{rev}(\textit{nums}[i])$ 作为哈希表的键，统计每个键出现的次数。最后计算每个键对应的值的组合数，相加得到最终的答案。

注意答案的取模操作。

时间复杂度 $O(n \log M)$，空间复杂度 $O(n)$。其中 $n$ 和 $M$ 分别是数组 $\textit{nums}$ 的长度和数组 $\textit{nums}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Equation Transformation + Hash Table

> **Thinking**
>
> A nice pair satisfies $\textit{nums}[i]+\textit{rev}(\textit{nums}[j])=\textit{nums}[j]+\textit{rev}(\textit{nums}[i])$. Checking every pair is $O(n^2 \log M)$. With $n\le 10^5$ this will not pass.
>
> Rearrangement yields $\textit{nums}[i]-\textit{rev}(\textit{nums}[i])=\textit{nums}[j]-\textit{rev}(\textit{nums}[j])$. Count each difference; the answer is $\sum C(v,2)$ over those frequencies, modulo $10^9+7$.

For the index pair $(i, j)$, if it satisfies the condition, then we have $\textit{nums}[i] + \textit{rev}(\textit{nums}[j]) = \textit{nums}[j] + \textit{rev}(\textit{nums}[i])$, which means $\textit{nums}[i] - \textit{nums}[j] = \textit{rev}(\textit{nums}[j]) - \textit{rev}(\textit{nums}[i])$.

Therefore, we can use $\textit{nums}[i] - \textit{rev}(\textit{nums}[i])$ as the key of a hash table and count the number of occurrences of each key. Finally, we calculate the combination of values corresponding to each key, add them up, and get the final answer.

Note that we need to perform modulo operation on the answer.

The time complexity is $O(n \log M)$, and the space complexity is $O(n)$, where $n$ and $M$ are the length of the $\textit{nums}$ array and the maximum value in the $\textit{nums}$ array, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["定义数字反转函数 rev(x)"]
    A --> B["遍历 x，移项统计差值 y = x - rev(x) 的频次到 Map"]
    B --> C["初始化答案 ans = 0，遍历 Map 中每个频次 v"]
    C --> D["累加组合数 v * (v - 1) / 2 并对 10^9 + 7 取模"]
    D --> Z(["返回好对子总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1814 Count Nice Pairs in an Array.js](./1814%20Count%20Nice%20Pairs%20in%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-nice-pairs-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var countNicePairs = function (nums) {
    const rev = x => {
        let y = 0;
        for (; x > 0; x = Math.floor(x / 10)) {
            y = y * 10 + (x % 10);
        }
        return y;
    };
    const cnt = new Map();
    for (const x of nums) {
        const y = x - rev(x);
        cnt.set(y, (cnt.get(y) | 0) + 1);
    }
    let ans = 0;
    const mod = 1e9 + 7;
    for (const [_, v] of cnt) {
        ans = (ans + Math.floor((v * (v - 1)) / 2)) % mod;
    }
    return ans;
};
```

### Go

> 源码：[1814 Count Nice Pairs in an Array.go](./1814%20Count%20Nice%20Pairs%20in%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/count-nice-pairs-in-an-array/description/

func countNicePairs(nums []int) (ans int) {
	rev := func(x int) (y int) {
		for ; x > 0; x /= 10 {
			y = y*10 + x%10
		}
		return
	}
	cnt := map[int]int{}
	for _, x := range nums {
		y := x - rev(x)
		cnt[y]++
	}
	const mod int = 1e9 + 7
	for _, v := range cnt {
		ans = (ans + v*(v-1)/2) % mod
	}
	return
}
```

### Rust

> 源码：[1814 Count Nice Pairs in an Array.rs](./1814%20Count%20Nice%20Pairs%20in%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/count-nice-pairs-in-an-array/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;

impl Solution {
    fn calculate_diff(x: u32) -> u32 {
        let mut y = x;
        let mut rev = 0;

        while y != 0 {
            rev = rev * 10 + y % 10;
            y /= 10;
        }

        x.wrapping_sub(rev)
    }

    pub fn count_nice_pairs(nums: Vec<i32>) -> i32 {
        let mut diffs = HashMap::new();
        let mut result = 0_u64;

        for num in nums {
            match diffs.entry(Self::calculate_diff(num.cast_unsigned())) {
                Entry::Occupied(entry) => {
                    result += *entry.get();
                    *entry.into_mut() += 1;
                }
                Entry::Vacant(entry) => {
                    entry.insert(1);
                }
            }
        }

        (result % 1_000_000_007) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1814](https://leetcode.cn/problems/count-nice-pairs-in-an-array/description/) · [LeetCode #1814](https://leetcode.com/problems/count-nice-pairs-in-an-array/description/)。
