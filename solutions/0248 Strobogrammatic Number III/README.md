# [248. 中心对称数 III (Strobogrammatic Number III) 🔒](https://leetcode.cn/problems/strobogrammatic-number-iii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`递归`、`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/strobogrammatic-number-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/strobogrammatic-number-iii/description/) | 源码：[JavaScript](./248%20Strobogrammatic%20Number%20III.js) · [Go](./248%20Strobogrammatic%20Number%20III.go) · [Rust](./248%20Strobogrammatic%20Number%20III.rs)

## 题目描述

<p>给定两个字符串 low 和 high 表示两个整数 <code>low</code>&nbsp;和 <code>high</code> ，其中&nbsp;<code>low &lt;= high</code>&nbsp;，返回 范围 <code>[low, high]</code>&nbsp;内的 <strong>「中心对称数」</strong>总数&nbsp;&nbsp;。</p>

<p><strong>中心对称数&nbsp;</strong>是一个数字在旋转了&nbsp;<code>180</code> 度之后看起来依旧相同的数字（或者上下颠倒地看）。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> low = "50", high = "100"
<strong>输出:</strong> 3 
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> low = "0", high = "0"
<strong>输出:</strong> 1
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong><meta charset="UTF-8" /></p>

<p><meta charset="UTF-8" /></p>

<ul>
	<li><code>1 &lt;= low.length, high.length &lt;= 15</code></li>
	<li><code>low</code>&nbsp;和&nbsp;<code>high</code>&nbsp;只包含数字</li>
	<li><code>low &lt;= high</code></li>
	<li><code>low</code>&nbsp;and&nbsp;<code>high</code>&nbsp;不包含任何前导零，除了零本身。</li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 区间内逐个数判定中心对称偏慢。与上一题相同，按长度生成全部中心对称数，再判断是否落在 $[\textit{low},\textit{high}]$。
>
> 长度从 $|\textit{low}|$ 到 $|\textit{high}|$ 枚举，生成后转整数比较即可。

若长度为 $1$，则中心对称数只有 $0, 1, 8$；若长度为 $2$，则中心对称数只有 $11, 69, 88, 96$。

我们设计递归函数 $\textit{dfs}(u)$，其返回长度为 $u$ 的中心对称数。

若 $u$ 为 $0$，返回包含一个空串的列表，即 `[""]`；若 $u$ 为 $1$，返回列表 `["0", "1", "8"]`。

若 $u$ 大于 $1$，我们对长度为 $u - 2$ 的所有中心对称数进行遍历，对于每个中心对称数 $v$，在其左右两侧分别添加 $1, 8, 6, 9$，即可得到长度为 $u$ 的中心对称数。

注意，如果 $u\neq n$，我们还可以在中心对称数的左右两侧分别添加 $0$。

设 $\textit{low}$ 和 $\textit{high}$ 的长度分别为 $a$ 和 $b$。

接下来，我们在 $[a,..b]$ 范围内遍历所有长度，对于每个长度 $n$，我们获取所有中心对称数 $\textit{dfs}(n)$，然后判断是否在 $[\textit{low}, \textit{high}]$ 范围内，若在，答案加一。

时间复杂度 $O(2^{n+2} \log n)$。

相似题目：

- [247. 中心对称数 II](https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0247.Strobogrammatic%20Number%20II/README.md)

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> Testing every integer in the range is slow. As in the previous problem, generate all strobogrammatic numbers by length and keep those inside $[\textit{low},\textit{high}]$.
>
> Enumerate lengths from $|\textit{low}|$ to $|\textit{high}|$ and compare the integers.

If the length is $1$, then the strobogrammatic numbers are only $0, 1, 8$; if the length is $2$, then the strobogrammatic numbers are only $11, 69, 88, 96$.

We design a recursive function $\textit{dfs}(u)$, which returns the strobogrammatic numbers of length $u$.

If $u$ is $0$, return a list containing an empty string, i.e., `[""]`; if $u$ is $1$, return the list `["0", "1", "8"]`.

If $u$ is greater than $1$, we traverse all the strobogrammatic numbers of length $u - 2$. For each strobogrammatic number $v$, we add $1, 8, 6, 9$ to both sides of it, and we can get the strobogrammatic numbers of length $u$.

Note that if $u \neq n$, we can also add $0$ to both sides of the strobogrammatic number.

Let the lengths of $\textit{low}$ and $\textit{high}$ be $a$ and $b$ respectively.

