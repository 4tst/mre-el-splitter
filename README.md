# 最小复现样例-`ElSplitter`

## 复现步骤

1. `git clone https://github.com/4tst/mre-el-splitter.git`
1. `pnpm i`
1. `pnpm dev`
1. 右键选择竖直切分
1. 选中左右任意一个面板，右键关闭（异常：**发现面板并未关闭，此时把鼠标移动到分割线上左右拖动下并松开，面板才会关闭**）
1. 面板关闭后，鼠标一直呈现拖动状态，此时查看 dom 元素发现（异常：**还有一个 el-splitter\_\_mask 未被重新渲染导致页面异常**）
