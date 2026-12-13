# [2227. 加密解密字符串 (Encrypt and Decrypt Strings)](https://leetcode.cn/problems/encrypt-and-decrypt-strings/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`设计`、`字典树`、`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/encrypt-and-decrypt-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/encrypt-and-decrypt-strings/description/) | 源码：[JavaScript](./2227%20Encrypt%20and%20Decrypt%20Strings.js) · [Go](./2227%20Encrypt%20and%20Decrypt%20Strings.go) · [Rust](./2227%20Encrypt%20and%20Decrypt%20Strings.rs)

## 题目描述

<p>给你一个字符数组 <code>keys</code> ，由若干 <strong>互不相同</strong> 的字符组成。还有一个字符串数组 <code>values</code> ，内含若干长度为 2 的字符串。另给你一个字符串数组 <code>dictionary</code> ，包含解密后所有允许的原字符串。请你设计并实现一个支持加密及解密下标从 <strong>0</strong> 开始字符串的数据结构。</p>

<p>字符串 <strong>加密</strong> 按下述步骤进行：</p>

<ol>
	<li>对字符串中的每个字符 <code>c</code> ，先从 <code>keys</code> 中找出满足 <code>keys[i] == c</code> 的下标 <code>i</code> 。</li>
	<li>在字符串中，用&nbsp;<code>values[i]</code> 替换字符 <code>c</code> 。</li>
</ol>

<p>请注意，如果&nbsp;<code>keys</code> 中不存在字符串中的字符，则无法执行加密过程，返回空字符串 <code>""</code>。</p>

<p>字符串 <strong>解密</strong> 按下述步骤进行：</p>

<ol>
	<li>将字符串每相邻 2 个字符划分为一个子字符串，对于每个子字符串 <code>s</code> ，找出满足 <code>values[i] == s</code> 的一个下标 <code>i</code> 。如果存在多个有效的 <code>i</code> ，从中选择 <strong>任意</strong> 一个。这意味着一个字符串解密可能得到多个解密字符串。</li>
	<li>在字符串中，用 <code>keys[i]</code> 替换 <code>s</code> 。</li>
</ol>

<p>实现 <code>Encrypter</code> 类：</p>

<ul>
	<li><code>Encrypter(char[] keys, String[] values, String[] dictionary)</code> 用 <code>keys</code>、<code>values</code> 和 <code>dictionary</code> 初始化 <code>Encrypter</code> 类。</li>
	<li><code>String encrypt(String word1)</code> 按上述加密过程完成对 <code>word1</code> 的加密，并返回加密后的字符串。</li>
	<li><code>int decrypt(String word2)</code> 统计并返回可以由 <code>word2</code> 解密得到且出现在 <code>dictionary</code> 中的字符串数目。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong>
["Encrypter", "encrypt", "decrypt"]
[[['a', 'b', 'c', 'd'], ["ei", "zf", "ei", "am"], ["abcd", "acbd", "adbc", "badc", "dacb", "cadb", "cbda", "abad"]], ["abcd"], ["eizfeiam"]]
<strong>输出：</strong>
[null, "eizfeiam", 2]

