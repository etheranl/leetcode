# [1073. 负二进制数相加 (Adding Two Negabinary Numbers)](https://leetcode.cn/problems/adding-two-negabinary-numbers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/adding-two-negabinary-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/adding-two-negabinary-numbers/description/) | 源码：[JavaScript](./1073%20Adding%20Two%20Negabinary%20Numbers.js) · [Go](./1073%20Adding%20Two%20Negabinary%20Numbers.go) · [Rust](./1073%20Adding%20Two%20Negabinary%20Numbers.rs)

## 题目描述

<p>给出基数为 <strong>-2</strong>&nbsp;的两个数&nbsp;<code>arr1</code> 和&nbsp;<code>arr2</code>，返回两数相加的结果。</p>

<p>数字以&nbsp;<em>数组形式</em><strong>&nbsp;</strong>给出：数组由若干 0 和 1 组成，按最高有效位到最低有效位的顺序排列。例如，<code>arr&nbsp;= [1,1,0,1]</code>&nbsp;表示数字&nbsp;<code>(-2)^3&nbsp;+ (-2)^2 + (-2)^0 = -3</code>。<em>数组形式</em>&nbsp;中的数字 <code>arr</code> 也同样不含前导零：即&nbsp;<code>arr == [0]</code>&nbsp;或&nbsp;<code>arr[0] == 1</code>。</p>

<p>返回相同表示形式的 <code>arr1</code> 和 <code>arr2</code> 相加的结果。两数的表示形式为：不含前导零、由若干 0 和 1 组成的数组。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr1 = [1,1,1,1,1], arr2 = [1,0,1]
<strong>输出：</strong>[1,0,0,0,0]
<strong>解释：</strong>arr1 表示 11，arr2 表示 5，输出表示 16 。
</pre>

