// @desc see:https://leetcode.com/problems/ip-to-cidr/description/

import (
	"fmt"
	"strconv"
	"strings"
)

func ipToCIDR(ip string, n int) []string {
	parts := strings.Split(ip, ".")
	var start uint64
	for _, p := range parts {
		v, _ := strconv.ParseUint(p, 10, 64)
		start = (start << 8) | v
	}

	var result []string
	for n > 0 {
		rightmostOneBit := start & -start
		if start == 0 {
			rightmostOneBit = uint64(1) << 32
		}

		blockSize := rightmostOneBit
		if uint64(n) < blockSize {
			blockSize = uint64(n)
		}
		for blockSize&(blockSize-1) != 0 {
			blockSize &= blockSize - 1
		}

		prefixLength := 32
		for mask := blockSize; mask > 1; mask >>= 1 {
			prefixLength--
		}

		cidr := fmt.Sprintf("%d.%d.%d.%d/%d",
			(start>>24)&255,
			(start>>16)&255,
			(start>>8)&255,
			start&255,
			prefixLength,
		)
		result = append(result, cidr)

		start += blockSize
		n -= int(blockSize)
	}

	return result
}
