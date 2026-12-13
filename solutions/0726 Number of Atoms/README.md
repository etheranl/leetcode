# [726. 原子的数量 (Number of Atoms)](https://leetcode.cn/problems/number-of-atoms/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`哈希表`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-atoms/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-atoms/description/) | 源码：[JavaScript](./726%20Number%20of%20Atoms.js) · [Go](./726%20Number%20of%20Atoms.go) · [Rust](./726%20Number%20of%20Atoms.rs)

## 题目描述

<p>给你一个字符串化学式 <code>formula</code> ，返回 <strong>每种原子的数量</strong> 。</p>

<p>原子总是以一个大写字母开始，接着跟随 0 个或任意个小写字母，表示原子的名字。</p>

<p>如果数量大于 1，原子后会跟着数字表示原子的数量。如果数量等于 1 则不会跟数字。</p>

<ul>
	<li>例如，<code>"H2O"</code> 和 <code>"H2O2"</code> 是可行的，但 <code>"H1O2"</code> 这个表达是不可行的。</li>
</ul>

<p>两个化学式连在一起可以构成新的化学式。</p>

<ul>
	<li>例如 <code>"H2O2He3Mg4"</code> 也是化学式。</li>
</ul>

<p>由括号括起的化学式并佐以数字（可选择性添加）也是化学式。</p>

<ul>
	<li>例如 <code>"(H2O2)"</code> 和 <code>"(H2O2)3"</code> 是化学式。</li>
</ul>

<p>返回所有原子的数量，格式为：第一个（按字典序）原子的名字，跟着它的数量（如果数量大于 1），然后是第二个原子的名字（按字典序），跟着它的数量（如果数量大于 1），以此类推。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>formula = "H2O"
<strong>输出：</strong>"H2O"
<strong>解释：</strong>原子的数量是 {'H': 2, 'O': 1}。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>formula = "Mg(OH)2"
<strong>输出：</strong>"H2MgO2"
<strong>解释：</strong>原子的数量是 {'H': 2, 'Mg': 1, 'O': 2}。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>formula = "K4(ON(SO3)2)2"
<strong>输出：</strong>"K4N2O14S4"
<strong>解释：</strong>原子的数量是 {'K': 4, 'N': 2, 'O': 14, 'S': 4}。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= formula.length&nbsp;&lt;= 1000</code></li>
	<li><code>formula</code> 由英文字母、数字、<code>'('</code> 和 <code>')'</code> 组成</li>
	<li><code>formula</code> 总是有效的化学式</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 化学式含括号与下标，需要统计每种原子的个数并按名字排序输出。公式长度 $\le 1000$，递归下降或栈都可以处理嵌套。
>
> 括号的倍数作用在整个子式上，从右往左扫描时，先遇到的下标可以立刻乘进当前倍数：遇 `)` 把当前倍数压栈并乘上下标，遇 `(` 再弹出恢复。
>
> 按此逆向累加：数字拼成 $\textit{freq}$，元素名（含后续小写）计入 $\textit{freq}\times\textit{multiplier}$。最后对键排序，个数为 $1$ 时省略数字。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A chemical formula with parentheses and counts must be tallied and printed with atoms in sorted order. Length $\le 1000$, so a stack or a recursive descent both work.
>
> A multiplier applies to a whole parenthesized group. Scanning right to left, a count is seen before the group: on `)` push the current multiplier and multiply by the count; on `(` restore it.
>
> Accumulate this way: digits form $\textit{freq}$, and each element name (plus trailing lowercase letters) adds $\textit{freq}\times\textit{multiplier}$. Sort the keys and omit a count of $1$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入化学式 formula"]) --> A["初始化计数表 cnt、倍数 multiplier = 1 与栈"]
    A --> B["从右向左扫描字符并拼接数字频次 freq"]
    B --> C{"遇到括号还是原子名?"}
    C -->|"右括号"| D["当前倍数入栈并乘以右侧下标 freq"]
    C -->|"左括号"| E["弹出栈顶恢复外层倍数"]
    C -->|"原子名"| F["将 freq × multiplier 累加到 cnt[原子]"]
    D --> Z(["扫描完按键名排序并格式化输出"])
    E --> Z
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[726 Number of Atoms.js](./726%20Number%20of%20Atoms.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-atoms/description/
 */

/**
 * @param {string} formula
 * @return {string}
 */
var countOfAtoms = function (formula) {
    const cnt = new Map();
    const stack = [];
    let multiplier = 1;
    let freq = 0;
    for (let i = formula.length - 1; i >= 0; --i) {
        const ch = formula.charCodeAt(i);
        if (ch >= 97 && ch <= 122) {
            const end = i--;
            while (i >= 0 && formula.charCodeAt(i) >= 97 && formula.charCodeAt(i) <= 122) {
                --i;
            }
            const key = formula.slice(i, end + 1);
            cnt.set(key, (cnt.get(key) ?? 0) + Math.max(freq, 1) * multiplier);
            freq = 0;
        } else if (ch >= 65 && ch <= 90) {
            const key = formula[i];
            cnt.set(key, (cnt.get(key) ?? 0) + Math.max(freq, 1) * multiplier);
            freq = 0;
        } else if (ch >= 48 && ch <= 57) {
            freq = ch - 48;
            let p = 10;
            while (
                i - 1 >= 0 &&
                formula.charCodeAt(i - 1) >= 48 &&
                formula.charCodeAt(i - 1) <= 57
            ) {
                freq += p * (formula.charCodeAt(--i) - 48);
                p *= 10;
            }
        } else if (formula[i] === ')') {
            stack.push(multiplier);
            multiplier *= Math.max(freq, 1);
            freq = 0;
        } else {
            multiplier = stack.pop();
        }
    }
    return [...cnt.entries()]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([k, v]) => (v > 1 ? k + v : k))
        .join('');
};
```

### Go

> 源码：[726 Number of Atoms.go](./726%20Number%20of%20Atoms.go)

```go
// @desc see:https://leetcode.com/problems/number-of-atoms/description/

