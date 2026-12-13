# [1363. 形成三的最大倍数 (Largest Multiple of Three)](https://leetcode.cn/problems/largest-multiple-of-three/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`数学`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-multiple-of-three/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-multiple-of-three/description/) | 源码：[JavaScript](./1363%20Largest%20Multiple%20of%20Three.js) · [Go](./1363%20Largest%20Multiple%20of%20Three.go) · [Rust](./1363%20Largest%20Multiple%20of%20Three.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>digits</code>，你可以通过按 <strong>任意顺序</strong> 连接其中某些数字来形成 <strong>3</strong> 的倍数，请你返回所能得到的最大的 3 的倍数。</p>

<p>由于答案可能不在整数数据类型范围内，请以字符串形式返回答案。如果无法得到答案，请返回一个空字符串。返回的结果不应包含不必要的前导零。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>digits = [8,1,9]
<strong>输出：</strong>"981"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>digits = [8,6,7,1,0]
<strong>输出：</strong>"8760"
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>digits = [1]
<strong>输出：</strong>""
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>digits = [0,0,0,0,0,0]
<strong>输出：</strong>"0"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= digits.length &lt;= 10^4</code></li>
	<li><code>0 &lt;= digits[i] &lt;= 9</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 动态规划 + 逆推

> **思考**
>
> 用给定数位组成能被 $3$ 整除的最大整数。贪心删掉模 $3$ 余数最小的若干位即可，但同等长度下还要尽量靠左放较大数位，实现上容易漏边界。数位和模 $3$ 为 $0$ 当且仅当所选集合模 $3$ 为 $0$，因此先升序，再用 $f[i][j]$ 表示前 $i$ 个数中选出和模 $3$ 为 $j$ 的最大个数。
>
> 从 $f[n][0]$ 逆推所选数位：能转移则取当前位。升序保证同等长度时较大位更晚被考虑、因而更先被写入答案；去掉前导零后即为最大整数。无法选出任何位（含单独的 $0$ 之外的空集）则返回空串。

我们定义 $f[i][j]$ 表示在前 $i$ 个数中选取若干个数，使得选取的数的和模 $3$ 为 $j$ 的最大长度。为了使得选取的数最大，我们需要尽可能选取更多的数，因此我们需要使得 $f[i][j]$ 尽可能大。我们初始化 $f[0][0] = 0$，其余的 $f[0][j] = -\infty$。

考虑 $f[i][j]$ 如何进行状态转移。我们可以不选取第 $i$ 个数，此时 $f[i][j] = f[i - 1][j]$；我们也可以选取第 $i$ 个数，此时 $f[i][j] = f[i - 1][(j - x_i \bmod 3 + 3) \bmod 3] + 1$，其中 $x_i$ 表示第 $i$ 个数的值。因此我们有如下的状态转移方程：

$$
f[i][j] = \max \{ f[i - 1][j], f[i - 1][(j - x_i \bmod 3 + 3) \bmod 3] + 1 \}
$$

如果 $f[n][0] \le 0$，那么我们无法选取任何数，因此答案字符串为空。否则我们可以通过 $f$ 数组进行逆推，找出选取的数。

定义 $i = n$, $j = 0$，从 $f[i][j]$ 开始逆推，记 $k = (j - x_i \bmod 3 + 3) \bmod 3$，如果 $f[i - 1][k] + 1 = f[i][j]$，那么我们选取了第 $i$ 个数，否则我们没有选取第 $i$ 个数。如果我们选取了第 $i$ 个数，那么我们将 $j$ 更新为 $k$，否则我们保持 $j$ 不变。为了使得同等长度的数最大，我们应该优先选取较大的数，因此，我们在前面首先对数组进行排序。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Dynamic Programming + Backtracking

> **Thinking**
>
> Form the largest integer divisible by $3$ from the given digits. Deleting a few digits by residue works, but keeping the lexicographically largest number of a given length is easy to get wrong. A subset is divisible by $3$ iff its sum is. After sorting ascending, $f[i][j]$ is the most digits we can pick from the first $i$ whose sum is $j \bmod 3$.
>
> Backtracking from $f[n][0]$ recovers the chosen digits. Because the array is sorted, larger digits are considered later and therefore written first. Leading zeros are stripped; an empty selection yields the empty string.

We define $f[i][j]$ as the maximum length of selecting several numbers from the first $i$ numbers, so that the sum of the selected numbers modulo $3$ equals $j$. To make the selected numbers as large as possible, we need to select as many numbers as possible, so we need to make $f[i][j]$ as large as possible. We initialize $f[0][0] = 0$, and the rest of $f[0][j] = -\infty$.

Consider how $f[i][j]$ transitions. We can choose not to select the $i$-th number, in which case $f[i][j] = f[i - 1][j]$; we can also choose to select the $i$-th number, in which case $f[i][j] = f[i - 1][(j - x_i \bmod 3 + 3) \bmod 3] + 1$, where $x_i$ represents the value of the $i$-th number. Therefore, we have the following state transition equation:

$$
f[i][j] = \max \{ f[i - 1][j], f[i - 1][(j - x_i \bmod 3 + 3) \bmod 3] + 1 \}
$$

If $f[n][0] \le 0$, then we cannot select any number, so the answer string is empty. Otherwise, we can backtrack through the $f$ array to find out the selected numbers.

