# [2913. 子数组不同元素数目的平方和 I (Subarrays Distinct Element Sum of Squares I)](https://leetcode.cn/problems/subarrays-distinct-element-sum-of-squares-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/subarrays-distinct-element-sum-of-squares-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/subarrays-distinct-element-sum-of-squares-i/description/) | 源码：[JavaScript](./2913%20Subarrays%20Distinct%20Element%20Sum%20of%20Squares%20I.js) · [Go](./2913%20Subarrays%20Distinct%20Element%20Sum%20of%20Squares%20I.go) · [Rust](./2913%20Subarrays%20Distinct%20Element%20Sum%20of%20Squares%20I.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>定义 <code>nums</code>&nbsp;一个子数组的 <strong>不同计数</strong>&nbsp;值如下：</p>

<ul>
	<li>令&nbsp;<code>nums[i..j]</code>&nbsp;表示 <code>nums</code> 中所有下标在 <code>i</code> 到 <code>j</code> 范围内的元素构成的子数组（满足 <code>0 &lt;= i &lt;= j &lt; nums.length</code> ），那么我们称子数组&nbsp;<code>nums[i..j]</code>&nbsp;中不同值的数目为&nbsp;<code>nums[i..j]</code>&nbsp;的不同计数。</li>
</ul>

<p>请你返回 <code>nums</code>&nbsp;中所有子数组的 <strong>不同计数</strong>&nbsp;的 <strong>平方</strong>&nbsp;和。</p>

<p>子数组指的是一个数组里面一段连续 <strong>非空</strong>&nbsp;的元素序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,1]
<b>输出：</b>15
<b>解释：</b>六个子数组分别为：
[1]: 1 个互不相同的元素。
[2]: 1 个互不相同的元素。
[1]: 1 个互不相同的元素。
[1,2]: 2 个互不相同的元素。
[2,1]: 2 个互不相同的元素。
[1,2,1]: 2 个互不相同的元素。
所有不同计数的平方和为 1<sup>2</sup> + 1<sup>2</sup> + 1<sup>2</sup> + 2<sup>2</sup> + 2<sup>2</sup> + 2<sup>2</sup> = 15 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [2,2]
<b>输出：3</b>
<strong>解释：</strong>三个子数组分别为：
[2]: 1 个互不相同的元素。
[2]: 1 个互不相同的元素。
[2,2]: 1 个互不相同的元素。
所有不同计数的平方和为 1<sup>2</sup> + 1<sup>2</sup> + 1<sup>2</sup> = 3 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 要求和 $\sum \textit{distinct}(\textit{sub})^2$。 $n \le 100$，枚举全部 $O(n^2)$ 个子数组即可。固定左端 $i$，向右扩展 $j$ 时用集合累积出现过的值，每次把 $|s|^2$ 加入答案。
>
> 值域同样不超过 $100$，集合操作廉价。无需更复杂的贡献公式。

我们可以枚举子数组的左端点下标 $i$，对于每个 $i$，我们在 $[i, n)$ 的范围内枚举子数组的右端点下标 $j$，并统计 $\textit{nums}[j]$ 的值，将其加入到集合 $s$ 中，记 $s$ 的大小为 $\textit{cnt}$，那么 $\textit{nums}[i..j]$ 的不同计数为 $\textit{cnt}$，将其平方后加入到答案中。

枚举结束后，返回答案即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> We need $\sum \textit{distinct}(\textit{sub})^2$. $n \le 100$ lets us enumerate all $O(n^2)$ subarrays. Fix the left end $i$ and extend $j$ while inserting into a set, adding $|s|^2$ each time.
>
> The value domain is also at most $100$, so set operations are cheap. A closed-form contribution is unnecessary.

We can enumerate the left endpoint index $i$ of the subarray, and for each $i$, we enumerate the right endpoint index $j$ in the range $[i, n)$, and calculate the distinct count of $\textit{nums}[i..j]$ by adding the count of $\textit{nums}[j]$ to a set $s$, and then taking the square of the size of $s$ as the contribution of $\textit{nums}[i..j]$ to the answer.

After the enumeration, we return the answer.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 ans=0 并枚举左端 i"]
    A --> B["重置频次数组 s 与不同计数 cnt=0"]
    B --> C["向右扩展右端 j 读入 x"]
    C --> D{"s[x] 自增后等于 1?"}
    D -->|"是"| E["不同元素数 cnt 加 1"]
    D -->|"否"| F["累加平方贡献 ans += cnt * cnt"]
    E --> F
    F --> Z(["所有子数组统计完毕返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2913 Subarrays Distinct Element Sum of Squares I.js](./2913%20Subarrays%20Distinct%20Element%20Sum%20of%20Squares%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/subarrays-distinct-element-sum-of-squares-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function sumCounts(nums) {
    let ans = 0;
    const n = nums.length;
    for(let i = 0; i < n; ++i){
        const s = Array(101).fill(0);
        let cnt = 0;
        for (const x of nums.slice(i)){
            if (++s[x] === 1) {
                ++cnt;
            }
            ans += cnt * cnt;
        }
    }
    return ans;
}
```

### Go

> 源码：[2913 Subarrays Distinct Element Sum of Squares I.go](./2913%20Subarrays%20Distinct%20Element%20Sum%20of%20Squares%20I.go)

```go
// @desc see:https://leetcode.com/problems/subarrays-distinct-element-sum-of-squares-i/description/

func sumCounts(nums []int) (ans int) {
	for i := range nums {
		s := [101]int{}
		cnt := 0
		for _, x := range nums[i:] {
			s[x]++
			if s[x] == 1 {
				cnt++
			}
			ans += cnt * cnt
		}
	}
	return
}
```

### Rust

> 源码：[2913 Subarrays Distinct Element Sum of Squares I.rs](./2913%20Subarrays%20Distinct%20Element%20Sum%20of%20Squares%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/subarrays-distinct-element-sum-of-squares-i/description/

impl Solution {
    pub fn sum_counts(nums: Vec<i32>) -> i32 {
        let mut ans = 0;
        for i in 0..nums.len() {
            let mut s = [false; 101];
            let mut cnt = 0;
            for &x in &nums[i..] {
                if !s[x as usize] {
                    s[x as usize] = true;
                    cnt += 1;
                }
                ans += cnt * cnt;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2913](https://leetcode.cn/problems/subarrays-distinct-element-sum-of-squares-i/description/) · [LeetCode #2913](https://leetcode.com/problems/subarrays-distinct-element-sum-of-squares-i/description/)。
