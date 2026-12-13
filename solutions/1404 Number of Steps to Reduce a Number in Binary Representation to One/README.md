# [1404. 将二进制表示减到 1 的步骤数 (Number of Steps to Reduce a Number in Binary Representation to One)](https://leetcode.cn/problems/number-of-steps-to-reduce-a-number-in-binary-representation-to-one/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-steps-to-reduce-a-number-in-binary-representation-to-one/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-steps-to-reduce-a-number-in-binary-representation-to-one/description/) | 源码：[JavaScript](./1404%20Number%20of%20Steps%20to%20Reduce%20a%20Number%20in%20Binary%20Representation%20to%20One.js) · [Go](./1404%20Number%20of%20Steps%20to%20Reduce%20a%20Number%20in%20Binary%20Representation%20to%20One.go) · [Rust](./1404%20Number%20of%20Steps%20to%20Reduce%20a%20Number%20in%20Binary%20Representation%20to%20One.rs)

## 题目描述

<p>给你一个以二进制形式表示的数字 <code>s</code> 。请你返回按下述规则将其减少到 1 所需要的步骤数：</p>

<ul>
	<li>
	<p>如果当前数字为偶数，则将其除以 <code>2</code> 。</p>
	</li>
	<li>
	<p>如果当前数字为奇数，则将其加上 <code>1</code> 。</p>
	</li>
</ul>

<p>题目保证你总是可以按上述规则将测试用例变为 1 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "1101"
<strong>输出：</strong>6
<strong>解释：</strong>"1101" 表示十进制数 13 。
Step 1) 13 是奇数，加 1 得到 14&nbsp;
Step 2) 14 是偶数，除 2 得到 7
Step 3) 7  是奇数，加 1 得到 8
Step 4) 8  是偶数，除 2 得到 4&nbsp; 
Step 5) 4  是偶数，除 2 得到 2&nbsp;
Step 6) 2  是偶数，除 2 得到 1&nbsp; 
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "10"
<strong>输出：</strong>1
<strong>解释：</strong>"10" 表示十进制数 2 。
Step 1) 2 是偶数，除 2 得到 1 
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "1"
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length&nbsp;&lt;= 500</code></li>
	<li><code>s</code> 由字符 <code>'0'</code> 或 <code>'1'</code> 组成。</li>
	<li><code>s[0] == '1'</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 按题意反复对整数做「奇数加一、偶数右移」， $s$ 最长 $500$，若每次在二进制串上做加法并处理进位，最坏每次加一可能扫过整串。
>
> 从最低位向前看：当前位为 $0$ 时只需一次右移；为 $1$ 时先加一变成偶数再右移，加一产生的进位会向高位传播。因此不必改写字符串，用布尔 $\textit{carry}$ 记录尚未消化的加一即可。
>
> 自右向左扫描 $s[1:]$（最高位单独处理），遇 $1$ 则步数加二并置位进位，遇 $0$ 则步数加一。扫描结束后若进位仍在，最高位还需再计一步。

我们模拟操作 $1$ 和 $2$，同时维护一个进位 $\textit{carry}$ 来表示当前是否有进位，初始时 $\textit{carry} = \textit{false}$。

我们从字符串 $s$ 的末尾开始向前遍历：

- 如果 $\textit{carry}$ 为 $\textit{true}$，则当前位 $c$ 需要加 $1$，如果 $c$ 是 $0$，则加 $1$ 后变为 $1$，同时 $\textit{carry}$ 变为 $\textit{false}$；如果 $c$ 是 $1$，则加 $1$ 后变为 $0$，同时 $\textit{carry}$ 保持为 $\textit{true}$。
- 如果 $c$ 是 $1$，则需要执行操作 $1$，即加 $1$，同时 $\textit{carry}$ 变为 $\textit{true}$。
- 此时 $c$ 是 $0$，则需要执行操作 $2$，即除以 $2$。

当遍历结束后，如果 $\textit{carry}$ 仍然为 $\textit{true}$，则需要再执行一次操作 $1$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Simulating add-one / right-shift on a 500-bit string is correct, but a naive add can rescan the whole string on every carry.
>
> From the low end: a $0$ costs one shift; a $1$ must be incremented to become even, then shifted, and the carry may propagate. A Boolean $\textit{carry}$ records a pending increment without rewriting $s$.
>
> Scan $s$ from the right (except the leading bit). A $1$ costs two steps and sets carry; a $0$ costs one. A leftover carry after the loop adds one more step on the leading bit.