Define $i = n$, $j = 0$, start backtracking from $f[i][j]$, let $k = (j - x_i \bmod 3 + 3) \bmod 3$, if $f[i - 1][k] + 1 = f[i][j]$, then we have selected the $i$-th number, otherwise we have not selected the $i$-th number. If we have selected the $i$-th number, then we update $j$ to $k$, otherwise we keep $j$ unchanged. To make the number of the same length as large as possible, we should prefer to select larger numbers, so we should sort the array first.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字数组 digits"]) --> A["对 digits 升序排序"]
    A --> B["DP f[i][j] 记前 i 位和模 3 余 j 的最多位数"]
    B --> C["从 f[n][0] 逆推选出尽量多且靠后的大数位"]
    C --> D{"未选出任何数位?"}
    D -->|"是"| E(["返回空串"])
    D -->|"否"| F["若首位为 0 则返回 0, 否则拼接结果"]
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1363 Largest Multiple of Three.js](./1363%20Largest%20Multiple%20of%20Three.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-multiple-of-three/description/
 */

/**
 * @param {number[]} digits
 * @return {string}
 */
function largestMultipleOfThree(digits) {
    digits.sort((a, b)=>a - b);
    const n = digits.length;
    const f = new Array(n + 1).fill(0).map(()=>new Array(3).fill(-Infinity));
    f[0][0] = 0;
    for(let i = 1; i <= n; ++i){
        for(let j = 0; j < 3; ++j){
            f[i][j] = Math.max(f[i - 1][j], f[i - 1][(j - digits[i - 1] % 3 + 3) % 3] + 1);
        }
    }
    if (f[n][0] <= 0) {
        return '';
    }
    const arr = [];
    for(let i = n, j = 0; i; --i){
        const k = (j - digits[i - 1] % 3 + 3) % 3;
        if (f[i - 1][k] + 1 === f[i][j]) {
            arr.push(digits[i - 1]);
            j = k;
        }
    }
    let i = 0;
    while(i < arr.length - 1 && arr[i] === 0){
        ++i;
    }
    return arr.slice(i).join('');
}
```

### Go

> 源码：[1363 Largest Multiple of Three.go](./1363%20Largest%20Multiple%20of%20Three.go)

```go
// @desc see:https://leetcode.com/problems/largest-multiple-of-three/description/

func largestMultipleOfThree(digits []int) string {
	sort.Ints(digits)
	n := len(digits)
	const inf = 1 << 30
	f := make([][]int, n+1)
	for i := range f {
		f[i] = make([]int, 3)
		for j := range f[i] {
			f[i][j] = -inf
		}
	}
	f[0][0] = 0
	for i := 1; i <= n; i++ {
		for j := 0; j < 3; j++ {
			f[i][j] = max(f[i-1][j], f[i-1][(j-digits[i-1]%3+3)%3]+1)
		}
	}
	if f[n][0] <= 0 {
		return ""
	}
	ans := []byte{}
	for i, j := n, 0; i > 0; i-- {
		k := (j - digits[i-1]%3 + 3) % 3
		if f[i][j] == f[i-1][k]+1 {
			ans = append(ans, byte('0'+digits[i-1]))
			j = k
		}
	}
	i := 0
	for i < len(ans)-1 && ans[i] == '0' {
		i++
	}
	return string(ans[i:])
}
```

### Rust

> 源码：[1363 Largest Multiple of Three.rs](./1363%20Largest%20Multiple%20of%20Three.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-multiple-of-three/description/

use std::iter;

impl Solution {
    fn helper(nums: Vec<i32>) -> String {
        let mut min_0 = u32::MAX;
        let mut min_1 = (u32::MAX, u32::MAX);
        let mut min_2 = (u32::MAX, u32::MAX);
        let mut sum = 0;
        let mut counts = [0; 10];

        for &value in &nums {
            let value = value.cast_unsigned();
            let remainder = value as u8 % 3;

            match remainder {
                0 => min_0 = min_0.min(value),
                1 => {
                    min_1 = if value <= min_1.0 {
                        (value, min_1.0)
                    } else {
                        (min_1.0, min_1.1.min(value))
                    }
                }
                _ => {
                    min_2 = if value <= min_2.0 {
                        (value, min_2.0)
                    } else {
                        (min_2.0, min_2.1.min(value))
                    }
                }
            }

            counts[value as usize] += 1;
            sum += u32::from(remainder);
        }

        let mut result = String::new();

        let removed = match sum % 3 {
            0 => 0,
            1 => {
                if min_1.0 == u32::MAX {
                    counts[min_2.0 as usize] -= 1;
                    counts[min_2.1 as usize] -= 1;

                    2
                } else {
                    counts[min_1.0 as usize] -= 1;

                    1
                }
            }
            _ => {
                if min_2.0 == u32::MAX {
                    counts[min_1.0 as usize] -= 1;
                    counts[min_1.1 as usize] -= 1;

                    2
                } else {
                    counts[min_2.0 as usize] -= 1;

                    1
                }
            }
        };

        if removed != nums.len() {
            if counts[1..].iter().all(|&count| count == 0) {
                result.push('0');
            } else {
                result.reserve(nums.len() - removed);

                for (c, count) in (b'0'..=b'9').zip(counts).rev() {
                    result.extend(iter::repeat_n(c, count).map(char::from));
                }
            }
        }

        result
    }

    pub fn largest_multiple_of_three(digits: Vec<i32>) -> String {
        Self::helper(digits)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1363](https://leetcode.cn/problems/largest-multiple-of-three/description/) · [LeetCode #1363](https://leetcode.com/problems/largest-multiple-of-three/description/)。
