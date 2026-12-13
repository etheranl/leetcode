# [247. 中心对称数 II (Strobogrammatic Number II) 🔒](https://leetcode.cn/problems/strobogrammatic-number-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`递归`、`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/strobogrammatic-number-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/strobogrammatic-number-ii/description/) | 源码：[JavaScript](./247%20Strobogrammatic%20Number%20II.js) · [Go](./247%20Strobogrammatic%20Number%20II.go) · [Rust](./247%20Strobogrammatic%20Number%20II.rs)

## 题目描述

<p>给定一个整数&nbsp;<code>n</code>&nbsp;，返回所有长度为&nbsp;<code>n</code>&nbsp;的 <strong>中心对称数</strong>&nbsp;。你可以以 <strong>任何顺序</strong> 返回答案。</p>

<p><strong>中心对称数&nbsp;</strong>是一个数字在旋转了&nbsp;<code>180</code> 度之后看起来依旧相同的数字（或者上下颠倒地看）。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<b>输入：</b>n = 2
<b>输出：</b>["11","69","88","96"]
</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<b>输入：</b>n = 1
<b>输出：</b>["0","1","8"]</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 14</code></li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 长度为 $n$ 的中心对称数由更短的合法串左右加配对数字得到。长度为 $1$ 只有 $0,1,8$，长度为 $0$ 为空串。
>
> $\textit{dfs}(u)$ 在 $\textit{dfs}(u-2)$ 两侧加 $11,88,69,96$；仅当 $u\neq n$ 时才允许加 $00$，以免出现前导零。

若长度为 $1$，则中心对称数只有 $0, 1, 8$；若长度为 $2$，则中心对称数只有 $11, 69, 88, 96$。

我们设计递归函数 $\textit{dfs}(u)$，其返回长度为 $u$ 的中心对称数。答案为 $\textit{dfs}(n)$。

若 $u$ 为 $0$，返回包含一个空串的列表，即 `[""]`；若 $u$ 为 $1$，返回列表 `["0", "1", "8"]`。

若 $u$ 大于 $1$，我们对长度为 $u - 2$ 的所有中心对称数进行遍历，对于每个中心对称数 $v$，在其左右两侧分别添加 $1, 8, 6, 9$，即可得到长度为 `u` 的中心对称数。

注意，如果 $u\neq n$，我们还可以在中心对称数的左右两侧分别添加 $0$。

最终，我们将所有长度为 $n$ 的中心对称数返回即可。

时间复杂度 $O(2^{n+2})$。

相似题目：

- [248. 中心对称数 III 🔒](https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0248.Strobogrammatic%20Number%20III/README.md)

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> Length-$n$ strobogrammatic numbers are shorter valid strings with a mirrored pair wrapped around them. Length $1$ is $0,1,8$; length $0$ is the empty string.
>
> $\textit{dfs}(u)$ wraps $11,88,69,96$ around $\textit{dfs}(u-2)$, and wraps $00$ only when $u\neq n$ so the full number has no leading zero.

If the length is $1$, then the strobogrammatic numbers are only $0, 1, 8$; if the length is $2$, then the strobogrammatic numbers are only $11, 69, 88, 96$.

We design a recursive function $\textit{dfs}(u)$, which returns the strobogrammatic numbers of length $u$. The answer is $\textit{dfs}(n)$.

If $u$ is $0$, return a list containing an empty string, i.e., `[""]`; if $u$ is $1$, return the list `["0", "1", "8"]`.

If $u$ is greater than $1$, we traverse all the strobogrammatic numbers of length $u - 2$. For each strobogrammatic number $v$, we add $1, 8, 6, 9$ to both sides of it, and we can get the strobogrammatic numbers of length `u`.

Note that if $u \neq n$, we can also add $0$ to both sides of the strobogrammatic number.

Finally, we return all the strobogrammatic numbers of length $n$.

