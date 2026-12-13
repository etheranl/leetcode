# [3811. 交替按位异或分割的数目 (Number of Alternating XOR Partitions)](https://leetcode.cn/problems/number-of-alternating-xor-partitions/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-alternating-xor-partitions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-alternating-xor-partitions/description/) | 源码：[JavaScript](./3811%20Number%20of%20Alternating%20XOR%20Partitions.js) · [Go](./3811%20Number%20of%20Alternating%20XOR%20Partitions.go) · [Rust](./3811%20Number%20of%20Alternating%20XOR%20Partitions.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 以及两个 <strong>互不相同</strong> 的整数 <code>target1</code> 和 <code>target2</code>。</p>

<p><code>nums</code> 的一个 <strong>分割</strong> 是指将其划分为一个或多个 <strong>连续且非空</strong> 的块，这些块在不重叠的情况下覆盖整个数组。</p>

<p>如果一个分割中各块元素的 <strong>按位异或</strong>&nbsp;结果在 <code>target1</code> 和 <code>target2</code> 之间 <strong>交替</strong> 出现，且以 <code>target1</code> 开始，则称该分割是 <strong>有效的</strong>。</p>

<p>形式上，对于块 <code>b1</code>, <code>b2</code>, ... ：</p>

<ul>
	<li><code>XOR(b1) = target1</code></li>
	<li><code>XOR(b2) = target2</code>（如果存在）</li>
	<li><code>XOR(b3) = target1</code>，以此类推。</li>
</ul>

<p>返回 <code>nums</code> 的有效分割方案数，结果对 <code>10<sup>9</sup> + 7</code> 取余。</p>

<p><strong>注意：</strong> 如果单个块的 <b>按位异或&nbsp;</b>结果等于 <code>target1</code>，则该分割也是有效的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,3,1,4], target1 = 1, target2 = 5</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>[2, 3]</code> 的异或结果是 1，匹配 <code>target1</code>。</li>
	<li>剩余块 <code>[1, 4]</code> 的异或结果是 5，匹配 <code>target2</code>。</li>
	<li>这是唯一有效的交替分割方案，因此答案为 1。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,0,0], target1 = 1, target2 = 0</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>[1, 0, 0]</code> 的异或结果是 1，匹配 <code>target1</code>。</li>
	<li><code>[1]</code> 和 <code>[0, 0]</code> 的异或结果分别是 1 和 0，匹配 <code>target1</code> 和 <code>target2</code>。</li>
	<li><code>[1, 0]</code> 和 <code>[0]</code> 的异或结果分别是 1 和 0，匹配 <code>target1</code> 和 <code>target2</code>。</li>
	<li>因此，答案为 3。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [7], target1 = 1, target2 = 7</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>[7]</code> 的异或结果是 7，与 <code>target1</code> 不匹配，因此不存在有效的分割方案。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i], target1, target2 &lt;= 10<sup>5</sup></code></li>
	<li><code>target1 != target2</code></li>
</ul>

## 解题思路（中文）

### 方法一：递推

> **思考**
>
> 有效分割要求各块异或在 $\textit{target1}$ 与 $\textit{target2}$ 之间交替且以 $\textit{target1}$ 开头。 $n \le 10^5$，枚举分割点不可行。
>
> 前缀异或 $\textit{pre}$ 下，一块 $[l,r]$ 的异或为 $\textit{pre}_r \oplus \textit{pre}_{l-1}$。交替条件因此化为对历史前缀的计数。
>
> 用 $\textit{cnt1}[x]$、 $\textit{cnt2}[x]$ 分别记录以 $\textit{target1}$、 $\textit{target2}$ 结尾且当前前缀异或为 $x$ 的方案数。空前缀记入 $\textit{cnt2}[0]=1$。
>
> 每读入一个数更新 $\textit{pre}$，由对侧计数推出本段合法接法，再写回本侧。线性扫描即可得到以当前为结尾的方案数。

我们定义两个哈希表 $\textit{cnt1}$ 和 $\textit{cnt2}$，其中 $\textit{cnt1}[x]$ 表示以按位异或结果为 $x$ 且以 $\textit{target1}$ 结尾的分割方案数，而 $\textit{cnt2}[x]$ 表示以按位异或结果为 $x$ 且以 $\textit{target2}$ 结尾的分割方案数。初始时， $\textit{cnt2}[0] = 1$，表示空分割。

我们使用变量 $\textit{pre}$ 来记录当前前缀的按位异或结果，变量 $\textit{ans}$ 来记录最终的答案。然后我们遍历数组 $\textit{nums}$，对于每个元素 $x$，我们更新 $\textit{pre}$ 并计算：

$$
a = \textit{cnt2}[\textit{pre} \oplus \textit{target1}]
$$

$$
b = \textit{cnt1}[\textit{pre} \oplus \textit{target2}]
$$

然后我们更新答案：

$$
\textit{ans} = (a + b) \mod (10^9 + 7)
$$

接着我们更新哈希表：

$$
\textit{cnt1}[\textit{pre}] = (\textit{cnt1}[\textit{pre}] + a) \mod (10^9 + 7)
$$

$$
\textit{cnt2}[\textit{pre}] = (\textit{cnt2}[\textit{pre}] + b) \mod (10^9 + 7)
$$

最终返回 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Recurrence

