# [385. 迷你语法分析器 (Mini Parser)](https://leetcode.cn/problems/mini-parser/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`深度优先搜索`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/mini-parser/description/) · [LeetCode 英文题面](https://leetcode.com/problems/mini-parser/description/) | 源码：[JavaScript](./385%20Mini%20Parser.js) · [Go](./385%20Mini%20Parser.go) · [Rust](./385%20Mini%20Parser.rs)

## 题目描述

<p>给定一个字符串 s 表示一个整数嵌套列表，实现一个解析它的语法分析器并返回解析的结果&nbsp;<code>NestedInteger</code> 。</p>

<p>列表中的每个元素只可能是整数或整数嵌套列表</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "324",
<strong>输出：</strong>324
<strong>解释：</strong>你应该返回一个 NestedInteger 对象，其中只包含整数值 324。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "[123,[456,[789]]]",
<strong>输出：</strong>[123,[456,[789]]]
<strong>解释：</strong>返回一个 NestedInteger 对象包含一个有两个元素的嵌套列表：
1. 一个 integer 包含值 123
2. 一个包含两个元素的嵌套列表：
    i.  一个 integer 包含值 456
    ii. 一个包含一个元素的嵌套列表
         a. 一个 integer 包含值 789
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>s</code> 由数字、方括号&nbsp;<code>"[]"</code>、负号&nbsp;<code>'-'</code>&nbsp;、逗号&nbsp;<code>','</code>组成</li>
	<li>用例保证&nbsp;<code>s</code> 是可解析的&nbsp;<code>NestedInteger</code></li>
	<li>输入中的所有值的范围是&nbsp;<code>[-10<sup>6</sup>, 10<sup>6</sup>]</code></li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 把嵌套列表的字符串解析成 `NestedInteger`。文法是整数或 `[元素,…,元素]`，可用递归下降。
>
> 空串或 `[]` 返回空列表；不以 `[` 开头则整段是整数。否则在深度为 $0$ 的逗号（或末尾）处切开，递归解析每段并 `add`。深度随括号增减，保证切在顶层。

我们首先判断字符串 $s$ 是否为空或是一个空列表，如果是的话，直接返回一个空的 `NestedInteger` 即可。如果 $s$ 是一个整数，我们直接返回一个包含这个整数的 `NestedInteger`。否则，我们从左到右遍历字符串 $s$，如果当前深度为 $0$，并且遇到了逗号或者字符串 $s$ 的末尾，则我们截取出一个子串并递归调用函数解析该子串，将返回值加入到列表中。否则，如果当前遇到了左括号，我们将深度加 $1$，并继续遍历。如果遇到了右括号，我们将深度减 $1$，继续遍历。

遍历结束后，返回答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> Parse a nested-list string into `NestedInteger`. The grammar is an integer or `[elem,…,elem]`; recursive descent matches it.
>
> Empty or `[]` is an empty list; no leading `[` means a single integer. Otherwise split at depth-$0$ commas (or the end), recurse, and `add`. Depth tracks brackets so cuts stay at the top level.

We first judge whether the string $s$ is empty or an empty list. If so, simply return an empty `NestedInteger`. If $s$ is an integer, we simply return a `NestedInteger` containing this integer. Otherwise, we traverse the string $s$ from left to right. If the current depth is $0$ and we encounter a comma or the end of the string $s$, we take a substring and recursively call the function to parse the substring and add the return value to the list. Otherwise, if the current encounter is a left parenthesis, we increase the depth by $1$ and continue to traverse. If we encounter a right parenthesis, we decrease the depth by $1$ and continue to traverse.

