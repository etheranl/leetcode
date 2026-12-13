// @desc see:https://leetcode.com/problems/find-smallest-letter-greater-than-target/description/

func nextGreatestLetter(letters []byte, target byte) byte {
	i := sort.Search(len(letters), func(i int) bool { return letters[i] > target })
	return letters[i%len(letters)]
}
