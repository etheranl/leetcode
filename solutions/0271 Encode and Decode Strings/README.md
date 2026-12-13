# [271. 字符串的编码与解码 (Encode and Decode Strings) 🔒](https://leetcode.cn/problems/encode-and-decode-strings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/encode-and-decode-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/encode-and-decode-strings/description/) | 源码：[JavaScript](./271%20Encode%20and%20Decode%20Strings.js) · [Go](./271%20Encode%20and%20Decode%20Strings.go) · [Rust](./271%20Encode%20and%20Decode%20Strings.rs)

## 题目描述

<p>请你设计一个算法，可以将一个&nbsp;<strong>字符串列表&nbsp;</strong>编码成为一个&nbsp;<strong>字符串</strong>。这个编码后的字符串是可以通过网络进行高效传送的，并且可以在接收端被解码回原来的字符串列表。</p>

<p>1 号机（发送方）有如下函数：</p>

<pre>
string encode(vector&lt;string&gt; strs) {
  // ... your code
  return encoded_string;
}</pre>

<p>2 号机（接收方）有如下函数：</p>

<pre>
vector&lt;string&gt; decode(string s) {
  //... your code
  return strs;
}
</pre>

<p>1 号机（发送方）执行：</p>

<pre>
string encoded_string = encode(strs);
</pre>

<p>2 号机（接收方）执行：</p>

<pre>
vector&lt;string&gt; strs2 = decode(encoded_string);
</pre>

<p>此时，2 号机（接收方）的 <code>strs2</code>&nbsp;需要和 1 号机（发送方）的 <code>strs</code> 相同。</p>

<p>请你来实现这个&nbsp;<code>encode</code> 和&nbsp;<code>decode</code> 方法。</p>

<p>不允许使用任何序列化方法解决这个问题（例如 <code>eval</code>）。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>dummy_input = ["Hello","World"]
<b>输出：</b>["Hello","World"]
<strong>解释：</strong>
1 号机：
Codec encoder = new Codec();
String msg = encoder.encode(strs);
Machine 1 ---msg---&gt; Machine 2

2 号机：
Codec decoder = new Codec();
String[] strs = decoder.decode(msg);
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>dummy_input = [""]
<b>输出：</b>[""]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= strs.length &lt;= 200</code></li>
	<li><code>0 &lt;= strs[i].length &lt;= 200</code></li>
	<li><code>strs[i]</code>&nbsp;包含 256 个有效 ASCII 字符中的任何可能字符。</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你能编写一个通用算法来处理任何可能的字符集吗？</p>

## 解题思路（中文）

### 方法一：编码字符串长度

> **思考**
>
> 直接用分隔符拼接会与串内相同字符冲突。先写入定长的长度信息，再跟原文，即可无歧义切开。
>
> 编码时把长度格式化为 $4$ 位再拼接；解码时读 $4$ 位得到长度并截取。

编码时，将字符串的长度转成固定 $4$ 位的字符串，加上字符串本身，依次拼接到结果字符串。

解码时，先取前四位字符串，得到长度，再通过长度截取后面的字符串。依次截取，最终得到字符串列表。

时间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1: Encode String Length

> **Thinking**
>
> A raw delimiter can appear inside a string. Prefixing a fixed-width length makes the split unambiguous.
>
> Encode writes a $4$-character length then the payload; decode reads that length and slices.

During encoding, we convert the length of the string into a fixed 4-digit string, add the string itself, and append it to the result string in sequence.

During decoding, we first take the first four digits of the string to get the length, and then cut the following string according to the length. We cut it in sequence until we get the list of strings.

The time complexity is $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["字符串列表编码与解码"]) --> A["编码: 遍历每串计算 4 位定长长度前缀"]
    A --> B["拼接 4 位长度头 + 原字符串形成单串"]
    B --> C["解码: 指针 i 从 0 起读取 4 位长度 len"]
    C --> D["从 i+4 截取长度为 len 的子串加入列表"]
    D --> E["指针跳至 i + 4 + len 继续下一串"]
    E --> C
    E --> Z(["到达串尾返回字符串列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[271 Encode and Decode Strings.js](./271%20Encode%20and%20Decode%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/encode-and-decode-strings/description/
 */

/**
 * Encodes a list of strings to a single string.
 *
 * @param {string[]} strs
 * @return {string}
 */
var encode = function(strs) {
  return strs.map(str => `${str.length}:${str}`).join('');
};

/**
 * Decodes a single string to a list of strings.
 *
 * @param {string} s
 * @return {string[]}
 */
var decode = function(s) {
  const result = [];
  let i = 0;

  while (i < s.length) {
    const colon = s.indexOf(':', i);
    const len = parseInt(s.slice(i, colon));
    result.push(s.slice(colon + 1, colon + 1 + len));
    i = colon + 1 + len;
  }

  return result;
};
```

### Go

> 源码：[271 Encode and Decode Strings.go](./271%20Encode%20and%20Decode%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/encode-and-decode-strings/description/

type Codec struct {
}

// Encodes a list of strings to a single string.
func (codec *Codec) Encode(strs []string) string {
	ans := &bytes.Buffer{}
	for _, s := range strs {
		t := fmt.Sprintf("%04d", len(s))
		ans.WriteString(t)
		ans.WriteString(s)
	}
	return ans.String()
}

// Decodes a single string to a list of strings.
func (codec *Codec) Decode(strs string) []string {
	ans := []string{}
	i, n := 0, len(strs)
	for i < n {
		t := strs[i : i+4]
		i += 4
		size, _ := strconv.Atoi(t)
		ans = append(ans, strs[i:i+size])
		i += size
	}
	return ans
}

// Your Codec object will be instantiated and called as such:
// var codec Codec
// codec.Decode(codec.Encode(strs));
```

### Rust

> 源码：[271 Encode and Decode Strings.rs](./271%20Encode%20and%20Decode%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/encode-and-decode-strings/description/

struct Codec;

impl Codec {
    fn new() -> Self {
        Codec {}
    }
    fn encode(&self, strs: Vec<String>) -> String {
        let n = strs.len();
        let mut res: String = "".to_string();
        let v = Self::encode_usize(n);
        res.push_str(&v);
        for s in strs {
            let n = s.len();
            let v = Self::encode_usize(n);
            res.push_str(&v);
            res.push_str(&s);
        }
        res
    }

    fn decode(&self, s: String) -> Vec<String> {
        let mut res = vec![];
        let v: Vec<char> = s.chars().collect();
        let n = Self::decode_usize(&v[0..4]);
        let mut index = 4;
        for _ in 0..n {
            let m = Self::decode_usize(&v[index..index + 4]);
            index += 4;
            let ss: String = v[index..index + m].iter().collect();
            index += m;
            res.push(ss);
        }
        res
    }

    fn encode_usize(x: usize) -> String {
        let x = x as u32;
        vec![
            (x >> 24 & 0xff) as u8 as char,
            (x >> 16 & 0xff) as u8 as char,
            (x >> 8 & 0xff) as u8 as char,
            (x & 0xff) as u8 as char,
        ]
        .into_iter()
        .collect()
    }

    fn decode_usize(v: &[char]) -> usize {
        ((v[0] as u32) << 24 | (v[1] as u32) << 16 | (v[2] as u32) << 8 | (v[3] as u32)) as usize
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #271](https://leetcode.cn/problems/encode-and-decode-strings/description/) · [LeetCode #271](https://leetcode.com/problems/encode-and-decode-strings/description/)。
