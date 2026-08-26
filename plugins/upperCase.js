// plugins/upperCase.js

module.exports = {
  name: 'upperCase',
  execute(context) {
    // 方式1：返回新字符串
    return context.text.toUpperCase();
  }
}