func countOfAtoms(formula string) string {
	cnt := map[string]int{}
	var stack []int
	multiplier, freq := 1, 0
	for i := len(formula) - 1; i >= 0; i-- {
		c := formula[i]
		if c >= 'a' && c <= 'z' {
			end := i
			i--
			for i >= 0 && formula[i] >= 'a' && formula[i] <= 'z' {
				i--
			}
			cnt[formula[i:end+1]] += max(freq, 1) * multiplier
			freq = 0
		} else if c >= 'A' && c <= 'Z' {
			cnt[formula[i:i+1]] += max(freq, 1) * multiplier
			freq = 0
		} else if c >= '0' && c <= '9' {
			freq = int(c - '0')
			p := 10
			for i-1 >= 0 && formula[i-1] >= '0' && formula[i-1] <= '9' {
				i--
				freq += p * int(formula[i]-'0')
				p *= 10
			}
		} else if c == ')' {
			stack = append(stack, multiplier)
			multiplier *= max(freq, 1)
			freq = 0
		} else {
			multiplier = stack[len(stack)-1]
			stack = stack[:len(stack)-1]
		}
	}
	keys := make([]string, 0, len(cnt))
	for k := range cnt {
		keys = append(keys, k)
	}
	sort.Strings(keys)
	ans := []byte{}
	for _, key := range keys {
		ans = append(ans, key...)
		if cnt[key] > 1 {
			ans = append(ans, strconv.Itoa(cnt[key])...)
		}
	}
	return string(ans)
}
```

### Rust

> 源码：[726 Number of Atoms.rs](./726%20Number%20of%20Atoms.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-atoms/description/

use std::collections::HashMap;

impl Solution {
    fn number(mut input: &[u8]) -> (u32, &[u8]) {
        let mut result = 0;
        let mut base = 1;

        while let Some((last @ b'0'..=b'9', rest)) = input.split_last() {
            result += u32::from(last - b'0') * base;
            base *= 10;

            input = rest;
        }

        if result == 0 {
            result = 1;
        }

        (result, input)
    }

    fn atom(input: &[u8]) -> Option<(&[u8], &[u8])> {
        let i = input.iter().rposition(|c| !c.is_ascii_lowercase())?;

        input[i].is_ascii_uppercase().then(|| {
            let (rest, result) = input.split_at(i);

            (result, rest)
        })
    }

    fn group<'a>(mut input: &'a [u8], factor: u32, counts: &mut HashMap<&'a [u8], u32>) -> Option<&'a [u8]> {
        input = input.split_last().filter(|(c, _)| **c == b')')?.1;
        input = Self::formula(input, factor, counts).unwrap();

        Some(input.split_last().unwrap().1)
    }

    fn item<'a>(input: &'a [u8], factor: u32, counts: &mut HashMap<&'a [u8], u32>) -> Option<&'a [u8]> {
        match Self::atom(input) {
            None => Self::group(input, factor, counts),
            Some((name, next_input)) => {
                counts.entry(name).and_modify(|c| *c += factor).or_insert(factor);
                Some(next_input)
            }
        }
    }

    fn formula<'a>(mut input: &'a [u8], factor: u32, counts: &mut HashMap<&'a [u8], u32>) -> Option<&'a [u8]> {
        loop {
            let (count, next_input) = Self::number(input);

            if let Some(next_input) = Self::item(next_input, count * factor, counts) {
                input = next_input;
            } else {
                return Some(next_input);
            }
        }
    }

    pub fn count_of_atoms(formula: String) -> String {
        use std::io::Write;

        let mut counts = HashMap::new();

        Self::formula(formula.as_bytes(), 1, &mut counts).unwrap();

        let mut counts = counts.into_iter().collect::<Vec<_>>();

        counts.sort_unstable_by_key(|&(name, _)| name);

        let mut result = Vec::new();

        for (name, count) in counts {
            result.extend(name);

            if count > 1 {
                write!(&mut result, "{count}").unwrap();
            }
        }

        String::from_utf8(result).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #726](https://leetcode.cn/problems/number-of-atoms/description/) · [LeetCode #726](https://leetcode.com/problems/number-of-atoms/description/)。
