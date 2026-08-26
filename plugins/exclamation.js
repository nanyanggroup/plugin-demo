// plugins/exclamation.js

module.exports = {
  name: 'exclamation',
  execute(context) {
    // 方式2： 直接修改 context.text
    context.text += '!!!';
    // 注意： 我们并没有返回值，但 context 被修改了
  }
}
