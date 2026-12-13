# [2578. 最小和分割 (Split With Minimum Sum)](https://leetcode.cn/problems/split-with-minimum-sum/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/split-with-minimum-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/split-with-minimum-sum/description/) | 源码：[JavaScript](./2578%20Split%20With%20Minimum%20Sum.js) · [Go](./2578%20Split%20With%20Minimum%20Sum.go) · [Rust](./2578%20Split%20With%20Minimum%20Sum.rs)

## 题目描述

<p>给你一个正整数&nbsp;<code>num</code>&nbsp;，请你将它分割成两个非负整数&nbsp;<code>num1</code> 和&nbsp;<code>num2</code>&nbsp;，满足：</p>

<ul>
	<li><code>num1</code> 和&nbsp;<code>num2</code>&nbsp;直接连起来，得到&nbsp;<code>num</code>&nbsp;各数位的一个排列。
    <ul>
    	<li>换句话说，<code>num1</code> 和&nbsp;<code>num2</code>&nbsp;中所有数字出现的次数之和等于&nbsp;<code>num</code>&nbsp;中所有数字出现的次数。</li>
    </ul>
    </li>
    <li><code>num1</code> 和&nbsp;<code>num2</code>&nbsp;可以包含前导 0 。</li>

</ul>

<p>请你返回&nbsp;<code>num1</code> 和 <code>num2</code>&nbsp;可以得到的和的 <strong>最小</strong> 值。</p>

<p><strong>注意：</strong></p>

<ul>
	<li><code>num</code>&nbsp;保证没有前导 0 。</li>
	<li><code>num1</code> 和&nbsp;<code>num2</code>&nbsp;中数位顺序可以与&nbsp;<code>num</code>&nbsp;中数位顺序不同。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>num = 4325
<b>输出：</b>59
<b>解释：</b>我们可以将 4325 分割成 <code>num1 </code>= 24 和 <code>num2 </code>= 35 ，和为 59 ，59 是最小和。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>num = 687
<b>输出：</b>75
<b>解释：</b>我们可以将 687 分割成 <code>num1</code> = 68 和 <code>num2 </code>= 7 ，和为最优值 75 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>10 &lt;= num &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 贪心

> **思考**
>
> 把 $\textit{num}$ 的数位分成两个整数，使二者之和最小。高位应尽量小，故较小的数位应轮流放到两个数的高位。
>
> 统计 $0$– $9$ 的次数后，从小到大交替接到两个数的末尾，等价于让两个数的位数尽量接近且高位都尽量小。

我们先用哈希表或数组 $\textit{cnt}$ 统计 $\textit{num}$ 中各个数字出现的次数，用变量 $n$ 记录 $\textit{num}$ 的位数。

接下来，枚举 $\textit{nums}$ 所有位数 $i$，将 $\textit{cnt}$ 中的数字按照从小到大的顺序交替地分配给 $\textit{num1}$ 和 $\textit{num2}$，记录在一个长度为 $2$ 的数组 $\textit{ans}$ 中。最后，返回 $\textit{ans}$ 中的两个数之和即可。

时间复杂度 $O(n)$，空间复杂度 $O(C)$。其中 $n$ 为 $\textit{num}$ 的位数；而 $C$ 为 $\textit{num}$ 中不同数字的个数，本题中 $C \leq 10$。

## Solution Explanation (English)

### Solution 1: Counting + Greedy

> **Thinking**
>
> Split the digits of $\textit{num}$ into two integers whose sum is minimized. High places should be small, so the cheapest digits should fill those places on both numbers in turn.
>
> After counting digits $0$– $9$, append them in increasing order alternately to the two numbers, keeping their lengths close and their leading digits small.

First, we use a hash table or array $\textit{cnt}$ to count the occurrences of each digit in $\textit{num}$, and use a variable $n$ to record the number of digits in $\textit{num}$.

Next, we enumerate all the digits $i$ in $\textit{nums}$, and alternately allocate the digits in $\textit{cnt}$ to $\textit{num1}$ and $\textit{num2}$ in ascending order, recording them in an array $\textit{ans}$ of length $2$. Finally, we return the sum of the two numbers in $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(C)$, where $n$ is the number of digits in $\textit{num}$; and $C$ is the number of different digits in $\textit{num}$, in this problem, $C \leq 10$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 num"]) --> A["拆位统计 0 至 9 出现次数 cnt 及位数 n"]
    A --> B["初始化两数 a=0、b=0 与数字扫描指针 j=0"]
    B --> C{"已放置数位 i 小于总位数 n?"}
    C -->|"是"| D["递增 j 找到首个 cnt[j] 大于 0 的最小数字"]
    D --> E["按 i 奇偶轮流拼入 a 或 b 末尾并减 cnt[j]"]
    E --> C
    C -->|"否"| Z(["返回最小分割和 a + b"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2578 Split With Minimum Sum.js](./2578%20Split%20With%20Minimum%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/split-with-minimum-sum/description/
 */

/**
 * @param {number} num
 * @return {number}
 */
function splitNum(num) {
    const cnt = Array(10).fill(0);
    let n = 0;
    for(; num > 0; num = Math.floor(num / 10)){
        ++cnt[num % 10];
        ++n;
    }
    const ans = Array(2).fill(0);
    for(let i = 0, j = 0; i < n; ++i){
        while(cnt[j] === 0){
            ++j;
        }
        --cnt[j];
        ans[i & 1] = ans[i & 1] * 10 + j;
    }
    return ans[0] + ans[1];
}
```

### Go

> 源码：[2578 Split With Minimum Sum.go](./2578%20Split%20With%20Minimum%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/split-with-minimum-sum/description/

func splitNum(num int) int {
	cnt := [10]int{}
	n := 0
	for ; num > 0; num /= 10 {
		cnt[num%10]++
		n++
	}
	ans := [2]int{}
	for i, j := 0, 0; i < n; i++ {
		for cnt[j] == 0 {
			j++
		}
		cnt[j]--
		ans[i&1] = ans[i&1]*10 + j
	}
	return ans[0] + ans[1]
}
```

### Rust

> 源码：[2578 Split With Minimum Sum.rs](./2578%20Split%20With%20Minimum%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/split-with-minimum-sum/description/

impl Solution {
    pub fn split_num(mut num: i32) -> i32 {
        let mut cnt = vec![0; 10];
        let mut n = 0;

        while num != 0 {
            cnt[(num as usize) % 10] += 1;
            num /= 10;
            n += 1;
        }

        let mut ans = vec![0; 2];
        let mut j = 0;
        for i in 0..n {
            while cnt[j] == 0 {
                j += 1;
            }
            cnt[j] -= 1;

            ans[i & 1] = ans[i & 1] * 10 + (j as i32);
        }

        ans[0] + ans[1]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2578](https://leetcode.cn/problems/split-with-minimum-sum/description/) · [LeetCode #2578](https://leetcode.com/problems/split-with-minimum-sum/description/)。
