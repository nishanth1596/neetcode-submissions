class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums) {
        const map = {};
        let result,
            repeatingValue = null;
        for (let i = 0; i < nums.length; i++) {
            map[nums[i]] = (map[nums[i]] || 0) + 1;
        }

        for (const [key, value] of Object.entries(map)) {
            if (value > repeatingValue) {
                repeatingValue = value;
                result = key;
            }
        }

        return result;
    }
}
