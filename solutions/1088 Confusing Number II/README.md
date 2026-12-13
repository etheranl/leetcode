# [1088. 易混淆数 II (Confusing Number II) 🔒](https://leetcode.cn/problems/confusing-number-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/confusing-number-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/confusing-number-ii/description/) | 源码：[JavaScript](./1088%20Confusing%20Number%20II.js) · [Go](./1088%20Confusing%20Number%20II.go) · [Rust](./1088%20Confusing%20Number%20II.rs)

## 题目描述

<p><strong>易混淆数</strong>（Confusing Number）指的是一个数字在整体旋转 <code>180°</code> 以后，能够得到一个和原来&nbsp;<strong>不同&nbsp;</strong>的数，且 <strong>新数字的每一位都应该是有效的</strong>。</p>

<p>本题我们会将数字旋转 <code>180°</code> 来生成一个新的数字。</p>

<ul>
	<li>当 <code>0</code>, <code>1</code>, <code>6</code>, <code>8</code>,&nbsp;<code>9</code> 旋转 <code>180°</code> 以后，我们得到的新数字分别为&nbsp;<code>0</code>, <code>1</code>, <code>9</code>, <code>8</code>,&nbsp;<code>6</code>。</li>
	<li>当&nbsp;<code>2</code>, <code>3</code>, <code>4</code>, <code>5</code>, <code>7</code> 旋转 <code>180°</code> 后，是 <strong>无法</strong> 得到任何数字的。</li>
</ul>

<p>请注意，在旋转一个数字之后，我们可以忽略前导零。</p>

<ul>
	<li>例如，在旋转 <code>8000</code> 之后，我们有 <code>0008</code> ，它被认为只是 <code>8</code> 。</li>
</ul>

<p>给出正整数&nbsp;<code>n</code>，请你返回&nbsp;&nbsp;<code>[1, n]</code><em>&nbsp;范围内的 <strong>易混淆数</strong> 的数量&nbsp;</em>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 20
<strong>输出：</strong>6
<strong>解释：</strong>易混淆数为 [6,9,10,16,18,19]。
6 转换为 9
9 转换为 6
10 转换为 01 也就是 1
16 转换为 91
18 转换为 81
19 转换为 61
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 100
<strong>输出：</strong>19
<strong>解释：</strong>易混淆数为 [6,9,10,16,18,19,60,61,66,68,80,81,86,89,90,91,98,99,100]。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数位 DP

> **思考**
>
> 统计 $[1,n]$ 中旋转后变成不同数的个数， $n\le 10^9$，不能枚举。可旋转的数位只有 $0,1,6,8,9$，应按位构造合法数字再判断是否易混淆。
>
> 数位 DFS 从高到低填写，仅枚举映射表非 $-1$ 的数位，并受 $n$ 的上界约束。到达末位后用与 $1056$ 相同的旋转比较判定。
>
> $d$ 同时用于填写与 $\textit{check}$，前导零作为数值 $0$ 自然处理。

我们先将数字 $n$ 转成字符串 $s$。

接下来，我们定义一个函数 $\textit{check}(x)$，用来判断 $x$ 在旋转 $180^\circ$ 之后是否变成了一个不同的数。如果 $x$ 在旋转 $180^\circ$ 之后变成了一个不同的数，那么我们就称 $x$ 是一个易混淆数。

然后，我们定义另一个函数 $\textit{dfs}(\textit{pos}, \textit{limit}, x)$，用于搜索从高位到低位的每一位。其中：

- 参数 $\textit{pos}$ 表示当前搜索到的位置，初始时为 $0$；
- 参数 $\textit{limit}$ 表示当前搜索的数是否受到上界的限制，初始时为 $\textit{true}$；
- 参数 $x$ 表示当前搜索的数，初始时为 $0$。

在 $\textit{dfs}(\textit{pos}, \textit{limit}, x)$ 中，如果 $\textit{pos} \geq \textit{len}(s)$，那么我们就判断 $x$ 是否是一个易混淆数，如果是则返回 $1$，否则返回 $0$。

否则，我们计算出当前位置上的数字的上界 $up$，然后枚举当前位置上的数字 $i$，如果 $i$ 在旋转 $180^\circ$ 之后不是一个数字，那么我们就直接跳过这个数字。否则，我们将 $x$ 更新为 $x \times 10 + i$，并根据 $\textit{limit}$ 的值决定下一步搜索的时候是否受到上界的限制，最后将答案返回。

