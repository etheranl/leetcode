# [2698. 求一个整数的惩罚数 (Find the Punishment Number of an Integer)](https://leetcode.cn/problems/find-the-punishment-number-of-an-integer/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-punishment-number-of-an-integer/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-punishment-number-of-an-integer/description/) | 源码：[JavaScript](./2698%20Find%20the%20Punishment%20Number%20of%20an%20Integer.js) · [Go](./2698%20Find%20the%20Punishment%20Number%20of%20an%20Integer.go) · [Rust](./2698%20Find%20the%20Punishment%20Number%20of%20an%20Integer.rs)

## 题目描述

<p>给你一个正整数&nbsp;<code>n</code>&nbsp;，请你返回&nbsp;<code>n</code>&nbsp;的&nbsp;<strong>惩罚数</strong>&nbsp;。</p>

<p><code>n</code>&nbsp;的 <strong>惩罚数</strong>&nbsp;定义为所有满足以下条件 <code>i</code>&nbsp;的数的平方和：</p>

<ul>
	<li><code>1 &lt;= i &lt;= n</code></li>
	<li><code>i * i</code> 的十进制表示的字符串可以分割成若干连续子字符串，且这些子字符串对应的整数值之和等于 <code>i</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>n = 10
<b>输出：</b>182
<b>解释：</b>总共有 3 个范围在 [1, 10] 的整数 i 满足要求：
- 1 ，因为 1 * 1 = 1
- 9 ，因为 9 * 9 = 81 ，且 81 可以分割成 8 + 1 。
- 10 ，因为 10 * 10 = 100 ，且 100 可以分割成 10 + 0 。
因此，10 的惩罚数为 1 + 81 + 100 = 182
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>n = 37
<b>输出：</b>1478
<b>解释：</b>总共有 4 个范围在 [1, 37] 的整数 i 满足要求：
- 1 ，因为 1 * 1 = 1
- 9 ，因为 9 * 9 = 81 ，且 81 可以分割成 8 + 1 。
- 10 ，因为 10 * 10 = 100 ，且 100 可以分割成 10 + 0 。
- 36 ，因为 36 * 36 = 1296 ，且 1296 可以分割成 1 + 29 + 6 。
因此，37 的惩罚数为 1 + 81 + 100 + 1296 = 1478
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + DFS

> **思考**
>
> 判断 $i^2$ 的十进制能否分割成若干段其和为 $i$。 $n \le 1000$，平方至多 $7$ 位，分割方案有限，枚举 $i$ 再 DFS 切分即可。
>
> 从左累积当前段，超过剩余目标则剪枝；切完时目标和为 $0$ 则合法，累加该平方。

我们枚举 $i$，其中 $1 \leq i \leq n$，对于每个 $i$，我们将 $x = i^2$ 的十进制表示的字符串进行分割，然后判断是否满足题目要求。如果满足，我们就将 $x$ 累加到答案中。

枚举结束，返回答案即可。

时间复杂度 $O(n^{1 + 2 \log_{10}^2})$，空间复杂度 $O(\log n)$。其中 $n$ 为给定的正整数。

## Solution Explanation (English)

### Solution 1: Enumeration + DFS

> **Thinking**
>
> We ask whether the decimal digits of $i^2$ split into parts summing to $i$. $n \le 1000$ gives at most seven digits, so enumerating $i$ and DFS-splitting is enough.
>
> Grow the current part from the left and stop if it exceeds the remaining target; a finished split with remainder $0$ is valid and adds that square.

We enumerate $i$, where $1 \leq i \leq n$. For each $i$, we split the decimal representation string of $x = i^2$, and then check whether it meets the requirements of the problem. If it does, we add $x$ to the answer.

After the enumeration ends, we return the answer.

The time complexity is $O(n^{1 + 2 \log_{10}^2})$, and the space complexity is $O(\log n)$, where $n$ is the given positive integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["枚举 i = 1..n，转平方 i² 为字符串 s"]
    A --> B["DFS 从位置 pos 切分前缀数值 y"]
    B --> C{"y 大于剩余目标 x?"}
    C -->|"是"| D["剪枝退出当前分支"]
    C -->|"否"| E["递归检验 check(s, j+1, x - y)"]
    E --> F{"切完且 x == 0 成立?"}
    F -->|"是"| G["将 i² 累加到答案 ans"]
    G --> Z(["枚举完毕返回惩罚数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2698 Find the Punishment Number of an Integer.js](./2698%20Find%20the%20Punishment%20Number%20of%20an%20Integer.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-punishment-number-of-an-integer/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function punishmentNumber(n) {
    const check = (s, i, x)=>{
        const m = s.length;
        if (i >= m) {
            return x === 0;
        }
        let y = 0;
        for(let j = i; j < m; ++j){
            y = y * 10 + Number(s[j]);
            if (y > x) {
                break;
            }
            if (check(s, j + 1, x - y)) {
                return true;
            }
        }
        return false;
    };
    let ans = 0;
    for(let i = 1; i <= n; ++i){
        const x = i * i;
        const s = x.toString();
        if (check(s, 0, i)) {
            ans += x;
        }
    }
    return ans;
}
```

### Go

> 源码：[2698 Find the Punishment Number of an Integer.go](./2698%20Find%20the%20Punishment%20Number%20of%20an%20Integer.go)

```go
// @desc see:https://leetcode.com/problems/find-the-punishment-number-of-an-integer/description/

func punishmentNumber(n int) (ans int) {
	var check func(string, int, int) bool
	check = func(s string, i, x int) bool {
		m := len(s)
		if i >= m {
			return x == 0
		}
		y := 0
		for j := i; j < m; j++ {
			y = y*10 + int(s[j]-'0')
			if y > x {
				break
			}
			if check(s, j+1, x-y) {
				return true
			}
		}
		return false
	}
	for i := 1; i <= n; i++ {
		x := i * i
		s := strconv.Itoa(x)
		if check(s, 0, i) {
			ans += x
		}
	}
	return
}
```

### Rust

> 源码：[2698 Find the Punishment Number of an Integer.rs](./2698%20Find%20the%20Punishment%20Number%20of%20an%20Integer.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-punishment-number-of-an-integer/description/

impl Solution {
    pub fn punishment_number(n: i32) -> i32 {
        // A038206 - 1, See <https://oeis.org/A038206>.
        const A038206_M1: &[u16; 28] = &[
            8, 9, 35, 44, 54, 81, 90, 98, 99, 234, 296, 368, 369, 378, 413, 656, 674, 702, 755, 791, 908, 917, 944,
            963, 989, 990, 998, 999,
        ];

        const RESULTS: &[u32; 29] = &[
            1, 82, 182, 1_478, 3_503, 6_528, 13_252, 21_533, 31_334, 41_334, 96_559, 184_768, 320_929, 457_829,
            601_470, 772_866, 1_204_515, 1_660_140, 2_154_349, 2_725_885, 3_353_149, 4_179_430, 5_022_154, 5_915_179,
            6_844_475, 7_824_575, 8_806_656, 9_804_657, 10_804_657,
        ];

        RESULTS[A038206_M1.partition_point(|&x| x < n as u16)].cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2698](https://leetcode.cn/problems/find-the-punishment-number-of-an-integer/description/) · [LeetCode #2698](https://leetcode.com/problems/find-the-punishment-number-of-an-integer/description/)。
