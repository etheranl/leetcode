# [3167. 字符串的更好压缩 (Better Compression of String) 🔒](https://leetcode.cn/problems/better-compression-of-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/better-compression-of-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/better-compression-of-string/description/) | 源码：[JavaScript](./3167%20Better%20Compression%20of%20String.js) · [Go](./3167%20Better%20Compression%20of%20String.go) · [Rust](./3167%20Better%20Compression%20of%20String.rs)

## 题目描述

<p>给定一个字符串&nbsp;<code>compressed</code>&nbsp;表示一个字符串的压缩版本。格式是一个字符后面加上其出现频率。例如&nbsp;<code>"a3b1a1c2"</code>&nbsp;是字符串&nbsp;<code>"aaabacc"</code>&nbsp;的一个压缩版本。</p>

<p>我们在以下条件下寻求 <strong>更好的压缩</strong>：</p>

<ol>
	<li>每个字符在压缩版本中只应出现 <strong>一次</strong>。</li>
	<li>字符应按 <strong>字母顺序</strong> 排列。</li>
</ol>

<p>返回&nbsp;<code>compressed</code>&nbsp;的更好压缩版本。</p>

<p><strong>注意：</strong>在更好的压缩版本中，字母的顺序可能会改变，这是可以接受的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">compressed = "a3c9b2c1"</span></p>

<p><span class="example-io"><b>输出：</b></span><span class="example-io">"a3b2c10"</span></p>

<p><strong>解释：</strong></p>

<p>字符 "a" 和 "b" 在输入中只出现了一次，但 "c" 出现了两次，第一次长度为 9，另一次是长度为 1。</p>

<p>因此，在结果字符串中，它应当长度为 10。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">compressed = "c2b3a1"</span></p>

<p><span class="example-io"><b>输出：</b>"a1b3c2"</span></p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">compressed = "a2b4c1"</span></p>

<p><span class="example-io"><b>输出：</b></span><span class="example-io">"a2b4c1"</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= compressed.length &lt;= 6 * 10<sup>4</sup></code></li>
	<li><code>compressed</code> 仅由小写英文字母和数字组成。</li>
	<li><code>compressed</code> 是有效的压缩，即，每个字符后面都有其出现频率。</li>
	<li>出现频率在&nbsp;<code>[1, 10<sup>4</sup>]</code>&nbsp;之间并且没有前导 0。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 双指针

> **思考**
>
> 压缩串由「字符+十进制次数」拼接，需按字母序合并同字符次数。按段切分后若用有序列表插入，实现繁琐。
>
> 字符只有 $26$ 种，先累加次数再排序输出即可。双指针读完一段数字。
>
> 下标 $i$ 指向字符， $j$ 吞掉后续数字并加入 $\textit{cnt}$，最后按键排序拼接 $k+v$。

我们可以使用哈希表来统计每个字符的频率，然后使用双指针来遍历 `compressed` 字符串，将每个字符的频率累加到哈希表中，最后按照字母顺序将字符和频率拼接成字符串。

时间复杂度 $O(n + |\Sigma| \log |\Sigma|)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串 $\textit{compressed}$ 的长度，而 $|\Sigma|$ 是字符集的大小，这里字符集是小写字母，所以 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Hash Table + Two Pointers

> **Thinking**
>
> The string is runs of a letter plus a decimal count and must be merged in alphabetic order. Inserting into a sorted list of runs is awkward.
>
> Only $26$ letters appear, so counts can be accumulated and then emitted in key order. Two pointers parse each number.
>
> Index $i$ sits on a letter, $j$ consumes digits into $\textit{cnt}$, and the answer joins sorted $k+v$ pairs.

We can use a hash table to count the frequency of each character, and then use two pointers to traverse the `compressed` string, adding the frequency of each character to the hash table. Finally, we concatenate the characters and frequencies into a string in alphabetical order.

The time complexity is $O(n + |\Sigma| \log |\Sigma|)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string $\textit{compressed}$, and $|\Sigma|$ is the size of the character set. Here, the character set is lowercase letters, so $|\Sigma| = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入压缩串 compressed"]) --> A["指针 i 指向当前字母 c"]
    A --> B["指针 j 向右扫描解析十进制数 x"]
    B --> C["累加 cnt[c] += x 并令 i = j"]
    C --> D{"是否到达末尾?"}
    D -->|"否"| A
    D -->|"是"| E["按字母键升序排序并拼接 c + cnt[c]"]
    E --> Z(["返回更好压缩串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3167 Better Compression of String.js](./3167%20Better%20Compression%20of%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/better-compression-of-string/description/
 */

function betterCompression(compressed) {
    const cnt = new Map();
    const n = compressed.length;
    let i = 0;
    while(i < n){
        const c = compressed[i];
        let j = i + 1;
        let x = 0;
        while(j < n && /\d/.test(compressed[j])){
            x = x * 10 + +compressed[j];
            j++;
        }
        cnt.set(c, (cnt.get(c) || 0) + x);
        i = j;
    }
    const keys = Array.from(cnt.keys()).sort();
    const ans = [];
    for (const k of keys){
        ans.push(`${k}${cnt.get(k)}`);
    }
    return ans.join('');
}
```

### Go

> 源码：[3167 Better Compression of String.go](./3167%20Better%20Compression%20of%20String.go)

```go
// @desc see:https://leetcode.com/problems/better-compression-of-string/description/

func betterCompression(compressed string) string {
	cnt := map[byte]int{}
	n := len(compressed)
	for i := 0; i < n; {
		c := compressed[i]
		j := i + 1
		x := 0
		for j < n && compressed[j] >= '0' && compressed[j] <= '9' {
			x = x*10 + int(compressed[j]-'0')
			j++
		}
		cnt[c] += x
		i = j
	}
	ans := strings.Builder{}
	for c := byte('a'); c <= byte('z'); c++ {
		if cnt[c] > 0 {
			ans.WriteByte(c)
			ans.WriteString(strconv.Itoa(cnt[c]))
		}
	}
	return ans.String()
}
```

### Rust

> 源码：[3167 Better Compression of String.rs](./3167%20Better%20Compression%20of%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/better-compression-of-string/description/

impl Solution {
    pub fn better_compression(compressed: String) -> String {
        let bytes = compressed.as_bytes();
        let n = bytes.len();
        let mut cnt = [0i64; 26];
        let mut i = 0;

        while i < n {
            let c = (bytes[i] - b'a') as usize;
            let mut j = i + 1;
            let mut x = 0i64;
            while j < n && bytes[j].is_ascii_digit() {
                x = x * 10 + (bytes[j] - b'0') as i64;
                j += 1;
            }
            cnt[c] += x;
            i = j;
        }

        let mut ans = String::new();
        for (idx, &count) in cnt.iter().enumerate() {
            if count > 0 {
                ans.push((b'a' + idx as u8) as char);
                ans.push_str(&count.to_string());
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3167](https://leetcode.cn/problems/better-compression-of-string/description/) · [LeetCode #3167](https://leetcode.com/problems/better-compression-of-string/description/)。