We simulate operations $1$ and $2$, while maintaining a carry $\textit{carry}$ to indicate whether there is a current carry. Initially, $\textit{carry} = \textit{false}$.

We traverse the string $s$ from the end toward the beginning:

- If $\textit{carry}$ is $\textit{true}$, the current bit $c$ needs to be incremented by $1$. If $c$ is $0$, it becomes $1$ after adding $1$, and $\textit{carry}$ becomes $\textit{false}$; if $c$ is $1$, it becomes $0$ after adding $1$, and $\textit{carry}$ remains $\textit{true}$.
- If $c$ is $1$, we need to perform operation $1$, i.e., add $1$, and $\textit{carry}$ becomes $\textit{true}$.
- At this point $c$ is $0$, so we need to perform operation $2$, i.e., divide by $2$.

After the traversal, if $\textit{carry}$ is still $\textit{true}$, we need to perform operation $1$ one more time.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制字符串 s"]) --> A["初始化步数 ans = 0，进位 carry = false"]
    A --> B["从右向左遍历下标 i = len - 1 到 1"]
    B --> C{"结合 carry 后当前位为 '1'?"}
    C -->|"是"| D["置 carry = true，步数加 2（加一并右移）"]
    C -->|"否"| E["步数加 1（直接右移），更新 carry"]
    D --> F{"还有未处理高位（i 大于 1）?"}
    E --> F
    F -->|"是"| B
    F -->|"否"| G["若 carry 为 true 则 ans 加 1"]
    G --> Z(["返回总步骤数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1404 Number of Steps to Reduce a Number in Binary Representation to One.js](./1404%20Number%20of%20Steps%20to%20Reduce%20a%20Number%20in%20Binary%20Representation%20to%20One.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-steps-to-reduce-a-number-in-binary-representation-to-one/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function numSteps(s) {
    let ans = 0;
    let carry = false;
    for(let i = s.length - 1; i > 0; i--){
        let c = s[i];
        if (carry) {
            if (c === '0') {
                c = '1';
                carry = false;
            } else {
                c = '0';
            }
        }
        if (c === '1') {
            ans++;
            carry = true;
        }
        ans++;
    }
    if (carry) {
        ans++;
    }
    return ans;
}
```

### Go

> 源码：[1404 Number of Steps to Reduce a Number in Binary Representation to One.go](./1404%20Number%20of%20Steps%20to%20Reduce%20a%20Number%20in%20Binary%20Representation%20to%20One.go)

```go
// @desc see:https://leetcode.com/problems/number-of-steps-to-reduce-a-number-in-binary-representation-to-one/description/

func numSteps(s string) int {
	ans := 0
	carry := false
	for i := len(s) - 1; i > 0; i-- {
		c := s[i]
		if carry {
			if c == '0' {
				c = '1'
				carry = false
			} else {
				c = '0'
			}
		}
		if c == '1' {
			ans++
			carry = true
		}
		ans++
	}
	if carry {
		ans++
	}
	return ans
}
```

### Rust

> 源码：[1404 Number of Steps to Reduce a Number in Binary Representation to One.rs](./1404%20Number%20of%20Steps%20to%20Reduce%20a%20Number%20in%20Binary%20Representation%20to%20One.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-steps-to-reduce-a-number-in-binary-representation-to-one/description/

impl Solution {
    pub fn num_steps(s: String) -> i32 {
        let bytes = s.as_bytes();
        let mut ans: i32 = 0;
        let mut carry = false;

        for i in (1..bytes.len()).rev() {
            let mut c = bytes[i];

            if carry {
                if c == b'0' {
                    c = b'1';
                    carry = false;
                } else {
                    c = b'0';
                }
            }

            if c == b'1' {
                ans += 1;
                carry = true;
            }

            ans += 1;
        }

        if carry {
            ans += 1;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1404](https://leetcode.cn/problems/number-of-steps-to-reduce-a-number-in-binary-representation-to-one/description/) · [LeetCode #1404](https://leetcode.com/problems/number-of-steps-to-reduce-a-number-in-binary-representation-to-one/description/)。
