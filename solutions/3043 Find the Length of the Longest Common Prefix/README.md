# [3043. 最长公共前缀的长度 (Find the Length of the Longest Common Prefix)](https://leetcode.cn/problems/find-the-length-of-the-longest-common-prefix/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字典树`、`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-length-of-the-longest-common-prefix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-length-of-the-longest-common-prefix/description/) | 源码：[JavaScript](./3043%20Find%20the%20Length%20of%20the%20Longest%20Common%20Prefix.js) · [Go](./3043%20Find%20the%20Length%20of%20the%20Longest%20Common%20Prefix.go) · [Rust](./3043%20Find%20the%20Length%20of%20the%20Longest%20Common%20Prefix.rs)

## 题目描述

<p>给你两个 <strong>正整数 </strong>数组 <code>arr1</code> 和 <code>arr2</code> 。</p>

<p>正整数的 <strong>前缀 </strong>是其 <strong>最左边 </strong>的一位或多位数字组成的整数。例如，<code>123</code> 是整数 <code>12345</code> 的前缀，而 <code>234</code><strong> 不是 </strong>。</p>

<p>设若整数 <code>c</code> 是整数 <code>a</code> 和 <code>b</code> 的<strong> 公共前缀 </strong>，那么 <code>c</code> 需要同时是 <code>a</code> 和 <code>b</code> 的前缀。例如，<code>5655359</code> 和 <code>56554</code> 有公共前缀 <code>565</code>&nbsp;和 <code>5655</code>，而 <code>1223</code> 和 <code>43456</code><strong> 没有 </strong>公共前缀。</p>

<p>你需要找出属于 <code>arr1</code> 的整数 <code>x</code> 和属于 <code>arr2</code> 的整数 <code>y</code> 组成的所有数对 <code>(x, y)</code> 之中最长的公共前缀的长度。</p>

<p>返回所有数对之中最长公共前缀的长度。如果它们之间不存在公共前缀，则返回 <code>0</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr1 = [1,10,100], arr2 = [1000]
<strong>输出：</strong>3
<strong>解释：</strong>存在 3 个数对 (arr1[i], arr2[j]) ：
- (1, 1000) 的最长公共前缀是 1 。
- (10, 1000) 的最长公共前缀是 10 。
- (100, 1000) 的最长公共前缀是 100 。
最长的公共前缀是 100 ，长度为 3 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr1 = [1,2,3], arr2 = [4,4,4]
<strong>输出：</strong>0
<strong>解释：</strong>任何数对 (arr1[i], arr2[j]) 之中都不存在公共前缀，因此返回 0 。
请注意，同一个数组内元素之间的公共前缀不在考虑范围内。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr1.length, arr2.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= arr1[i], arr2[i] &lt;= 10<sup>8</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 把整数看作十进制串，求两数组间最长公共前缀长度。 $n \le 5 \times 10^4$，对每对数字比前缀过慢。
>
> 一个数的全部前缀即不断整除 $10$ 得到的值。把 $\textit{arr}_1$ 的前缀放进哈希集合后，对 $\textit{arr}_2$ 的每个数从自身向短前缀查找。
>
> 命中的最大数值即最长前缀对应的整数，其十进制位数为答案。

我们可以使用哈希表来存储 `arr1` 中的所有数字的前缀，然后遍历 `arr2` 中的所有数字 $x$，对于每个数字 $x$，我们从最高位开始逐渐减小，判断是否存在于哈希表中，如果存在，那么我们就找到了一个公共前缀，此时更新答案即可。

时间复杂度 $O(m \log M + n \log N)$，空间复杂度 $O(m \log M)$。其中 $m$ 和 $n$ 分别是 $\textit{arr1}$ 和 $\textit{arr2}$ 的长度，而 $M$ 和 $N$ 分别是 $\textit{arr1}$ 和 $\textit{arr2}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Integers are read as decimal strings; we want the longest common prefix between the two arrays. $n \le 5 \times 10^4$ forbids comparing every pair.
>
> All prefixes of a number are the values obtained by repeated division by $10$. After storing $\textit{arr}_1$ prefixes in a hash set, each value in $\textit{arr}_2$ searches from itself toward shorter prefixes.
>
> The largest hit is the integer that encodes the longest prefix; its number of digits is the answer.

