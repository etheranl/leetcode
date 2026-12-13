# [888. 公平的糖果交换 (Fair Candy Swap)](https://leetcode.cn/problems/fair-candy-swap/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/fair-candy-swap/description/) · [LeetCode 英文题面](https://leetcode.com/problems/fair-candy-swap/description/) | 源码：[JavaScript](./888%20Fair%20Candy%20Swap.js) · [Go](./888%20Fair%20Candy%20Swap.go) · [Rust](./888%20Fair%20Candy%20Swap.rs)

## 题目描述

<p>爱丽丝和鲍勃拥有不同总数量的糖果。给你两个数组 <code>aliceSizes</code> 和 <code>bobSizes</code> ，<code>aliceSizes[i]</code> 是爱丽丝拥有的第 <code>i</code> 盒糖果中的糖果数量，<code>bobSizes[j]</code> 是鲍勃拥有的第 <code>j</code> 盒糖果中的糖果数量。</p>

<p>两人想要互相交换一盒糖果，这样在交换之后，他们就可以拥有相同总数量的糖果。一个人拥有的糖果总数量是他们每盒糖果数量的总和。</p>

<p>返回一个整数数组 <code>answer</code>，其中 <code>answer[0]</code> 是爱丽丝必须交换的糖果盒中的糖果的数目，<code>answer[1]</code> 是鲍勃必须交换的糖果盒中的糖果的数目。如果存在多个答案，你可以返回其中 <strong>任何一个</strong> 。题目测试用例保证存在与输入对应的答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>aliceSizes = [1,1], bobSizes = [2,2]
<strong>输出：</strong>[1,2]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>aliceSizes = [1,2], bobSizes = [2,3]
<strong>输出：</strong>[1,2]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>aliceSizes = [2], bobSizes = [1,3]
<strong>输出：</strong>[2,3]
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>aliceSizes = [1,2,5], bobSizes = [2,4]
<strong>输出：</strong>[5,4]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= aliceSizes.length, bobSizes.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= aliceSizes[i], bobSizes[j] &lt;= 10<sup>5</sup></code></li>
	<li>爱丽丝和鲍勃的糖果总数量不同。</li>
	<li>题目数据保证对于给定的输入至少存在一个有效答案。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 各换一盒使两人糖数相等。设爱丽丝拿出 $a$、鲍勃拿出 $b$，则 $a-b$ 等于总差的一半。 $n\le 10^4$，对每个 $a$ 扫描鲍勃会平方。
>
> 把鲍勃的盒重放入集合，枚举 $a$ 查 $a-\textit{diff}$ 是否存在。题目保证有解。

我们可以先计算出爱丽丝和鲍勃的糖果总数之差，除以二得到需要交换的糖果数之差 $\textit{diff}$，用一个哈希表 $s$ 存储鲍勃的糖果盒中的糖果数，然后遍历爱丽丝的糖果盒，对于每个糖果数 $a$，我们判断 $a - \textit{diff}$ 是否在哈希表 $s$ 中，如果存在，说明找到了一组答案，返回即可。

时间复杂度 $O(m + n)$，空间复杂度 $O(n)$。其中 $m$ 和 $n$ 分别是爱丽丝和鲍勃的糖果盒的数量。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Each gives one box so totals become equal. If Alice gives $a$ and Bob $b$, then $a-b$ is half the total difference. $n\le 10^4$, so scanning Bob for every $a$ is quadratic.
>
> Put Bob’s sizes in a set and, for each $a$, test whether $a-\textit{diff}$ exists. A solution is guaranteed.

We can first calculate the difference in the total number of candies between Alice and Bob, divide it by two to get the difference in the number of candies to be exchanged $\textit{diff}$, and use a hash table $s$ to store the number of candies in Bob's candy boxes. Then, we traverse Alice's candy boxes, and for each candy count $a$, we check if $a - \textit{diff}$ is in the hash table $s$. If it exists, it means we have found a valid answer, and we return it.

The time complexity is $O(m + n)$, and the space complexity is $O(n)$, where $m$ and $n$ are the number of candy boxes Alice and Bob have, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 aliceSizes 与 bobSizes"]) --> A["计算总和差的一半 diff = (sumA - sumB) / 2"]
    A --> B["将 bobSizes 全部元素存入哈希集合 s"]
    B --> C["遍历爱丽丝糖果盒大小 a"]
    C --> D{"哈希集合 s 中存在 a - diff?"}
    D -->|"是"| Z(["返回交换方案 [a, a - diff]"])
    D -->|"否"| C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[888 Fair Candy Swap.js](./888%20Fair%20Candy%20Swap.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/fair-candy-swap/description/
 */

/**
 * @param {number[]} aliceSizes
 * @param {number[]} bobSizes
 * @return {number[]}
 */
function fairCandySwap(aliceSizes, bobSizes) {
    const s1 = aliceSizes.reduce((acc, cur)=>acc + cur, 0);
    const s2 = bobSizes.reduce((acc, cur)=>acc + cur, 0);
    const diff = s1 - s2 >> 1;
    const s = new Set(bobSizes);
    for (const a of aliceSizes){
        const b = a - diff;
        if (s.has(b)) {
            return [
                a,
                b
            ];
        }
    }
    return [];
}
```

### Go

> 源码：[888 Fair Candy Swap.go](./888%20Fair%20Candy%20Swap.go)

```go
// @desc see:https://leetcode.com/problems/fair-candy-swap/description/

func fairCandySwap(aliceSizes []int, bobSizes []int) []int {
	s1, s2 := 0, 0
	s := map[int]bool{}
	for _, a := range aliceSizes {
		s1 += a
	}
	for _, b := range bobSizes {
		s2 += b
		s[b] = true
	}
	diff := (s1 - s2) / 2
	for _, a := range aliceSizes {
		if b := a - diff; s[b] {
			return []int{a, b}
		}
	}
	return nil
}
```

### Rust

> 源码：[888 Fair Candy Swap.rs](./888%20Fair%20Candy%20Swap.rs)

```rust
// @desc see:https://leetcode.com/problems/fair-candy-swap/description/

use std::collections::HashSet;

impl Solution {
    pub fn fair_candy_swap(alice_sizes: Vec<i32>, bob_sizes: Vec<i32>) -> Vec<i32> {
        let alice_total = alice_sizes.iter().sum::<i32>();
        let bob_total = bob_sizes.iter().sum::<i32>();
        let diff = (bob_total - alice_total) / 2;
        let alice_sizes = alice_sizes.into_iter().collect::<HashSet<_>>();

        bob_sizes
            .into_iter()
            .find_map(|bob_size| {
                let alice_size = bob_size - diff;

                alice_sizes.contains(&alice_size).then(|| vec![alice_size, bob_size])
            })
            .unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #888](https://leetcode.cn/problems/fair-candy-swap/description/) · [LeetCode #888](https://leetcode.com/problems/fair-candy-swap/description/)。
