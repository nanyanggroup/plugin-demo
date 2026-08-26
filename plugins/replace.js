// plugins/replace.js
module.exports = {
  name: 'replace',
  execute(context) {
    return context.text.replace(/world/gi, 'Node.js');
  }
}
