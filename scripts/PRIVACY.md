# 隐私政策网页

三种语言的正文与app的`PrivacyPolicy.json`保持一致。在网站仓库运行导出工具，显式传入该文件路径：

```sh
python3 scripts/export-privacy.py /path/to/Synesthesia/Resources/PrivacyPolicy.json
```

工具更新`privacy/`中的四个HTML文件，其中`index.html`默认为英文。网页在汉字与英文、数字之间加入普通空格；不会修改输入文件中的原生app文案。邮箱仅在正文中作为链接显示。

如需检查输出而不改动网站文件，可以添加`--output /tmp/privacy-preview`。

本网站通过GitHub Pages托管。部署服务可能依据其政策保留IP地址等访问日志；页面未加入第三方分析、Cookie或外部字体。
