# [1711. 大餐计数 (Count Good Meals)](https://leetcode.cn/problems/count-good-meals/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/count-good-meals/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-good-meals/description/) | 源码：[JavaScript](./1711%20Count%20Good%20Meals.js) · [Go](./1711%20Count%20Good%20Meals.go) · [Rust](./1711%20Count%20Good%20Meals.rs)

## 题目描述

<p><strong>大餐</strong> 是指 <strong>恰好包含两道不同餐品</strong> 的一餐，其美味程度之和等于 2 的幂。</p>

<p>你可以搭配 <strong>任意</strong> 两道餐品做一顿大餐。</p>

<p>给你一个整数数组 <code>deliciousness</code> ，其中 <code>deliciousness[i]</code> 是第 <code>i<sup>​​​​​​</sup>​​​​</code>​​​​ 道餐品的美味程度，返回你可以用数组中的餐品做出的不同 <strong>大餐</strong> 的数量。结果需要对 <code>10<sup>9</sup> + 7</code> 取余。</p>

<p>注意，只要餐品下标不同，就可以认为是不同的餐品，即便它们的美味程度相同。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>deliciousness = [1,3,5,7,9]
<strong>输出：</strong>4
<strong>解释：</strong>大餐的美味程度组合为 (1,3) 、(1,7) 、(3,5) 和 (7,9) 。
它们各自的美味程度之和分别为 4 、8 、8 和 16 ，都是 2 的幂。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>deliciousness = [1,1,1,3,3,3,7]
<strong>输出：</strong>15
<strong>解释：</strong>大餐的美味程度组合为 3 种 (1,1) ，9 种 (1,3) ，和 3 种 (1,7) 。</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= deliciousness.length <= 10<sup>5</sup></code></li>
	<li><code>0 <= deliciousness[i] <= 2<sup>20</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 枚举二的幂

> **思考**
>
> 两数之和为 $2$ 的幂的无序对，若枚举全部下标对则需 $O(n^2)$。 $n\le 10^5$ 不可行。
>
> 元素上界为 $2^{20}$，可能的幂次只有 $O(\log M)$ 个。对每个已出现的数 $d$，枚举幂 $s$ 并在哈希表中查 $s-d$。
>
> 边遍历边把 $d$ 写入计数表，只与左侧配对，避免重复。答案对 $10^9+7$ 取模。

根据题意，我们需要统计数组中两个数的和为 $2$ 的幂的组合数。直接暴力枚举所有的组合数，时间复杂度为 $O(n^2)$ ，肯定会超时。

我们可以遍历数组，用哈希表 $\textit{cnt}$ 维护数组中每个元素 $d$ 出现的次数。

对于每个元素，我们从小到大枚举二的幂次方 $s$ 作为两数之和，将哈希表中 $s - d$ 出现的次数累加到答案中。然后将当前元素 $d$ 出现的次数加一。

遍历结束后，返回答案即可。

时间复杂度 $O(n \log M)$。其中 $n$ 是数组 $\textit{deliciousness}$ 的长度，而 $M$ 是元素的上限，对于本题，上限 $M=2^{20}$。

我们也可以先用哈希表 $\textit{cnt}$ 统计数组中每个元素出现的次数。

然后从小到大枚举二的幂次方 $s$ 作为两数之和，对于每个 $s$，遍历哈希表每个键值对 $(a, m)$，如果 $s - a$ 也在哈希表中，且 $s - a \neq a$，则答案加上 $m \times \textit{cnt}[s - a]$；如果 $s - a = a$，则答案加上 $m \times (m - 1)$。

最后，将答案除以 $2$ 之后，模 $10^9 + 7$，返回即可。

时间复杂度与上面的方法相同。

## Solution Explanation (English)

### Solution 1: Hash Table + Enumeration of Powers of Two

> **Thinking**
>
> Counting unordered pairs whose sum is a power of two by enumerating all index pairs is $O(n^2)$ and fails for $n\le 10^5$.
>
> Values are at most $2^{20}$, so only $O(\log M)$ candidate powers exist. For each seen $d$, enumerate a power $s$ and look up $s-d$ in a hash map.
>
> Insert $d$ into the counter after querying so each pair is counted once against earlier elements. Reduce the answer modulo $10^9+7$.

