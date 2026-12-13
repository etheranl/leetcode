# [898. 子数组按位或操作 (Bitwise ORs of Subarrays)](https://leetcode.cn/problems/bitwise-ors-of-subarrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/bitwise-ors-of-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/bitwise-ors-of-subarrays/description/) | 源码：[JavaScript](./898%20Bitwise%20ORs%20of%20Subarrays.js) · [Go](./898%20Bitwise%20ORs%20of%20Subarrays.go) · [Rust](./898%20Bitwise%20ORs%20of%20Subarrays.rs)

## 题目描述

<p>给定一个整数数组<meta charset="UTF-8" />&nbsp;<code>arr</code>，返回所有&nbsp;<code>arr</code>&nbsp;的非空子数组的不同按位或的数量。</p>

<p>子数组的按位或是子数组中每个整数的按位或。含有一个整数的子数组的按位或就是该整数。</p>

<p><strong>子数组</strong> 是数组内连续的非空元素序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [0]
<strong>输出：</strong>1
<strong>解释：</strong>
只有一个可能的结果 0 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,1,2]
<strong>输出：</strong>3
<strong>解释：</strong>
可能的子数组为 [1]，[1]，[2]，[1, 1]，[1, 2]，[1, 1, 2]。
产生的结果为 1，1，2，1，3，3 。
有三个唯一值，所以答案是 3 。
</pre>

<p><strong>示例&nbsp;3：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,2,4]
<strong>输出：</strong>6
<strong>解释：</strong>
可能的结果是 1，2，3，4，6，以及 7 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong><meta charset="UTF-8" /></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= nums[i]&nbsp;&lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 统计所有子数组按位或的不同结果。 $n\le 5\cdot 10^4$，枚举子数组是平方级。以 $i$ 结尾的或值集合，等于「上一结尾集合中每个值或上 $\textit{arr}[i]$」再并上 $\{\textit{arr}[i]\}$。
>
> 或运算只增不减，以 $i$ 结尾的不同或值至多 $O(\log A)$ 个。用集合滚动这些值，并入全局集合后取其大小。

题目求的是子数组按位或操作的结果的数量，如果我们枚举子数组的结束位置 $i$，那么以 $i-1$ 结尾的子数组按位或操作的结果的数量最多不超过 $32$ 个。这是因为，按位或是一个单调递增的操作。

因此，我们用一个哈希表 $\textit{ans}$ 记录所有子数组按位或操作的结果，用一个哈希表 $s$ 记录以当前元素结尾的子数组按位或操作的结果，初始时 $s$ 只包含一个元素 $0$。

接下来，我们枚举子数组的结束位置 $i$，那么以 $i$ 结尾的子数组按位或操作的结果，是以 $i-1$ 结尾的子数组按位或操作的结果与 $a[i]$ 进行按位或操作的结果的集合，再加上 $a[i]$ 本身。我们用一个哈希表 $t$ 记录以 $i$ 结尾的子数组按位或操作的结果，然后我们更新 $s = t$，并将 $t$ 中的所有元素加入 $\textit{ans}$。

最终，我们返回哈希表 $\textit{ans}$ 中元素的数量即可。

时间复杂度 $O(n \log M)$，空间复杂度 $O(n \log M)$。其中 $n$ 和 $M$ 分别为数组长度和数组中元素的最大值。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Count distinct bitwise ORs of all subarrays. $n\le 5\cdot 10^4$ forbids enumerating subarrays. The OR-set ending at $i$ is $\{y\lor \textit{arr}[i]\}$ over the previous set, plus $\{\textit{arr}[i]\}$.
>
> OR only sets bits, so that set has size $O(\log A)$. Roll it with a hash set and union into a global set whose size is the answer.

The problem asks for the number of unique bitwise OR operations results of subarrays. If we enumerate the end position $i$ of the subarray, the number of bitwise OR operations results of the subarray ending at $i-1$ does not exceed $32$. This is because the bitwise OR operation is a monotonically increasing operation.

Therefore, we use a hash table $\textit{ans}$ to record all the results of the bitwise OR operations of subarrays, and a hash table $s$ to record the results of the bitwise OR operations of subarrays ending with the current element. Initially, $s$ only contains one element $0$.

Next, we enumerate the end position $i$ of the subarray. The result of the bitwise OR operation of the subarray ending at $i$ is the set of results of the bitwise OR operation of the subarray ending at $i-1$ and $a[i]$, plus $a[i]$ itself. We use a hash table $t$ to record the results of the bitwise OR operation of the subarray ending at $i$, then we update $s = t$, and add all elements in $t$ to $\textit{ans}$.

Finally, we return the number of elements in the hash table $\textit{ans}$.

The time complexity is $O(n \log M)$, and the space complexity is $O(n \log M)$, where $n$ and $M$ are the length of the array and the maximum value in the array, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr，设全局集合 ans 与滚动集合 s"]) --> A["遍历元素 x"]
    A --> B["初始化新集合 t = {x}"]
    B --> C["将 s 中每个旧结果 y 计算 x 按位或 y 加入 t"]
    C --> D["更新 s = t，并将 t 全部并入 ans"]
    D --> E{"是否遍历完 arr?"}
    E -->|"否"| A
    E -->|"是"| Z(["返回不同按位或结果数 ans.size"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[898 Bitwise ORs of Subarrays.js](./898%20Bitwise%20ORs%20of%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/bitwise-ors-of-subarrays/description/
 */

/**
 * @param {number[]} arr
 * @return {number}
 */
function subarrayBitwiseORs(arr) {
    const ans = new Set();
    const s = new Set();
    for (const x of arr){
        const t = new Set([
            x
        ]);
        for (const y of s){
            t.add(x | y);
        }
        s.clear();
        for (const y of t){
            ans.add(y);
            s.add(y);
        }
    }
    return ans.size;
}
```

### Go

> 源码：[898 Bitwise ORs of Subarrays.go](./898%20Bitwise%20ORs%20of%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/bitwise-ors-of-subarrays/description/

func subarrayBitwiseORs(arr []int) int {
	ans := map[int]bool{}
	s := map[int]bool{}
	for _, x := range arr {
		t := map[int]bool{x: true}
		for y := range s {
			t[x|y] = true
		}
		for y := range t {
			ans[y] = true
		}
		s = t
	}
	return len(ans)
}
```

### Rust

> 源码：[898 Bitwise ORs of Subarrays.rs](./898%20Bitwise%20ORs%20of%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/bitwise-ors-of-subarrays/description/

use std::collections::HashSet;
use std::mem;

impl Solution {
    pub fn subarray_bitwise_o_rs(arr: Vec<i32>) -> i32 {
        let mut result = HashSet::<i32>::new();
        let mut prev = HashSet::new();
        let mut current = HashSet::new();

        for &num in &arr {
            // Calculate subarrays ends with `num`.

            for &x in &prev {
                current.insert(x | num);
            }

            current.insert(num);

            // Add current results to `result`.

            result.extend(&current);

            // Next iteration.

            mem::swap(&mut prev, &mut current);

            current.clear();
        }

        result.len() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #898](https://leetcode.cn/problems/bitwise-ors-of-subarrays/description/) · [LeetCode #898](https://leetcode.com/problems/bitwise-ors-of-subarrays/description/)。
