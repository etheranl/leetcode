# [2172. 数组的最大与和 (Maximum AND Sum of Array)](https://leetcode.cn/problems/maximum-and-sum-of-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-and-sum-of-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-and-sum-of-array/description/) | 源码：[JavaScript](./2172%20Maximum%20AND%20Sum%20of%20Array.js) · [Go](./2172%20Maximum%20AND%20Sum%20of%20Array.go) · [Rust](./2172%20Maximum%20AND%20Sum%20of%20Array.rs)

## 题目描述

<p>给你一个长度为&nbsp;<code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>numSlots</code>&nbsp;，满足<code>2 * numSlots &gt;= n</code>&nbsp;。总共有&nbsp;<code>numSlots</code>&nbsp;个篮子，编号为&nbsp;<code>1</code>&nbsp;到&nbsp;<code>numSlots</code>&nbsp;。</p>

<p>你需要把所有&nbsp;<code>n</code>&nbsp;个整数分到这些篮子中，且每个篮子 <strong>至多</strong>&nbsp;有 2 个整数。一种分配方案的 <strong>与和</strong>&nbsp;定义为每个数与它所在篮子编号的 <strong>按位与运算</strong>&nbsp;结果之和。</p>

<ul>
	<li>比方说，将数字&nbsp;<code>[1, 3]</code>&nbsp;放入篮子&nbsp;<strong><em><code>1</code></em></strong>&nbsp;中，<code>[4, 6]</code> 放入篮子&nbsp;<strong><em><code>2</code></em></strong>&nbsp;中，这个方案的与和为&nbsp;<code>(1 AND <strong><em>1</em></strong>) + (3 AND <strong><em>1</em></strong>) + (4 AND <em><strong>2</strong></em>) + (6 AND <em><strong>2</strong></em>) = 1 + 1 + 0 + 2 = 4</code>&nbsp;。</li>
</ul>

<p>请你返回将 <code>nums</code>&nbsp;中所有数放入<em>&nbsp;</em><code>numSlots</code>&nbsp;个篮子中的最大与和。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [1,2,3,4,5,6], numSlots = 3
<b>输出：</b>9
<b>解释：</b>一个可行的方案是 [1, 4] 放入篮子 <em><strong>1</strong></em>&nbsp;中，[2, 6] 放入篮子 <strong><em>2</em></strong>&nbsp;中，[3, 5] 放入篮子 <strong><em>3</em></strong> 中。
最大与和为 (1 AND <strong><em>1</em></strong>) + (4 AND <strong><em>1</em></strong>) + (2 AND <strong><em>2</em></strong>) + (6 AND <strong><em>2</em></strong>) + (3 AND <strong><em>3</em></strong>) + (5 AND <em><strong>3</strong></em>) = 1 + 0 + 2 + 2 + 3 + 1 = 9 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [1,3,10,4,7,1], numSlots = 9
<b>输出：</b>24
<b>解释：</b>一个可行的方案是 [1, 1] 放入篮子 <em><strong>1</strong></em> 中，[3] 放入篮子 <em><strong>3</strong></em> 中，[4] 放入篮子 <strong><em>4</em></strong> 中，[7] 放入篮子 <strong><em>7</em></strong> 中，[10] 放入篮子 <strong><em>9</em></strong>&nbsp;中。
最大与和为 (1 AND <strong><em>1</em></strong>) + (1 AND <strong><em>1</em></strong>) + (3 AND <strong><em>3</em></strong>) + (4 AND <strong><em>4</em></strong>) + (7 AND <strong><em>7</em></strong>) + (10 AND <strong><em>9</em></strong>) = 1 + 1 + 3 + 4 + 7 + 8 = 24 。
注意，篮子 2 ，5 ，6 和 8 是空的，这是允许的。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= numSlots &lt;= 9</code></li>
	<li><code>1 &lt;= n &lt;= 2 * numSlots</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 15</code></li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩 + 动态规划

> **思考**
>
> $k$ 个篮子各能放至多两个数，与和为 $\sum(a\mathbin{\&}\textit{slot})$。把每个篮子拆成两个容量为 $1$ 的槽位，槽位编号映射回篮子号。 $k\le 9$，槽位至多 $18$，可用子集 DP。
>
> $f[S]$ 表示已用槽位集合为 $S$ 时的最大与和， $|S|$ 个已放数对应 $\textit{nums}$ 的前缀。枚举 $S$ 中最后占用的槽 $j$，从 $S\setminus\{j\}$ 转移并加上 $\textit{nums}[|S|-1]\mathbin{\&}(j/2+1)$。
>
> 答案为 $f$ 的最大值。

由于每个篮子最多只能放两个数，我们不妨将篮子数乘以 $2$，这样每个篮子最多只能放一个数。

接下来，我们定义 $f[i]$ 表示篮子状态为 $i$ 时的最大与和，其中 $i$ 是一个二进制数，表示每个篮子是否放了数。初始时 $f[0]=0$。

接下来，我们考虑 $f[i]$ 如何进行状态转移。