Next, we traverse all lengths in the range $[a,..b]$. For each length $n$, we get all strobogrammatic numbers $\textit{dfs}(n)$, and then check whether they are in the range $[\textit{low}, \textit{high}]$. If they are, we increment the answer.

The time complexity is $O(2^{n+2} \log n)$.

Similar problems:

- [247. Strobogrammatic Number II](https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0247.Strobogrammatic%20Number%20II/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入下界串 low 与上界串 high"]) --> A["枚举长度 L 从 len(low) 到 len(high)"]
    A --> B["用递归由内向外生成长度为 L 的中心对称数"]
    B --> C["遍历该长度生成的每个字符串 s"]
    C --> D{"s 长度与边界相等时值是否在 [low, high] 内?"}
    D -->|"是"| E["合法计数器 ans 加 1"]
    D -->|"否"| F["跳过该数"]
    E --> G["继续下一长度或结束返回 ans"]
    F --> G
```

## 代码实现 / Implementation

### JavaScript

> 源码：[248 Strobogrammatic Number III.js](./248%20Strobogrammatic%20Number%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/strobogrammatic-number-iii/description/
 */

/**
 * @param {string} low
 * @param {string} high
 * @return {number}
 */
var strobogrammaticInRange = function(low, high) {
  const pairs = [
    ['0', '0'],
    ['1', '1'],
    ['6', '9'],
    ['8', '8'],
    ['9', '6']
  ];

  function generateStrobogrammatic(length, isOuter) {
    if (length === 0) return [''];
    if (length === 1) return ['0', '1', '8'];

    const result = [];
    const subNumbers = generateStrobogrammatic(length - 2, false);

    for (const [left, right] of pairs) {
      for (const sub of subNumbers) {
        if (isOuter && left === '0') continue;
        result.push(left + sub + right);
      }
    }

    return result;
  }

  function countInRange(num, lowVal, highVal) {
    if (num.length < lowVal.length || num.length > highVal.length) return false;
    if (num.length === lowVal.length && num < lowVal) return false;
    if (num.length === highVal.length && num > highVal) return false;
    return true;
  }

  let count = 0;
  const lowLength = low.length;
  const highLength = high.length;

  for (let len = lowLength; len <= highLength; len++) {
    const numbers = generateStrobogrammatic(len, true);
    for (const num of numbers) {
      if (countInRange(num, low, high)) {
        count++;
      }
    }
  }

  return count;
};
```

### Go

> 源码：[248 Strobogrammatic Number III.go](./248%20Strobogrammatic%20Number%20III.go)

```go
// @desc see:https://leetcode.com/problems/strobogrammatic-number-iii/description/

func strobogrammaticInRange(low string, high string) int {
	n := 0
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
	a, b := len(low), len(high)
	l, _ := strconv.Atoi(low)
	r, _ := strconv.Atoi(high)
	ans := 0
	for n = a; n <= b; n++ {
		for _, s := range dfs(n) {
			v, _ := strconv.Atoi(s)
			if l <= v && v <= r {
				ans++
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[248 Strobogrammatic Number III.rs](./248%20Strobogrammatic%20Number%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/strobogrammatic-number-iii/description/

impl Solution {
    pub fn strobogrammatic_in_range(low: String, high: String) -> i32 {
        let mut res = 0;
        let low: Vec<char> = low.chars().collect();
        let high: Vec<char> = high.chars().collect();
        for size in low.len()..=high.len() {
            let mut cur = vec!['0'; size];
            Self::dfs(size, 0, &mut cur, &mut res, &low, &high);
        }
        res
    }

    fn dfs(
        size: usize,
        start: usize,
        cur: &mut Vec<char>,
        all: &mut i32,
        low: &[char],
        high: &[char],
    ) {
        if start >= (1 + size) / 2 {
            if size > 1 && cur[0] == '0' {
                return;
            }
            if size == low.len() && cur.as_slice() < low {
                return;
            }
            if size == high.len() && cur.as_slice() > high {
                return;
            }
            *all += 1;
        } else {
            if start == size - 1 - start {
                for &c in &['0', '1', '8'] {
                    cur[start] = c;
                    Self::dfs(size, start + 1, cur, all, low, high);
                }
            } else {
                for &(a, b) in &[('0', '0'), ('1', '1'), ('6', '9'), ('8', '8'), ('9', '6')] {
                    cur[start] = a;
                    cur[size - 1 - start] = b;
                    Self::dfs(size, start + 1, cur, all, low, high);
                }
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #248](https://leetcode.cn/problems/strobogrammatic-number-iii/description/) · [LeetCode #248](https://leetcode.com/problems/strobogrammatic-number-iii/description/)。
