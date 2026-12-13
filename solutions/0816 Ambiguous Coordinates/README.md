# [816. 模糊坐标 (Ambiguous Coordinates)](https://leetcode.cn/problems/ambiguous-coordinates/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`回溯`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/ambiguous-coordinates/description/) · [LeetCode 英文题面](https://leetcode.com/problems/ambiguous-coordinates/description/) | 源码：[JavaScript](./816%20Ambiguous%20Coordinates.js) · [Go](./816%20Ambiguous%20Coordinates.go) · [Rust](./816%20Ambiguous%20Coordinates.rs)

## 题目描述

<p>我们有一些二维坐标，如&nbsp;<code>&quot;(1, 3)&quot;</code>&nbsp;或&nbsp;<code>&quot;(2, 0.5)&quot;</code>，然后我们移除所有逗号，小数点和空格，得到一个字符串<code>S</code>。返回所有可能的原始字符串到一个列表中。</p>

<p>原始的坐标表示法不会存在多余的零，所以不会出现类似于&quot;00&quot;, &quot;0.0&quot;, &quot;0.00&quot;, &quot;1.0&quot;, &quot;001&quot;, &quot;00.01&quot;或一些其他更小的数来表示坐标。此外，一个小数点前至少存在一个数，所以也不会出现&ldquo;.1&rdquo;形式的数字。</p>

<p>最后返回的列表可以是任意顺序的。而且注意返回的两个数字中间（逗号之后）都有一个空格。</p>

<p>&nbsp;</p>

<pre>
<strong>示例 1:</strong>
<strong>输入:</strong> &quot;(123)&quot;
<strong>输出:</strong> [&quot;(1, 23)&quot;, &quot;(12, 3)&quot;, &quot;(1.2, 3)&quot;, &quot;(1, 2.3)&quot;]
</pre>

<pre>
<strong>示例 2:</strong>
<strong>输入:</strong> &quot;(00011)&quot;
<strong>输出:</strong> &nbsp;[&quot;(0.001, 1)&quot;, &quot;(0, 0.011)&quot;]
<strong>解释:</strong> 
0.0, 00, 0001 或 00.01 是不被允许的。
</pre>

<pre>
<strong>示例 3:</strong>
<strong>输入:</strong> &quot;(0123)&quot;
<strong>输出:</strong> [&quot;(0, 123)&quot;, &quot;(0, 12.3)&quot;, &quot;(0, 1.23)&quot;, &quot;(0.1, 23)&quot;, &quot;(0.1, 2.3)&quot;, &quot;(0.12, 3)&quot;]
</pre>

<pre>
<strong>示例 4:</strong>
<strong>输入:</strong> &quot;(100)&quot;
<strong>输出:</strong> [(10, 0)]
<strong>解释:</strong> 
1.0 是不被允许的。
</pre>

<p>&nbsp;</p>

<p><strong>提示: </strong></p>

<ul>
	<li><code>4 &lt;= S.length &lt;= 12</code>.</li>
	<li><code>S[0]</code> = &quot;(&quot;, <code>S[S.length - 1]</code> = &quot;)&quot;, 且字符串&nbsp;<code>S</code>&nbsp;中的其他元素都是数字。</li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：暴力模拟

> **思考**
>
> 在括号内插入逗号与可选小数点，枚举所有合法坐标。串长不超过 $12$，枚举逗号位置后再枚举小数点位置即可。
>
> 一段数字合法当且仅当整数部分无前导零（单独的 $0$ 除外），小数部分无后导零。对左右两段分别生成合法写法再两两组合。

枚举纵坐标的起始位置，然后分别获取横、纵坐标的所有可能的表示形式，最后将横、纵坐标的所有可能的表示形式组合起来。

我们将一个坐标值 $x$ 或 $y$ 按照小数点的位置分成左右两部分，那么两部分应该满足以下条件：

1. 左半部分不能以 0 开头，除非左半部分只有 0；
2. 右半部分不能以 0 结尾。