<strong>解释：</strong>
Encrypter encrypter = new Encrypter([['a', 'b', 'c', 'd'], ["ei", "zf", "ei", "am"], ["abcd", "acbd", "adbc", "badc", "dacb", "cadb", "cbda", "abad"]);
encrypter.encrypt("abcd"); // 返回 "eizfeiam"。 
&nbsp;                          // 'a' 映射为 "ei"，'b' 映射为 "zf"，'c' 映射为 "ei"，'d' 映射为 "am"。
encrypter.decrypt("eizfeiam"); // return 2. 
                              // "ei" 可以映射为 'a' 或 'c'，"zf" 映射为 'b'，"am" 映射为 'd'。 
                              // 因此，解密后可以得到的字符串是 "abad"，"cbad"，"abcd" 和 "cbcd"。 
                              // 其中 2 个字符串，"abad" 和 "abcd"，在 dictionary 中出现，所以答案是 2 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= keys.length == values.length &lt;= 26</code></li>
	<li><code>values[i].length == 2</code></li>
	<li><code>1 &lt;= dictionary.length &lt;= 100</code></li>
	<li><code>1 &lt;= dictionary[i].length &lt;= 100</code></li>
	<li>所有 <code>keys[i]</code> 和 <code>dictionary[i]</code> <strong>互不相同</strong></li>
	<li><code>1 &lt;= word1.length &lt;= 2000</code></li>
	<li><code>1 &lt;= word2.length &lt;= 200</code></li>
	<li>所有 <code>word1[i]</code> 都出现在 <code>keys</code> 中</li>
	<li><code>word2.length</code> 是偶数</li>
	<li><code>keys</code>、<code>values[i]</code>、<code>dictionary[i]</code>、<code>word1</code> 和 <code>word2</code> 只含小写英文字母</li>
	<li>至多调用 <code>encrypt</code> 和 <code>decrypt</code> <strong>总计</strong> <code>200</code> 次</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 加密是把每个字符换成固定的长度为 $2$ 的串；解密则要数词典里有多少单词加密后等于给定串。词典至多 $100$ 个词，解密却可能被调用多次，若每次对 $\textit{word2}$ 做逆映射再与词典比较，重复加密的开销可以预先消掉。
>
> 构造时用哈希表记下字符到密文的映射，并把词典中每个词的加密结果计入 $\textit{cnt}$。 $\textit{encrypt}$ 按映射拼接，遇缺失字符返回空串； $\textit{decrypt}$ 直接查 $\textit{cnt}[\textit{word2}]$。解密变为 $O(1)$。

我们用一个哈希表 $mp$ 记录每个字符的加密结果，用另一个哈希表 $\textit{cnt}$ 记录每个加密结果出现的次数。

在构造函数中，我们遍历 $\textit{keys}$ 和 $\textit{values}$，将每个字符和其对应的加密结果存入 $mp$ 中。然后遍历 $\textit{dictionary}$，统计每个加密结果出现的次数。时间复杂度 $O(n + m)$，其中 $n$ 和 $m$ 分别是 $\textit{keys}$ 和 $\textit{dictionary}$ 的长度。

在加密函数中，我们遍历输入字符串 $\textit{word1}$ 的每个字符，查找其加密结果并拼接起来。如果某个字符没有对应的加密结果，说明无法加密，返回空字符串。时间复杂度 $O(k)$，其中 $k$ 是 $\textit{word1}$ 的长度。

在解密函数中，我们直接返回 $\textit{cnt}$ 中 $\textit{word2}$ 对应的次数。时间复杂度 $O(1)$。

空间复杂度 $O(n + m)$。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Encryption replaces each character by a fixed length-$2$ string. Decryption asks how many dictionary words encrypt to a given string. The dictionary has at most $100$ words, but decrypt may be called often, so recomputing mappings per query is wasteful.
>
> Build a char-to-cipher map and count the encryption of every dictionary word in $\textit{cnt}$. $\textit{encrypt}$ concatenates mappings (or returns empty on a missing key); $\textit{decrypt}$ is a single lookup in $\textit{cnt}$.

We use a hash table $mp$ to record the encryption result of each character, and another hash table $\textit{cnt}$ to record the number of occurrences of each encryption result.

In the constructor, we traverse $\textit{keys}$ and $\textit{values}$, storing each character and its corresponding encryption result in $mp$. Then, we traverse $\textit{dictionary}$ to count the occurrences of each encryption result. The time complexity is $O(n + m)$, where $n$ and $m$ are the lengths of $\textit{keys}$ and $\textit{dictionary}$, respectively.

In the encryption function, we traverse each character of the input string $\textit{word1}$, look up its encryption result, and concatenate them. If a character does not have a corresponding encryption result, it means encryption is not possible, and we return an empty string. The time complexity is $O(k)$, where $k$ is the length of $\textit{word1}$.

In the decryption function, we directly return the count of $\textit{word2}$ in $\textit{cnt}$. The time complexity is $O(1)$.

The space complexity is $O(n + m)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 keys、values 与词典 dictionary"]) --> A["构造时建立字符映射表 mp"]
    A --> B["预加密词典中每个单词并统计密文频次至 cnt"]
    B --> C{"调用 encrypt 还是 decrypt?"}
    C -->|"encrypt(word1)"| D["按 mp 逐字符替换拼接，遇缺失字符返回空串"]
    C -->|"decrypt(word2)"| E["直接查哈希表 cnt[word2] 获取匹配词数"]
    D --> Z(["返回加密或解密结果"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2227 Encrypt and Decrypt Strings.js](./2227%20Encrypt%20and%20Decrypt%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/encrypt-and-decrypt-strings/description/
 */

/**
 * @param {character[]} keys
 * @param {string[]} values
 * @param {string[]} dictionary
 */
class Encrypter {
    mp = new Map();
    cnt = new Map();
    constructor(keys, values, dictionary){
        for(let i = 0; i < keys.length; i++){
            this.mp.set(keys[i], values[i]);
        }
        for (const w of dictionary){
            const encrypted = this.encrypt(w);
            if (encrypted !== '') {
                this.cnt.set(encrypted, (this.cnt.get(encrypted) || 0) + 1);
            }
        }
    }
    encrypt(word) {
        let res = '';
        for (const c of word){
            if (!this.mp.has(c)) {
                return '';
            }
            res += this.mp.get(c);
        }
        return res;
    }
    decrypt(word) {
        return this.cnt.get(word) || 0;
    }
}
```

### Go

> 源码：[2227 Encrypt and Decrypt Strings.go](./2227%20Encrypt%20and%20Decrypt%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/encrypt-and-decrypt-strings/description/

type Encrypter struct {
	mp  map[byte]string
	cnt map[string]int
}

func Constructor(keys []byte, values []string, dictionary []string) Encrypter {
	mp := map[byte]string{}
	cnt := map[string]int{}
	for i, k := range keys {
		mp[k] = values[i]
	}
	e := Encrypter{mp, cnt}
	for _, v := range dictionary {
		e.cnt[e.Encrypt(v)]++
	}
	return e
}

func (this *Encrypter) Encrypt(word1 string) string {
	var ans strings.Builder
	for _, c := range word1 {
		if v, ok := this.mp[byte(c)]; ok {
			ans.WriteString(v)
		} else {
			return ""
		}
	}
	return ans.String()
}

func (this *Encrypter) Decrypt(word2 string) int {
	return this.cnt[word2]
}

/**
 * Your Encrypter object will be instantiated and called as such:
 * obj := Constructor(keys, values, dictionary);
 * param_1 := obj.Encrypt(word1);
 * param_2 := obj.Decrypt(word2);
 */
```

### Rust

> 源码：[2227 Encrypt and Decrypt Strings.rs](./2227%20Encrypt%20and%20Decrypt%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/encrypt-and-decrypt-strings/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;

pub struct Encrypter {
    encryption_map: [[u8; 2]; 26],
    encrypted_dictionary: HashMap<Box<[u8]>, u8>,
}

impl Encrypter {
    fn new(keys: Vec<char>, values: Vec<String>, dictionary: Vec<String>) -> Self {
        let mut encryption_map = [[u8::MAX; 2]; 26];

        keys.into_iter().zip(values).for_each(|(key, value)| {
            encryption_map[key as usize - usize::from(b'a')] = value.into_bytes().try_into().ok().unwrap();
        });

        let mut encrypted_dictionary = HashMap::with_capacity(dictionary.len());

        for word in dictionary {
            let encrypted_word = Self::encrypt_impl(&encryption_map, word);

            if !encrypted_word.is_empty() {
                match encrypted_dictionary.entry(encrypted_word.into_bytes().into_boxed_slice()) {
                    Entry::Occupied(occupied_entry) => *occupied_entry.into_mut() += 1,
                    Entry::Vacant(vacant_entry) => {
                        vacant_entry.insert(1);
                    }
                }
            }
        }

        Self {
            encryption_map,
            encrypted_dictionary,
        }
    }

    fn encrypt_impl(encryption_map: &[[u8; 2]; 26], word: String) -> String {
        String::from_utf8(
            word.into_bytes()
                .into_iter()
                .flat_map(|c| encryption_map[usize::from(c) - usize::from(b'a')])
                .collect(),
        )
        .unwrap_or_default()
    }

    fn encrypt(&self, word1: String) -> String {
        Self::encrypt_impl(&self.encryption_map, word1)
    }

    fn decrypt(&self, word2: String) -> i32 {
        self.encrypted_dictionary
            .get(word2.as_bytes())
            .copied()
            .unwrap_or(0)
            .into()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2227](https://leetcode.cn/problems/encrypt-and-decrypt-strings/description/) · [LeetCode #2227](https://leetcode.com/problems/encrypt-and-decrypt-strings/description/)。
