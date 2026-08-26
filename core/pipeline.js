// core/pipeline.js

class Pipeline {
  constructor() {
    this.plugins = [];
  }

  // 注册插件
  use(plugin) {
    if (!plugin.name || typeof plugin.execute !== "function") {
      throw new Error("插件必须包含 name 和 execute 方法");
    }

    this.plugins.push(plugin);
    console.log(`[Pipeline]插件已注册：${plugin.name}`);
    return this; // 支持链式调用
  }

  // 执行管道
  run(inputText) {
    console.log(`[管道原始输入: "${inputText}"`);
    let context = { text: inputText };

    for (const plugin of this.plugins) {
      console.log(`[Pipiline] 执行插件：${plugin.name}`);
      // 调用插件的 execute，传入上下文
      const result = plugin.execute(context);
      // 如果插件返回了新的字符串，则更新 context.text； 否则保留原样
      if (typeof result === 'string') {
        context.text = result;
      } else if (result && typeof result === 'object' && result.text !== undefined) {
        context.text = result.text;
      }

      // 如果插件直接修改了 context.text ,也有效
      console.log(`[Pipeline]当前文本: ${context.text}`);
    }

    return context.text;
  }
}


module.exports = Pipeline;
