# [1018. 可被 5 整除的二进制前缀 (Binary Prefix Divisible By 5)](https://leetcode.cn/problems/binary-prefix-divisible-by-5/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/binary-prefix-divisible-by-5/description/) · [LeetCode 英文题面](https://leetcode.com/problems/binary-prefix-divisible-by-5/description/) | 源码：[JavaScript](./1018%20Binary%20Prefix%20Divisible%20By%205.js) · [Go](./1018%20Binary%20Prefix%20Divisible%20By%205.go) · [Rust](./1018%20Binary%20Prefix%20Divisible%20By%205.rs)

## 题目描述

<p>给定一个二进制数组 <code>nums</code> (&nbsp;<strong>索引从0开始&nbsp;</strong>)。</p>

<p>我们将<code>x<sub>i</sub></code>&nbsp;定义为其二进制表示形式为子数组&nbsp;<code>nums[0..i]</code>&nbsp;(从最高有效位到最低有效位)。</p>

<ul>
	<li>例如，如果 <code>nums =[1,0,1]</code> ，那么&nbsp;<code>x<sub>0</sub>&nbsp;= 1</code>,&nbsp;<code>x<sub>1</sub>&nbsp;= 2</code>, 和&nbsp;<code>x<sub>2</sub>&nbsp;= 5</code>。</li>
</ul>

<p>返回布尔值列表&nbsp;<code>answer</code>，只有当&nbsp;<code>x<sub>i</sub></code><em>&nbsp;</em>可以被 <code>5</code>&nbsp;整除时，答案&nbsp;<code>answer[i]</code> 为&nbsp;<code>true</code>，否则为 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [0,1,1]
<strong>输出：</strong>[true,false,false]
<strong>解释：</strong>
输入数字为 0, 01, 011；也就是十进制中的 0, 1, 3 。只有第一个数可以被 5 整除，因此 answer[0] 为 true 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,1]
<strong>输出：</strong>[false,false,false]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code><sup>&nbsp;</sup></li>
	<li><code>nums[i]</code>&nbsp;仅为&nbsp;<code>0</code>&nbsp;或&nbsp;<code>1</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 每个前缀对应的整数可直接算出再判断能否被 $5$ 整除，但 $n\le 10^5$ 时数值高达 $2^{10^5}$，不能真的保存。可整除性只需要模 $5$。
>
> 新前缀等于旧值左移一位再或上当前位，即 $x\leftarrow (2x+v)\bmod 5$。
>
> 按此递推每个前缀的余数，余数为 $0$ 则该前缀合法。

我们用一个变量 $x$ 来表示当前的二进制前缀，然后遍历数组 $\textit{nums}$，对于每个元素 $v$，我们将 $x$ 左移一位，然后加上 $v$，再对 $5$ 取模，判断是否等于 $0$，如果等于 $0$，则说明当前的二进制前缀可以被 $5$ 整除，我们将 $\textit{true}$ 加入答案数组，否则将 $\textit{false}$ 加入答案数组。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Each prefix integer could be built and tested modulo $5$, but $n\le 10^5$ produces values up to $2^{10^5}$. Only the remainder modulo $5$ is needed.
>
> The next prefix is the old value shifted left plus the new bit: $x\leftarrow (2x+v)\bmod 5$.
>
> We update this remainder for every prefix and record whether it is $0$.

We use a variable $x$ to represent the current binary prefix, then traverse the array $\textit{nums}$. For each element $v$, we left shift $x$ by one bit, then add $v$, and take the result modulo $5$. If the result equals $0$, it means the current binary prefix is divisible by $5$, and we add $\textit{true}$ to the answer array; otherwise, we add $\textit{false}$ to the answer array.

The time complexity is $O(n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制位数组 nums"]) --> A["初始化当前余数 x = 0"]
    A --> B["顺序遍历每一位 v"]
    B --> C["更新 x = ((x 左移 1 位) | v) % 5"]
    C --> D["追加判断结果 (x == 0) 到 ans"]
    D --> B
    B -->|"遍历结束"| Z(["返回布尔数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1018 Binary Prefix Divisible By 5.js](./1018%20Binary%20Prefix%20Divisible%20By%205.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/binary-prefix-divisible-by-5/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean[]}
 */
function prefixesDivBy5(nums) {
    const ans = [];
    let x = 0;
    for (const v of nums){
        x = (x << 1 | v) % 5;
        ans.push(x === 0);
    }
    return ans;
}
```

### Go

> 源码：[1018 Binary Prefix Divisible By 5.go](./1018%20Binary%20Prefix%20Divisible%20By%205.go)

```go
// @desc see:https://leetcode.com/problems/binary-prefix-divisible-by-5/description/

func prefixesDivBy5(nums []int) (ans []bool) {
	x := 0
	for _, v := range nums {
		x = (x<<1 | v) % 5
		ans = append(ans, x == 0)
	}
	return
}
```

### Rust

> 源码：[1018 Binary Prefix Divisible By 5.rs](./1018%20Binary%20Prefix%20Divisible%20By%205.rs)

```rust
// @desc see:https://leetcode.com/problems/binary-prefix-divisible-by-5/description/

impl Solution {
    pub fn prefixes_div_by5(nums: Vec<i32>) -> Vec<bool> {
        let mut value = 0_u32;

        nums.into_iter()
            .map(|x| {
                value = value * 2 + x.cast_unsigned();
                value = value.checked_sub(5).unwrap_or(value);

                value == 0
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1018](https://leetcode.cn/problems/binary-prefix-divisible-by-5/description/) · [LeetCode #1018](https://leetcode.com/problems/binary-prefix-divisible-by-5/description/)。