After the traversal is over, return the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入嵌套列表字符串 s"]) --> A{"s 首字符是否为左括号?"}
    A -->|"否"| B(["解析为单个整数 NestedInteger 返回"])
    A -->|"是"| C["从左向右扫描并维护括号嵌套深度 depth"]
    C --> D{"遇到深度为 0 的逗号或右括号?"}
    D -->|"是"| E["切出当前顶层子串并递归解析后加入列表"]
    D -->|"否"| C
    E --> Z(["扫描结束返回完整 NestedInteger"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[385 Mini Parser.js](./385%20Mini%20Parser.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/mini-parser/description/
 */

/**
 * // This is the interface that allows for creating nested lists.
 * // You should not implement it, or speculate about its implementation
 * function NestedInteger() {
 *
 *     Return true if this NestedInteger holds a single integer, rather than a nested list.
 *     @return {boolean}
 *     this.isInteger = function() {
 *         ...
 *     };
 *
 *     Return the single integer that this NestedInteger holds, if it holds a single integer
 *     Return null if this NestedInteger holds a nested list
 *     @return {integer}
 *     this.getInteger = function() {
 *         ...
 *     };
 *
 *     Set this NestedInteger to hold a single integer equal to value.
 *     @return {void}
 *     this.setInteger = function(value) {
 *         ...
 *     };
 *
 *     Set this NestedInteger to hold a nested list and adds a nested integer elem to it.
 *     @return {void}
 *     this.add = function(elem) {
 *         ...
 *     };
 *
 *     Return the nested list that this NestedInteger holds, if it holds a nested list
 *     Return null if this NestedInteger holds a single integer
 *     @return {NestedInteger[]}
 *     this.getList = function() {
 *         ...
 *     };
 * };
 */
var deserialize = function (s) {
  if (s[0] !== '[') {
    const single = new NestedInteger();
    single.setInteger(Number(s));
    return single;
  }
  const stack = [];
  let current = null, start = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '[') {
      if (current) stack.push(current);
      current = new NestedInteger();
      start = i + 1;
    } else if (ch === ',' || ch === ']') {
      if (i > start) {
        const num = new NestedInteger();
        num.setInteger(Number(s.slice(start, i)));
        current.add(num);
      }
      start = i + 1;
      if (ch === ']' && stack.length) {
        const parent = stack.pop();
        parent.add(current);
        current = parent;
      }
    }
  }
  return current;
};
```

### Go

> 源码：[385 Mini Parser.go](./385%20Mini%20Parser.go)

```go
// @desc see:https://leetcode.com/problems/mini-parser/description/

/**
 * // This is the interface that allows for creating nested lists.
 * // You should not implement it, or speculate about its implementation
 * type NestedInteger struct {
 * }
 *
 * // Return true if this NestedInteger holds a single integer, rather than a nested list.
 * func (n NestedInteger) IsInteger() bool {}
 *
 * // Return the single integer that this NestedInteger holds, if it holds a single integer
 * // The result is undefined if this NestedInteger holds a nested list
 * // So before calling this method, you should have a check
 * func (n NestedInteger) GetInteger() int {}
 *
 * // Set this NestedInteger to hold a single integer.
 * func (n *NestedInteger) SetInteger(value int) {}
 *
 * // Set this NestedInteger to hold a nested list and adds a nested integer to it.
 * func (n *NestedInteger) Add(elem NestedInteger) {}
 *
 * // Return the nested list that this NestedInteger holds, if it holds a nested list
 * // The list length is zero if this NestedInteger holds a single integer
 * // You can access NestedInteger's List element directly if you want to modify it
 * func (n NestedInteger) GetList() []*NestedInteger {}
 */
func deserialize(s string) *NestedInteger {
	ans := &NestedInteger{}
	if s == "" || s == "[]" {
		return ans
	}
	if s[0] != '[' {
		v, _ := strconv.Atoi(s)
		ans.SetInteger(v)
		return ans
	}
	depth := 0
	for i, j := 1, 1; i < len(s); i++ {
		if depth == 0 && (s[i] == ',' || i == len(s)-1) {
			(*ans).Add(*deserialize(s[j:i]))
			j = i + 1
		} else if s[i] == '[' {
			depth++
		} else if s[i] == ']' {
			depth--
		}
	}
	return ans
}
```

### Rust

> 源码：[385 Mini Parser.rs](./385%20Mini%20Parser.rs)

```rust
// @desc see:https://leetcode.com/problems/mini-parser/description/

use std::iter::Peekable;

impl Solution {
    fn integer(iter: &mut Peekable<impl Iterator<Item = u8>>) -> Option<i32> {
        fn build_integer(iter: &mut Peekable<impl Iterator<Item = u8>>) -> i32 {
            let mut result = i32::from(iter.next().unwrap() - b'0');

            while let Some(&c @ b'0'..=b'9') = iter.peek() {
                result = result * 10 + i32::from(c - b'0');
                iter.next();
            }

            result
        }

        match iter.peek() {
            Some(b'0'..=b'9') => Some(build_integer(iter)),
            Some(b'-') => {
                iter.next();

                Some(-build_integer(iter))
            }
            _ => None,
        }
    }

    fn list(iter: &mut Peekable<impl Iterator<Item = u8>>) -> Vec<NestedInteger> {
        let mut result = Vec::new();

        if let Some(item) = Self::nested_integer(iter) {
            result.push(item);

            while iter.peek().copied() == Some(b',') {
                iter.next();
                result.push(Self::nested_integer(iter).unwrap());
            }
        }

        result
    }

    fn nested_integer(iter: &mut Peekable<impl Iterator<Item = u8>>) -> Option<NestedInteger> {
        if iter.peek().copied() == Some(b'[') {
            iter.next();

            let list = Self::list(iter);

            iter.next();

            Some(NestedInteger::List(list))
        } else {
            Self::integer(iter).map(NestedInteger::Int)
        }
    }

    pub fn deserialize(s: String) -> NestedInteger {
        Self::nested_integer(&mut s.bytes().peekable()).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #385](https://leetcode.cn/problems/mini-parser/description/) · [LeetCode #385](https://leetcode.com/problems/mini-parser/description/)。
