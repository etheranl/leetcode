# [788. 旋转数字 (Rotated Digits)](https://leetcode.cn/problems/rotated-digits/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/rotated-digits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rotated-digits/description/) | 源码：[JavaScript](./788%20Rotated%20Digits.js) · [Go](./788%20Rotated%20Digits.go) · [Rust](./788%20Rotated%20Digits.rs)

## 题目描述

<p>我们称一个数 X 为好数, 如果它的每位数字逐个地被旋转 180 度后，我们仍可以得到一个有效的，且和 X 不同的数。要求每位数字都要被旋转。</p>

<p>如果一个数的每位数字被旋转以后仍然还是一个数字，&nbsp;则这个数是有效的。0, 1, 和 8 被旋转后仍然是它们自己；2 和 5 可以互相旋转成对方（在这种情况下，它们以不同的方向旋转，换句话说，2 和 5 互为镜像）；6 和 9 同理，除了这些以外其他的数字旋转以后都不再是有效的数字。</p>

<p>现在我们有一个正整数&nbsp;<code>N</code>, 计算从&nbsp;<code>1</code> 到&nbsp;<code>N</code> 中有多少个数&nbsp;X 是好数？</p>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre><strong>输入:</strong> 10
<strong>输出:</strong> 4
<strong>解释:</strong> 
在[1, 10]中有四个好数： 2, 5, 6, 9。
注意 1 和 10 不是好数, 因为他们在旋转之后不变。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>N&nbsp;的取值范围是&nbsp;<code>[1, 10000]</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：直接枚举

> **思考**
>
> 好数旋转后仍合法且与原数不同。 $n\le 10^4$，枚举每个数拆位即可。
>
> 非法数字直接否；合法数字按映射拼出旋转结果，与原数比较。

一种直观且有效的思路是，直接枚举 $[1,2,..n]$ 中的每个数，判断其是否为好数，若为好数，则答案加一。

那么题目的重点转化为如何判断一个数字 $x$ 是否为好数。判断的逻辑如下：

我们先用一个长度为 $10$ 的数组 $d$ 记录每个有效数字对应的旋转数字，在这道题中，有效数字有 $[0, 1, 8, 2, 5, 6, 9]$，分别对应旋转数字 $[0, 1, 8, 5, 2, 9, 6]$。如果不是有效数字，我们将对应的旋转数字设为 $-1$。

然后遍历数字 $x$ 的每一位数字 $v$，如果 $v$ 不是有效数字，说明 $x$ 不是好数，直接返回 $\textit{false}$。否则，我们将数字 $v$ 对应的旋转数字 $d[v]$ 加入到 $y$ 中。最后，判断 $x$ 和 $y$ 是否相等，若不相等，则说明 $x$ 是好数，返回 $\textit{true}$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(1)$。其中 $n$ 为题目给定的数字。

相似题目：

- [1056. 易混淆数](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1056.Confusing%20Number/README.md)

## Solution Explanation (English)

### Solution 1: Direct Enumeration

> **Thinking**
>
> A good number stays valid after rotation and changes. $n\le 10^4$, so test each integer.
>
> Illegal digits fail; otherwise build the rotated value from the map and compare with $x$.

An intuitive and effective approach is to directly enumerate each number in $[1,2,..n]$ and determine whether it is a good number. If it is a good number, increment the answer by one.

The key to the problem is how to determine whether a number $x$ is a good number. The logic is as follows:

We first use an array $d$ of length 10 to record the rotated digits corresponding to each valid digit. In this problem, the valid digits are $[0, 1, 8, 2, 5, 6, 9]$, which correspond to the rotated digits $[0, 1, 8, 5, 2, 9, 6]$ respectively. If a digit is not valid, we set the corresponding rotated digit to $-1$.

Then, we traverse each digit $v$ of the number $x$. If $v$ is not a valid digit, it means $x$ is not a good number, and we directly return $\textit{false}$. Otherwise, we add the rotated digit $d[v]$ corresponding to the digit $v$ to $y$. Finally, we check whether $x$ and $y$ are equal. If they are not equal, it means $x$ is a good number, and we return $\textit{true}$.

