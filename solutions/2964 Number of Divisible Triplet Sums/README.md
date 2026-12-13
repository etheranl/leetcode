# [2964. 可被整除的三元组数量 (Number of Divisible Triplet Sums) 🔒](https://leetcode.cn/problems/number-of-divisible-triplet-sums/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-divisible-triplet-sums/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-divisible-triplet-sums/description/) | 源码：[JavaScript](./2964%20Number%20of%20Divisible%20Triplet%20Sums.js) · [Go](./2964%20Number%20of%20Divisible%20Triplet%20Sums.go) · [Rust](./2964%20Number%20of%20Divisible%20Triplet%20Sums.rs)

## 题目描述

给定一个 <b>下标从 0 开始</b>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>d</code>，请返回满足 <code>i &lt; j &lt; k</code> 且 <code>(nums[i] + nums[j] + nums[k]) % d == 0</code> 的三元组 <code>(i, j, k)</code> 的数量。
<p>&nbsp;</p>

<p><b>示例 1:</b></p>

<pre>
<strong>输入：</strong>nums = [3,3,4,7,8], d = 5
<strong>输出：</strong>3
<strong>解释：</strong>可以被5整除的三元组有：(0, 1, 2),(0, 2, 4),(1, 2, 4)。其他没有其他能被5整除的三元组。因此，答案是3。
</pre>

<p><b>示例 2：</b></p>

<pre>
<strong>输入：</strong>nums = [3,3,3,3], d = 3
<strong>输出：</strong>4
<strong>解释：</strong>这里选择的任何三元组的和都是9，可以被3整除。因此，答案是所有三元组的总数，即4。
</pre>

<p><b>示例 3:</b></p>

<pre>
<strong>输入：</strong>nums = [3,3,3,3], d = 6
<strong>输出：</strong>0
<strong>解释：</strong>这里选择的任何三元组的和都是9，不能被6整除。因此，答案是0。
</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= d &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 枚举

> **思考**
>
> 统计 $i<j<k$ 且和被 $d$ 整除的三元组。 $n$ 中等时 $O(n^3)$ 偏慢，可枚举后两个下标，用哈希表查询已出现的 $\textit{nums}[i] \bmod d$ 的补数。
>
> 先加答案再把 $\textit{nums}[j] \bmod d$ 插入，保证 $i<j<k$。

我们可以用哈希表 $\textit{cnt}$ 记录 $\textit{nums}[i] \bmod d$ 出现的次数，然后枚举 $j$ 和 $k$，计算使得等式 $(\textit{nums}[i] + \textit{nums}[j] + \textit{nums}[k]) \bmod d = 0$ 成立的 $\textit{nums}[i] \bmod d$ 的值，即 $(d - (\textit{nums}[j] + \textit{nums}[k]) \bmod d) \bmod d$，并将其出现次数累加到答案中。然后我们将 $\textit{nums}[j] \bmod d$ 的出现次数加一。继续枚举 $j$ 和 $k$，直到 $j$ 到达数组末尾。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Enumeration

> **Thinking**
>
> Count triples $i<j<k$ whose sum is divisible by $d$. A cubic loop is slow for mid-sized $n$. Enumerate the last two indices and query a map for the complementary $\textit{nums}[i] \bmod d$ already seen.
>
> Add to the answer before inserting $\textit{nums}[j] \bmod d$, so $i<j<k$ is preserved.

We can use a hash table $\textit{cnt}$ to record the occurrence times of $\textit{nums}[i] \bmod d$, then enumerate $j$ and $k$, calculate the value of $\textit{nums}[i] \bmod d$ that makes the equation $(\textit{nums}[i] + \textit{nums}[j] + \textit{nums}[k]) \bmod d = 0$ hold, which is $(d - (\textit{nums}[j] + \textit{nums}[k]) \bmod d) \bmod d$, and accumulate its occurrence times to the answer. Then we increase the occurrence times of $\textit{nums}[j] \bmod d$ by one. Continue to enumerate $j$ and $k$ until $j$ reaches the end of the array.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 d"]) --> A["初始化余数计数表 cnt、ans=0，外层遍历 j"]
    A --> B["内层枚举 k 大于 j，求所需余数 x=(d-(nums[j]+nums[k])%d)%d"]
    B --> C["ans 累加 cnt[x]"]
    C --> D["内层结束后将 nums[j] mod d 计入 cnt"]
    D --> E{"j 遍历结束?"}
    E -->|"否"| A
    E -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2964 Number of Divisible Triplet Sums.js](./2964%20Number%20of%20Divisible%20Triplet%20Sums.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-divisible-triplet-sums/description/
 */

function divisibleTripletCount(nums, d) {
    const n = nums.length;
    const cnt = new Map();
    let ans = 0;
    for(let j = 0; j < n; ++j){
        for(let k = j + 1; k < n; ++k){
            const x = (d - (nums[j] + nums[k]) % d) % d;
            ans += cnt.get(x) || 0;
        }
        cnt.set(nums[j] % d, (cnt.get(nums[j] % d) || 0) + 1);
    }
    return ans;
}
```

### Go

> 源码：[2964 Number of Divisible Triplet Sums.go](./2964%20Number%20of%20Divisible%20Triplet%20Sums.go)

```go
// @desc see:https://leetcode.com/problems/number-of-divisible-triplet-sums/description/

func divisibleTripletCount(nums []int, d int) (ans int) {
	n := len(nums)
	cnt := map[int]int{}
	for j := 0; j < n; j++ {
		for k := j + 1; k < n; k++ {
			x := (d - (nums[j]+nums[k])%d) % d
			ans += cnt[x]
		}
		cnt[nums[j]%d]++
	}
	return
}
```

### Rust

> 源码：[2964 Number of Divisible Triplet Sums.rs](./2964%20Number%20of%20Divisible%20Triplet%20Sums.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-divisible-triplet-sums/description/

use std::collections::HashMap;

impl Solution {
    pub fn divisible_triplet_count(nums: Vec<i32>, d: i32) -> i32 {
        let n = nums.len();
        let d64 = d as i64;
        let mut cnt: HashMap<i64, i32> = HashMap::new();
        let mut ans = 0i32;
        for j in 0..n {
            for k in (j + 1)..n {
                let x = (d64 - (nums[j] as i64 + nums[k] as i64) % d64) % d64;
                if let Some(&c) = cnt.get(&x) {
                    ans += c;
                }
            }
            *cnt.entry(nums[j] as i64 % d64).or_insert(0) += 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2964](https://leetcode.cn/problems/number-of-divisible-triplet-sums/description/) · [LeetCode #2964](https://leetcode.com/problems/number-of-divisible-triplet-sums/description/)。