我们可以枚举 $i$，记 $i$ 的二进制表示中 $1$ 的个数为 $\textit{cnt}$。如果 $\textit{cnt} \gt n$，那么 $i$ 不是一个合法的状态，我们可以直接跳过。否则，我们可以枚举 $i$ 的二进制表示中的每一位 $j$，如果 $i$ 的第 $j$ 位为 $1$，那么我们可以将第 $(\textit{cnt}-1)$ 个数 $\textit{nums}[\textit{cnt}-1]$ 放入第 $j$ 个篮子中，此时有：

$$
f[i] = \max\{f[i], f[i \oplus (1 << j)] + (\textit{nums}[\textit{cnt}-1] \wedge  (j / 2 + 1))\}
$$

其中 $\oplus$ 表示异或运算，而 $\wedge$ 表示按位与运算。

答案为 $\max\{f[i]\}$。

时间复杂度 $O(k 4^k)$，空间复杂度 $O(4^k)$。其中 $k$ 表示篮子的数量，即题目中的 $\textit{numSlots}$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each of $k$ slots holds at most two numbers; the score is $\sum(a\mathbin{\&}\textit{slot})$. Split every basket into two unit slots so a bit mask can mark occupancy. $k\le 9$ gives at most $18$ slots.
>
> $f[S]$ is the best AND-sum using slot set $S$, placing the first $|S|$ numbers. The last occupied slot $j$ transitions from $S\setminus\{j\}$ plus $\textit{nums}[|S|-1]\mathbin{\&}(j/2+1)$.
>
> The answer is the maximum $f$ value.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 numSlots"]) --> A["拆为 m = 2 × numSlots 个槽，初始化 DP 数组 f"]
    A --> B["枚举已占槽位掩码 mask，置 cnt = popcount(mask)"]
    B --> C{"cnt ≤ nums.length?"}
    C -->|"否"| B
    C -->|"是"| D["枚举 mask 中已占槽位 j，所属篮子 ⌊j / 2⌋ + 1"]
    D --> E["f[mask] = max(f[mask], f[mask ^ 2^j] + (nums[cnt-1] & 篮子号))"]
    E --> B
    B -->|"枚举结束"| Z(["返回 max(f)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2172 Maximum AND Sum of Array.js](./2172%20Maximum%20AND%20Sum%20of%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-and-sum-of-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} numSlots
 * @return {number}
 */
function maximumANDSum(nums, numSlots) {
    const n = nums.length;
    const m = numSlots << 1;
    const f = new Array(1 << m).fill(0);
    for(let i = 0; i < 1 << m; ++i){
        const cnt = i.toString(2).split('').filter((c)=>c === '1').length;
        if (cnt > n) {
            continue;
        }
        for(let j = 0; j < m; ++j){
            if ((i >> j & 1) === 1) {
                f[i] = Math.max(f[i], f[i ^ 1 << j] + (nums[cnt - 1] & (j >> 1) + 1));
            }
        }
    }
    let ans = 0;
    for (const x of f){
        ans = Math.max(ans, x);
    }
    return ans;
}
```

### Go

> 源码：[2172 Maximum AND Sum of Array.go](./2172%20Maximum%20AND%20Sum%20of%20Array.go)

```go
// @desc see:https://leetcode.com/problems/maximum-and-sum-of-array/description/

func maximumANDSum(nums []int, numSlots int) int {
	n := len(nums)
	m := numSlots << 1
	f := make([]int, 1<<m)
	for i := range f {
		cnt := bits.OnesCount(uint(i))
		if cnt > n {
			continue
		}
		for j := 0; j < m; j++ {
			if i>>j&1 == 1 {
				f[i] = max(f[i], f[i^(1<<j)]+(nums[cnt-1]&(j/2+1)))
			}
		}
	}
	return slices.Max(f)
}
```

### Rust

> 源码：[2172 Maximum AND Sum of Array.rs](./2172%20Maximum%20AND%20Sum%20of%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-and-sum-of-array/description/

impl Solution {
    fn count_numbers(mut x: u16) -> u8 {
        let mut result = 0;

        while x != 0 {
            let digit = x % 3;

            x /= 3;

            result += digit as u8;
        }

        result
    }

    pub fn maximum_and_sum(nums: Vec<i32>, num_slots: i32) -> i32 {
        let n = nums.len() as u8;
        let num_slots = num_slots.cast_unsigned() as usize;
        let configurations = u16::pow(3, num_slots as _);
        let mut cache = vec![0_u8; usize::from(configurations)].into_boxed_slice();
        let mut result = 0;

        for configuration in 1..configurations {
            let count = Self::count_numbers(configuration);

            if count > n {
                continue;
            }

            let num = nums[usize::from(count - 1)] as u8;
            let mut iter = configuration;
            let mut slot = 1;
            let mut probe = 1;
            let mut max = 0;

            loop {
                let digit = iter % 3;

                iter /= 3;

                if digit != 0 {
                    max = max.max(cache[usize::from(configuration - probe)] + (slot & num));
                }

                if iter == 0 {
                    break;
                }

                slot += 1;
                probe *= 3;
            }

            cache[usize::from(configuration)] = max;

            if count == n {
                result = result.max(max);
            }
        }

        i32::from(result)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2172](https://leetcode.cn/problems/maximum-and-sum-of-array/description/) · [LeetCode #2172](https://leetcode.com/problems/maximum-and-sum-of-array/description/)。