The time complexity is $O(n \log n)$, and the space complexity is $O(1)$, where $n$ is the given number.

Similar problems:

- [1056. Confusing Number](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1056.Confusing%20Number/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["建立数字旋转映射表 d，枚举 x = 1..n"]
    A --> B["逐位拆解 x 查表 d 并拼出旋转数 y"]
    B --> C{"包含非法数字 3, 4, 7?"}
    C -->|"是"| D["跳过当前数 x"]
    C -->|"否"| E{"旋转后数值 y ≠ x?"}
    E -->|"是"| F["好数计数 ans + 1"]
    E -->|"否"| D
    D --> G{"1..n 枚举完成?"}
    F --> G
    G -->|"否"| A
    G -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[788 Rotated Digits.js](./788%20Rotated%20Digits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/rotated-digits/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function rotatedDigits(n) {
    const d = [
        0,
        1,
        5,
        -1,
        -1,
        2,
        9,
        -1,
        8,
        6
    ];
    const check = (x)=>{
        let y = 0;
        let t = x;
        let k = 1;
        while(t > 0){
            const v = t % 10;
            if (d[v] === -1) {
                return false;
            }
            y = d[v] * k + y;
            k *= 10;
            t = Math.floor(t / 10);
        }
        return x !== y;
    };
    return Array.from({
        length: n
    }, (_, i)=>i + 1).filter(check).length;
}
```

### Go

> 源码：[788 Rotated Digits.go](./788%20Rotated%20Digits.go)

```go
// @desc see:https://leetcode.com/problems/rotated-digits/description/

func rotatedDigits(n int) int {
	d := []int{0, 1, 5, -1, -1, 2, 9, -1, 8, 6}
	check := func(x int) bool {
		y, t := 0, x
		k := 1
		for ; t > 0; t /= 10 {
			v := t % 10
			if d[v] == -1 {
				return false
			}
			y = d[v]*k + y
			k *= 10
		}
		return x != y
	}
	ans := 0
	for i := 1; i <= n; i++ {
		if check(i) {
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[788 Rotated Digits.rs](./788%20Rotated%20Digits.rs)

```rust
// @desc see:https://leetcode.com/problems/rotated-digits/description/

impl Solution {
    fn get_digits(mut n: u32, buffer: &mut [u8]) -> &[u8] {
        let mut i = 0;

        loop {
            buffer[i] = (n % 10) as _;
            i += 1;
            n /= 10;

            if n == 0 {
                break;
            }
        }

        &buffer[..i]
    }

    pub fn rotated_digits(n: i32) -> i32 {
        let n = n.cast_unsigned() + 1;
        let mut digits = [0; 5];
        let digits = Self::get_digits(n, &mut digits);
        let mut result = 0;

        for (i, &digit) in (0..digits.len() as u32).zip(digits).rev() {
            match digit {
                0 => {}
                1 => result += u32::pow(7, i),
                2 => result += u32::pow(7, i) * 2,
                3 | 4 => {
                    result += u32::pow(7, i) * 3;

                    break;
                }
                5 => result += u32::pow(7, i) * 3,
                6 => result += u32::pow(7, i) * 4,
                7 => {
                    result += u32::pow(7, i) * 5;

                    break;
                }
                8 => result += u32::pow(7, i) * 5,
                _ => result += u32::pow(7, i) * 6,
            }
        }

        for (i, &digit) in (0..digits.len() as u32).zip(digits).rev() {
            match digit {
                0 => {}
                1 => result -= u32::pow(3, i),
                2..=7 => {
                    result -= u32::pow(3, i) * 2;

                    break;
                }
                8 => result -= u32::pow(3, i) * 2,
                _ => {
                    result -= u32::pow(3, i) * 3;

                    break;
                }
            }
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #788](https://leetcode.cn/problems/rotated-digits/description/) · [LeetCode #788](https://leetcode.com/problems/rotated-digits/description/)。
