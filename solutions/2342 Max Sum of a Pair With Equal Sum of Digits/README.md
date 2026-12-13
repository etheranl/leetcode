# [2342. 数位和相等数对的最大和 (Max Sum of a Pair With Equal Sum of Digits)](https://leetcode.cn/problems/max-sum-of-a-pair-with-equal-sum-of-digits/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/max-sum-of-a-pair-with-equal-sum-of-digits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/max-sum-of-a-pair-with-equal-sum-of-digits/description/) | 源码：[JavaScript](./2342%20Max%20Sum%20of%20a%20Pair%20With%20Equal%20Sum%20of%20Digits.js) · [Go](./2342%20Max%20Sum%20of%20a%20Pair%20With%20Equal%20Sum%20of%20Digits.go) · [Rust](./2342%20Max%20Sum%20of%20a%20Pair%20With%20Equal%20Sum%20of%20Digits.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的数组 <code>nums</code> ，数组中的元素都是 <strong>正</strong> 整数。请你选出两个下标 <code>i</code> 和 <code>j</code>（<code>i != j</code>），且 <code>nums[i]</code> 的数位和 与&nbsp; <code>nums[j]</code> 的数位和相等。</p>

<p>请你找出所有满足条件的下标 <code>i</code> 和 <code>j</code> ，找出并返回<em> </em><code>nums[i] + nums[j]</code><em> </em>可以得到的 <strong>最大值</strong><em>。</em>如果不存在这样的下标对，返回 -1。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [18,43,36,13,7]
<strong>输出：</strong>54
<strong>解释：</strong>满足条件的数对 (i, j) 为：
- (0, 2) ，两个数字的数位和都是 9 ，相加得到 18 + 36 = 54 。
- (1, 4) ，两个数字的数位和都是 7 ，相加得到 43 + 7 = 50 。
所以可以获得的最大和是 54 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [10,12,19,14]
<strong>输出：</strong>-1
<strong>解释：</strong>不存在满足条件的数对，返回 -1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 要在数位和相同的数中选两个使和最大。 $n \le 10^5$，不能两两比较。同一数位和只需记住迄今最大值。
>
> 遍历时算出数位和 $x$，若 $x$ 已有记录则用「记录值 $+\,v$」更新答案，再把记录改成更大的那个。数位和不超过 $81$，也可用数组代替哈希表。

我们可以用一个哈希表 $d$ 记录每个数位和对应的最大值，初始化一个答案变量 $\textit{ans} = -1$。

接下来，我们遍历数组 $\textit{nums}$，对于每个数 $v$，我们计算它的数位和 $x$，如果 $x$ 在哈希表 $d$ 中存在，那么我们就更新答案 $\textit{ans} = \max(\textit{ans}, d[x] + v)$。然后更新哈希表 $d[x] = \max(d[x], v)$。

最后返回答案 $\textit{ans}$ 即可。

由于 $\textit{nums}$ 中的元素最大为 $10^9$，因此数位和最大为 $9 \times 9 = 81$，我们可以直接定义一个长度为 $100$ 的数组 $d$ 来代替哈希表。

时间复杂度 $O(n \log M)$，空间复杂度 $O(D)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $M$ 和 $D$ 分别是数组 $\textit{nums}$ 中的元素的最大值和数位和的最大值。本题中 $M \leq 10^9$， $D \leq 81$。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> We want the maximum sum of two numbers with the same digit sum. $n \le 10^5$ forbids pairwise checks. Each digit sum only needs the best value seen so far.
>
> On value $v$ with digit sum $x$, if $x$ is known, update the answer with that record plus $v$, then store $\max(\textit{record}, v)$. Digit sums are at most $81$, so an array may replace the map.

We can use a hash table $d$ to record the maximum value corresponding to each digit sum, and initialize an answer variable $\textit{ans} = -1$.

Next, we traverse the array $\textit{nums}$. For each number $v$, we calculate its digit sum $x$. If $x$ exists in the hash table $d$, then we update the answer $\textit{ans} = \max(\textit{ans}, d[x] + v)$. Then update the hash table $d[x] = \max(d[x], v)$.

Finally, return the answer $\textit{ans}$.

Since the maximum element in $\textit{nums}$ is $10^9$, the maximum digit sum is $9 \times 9 = 81$. We can directly define an array $d$ of length $100$ to replace the hash table.

The time complexity is $O(n \log M)$, and the space complexity is $O(D)$, where $n$ is the length of the array $\textit{nums}$, and $M$ and $D$ are the maximum value of the elements in the array $\textit{nums}$ and the maximum value of the digit sum, respectively. In this problem, $M \leq 10^9$, $D \leq 81$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化数位和最大值表 d 与 ans = -1"]
    A --> B["遍历元素 v, 计算其各位数字之和 x"]
    B --> C{"d[x] 已有记录?"}
    C -->|"是"| D["用 d[x] + v 更新最大数对和 ans"]
    C -->|"否"| E["用 max(d[x], v) 更新 d[x]"]
    D --> E
    E -->|"继续遍历"| B
    E -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2342 Max Sum of a Pair With Equal Sum of Digits.js](./2342%20Max%20Sum%20of%20a%20Pair%20With%20Equal%20Sum%20of%20Digits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/max-sum-of-a-pair-with-equal-sum-of-digits/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maximumSum(nums) {
    const d = Array(100).fill(0);
    let ans = -1;
    for (const v of nums){
        let x = 0;
        for(let y = v; y; y = y / 10 | 0){
            x += y % 10;
        }
        if (d[x]) {
            ans = Math.max(ans, d[x] + v);
        }
        d[x] = Math.max(d[x], v);
    }
    return ans;
}
```

### Go

> 源码：[2342 Max Sum of a Pair With Equal Sum of Digits.go](./2342%20Max%20Sum%20of%20a%20Pair%20With%20Equal%20Sum%20of%20Digits.go)

```go
// @desc see:https://leetcode.com/problems/max-sum-of-a-pair-with-equal-sum-of-digits/description/

func maximumSum(nums []int) int {
	d := [100]int{}
	ans := -1
	for _, v := range nums {
		x := 0
		for y := v; y > 0; y /= 10 {
			x += y % 10
		}
		if d[x] > 0 {
			ans = max(ans, d[x]+v)
		}
		d[x] = max(d[x], v)
	}
	return ans
}
```

### Rust

> 源码：[2342 Max Sum of a Pair With Equal Sum of Digits.rs](./2342%20Max%20Sum%20of%20a%20Pair%20With%20Equal%20Sum%20of%20Digits.rs)

```rust
// @desc see:https://leetcode.com/problems/max-sum-of-a-pair-with-equal-sum-of-digits/description/

impl Solution {
    pub fn maximum_sum(nums: Vec<i32>) -> i32 {
        let mut d = vec![0; 100];
        let mut ans = -1;

        for &v in nums.iter() {
            let mut x: usize = 0;
            let mut y = v;
            while y > 0 {
                x += (y % 10) as usize;
                y /= 10;
            }
            if d[x] > 0 {
                ans = ans.max(d[x] + v);
            }
            d[x] = d[x].max(v);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2342](https://leetcode.cn/problems/max-sum-of-a-pair-with-equal-sum-of-digits/description/) · [LeetCode #2342](https://leetcode.com/problems/max-sum-of-a-pair-with-equal-sum-of-digits/description/)。