According to the problem, we need to count the number of combinations in the array where the sum of two numbers is a power of $2$. Directly enumerating all combinations has a time complexity of $O(n^2)$, which will definitely time out.

We can traverse the array and use a hash table $\textit{cnt}$ to maintain the number of occurrences of each element $d$ in the array.

For each element, we enumerate the powers of two $s$ as the sum of two numbers from small to large, and add the number of occurrences of $s - d$ in the hash table to the answer. Then increase the number of occurrences of the current element $d$ by one.

After the traversal ends, return the answer.

The time complexity is $O(n \log M)$, where $n$ is the length of the array $\textit{deliciousness}$, and $M$ is the upper limit of the elements. For this problem, the upper limit $M=2^{20}$.

We can also use a hash table $\textit{cnt}$ to count the number of occurrences of each element in the array first.

Then enumerate the powers of two $s$ as the sum of two numbers from small to large. For each $s$, traverse each key-value pair $(a, m)$ in the hash table. If $s - a$ is also in the hash table, and $s - a \neq a$, then add $m \times \textit{cnt}[s - a]$ to the answer; if $s - a = a$, then add $m \times (m - 1)$ to the answer.

Finally, divide the answer by $2$, modulo $10^9 + 7$, and return.

The time complexity is the same as the method above.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入美味度数组 deliciousness"]) --> A["初始化频次哈希表 frequency 与结果 result = 0"]
    A --> B["遍历每个元素 value"]
    B --> C["枚举 2 的幂 power（1 到 2^21）"]
    C --> D{"frequency 中存在 power - value?"}
    D -->|"是"| E["累加对应频次到 result 并对 10^9+7 取模"]
    D -->|"否"| C
    E --> F["将当前 value 频次写入 frequency"]
    F --> B
    B --> Z(["返回方案总数 result"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1711 Count Good Meals.js](./1711%20Count%20Good%20Meals.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-good-meals/description/
 */

/**
 * @param {number[]} deliciousness
 * @return {number}
 */
var countPairs = function(deliciousness) {
  const MOD = 1e9 + 7;
  const frequency = new Map();
  let result = 0;

  for (const value of deliciousness) {
    for (let power = 1; power <= 1 << 21; power <<= 1) {
      const complement = power - value;
      if (frequency.has(complement)) {
        result = (result + frequency.get(complement)) % MOD;
      }
    }
    frequency.set(value, (frequency.get(value) || 0) + 1);
  }

  return result;
};
```

### Go

> 源码：[1711 Count Good Meals.go](./1711%20Count%20Good%20Meals.go)

```go
// @desc see:https://leetcode.com/problems/count-good-meals/description/

func countPairs(deliciousness []int) (ans int) {
	mx := slices.Max(deliciousness) << 1
	const mod int = 1e9 + 7
	cnt := map[int]int{}
	for _, d := range deliciousness {
		for s := 1; s <= mx; s <<= 1 {
			ans = (ans + cnt[s-d]) % mod
		}
		cnt[d]++
	}
	return
}
```

### Rust

> 源码：[1711 Count Good Meals.rs](./1711%20Count%20Good%20Meals.rs)

```rust
// @desc see:https://leetcode.com/problems/count-good-meals/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_pairs(deliciousness: Vec<i32>) -> i32 {
        let max = deliciousness.iter().fold(0, |max, &x| u32::max(max, x.cast_unsigned()));
        let mut result = 0_u32;

        if max != 0 {
            let max_sum = 1_u32 << (32 - max.leading_zeros());
            let mut counts = HashMap::new();

            for x in deliciousness {
                let x = x.cast_unsigned();
                let mut sum = x.next_power_of_two();

                while sum <= max_sum {
                    result += counts.get(&(sum - x)).copied().unwrap_or(0);
                    result = result.checked_sub(1_000_000_007).unwrap_or(result);

                    sum <<= 1;
                }

                counts.entry(x).and_modify(|count| *count += 1).or_insert(1);
            }
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1711](https://leetcode.cn/problems/count-good-meals/description/) · [LeetCode #1711](https://leetcode.com/problems/count-good-meals/description/)。