最终的答案即为 $\textit{dfs}(0, \textit{true}, 0)$。

时间复杂度 $O(5^{\log_{10}n})$，空间复杂度 $O(\log_{10}n)$。其中 $5^{\log_{10}n}$ 表示 $n$ 的位数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count confusing numbers in $[1,n]$ for $n\le 10^9$. Only digits $0,1,6,8,9$ survive a rotation, so we build valid numbers digit by digit and then test the rotation.
>
> Digit DFS from the high end enumerates mapped digits under the bound of $n$. At a complete number we reuse the rotation check from problem $1056$.
>
> The table $d$ is used both while filling and inside `check`; leading zeros are just the integer $0$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A["仅取合法可旋转数字 0, 1, 6, 8, 9 建映射 d"]
    A --> B["从高位起执行受限数位 DFS(pos, limit, x)"]
    B --> C{"已填完所有数位?"}
    C -->|"否"| D["在约束上限内枚举合法数位拼成新数递归"]
    D --> B
    C -->|"是"| E["旋转当前数 x 得到 y，判断 x ≠ y"]
    E --> Z(["累加有效易混淆数并返回总个数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1088 Confusing Number II.js](./1088%20Confusing%20Number%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/confusing-number-ii/description/
 */

function confusingNumberII(n) {
    const s = n.toString();
    const d = [
        0,
        1,
        -1,
        -1,
        -1,
        -1,
        9,
        -1,
        8,
        6
    ];
    const check = (x)=>{
        let y = 0;
        for(let t = x; t > 0; t = Math.floor(t / 10)){
            const v = t % 10;
            y = y * 10 + d[v];
        }
        return x !== y;
    };
    const dfs = (pos, limit, x)=>{
        if (pos >= s.length) {
            return check(x) ? 1 : 0;
        }
        const up = limit ? parseInt(s[pos]) : 9;
        let ans = 0;
        for(let i = 0; i <= up; ++i){
            if (d[i] !== -1) {
                ans += dfs(pos + 1, limit && i === up, x * 10 + i);
            }
        }
        return ans;
    };
    return dfs(0, true, 0);
}
```

### Go

> 源码：[1088 Confusing Number II.go](./1088%20Confusing%20Number%20II.go)

```go
// @desc see:https://leetcode.com/problems/confusing-number-ii/description/

func confusingNumberII(n int) int {
	d := [10]int{0, 1, -1, -1, -1, -1, 9, -1, 8, 6}
	s := strconv.Itoa(n)
	check := func(x int) bool {
		y := 0
		for t := x; t > 0; t /= 10 {
			v := t % 10
			y = y*10 + d[v]
		}
		return x != y
	}
	var dfs func(pos int, limit bool, x int) int
	dfs = func(pos int, limit bool, x int) (ans int) {
		if pos >= len(s) {
			if check(x) {
				return 1
			}
			return 0
		}
		up := 9
		if limit {
			up = int(s[pos] - '0')
		}
		for i := 0; i <= up; i++ {
			if d[i] != -1 {
				ans += dfs(pos+1, limit && i == up, x*10+i)
			}
		}
		return
	}
	return dfs(0, true, 0)
}
```

### Rust

> 源码：[1088 Confusing Number II.rs](./1088%20Confusing%20Number%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/confusing-number-ii/description/

impl Solution {
    pub fn confusing_number_ii(n: i32) -> i32 {
        const ROT: [i32; 10] = [0, 1, -1, -1, -1, -1, 9, -1, 8, 6];
        let s = n.to_string();
        let bytes = s.as_bytes();

        fn check(mut x: i64) -> bool {
            let orig = x;
            let mut y = 0i64;
            while x > 0 {
                let v = (x % 10) as usize;
                y = y * 10 + ROT[v] as i64;
                x /= 10;
            }
            orig != y
        }

        fn dfs(pos: usize, limit: bool, x: i64, bytes: &[u8]) -> i32 {
            if pos >= bytes.len() {
                return i32::from(check(x));
            }
            let up = if limit { (bytes[pos] - b'0') as i32 } else { 9 };
            let mut ans = 0;
            for i in 0..=up {
                if ROT[i as usize] != -1 {
                    ans += dfs(pos + 1, limit && i == up, x * 10 + i as i64, bytes);
                }
            }
            ans
        }

        dfs(0, true, 0, bytes)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1088](https://leetcode.cn/problems/confusing-number-ii/description/) · [LeetCode #1088](https://leetcode.com/problems/confusing-number-ii/description/)。