<p><meta charset="UTF-8" /></p>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr1 = [0], arr2 = [0]
<strong>输出：</strong>[0]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>arr1 = [0], arr2 = [1]
<strong>输出：</strong>[1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>
<meta charset="UTF-8" />

<ul>
	<li><code>1 &lt;= arr1.length,&nbsp;arr2.length &lt;= 1000</code></li>
	<li><code>arr1[i]</code>&nbsp;和&nbsp;<code>arr2[i]</code>&nbsp;都是&nbsp;<code>0</code>&nbsp;或&nbsp;<code>1</code></li>
	<li><code>arr1</code>&nbsp;和&nbsp;<code>arr2</code>&nbsp;都没有前导0</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 负二进制加法与普通加法一样从低位进位，但基为 $-2$，进位规则不同： $2\times(-2)^i=-(-2)^{i+1}$， $-1\times(-2)^i=(-2)^i+(-2)^{i+1}$。长度 $\le 1000$，按位模拟即可。
>
> 从右往左取 $a+b+c$。和 $\ge 2$ 则减 $2$ 并向高位进 $-1$；和为 $-1$ 则写 $1$ 并进 $1$。
>
> 结果低位在前，去掉多余前导 $0$ 后反转。

我们遍历两个数组，从最低位开始，记两个数组当前位的数字为 $a$ 和 $b$，进位为 $c$，三个数相加的结果为 $x$。

- 先将进位 $c$ 置为 $0$。
- 如果 $x \geq 2$，由于 $(-2)^{i} + (-2)^{i} = -(-2)^{i+1}$，所以我们可以将 $x$ 减去 $2$，并向高位进位 $-1$。
- 如果 $x = -1$，由于 $-(-2)^{i} = (-2)^{i} + (-2)^{i+1}$，所以我们可以将 $x$ 置为 $1$，并向高位进位 $1$。

然后，我们将 $x$ 加入到答案数组中，然后继续处理下一位。

遍历结束后，去除答案数组中末尾的 $0$，并将数组反转，即可得到最终的答案。

时间复杂度 $O(\max(n, m))$，空间复杂度 $O(1)$。其中 $n$ 和 $m$ 分别是两个数组的长度。

相似题目：

- [1017. 负二进制转换](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1017.Convert%20to%20Base%20-2/README.md)

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Negabinary addition still walks from the low end, but the base $-2$ changes the carry: $2\times(-2)^i=-(-2)^{i+1}$ and $-(-2)^i=(-2)^i+(-2)^{i+1}$. Lengths $\le 1000$ allow a digit-wise simulation.
>
> Add $a+b+c$ from the right. If the sum is at least $2$, subtract $2$ and carry $-1$; if it is $-1$, write $1$ and carry $1$.
>
> Digits are collected low-first; strip extra leading zeros and reverse.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 arr1 与 arr2"]) --> A["从两数组最低位起设进位 c = 0"]
    A --> B["求当前位和 x = a + b + c，重置 c = 0"]
    B --> C{"x 的取值情况?"}
    C -->|"x ≥ 2"| D["本位写 x - 2，向高位进位 c = -1"]
    C -->|"x == -1"| E["本位写 1，向高位进位 c = 1"]
    C -->|"0 或 1"| F["本位直接写 x，进位保持 c = 0"]
    D --> G["存入结果位并左移两数组指针"]
    E --> G
    F --> G
    G -->|"仍有数位或 c ≠ 0"| A
    G -->|"全部处理完"| Z(["去除多余前导 0 并反转输出"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1073 Adding Two Negabinary Numbers.js](./1073%20Adding%20Two%20Negabinary%20Numbers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/adding-two-negabinary-numbers/description/
 */

/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number[]}
 */
function addNegabinary(arr1, arr2) {
    let i = arr1.length - 1, j = arr2.length - 1;
    const ans = [];
    for(let c = 0; i >= 0 || j >= 0 || c; --i, --j){
        const a = i < 0 ? 0 : arr1[i];
        const b = j < 0 ? 0 : arr2[j];
        let x = a + b + c;
        c = 0;
        if (x >= 2) {
            x -= 2;
            c -= 1;
        } else if (x === -1) {
            x = 1;
            c += 1;
        }
        ans.push(x);
    }
    while(ans.length > 1 && ans[ans.length - 1] === 0){
        ans.pop();
    }
    return ans.reverse();
}
```

### Go

> 源码：[1073 Adding Two Negabinary Numbers.go](./1073%20Adding%20Two%20Negabinary%20Numbers.go)

```go
// @desc see:https://leetcode.com/problems/adding-two-negabinary-numbers/description/

func addNegabinary(arr1 []int, arr2 []int) (ans []int) {
	i, j := len(arr1)-1, len(arr2)-1
	for c := 0; i >= 0 || j >= 0 || c != 0; i, j = i-1, j-1 {
		x := c
		if i >= 0 {
			x += arr1[i]
		}
		if j >= 0 {
			x += arr2[j]
		}
		c = 0
		if x >= 2 {
			x -= 2
			c -= 1
		} else if x == -1 {
			x = 1
			c += 1
		}
		ans = append(ans, x)
	}
	for len(ans) > 1 && ans[len(ans)-1] == 0 {
		ans = ans[:len(ans)-1]
	}
	for i, j = 0, len(ans)-1; i < j; i, j = i+1, j-1 {
		ans[i], ans[j] = ans[j], ans[i]
	}
	return ans
}
```

### Rust

> 源码：[1073 Adding Two Negabinary Numbers.rs](./1073%20Adding%20Two%20Negabinary%20Numbers.rs)

```rust
// @desc see:https://leetcode.com/problems/adding-two-negabinary-numbers/description/

impl Solution {
    pub fn add_negabinary(arr1: Vec<i32>, arr2: Vec<i32>) -> Vec<i32> {
        let (arr1, mut arr2) = if arr2.len() < arr1.len() {
            (arr2, arr1)
        } else {
            (arr1, arr2)
        };

        let mut iter = arr2.iter_mut().rev();
        let mut carry = 0;

        for (value, target) in arr1.into_iter().rev().zip(&mut iter) {
            *target += value + carry;

            match target {
                -1 => {
                    *target = 1;
                    carry = 1;
                }
                2 => {
                    *target = 0;
                    carry = -1;
                }
                3 => {
                    *target = 1;
                    carry = -1;
                }
                _ => carry = 0,
            }
        }

        if carry != 0 {
            loop {
                if let Some(target) = iter.next() {
                    *target += carry;

                    match target {
                        -1 => {
                            *target = 1;
                            carry = 1;
                        }
                        0 => {
                            if let Some(i) = arr2.iter().position(|&d| d != 0) {
                                arr2.splice(0..i, []);
                            } else {
                                arr2.truncate(1);
                            }

                            break;
                        }
                        1 => break,
                        _ => {
                            *target = 0;
                            carry = -1;
                        }
                    }
                } else {
                    arr2.splice(0..0, [1, 1]);

                    break;
                }
            }
        }

        arr2
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1073](https://leetcode.cn/problems/adding-two-negabinary-numbers/description/) · [LeetCode #1073](https://leetcode.com/problems/adding-two-negabinary-numbers/description/)。
