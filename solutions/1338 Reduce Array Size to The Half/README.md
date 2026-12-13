# [1338. 数组大小减半 (Reduce Array Size to The Half)](https://leetcode.cn/problems/reduce-array-size-to-the-half/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/reduce-array-size-to-the-half/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reduce-array-size-to-the-half/description/) | 源码：[JavaScript](./1338%20Reduce%20Array%20Size%20to%20The%20Half.js) · [Go](./1338%20Reduce%20Array%20Size%20to%20The%20Half.go) · [Rust](./1338%20Reduce%20Array%20Size%20to%20The%20Half.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>arr</code>。你可以从中选出一个整数集合，并删除这些整数在数组中的每次出现。</p>

<p>返回&nbsp;<strong>至少</strong>&nbsp;能删除数组中的一半整数的整数集合的最小大小。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [3,3,3,3,5,5,5,2,2,7]
<strong>输出：</strong>2
<strong>解释：</strong>选择 {3,7} 使得结果数组为 [5,5,5,2,2]、长度为 5（原数组长度的一半）。
大小为 2 的可行集合有 {3,5},{3,2},{5,2}。
选择 {2,7} 是不可行的，它的结果数组为 [3,3,3,3,5,5,5]，新数组长度大于原数组的二分之一。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [7,7,7,7,7,7]
<strong>输出：</strong>1
<strong>解释：</strong>我们只能选择集合 {7}，结果数组为空。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 10<sup>5</sup></code></li>
	<li><code>arr.length</code>&nbsp;为偶数</li>
	<li><code>1 &lt;= arr[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 排序

> **思考**
>
> 删掉尽量少的不同数值，使剩下的元素不超过一半。贪心应优先删出现最多的值。计数后按频次降序累加，直到覆盖至少一半元素，所用不同值的个数即为答案。

我们可以用哈希表或数组 $\textit{cnt}$ 统计数组 $\textit{arr}$ 中每个数字出现的次数，然后将 $\textit{cnt}$ 中的数字从大到小排序，从大到小遍历 $\textit{cnt}$，每次遍历将当前数字 $x$ 加入答案，并将 $m$ 加上 $x$，如果 $m \geq \frac{n}{2}$，则返回答案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Counting + Sorting

> **Thinking**
>
> Delete as few distinct values as possible so at most half the array remains. The greedy choice is the most frequent remaining value. After counting, we add frequencies in decreasing order until at least half the length is covered; the number of values used is the answer.

We can use a hash table or an array $\textit{cnt}$ to count the occurrences of each number in the array $\textit{arr}$. Then, we sort the numbers in $\textit{cnt}$ in descending order. We traverse $\textit{cnt}$ from largest to smallest, adding the current number $x$ to the answer and adding $x$ to $m$. If $m \geq \frac{n}{2}$, we return the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 arr"]) --> A["哈希表统计各数值出现频次"]
    A --> B["提取频次并按降序排列"]
    B --> C["依次累加频次到 m 并计次数 ans"]
    C --> D{"m ≥ n / 2?"}
    D -->|"否"| C
    D -->|"是"| Z(["返回最少删除集合大小 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1338 Reduce Array Size to The Half.js](./1338%20Reduce%20Array%20Size%20to%20The%20Half.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reduce-array-size-to-the-half/description/
 */

/**
 * @param {number[]} arr
 * @return {number}
 */
function minSetSize(arr) {
    const cnt = new Map();
    for (const v of arr){
        cnt.set(v, (cnt.get(v) ?? 0) + 1);
    }
    let [ans, m] = [
        0,
        0
    ];
    for (const v of Array.from(cnt.values()).sort((a, b)=>b - a)){
        m += v;
        ++ans;
        if (m * 2 >= arr.length) {
            break;
        }
    }
    return ans;
}
```

### Go

> 源码：[1338 Reduce Array Size to The Half.go](./1338%20Reduce%20Array%20Size%20to%20The%20Half.go)

```go
// @desc see:https://leetcode.com/problems/reduce-array-size-to-the-half/description/

func minSetSize(arr []int) (ans int) {
	mx := slices.Max(arr)
	cnt := make([]int, mx+1)
	for _, x := range arr {
		cnt[x]++
	}
	sort.Ints(cnt)
	for i, m := mx, 0; ; i-- {
		if cnt[i] > 0 {
			m += cnt[i]
			ans++
			if m >= len(arr)/2 {
				return
			}
		}
	}
}
```

### Rust

> 源码：[1338 Reduce Array Size to The Half.rs](./1338%20Reduce%20Array%20Size%20to%20The%20Half.rs)

```rust
// @desc see:https://leetcode.com/problems/reduce-array-size-to-the-half/description/

use std::collections::HashMap;

impl Solution {
    pub fn min_set_size(arr: Vec<i32>) -> i32 {
        let n = arr.len();
        let mut counts = HashMap::new();

        for value in arr {
            counts.entry(value).and_modify(|count| *count += 1).or_insert(0);
        }

        let mut count_counts = vec![0; n];

        for count in counts.into_values() {
            count_counts[count] += 1;
        }

        let mut i = n;
        let mut required = n.div_ceil(2);
        let mut result = 0;

        loop {
            let count = i;

            i -= 1;

            let count_count = count_counts[i];
            let total = count * count_count;

            if total >= required {
                result += required.div_ceil(count);

                break;
            }

            required -= total;
            result += count_count;
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1338](https://leetcode.cn/problems/reduce-array-size-to-the-half/description/) · [LeetCode #1338](https://leetcode.com/problems/reduce-array-size-to-the-half/description/)。