The time complexity is $O(2^{n+2})$.

Similar problems:

- [248. Strobogrammatic Number III 🔒](https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0248.Strobogrammatic%20Number%20III/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标长度 n"]) --> A["调用递归 dfs(u = n)"]
    A --> B{"u 为 0 或 1 ?"}
    B -->|"u == 0"| C(["返回空串列表 ['']"])
    B -->|"u == 1"| D(["返回单字符 ['0', '1', '8']"])
    B -->|"u ≥ 2"| E["递归获取内部子串列表 dfs(u - 2)"]
    E --> F["左右拼接 11, 69, 88, 96, 若 u ≠ n 则再拼 00"]
    F --> Z(["返回当前层构造的字符串列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[247 Strobogrammatic Number II.js](./247%20Strobogrammatic%20Number%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/strobogrammatic-number-ii/description/
 */

/**
 * @param {number} n
 * @return {string[]}
 */
var findStrobogrammatic = function(n) {
  const pairs = [
    ['0', '0'],
    ['1', '1'],
    ['6', '9'],
    ['8', '8'],
    ['9', '6']
  ];

  return generateStrobogrammatic(n, n);

  function generateStrobogrammatic(length, finalLength) {
    if (length === 0) return [''];
    if (length === 1) return ['0', '1', '8'];

    const result = [];
    const subNumbers = generateStrobogrammatic(length - 2, finalLength);
    for (const [left, right] of pairs) {
      for (const sub of subNumbers) {
        if (length === finalLength && left === '0') continue;
        result.push(left + sub + right);
      }
    }

    return result;
  }
};
```

### Go

> 源码：[247 Strobogrammatic Number II.go](./247%20Strobogrammatic%20Number%20II.go)

```go
// @desc see:https://leetcode.com/problems/strobogrammatic-number-ii/description/

func findStrobogrammatic(n int) []string {
	var dfs func(int) []string
	dfs = func(u int) []string {
		if u == 0 {
			return []string{""}
		}
		if u == 1 {
			return []string{"0", "1", "8"}
		}
		var ans []string
		pairs := [][]string{{"1", "1"}, {"8", "8"}, {"6", "9"}, {"9", "6"}}
		for _, v := range dfs(u - 2) {
			for _, p := range pairs {
				ans = append(ans, p[0]+v+p[1])
			}
			if u != n {
				ans = append(ans, "0"+v+"0")
			}
		}
		return ans
	}
	return dfs(n)
}
```

### Rust

> 源码：[247 Strobogrammatic Number II.rs](./247%20Strobogrammatic%20Number%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/strobogrammatic-number-ii/description/

use std::collections::HashMap;

impl Solution {
    pub fn find_strobogrammatic(n: i32) -> Vec<String> {
        let mut res = vec![];
        let hm: HashMap<char, char> =
            vec![('0', '0'), ('1', '1'), ('6', '9'), ('8', '8'), ('9', '6')]
                .into_iter()
                .collect();
        let n = n as usize;
        let mut cur: Vec<char> = vec![];
        Self::dfs(0, &mut cur, &mut res, &hm, n);
        res
    }

    fn dfs(
        i: usize,
        cur: &mut Vec<char>,
        all: &mut Vec<String>,
        hm: &HashMap<char, char>,
        n: usize,
    ) {
        if i == n {
            all.push(cur.iter().collect());
        } else {
            for (&k, &v) in hm {
                if n != 1 && i == 0 && k == '0' {
                    continue;
                }
                let j = n - 1 - i;
                if j < i && cur[j] != v {
                    continue;
                }
                if j == i && k != v {
                    continue;
                }
                cur.push(k);
                Self::dfs(i + 1, cur, all, hm, n);
                cur.pop();
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #247](https://leetcode.cn/problems/strobogrammatic-number-ii/description/) · [LeetCode #247](https://leetcode.com/problems/strobogrammatic-number-ii/description/)。