时间复杂度 $O(n^3)$。其中 $n$ 为字符串 $S$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We insert a comma and optional decimal points inside the parentheses. The string length is at most $12$, so trying every comma position and every decimal placement is enough.
>
> A piece is valid iff the integer part has no leading zero (except a lone $0$) and the fraction has no trailing zero. Generate both sides independently and pair them.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["去掉外层括号，枚举逗号分割下标 i"]
    A --> B["对左右两段分别枚举无小数点与插小数点写法"]
    B --> C{"整数部分无前导 0 且小数部分无尾 0?"}
    C -->|"是"| D["收集该合法坐标数值表示"]
    C -->|"否"| E["过滤掉非法格式"]
    D --> F["对左右合法列表做笛卡尔积拼成 (x, y)"]
    E --> F
    F --> Z(["汇总全部逗号切分方案并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[816 Ambiguous Coordinates.js](./816%20Ambiguous%20Coordinates.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/ambiguous-coordinates/description/
 */

/**
 * @param {string} s
 * @return {string[]}
 */
function ambiguousCoordinates(s) {
    s = s.slice(1, s.length - 1);
    const n = s.length;
    const dfs = (s)=>{
        const res = [];
        for(let i = 1; i < s.length; i++){
            const t = `${s.slice(0, i)}.${s.slice(i)}`;
            if (`${Number(t)}` === t) {
                res.push(t);
            }
        }
        if (`${Number(s)}` === s) {
            res.push(s);
        }
        return res;
    };
    const ans = [];
    for(let i = 1; i < n; i++){
        for (const left of dfs(s.slice(0, i))){
            for (const right of dfs(s.slice(i))){
                ans.push(`(${left}, ${right})`);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[816 Ambiguous Coordinates.go](./816%20Ambiguous%20Coordinates.go)

```go
// @desc see:https://leetcode.com/problems/ambiguous-coordinates/description/

func ambiguousCoordinates(s string) []string {
	f := func(i, j int) []string {
		res := []string{}
		for k := 1; k <= j-i; k++ {
			l, r := s[i:i+k], s[i+k:j]
			ok := (l == "0" || l[0] != '0') && (r == "" || r[len(r)-1] != '0')
			if ok {
				t := ""
				if k < j-i {
					t = "."
				}
				res = append(res, l+t+r)
			}
		}
		return res
	}

	n := len(s)
	ans := []string{}
	for i := 2; i < n-1; i++ {
		for _, x := range f(1, i) {
			for _, y := range f(i, n-1) {
				ans = append(ans, "("+x+", "+y+")")
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[816 Ambiguous Coordinates.rs](./816%20Ambiguous%20Coordinates.rs)

```rust
// @desc see:https://leetcode.com/problems/ambiguous-coordinates/description/

impl Solution {
    fn parse_number(s: &str, mut callback: impl FnMut((&str, &str))) {
        if s.len() == 1 {
            callback((s, ""));
        } else if let Some(suffix) = s.strip_prefix('0') {
            if !s.ends_with('0') {
                callback(("0", suffix));
            }
        } else if s.ends_with('0') {
            callback((s, ""));
        } else {
            for i in 1..=s.len() {
                callback(s.split_at(i));
            }
        }
    }

    fn measure_number_length(parts: (&str, &str)) -> usize {
        let integer_length = parts.0.len();

        if parts.1.is_empty() {
            integer_length
        } else {
            integer_length + 1 + parts.1.len()
        }
    }

    fn write_number(target: &mut String, parts: (&str, &str)) {
        target.push_str(parts.0);

        if !parts.1.is_empty() {
            target.push('.');
            target.push_str(parts.1);
        }
    }

    pub fn ambiguous_coordinates(s: String) -> Vec<String> {
        let mut result = Vec::new();
        let s = &s[1..s.len() - 1];

        for i in 1..s.len() {
            let (left, right) = s.split_at(i);

            Self::parse_number(left, |x| {
                Self::parse_number(right, |y| {
                    let mut item =
                        String::with_capacity(Self::measure_number_length(x) + Self::measure_number_length(y) + 4);

                    item.push('(');
                    Self::write_number(&mut item, x);
                    item.push_str(", ");
                    Self::write_number(&mut item, y);
                    item.push(')');

                    result.push(item);
                });
            });
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #816](https://leetcode.cn/problems/ambiguous-coordinates/description/) · [LeetCode #816](https://leetcode.com/problems/ambiguous-coordinates/description/)。