We can use a hash table to store all the prefixes of the numbers in `arr1`. Then, we traverse all the numbers $x$ in `arr2`. For each number $x$, we start from the highest bit and gradually decrease, checking whether it exists in the hash table. If it does, we have found a common prefix, and we can update the answer accordingly.

The time complexity is $O(m \log M + n \log N)$, and the space complexity is $O(m \log M)$, where $m$ and $n$ are the lengths of $\textit{arr1}$ and $\textit{arr2}$ respectively, and $M$ and $N$ are the maximum values in $\textit{arr1}$ and $\textit{arr2}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 arr1 与 arr2"]) --> A["建集合 s, 对 arr1 每数不断整除 10 存入所有前缀"]
    A --> B["初始化命中最大前缀整数 mx = 0"]
    B --> C["遍历 arr2 中每个数 x, 不断整除 10 从长到短探测"]
    C --> D{"s 中包含当前前缀 x?"}
    D -->|"是"| E["更新 mx = max(mx, x) 并跳至下个数"]
    D -->|"否"| F["继续整除 10 检查更短前缀"]
    E --> G{"arr2 遍历完成?"}
    F --> G
    G -->|"否"| C
    G -->|"是"| Z(["返回 mx 的十进制位数 (mx = 0 则返回 0)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3043 Find the Length of the Longest Common Prefix.js](./3043%20Find%20the%20Length%20of%20the%20Longest%20Common%20Prefix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-length-of-the-longest-common-prefix/description/
 */

/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number}
 */
var longestCommonPrefix = function (arr1, arr2) {
    const s = new Set();
    for (let x of arr1) {
        for (; x; x = Math.floor(x / 10)) {
            s.add(x);
        }
    }
    let mx = 0;
    for (let x of arr2) {
        for (; x; x = Math.floor(x / 10)) {
            if (s.has(x)) {
                mx = Math.max(mx, x);
                break;
            }
        }
    }
    return mx > 0 ? Math.floor(Math.log10(mx)) + 1 : 0;
};
```

### Go

> 源码：[3043 Find the Length of the Longest Common Prefix.go](./3043%20Find%20the%20Length%20of%20the%20Longest%20Common%20Prefix.go)

```go
// @desc see:https://leetcode.com/problems/find-the-length-of-the-longest-common-prefix/description/

func longestCommonPrefix(arr1 []int, arr2 []int) int {
	s := map[int]bool{}
	for _, x := range arr1 {
		for ; x > 0; x /= 10 {
			s[x] = true
		}
	}
	mx := 0
	for _, x := range arr2 {
		for ; x > 0; x /= 10 {
			if s[x] {
				mx = max(mx, x)
				break
			}
		}
	}
	if mx > 0 {
		return len(strconv.Itoa(mx))
	}
	return 0
}
```

### Rust

> 源码：[3043 Find the Length of the Longest Common Prefix.rs](./3043%20Find%20the%20Length%20of%20the%20Longest%20Common%20Prefix.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-length-of-the-longest-common-prefix/description/

impl Solution {
    pub fn longest_common_prefix(arr1: Vec<i32>, arr2: Vec<i32>) -> i32 {
        let mut s = std::collections::HashSet::new();
        for x in arr1 {
            let mut y = x;
            while y > 0 {
                s.insert(y);
                y /= 10;
            }
        }
        let mut mx = 0;
        for x in arr2 {
            let mut y = x;
            while y > 0 {
                if s.contains(&y) {
                    mx = mx.max(y);
                    break;
                }
                y /= 10;
            }
        }
        if mx > 0 {
            (mx as f64).log10().floor() as i32 + 1
        } else {
            0
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3043](https://leetcode.cn/problems/find-the-length-of-the-longest-common-prefix/description/) · [LeetCode #3043](https://leetcode.com/problems/find-the-length-of-the-longest-common-prefix/description/)。