> **Thinking**
>
> A valid partition's block XORs must alternate between $\textit{target1}$ and $\textit{target2}$, starting with $\textit{target1}$. $n \le 10^5$ forbids enumerating cuts.
>
> With prefix XOR $\textit{pre}$, a block $[l,r]$ has XOR $\textit{pre}_r \oplus \textit{pre}_{l-1}$. Alternation becomes a count over past prefixes.
>
> Let $\textit{cnt1}[x]$ and $\textit{cnt2}[x]$ be ways to end with $\textit{target1}$ or $\textit{target2}$ at prefix XOR $x$. The empty prefix is $\textit{cnt2}[0]=1$.
>
> After each value we update $\textit{pre}$, read the opposite map for legal attachments, and write back. A linear scan yields the ways ending at the current index.

We define two hash tables $\textit{cnt1}$ and $\textit{cnt2}$, where $\textit{cnt1}[x]$ represents the number of partition schemes where the bitwise XOR result is $x$ and the partition ends with $\textit{target1}$, while $\textit{cnt2}[x]$ represents the number of partition schemes where the bitwise XOR result is $x$ and the partition ends with $\textit{target2}$. Initially, $\textit{cnt2}[0] = 1$, representing an empty partition.

We use the variable $\textit{pre}$ to record the bitwise XOR result of the current prefix, and the variable $\textit{ans}$ to record the final answer. Then we traverse the array $\textit{nums}$. For each element $x$, we update $\textit{pre}$ and calculate:

$$
a = \textit{cnt2}[\textit{pre} \oplus \textit{target1}]
$$

$$
b = \textit{cnt1}[\textit{pre} \oplus \textit{target2}]
$$

Then we update the answer:

$$
\textit{ans} = (a + b) \mod (10^9 + 7)
$$

Next, we update the hash tables:

$$
\textit{cnt1}[\textit{pre}] = (\textit{cnt1}[\textit{pre}] + a) \mod (10^9 + 7)
$$

$$
\textit{cnt2}[\textit{pre}] = (\textit{cnt2}[\textit{pre}] + b) \mod (10^9 + 7)
$$

Finally, we return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums、target1 与 target2"]) --> A["初始化哈希表 cnt1, cnt2 置 cnt2[0] = 1 与前缀 pre = 0"]
    A --> B["遍历元素 x 更新前缀异或 pre ^= x"]
    B --> C["查 cnt2[pre^target1] 得末尾为 target1 的方案数 a"]
    C --> D["查 cnt1[pre^target2] 得末尾为 target2 的方案数 b"]
    D --> E["累加 a 到 cnt1[pre] 且累加 b 到 cnt2[pre] 并取模"]
    E --> B
    B -->|"最后位置转移完毕"| Z(["返回末位合法方案数 a + b"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3811 Number of Alternating XOR Partitions.js](./3811%20Number%20of%20Alternating%20XOR%20Partitions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-alternating-xor-partitions/description/
 */

/**
 * @param {number[]} nums
 * @param {number} target1
 * @param {number} target2
 * @return {number}
 */
function alternatingXOR(nums, target1, target2) {
    const MOD = 1_000_000_007;
    const cnt1 = new Map();
    const cnt2 = new Map();
    cnt2.set(0, 1);
    let pre = 0;
    let ans = 0;
    for (const x of nums){
        pre ^= x;
        const a = cnt2.get(pre ^ target1) ?? 0;
        const b = cnt1.get(pre ^ target2) ?? 0;
        ans = (a + b) % MOD;
        cnt1.set(pre, ((cnt1.get(pre) ?? 0) + a) % MOD);
        cnt2.set(pre, ((cnt2.get(pre) ?? 0) + b) % MOD);
    }
    return ans;
}
```

### Go

> 源码：[3811 Number of Alternating XOR Partitions.go](./3811%20Number%20of%20Alternating%20XOR%20Partitions.go)

```go
// @desc see:https://leetcode.com/problems/number-of-alternating-xor-partitions/description/

func alternatingXOR(nums []int, target1 int, target2 int) int {
	mod := 1_000_000_007
	cnt1 := make(map[int]int)
	cnt2 := make(map[int]int)
	cnt2[0] = 1

	pre := 0
	ans := 0

	for _, x := range nums {
		pre ^= x
		a := cnt2[pre^target1]
		b := cnt1[pre^target2]
		ans = (a + b) % mod
		cnt1[pre] = (cnt1[pre] + a) % mod
		cnt2[pre] = (cnt2[pre] + b) % mod
	}

	return ans
}
```

### Rust

> 源码：[3811 Number of Alternating XOR Partitions.rs](./3811%20Number%20of%20Alternating%20XOR%20Partitions.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-alternating-xor-partitions/description/

use std::collections::HashMap;

impl Solution {
    pub fn alternating_xor(nums: Vec<i32>, target1: i32, target2: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut cnt1: HashMap<i32, i64> = HashMap::new();
        let mut cnt2: HashMap<i32, i64> = HashMap::new();
        cnt2.insert(0, 1);

        let mut pre = 0;
        let mut ans = 0i64;
        for x in nums {
            pre ^= x;
            let a = *cnt2.get(&(pre ^ target1)).unwrap_or(&0);
            let b = *cnt1.get(&(pre ^ target2)).unwrap_or(&0);
            ans = (a + b) % MOD;
            let e1 = cnt1.entry(pre).or_insert(0);
            *e1 = (*e1 + a) % MOD;
            let e2 = cnt2.entry(pre).or_insert(0);
            *e2 = (*e2 + b) % MOD;
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3811](https://leetcode.cn/problems/number-of-alternating-xor-partitions/description/) · [LeetCode #3811](https://leetcode.com/problems/number-of-alternating-xor-partitions/description/)。
