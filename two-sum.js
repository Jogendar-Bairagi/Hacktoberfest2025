function twoSum(nums, target) {
  const map = new Map(); // store value → index
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i]; // found the pair
    }
    map.set(nums[i], i); // store current number
  }
  return []; // if no pair found (though problem says there will always be one)
}
