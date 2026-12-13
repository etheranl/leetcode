# [2222. 选择建筑的方案数 (Number of Ways to Select Buildings)](https://leetcode.cn/problems/number-of-ways-to-select-buildings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-ways-to-select-buildings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-ways-to-select-buildings/description/) | 源码：[JavaScript](./2222%20Number%20of%20Ways%20to%20Select%20Buildings.js) · [Go](./2222%20Number%20of%20Ways%20to%20Select%20Buildings.go) · [Rust](./2222%20Number%20of%20Ways%20to%20Select%20Buildings.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的二进制字符串&nbsp;<code>s</code>&nbsp;，它表示一条街沿途的建筑类型，其中：</p>

<ul>
	<li><code>s[i] = '0'</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;栋建筑是一栋办公楼，</li>
	<li><code>s[i] = '1'</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;栋建筑是一间餐厅。</li>
</ul>

<p>作为市政厅的官员，你需要随机<strong>&nbsp;选择</strong>&nbsp;3 栋建筑。然而，为了确保多样性，选出来的 3 栋建筑 <strong>相邻</strong>&nbsp;的两栋不能是同一类型。</p>

<ul>
	<li>比方说，给你&nbsp;<code>s = "0<em><strong>0</strong></em>1<em><strong>1</strong></em>0<em><strong>1</strong></em>"</code>&nbsp;，我们不能选择第&nbsp;<code>1</code>&nbsp;，<code>3</code>&nbsp;和&nbsp;<code>5</code>&nbsp;栋建筑，因为得到的子序列是&nbsp;<code>"0<em><strong>11</strong></em>"</code>&nbsp;，有相邻两栋建筑是同一类型，所以 <strong>不合</strong>&nbsp;题意。</li>
</ul>

<p>请你返回可以选择 3 栋建筑的 <strong>有效方案数</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>s = "001101"
<b>输出：</b>6
<b>解释：</b>
以下下标集合是合法的：
- [0,2,4] ，从 "<em><strong>0</strong></em>0<em><strong>1</strong></em>1<em><strong>0</strong></em>1" 得到 "010"
- [0,3,4] ，从 "<em><strong>0</strong></em>01<em><strong>10</strong></em>1" 得到 "010"
- [1,2,4] ，从 "0<em><strong>01</strong></em>1<em><strong>0</strong></em>1" 得到 "010"
- [1,3,4] ，从 "0<em><strong>0</strong></em>1<em><strong>10</strong></em>1" 得到 "010"
- [2,4,5] ，从 "00<em><strong>1</strong></em>1<em><strong>01</strong></em>" 得到 "101"
- [3,4,5] ，从 "001<em><strong>101</strong></em>" 得到 "101"
没有别的合法选择，所以总共有 6 种方法。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>s = "11100"
<b>输出：</b>0
<b>解释：</b>没有任何符合题意的选择。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s[i]</code>&nbsp;要么是&nbsp;<code>'0'</code>&nbsp;，要么是&nbsp;<code>'1'</code>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 枚举

> **思考**
>
> 要从 $01$ 串中选三个位置，相邻所选不能同色，即子序列只能是 $010$ 或 $101$。 $n \le 10^5$，枚举三元组不可行。固定中间那一座楼后，左右必须都是相反颜色，方案数等于左侧相反色个数乘右侧相反色个数。
>
> 先统计全串两种颜色的个数作为右侧计数 $r$，再从左扫描：经过 $x$ 前先从 $r$ 中去掉它，把 $l[x\oplus 1]\times r[x\oplus 1]$ 加入答案，再把 $x$ 计入左侧。线性即可。

根据题目描述，我们需要选择 $3$ 栋建筑，且相邻的两栋不能是同一类型。

我们可以枚举中间的建筑，假设为 $x$，那么左右两边的建筑类型只能是 $x \oplus 1$，其中 $\oplus$ 表示异或运算。因此，我们可以使用两个数组 $l$ 和 $r$ 分别记录左右两边的建筑类型的数量，然后枚举中间的建筑，计算答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Counting + Enumeration

> **Thinking**
>
> We pick three indices whose adjacent chosen colors differ, i.e. subsequences $010$ or $101$. $n \le 10^5$ rules out enumerating triples. Fix the middle building: both sides must be the opposite color, and the product of those two counts is the number of ways.
>
> Count both colors as the right-hand histogram $r$, then scan left to right: remove the current $x$ from $r$, add $l[x\oplus 1]\times r[x\oplus 1]$, and increment $l[x]$.

According to the problem description, we need to choose $3$ buildings, and two adjacent buildings cannot be of the same type.

We can enumerate the middle building, assuming it is $x$, then the types of buildings on the left and right sides can only be $x \oplus 1$, where $\oplus$ denotes the XOR operation. Therefore, we can use two arrays $l$ and $r$ to record the number of building types on the left and right sides, respectively. Then, we enumerate the middle building and calculate the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 01 字符串 s"]) --> A["统计右侧 0 和 1 总数至 r，置左侧计数 l = [0, 0]"]
    A --> B["从左到右遍历字符 x（0 或 1）"]
    B --> C["右侧计数 r[x] 减 1"]
    C --> D["以当前为中点，ans 累加 l[x^1] × r[x^1]"]
    D --> E["左侧计数 l[x] 加 1"]
    E --> B
    B -->|"遍历结束"| Z(["返回总方案数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2222 Number of Ways to Select Buildings.js](./2222%20Number%20of%20Ways%20to%20Select%20Buildings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-select-buildings/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function numberOfWays(s) {
    const n = s.length;
    const l = [
        0,
        0
    ];
    const r = [
        s.split('').filter((c)=>c === '0').length,
        0
    ];
    r[1] = n - r[0];
    let ans = 0;
    for (const c of s){
        const x = c === '0' ? 0 : 1;
        r[x]--;
        ans += l[x ^ 1] * r[x ^ 1];
        l[x]++;
    }
    return ans;
}
```

### Go

> 源码：[2222 Number of Ways to Select Buildings.go](./2222%20Number%20of%20Ways%20to%20Select%20Buildings.go)

```go
// @desc see:https://leetcode.com/problems/number-of-ways-to-select-buildings/description/

func numberOfWays(s string) (ans int64) {
	n := len(s)
	l := [2]int{}
	r := [2]int{}
	r[0] = strings.Count(s, "0")
	r[1] = n - r[0]
	for _, c := range s {
		x := int(c - '0')
		r[x]--
		ans += int64(l[x^1] * r[x^1])
		l[x]++
	}
	return
}
```

### Rust

> 源码：[2222 Number of Ways to Select Buildings.rs](./2222%20Number%20of%20Ways%20to%20Select%20Buildings.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-ways-to-select-buildings/description/

impl Solution {
    pub fn number_of_ways(s: String) -> i64 {
        let mut zero = 0_u32;
        let mut one_zero = 0_u32;
        let mut one = 0_u32;
        let mut zero_one = 0_u32;

        s.into_bytes().into_iter().fold(0_u64, |result, c| {
            result
                + u64::from(if c == b'0' {
                    zero += 1;
                    one_zero += one;

                    zero_one
                } else {
                    one += 1;
                    zero_one += zero;

                    one_zero
                })
        }) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2222](https://leetcode.cn/problems/number-of-ways-to-select-buildings/description/) · [LeetCode #2222](https://leetcode.com/problems/number-of-ways-to-select-buildings/description/)。
